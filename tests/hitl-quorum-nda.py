#!/usr/bin/env python3
"""RB-3 write-path: quorum and the NDA attestation gate in apply_command.

Invariant 11 holds throughout: decisions come only through the gateway, never
self-approved, applied once, never past deadline. These tests pin the HARDENED,
fail-closed contract (H1-H5):

  H1  seats bind by EXACT (revision, subject, policy_version); None is never a
      wildcard, and a hold that under-specifies its bindings is unverifiable.
  H2  the originator must be known and is never a seat (no self-approval).
  H3  only chain-anchored approvals count (a bare list item cannot fake a seat).
  H4  seats dedup by canonical identity (case / homoglyph variants collapse).
  H5  the NDA attestation is bound to (subject_digest, authorized_by) and the
      authorizer may not be the requester.
"""
import importlib.util
import types
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("gateway", ROOT / "nix/gateway.py")
gw = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gw)

A, B, C, ORIG = "a@x", "b@x", "c@x", "orig@x"


def seat(actor, *, revision="r1", subject="subj-1", policy_version="pol-1",
         passkey=True, chain=True, **kw):
    s = {"actor": actor, "revision": revision, "subject": subject,
         "policy_version": policy_version, "passkeyConfirmed": passkey}
    if chain:
        s["decision_evidence"] = {"entry_id": "e-" + actor.split("@")[0], "hash": "a" * 64}
    s.update(kw)
    return s


def full_hold(approvals=None, **kw):
    """A hold with all four quorum bindings explicit (the verifiable case)."""
    return dict({"request_id": "h1", "status": "pending", "deadline_ms": 10_000_000_000_000,
                 "revision": "r1", "subject": "subj-1", "requested_by": ORIG,
                 "policy": {"quorum": 3, "version": "pol-1"},
                 "approvals": approvals or []}, **kw)


def fake_cfg(verifier=None):
    cfg = types.SimpleNamespace()
    cfg.ephor_oversight_token = "tok"
    cfg.weftmark_write_token = "wtok"
    cfg.mcp_gates = set()
    cfg.nda_attestation_verifier = verifier
    cfg.nostoi_writer = lambda **kw: {"digest": "d" * 64}
    return cfg


def seats_of(held, *, final_actor=C, final_passkey=True):
    return gw.count_quorum_seats(held, final_actor=final_actor, final_passkey=final_passkey)


class QuorumContextTests(unittest.TestCase):
    def test_full_hold_is_verifiable(self):
        ctx, reason = gw.quorum_context(full_hold())
        self.assertEqual(reason, "ok")
        self.assertEqual(ctx["originator"], ORIG)

    def test_each_missing_binding_fails_closed(self):
        # H1/H2: absent revision/subject/policy version/originator -> unverifiable.
        for drop, reason in [("revision", "quorum_missing_revision"),
                             ("requested_by", "quorum_missing_originator")]:
            held = full_hold()
            held.pop(drop)
            self.assertEqual(gw.quorum_context(held), (None, reason), drop)
        held = full_hold()
        held["policy"] = {"quorum": 3}  # no version
        self.assertEqual(gw.quorum_context(held), (None, "quorum_missing_policy_version"))

    def test_subject_falls_back_to_request_id(self):
        held = full_hold()
        del held["subject"]
        ctx, reason = gw.quorum_context(held)
        self.assertEqual((reason, ctx["subject"]), ("ok", "h1"))


class QuorumSeatTests(unittest.TestCase):
    def test_distinct_chain_anchored_seats_count(self):
        held = full_hold([seat(A), seat(B)])
        seats, reason = seats_of(held)
        self.assertEqual((reason, seats), ("ok", {A, B, C}))

    def test_unverifiable_hold_returns_none(self):
        held = full_hold([seat(A)])
        del held["revision"]
        self.assertEqual(seats_of(held), (None, "quorum_missing_revision"))

    def test_approval_without_chain_is_dropped(self):  # H3
        held = full_hold([seat(A, chain=False), seat(B)])
        seats, _ = seats_of(held)
        self.assertEqual(seats, {B, C})

    def test_none_binding_is_not_a_wildcard(self):  # H1
        # An approval that omits subject/policy_version no longer counts anywhere.
        a = seat(A)
        a["subject"] = None
        b = seat(B)
        b["policy_version"] = None
        held = full_hold([a, b])
        seats, _ = seats_of(held)
        self.assertEqual(seats, {C})

    def test_revision_changed_between_seats_drops_earlier_seats(self):  # H1 (@codex)
        held = full_hold([seat(A, revision="r0"), seat(B, revision="r0")])
        seats, _ = seats_of(held)  # hold is on r1; r0 seats drop
        self.assertEqual(seats, {C})

    def test_originator_is_never_a_seat(self):  # H2
        held = full_hold([seat(ORIG), seat(A)])
        seats, _ = seats_of(held, final_actor=ORIG)  # originator as final too
        self.assertEqual(seats, {A})

    def test_case_and_homoglyph_variants_collapse_to_one_seat(self):  # H4
        held = full_hold([seat("Alice@x"), seat("ALICE@x")])
        seats, _ = seats_of(held, final_actor="alice@x")
        self.assertEqual(seats, {"alice@x"})

    def test_passkeyless_or_revoked_seats_drop(self):
        held = full_hold([seat(A, passkey=False), seat(B, revoked=True)])
        seats, _ = seats_of(held, final_actor=C, final_passkey=True)
        self.assertEqual(seats, {C})

    def test_final_without_passkey_does_not_seat(self):
        held = full_hold([seat(A), seat(B)])
        seats, _ = seats_of(held, final_actor=C, final_passkey=False)
        self.assertEqual(seats, {A, B})

    def test_approvals_list_is_bounded(self):
        held = full_hold([seat("u%d@x" % i) for i in range(gw.MAX_APPROVALS + 50)])
        seats, _ = seats_of(held)
        self.assertLessEqual(len(seats), gw.MAX_APPROVALS + 1)


class NdaGatePureTests(unittest.TestCase):
    OK = {"authorized_by": B, "passkeyConfirmed": True,
          "subject_digest": "ab12", "attestation": {"covers": "ab12", "for": B}}

    def bound(self, att, *, subject_digest, authorized_by):
        # A faithful verifier: the signed statement must cover THIS subject+authorizer.
        return att.get("covers") == subject_digest and att.get("for") == authorized_by

    def test_fail_closed_without_verifier(self):
        self.assertEqual(gw.evaluate_nda_gate(self.OK, verifier=None)[:2],
                         (False, "attestation_unverifiable"))

    def test_replayed_attestation_for_other_subject_is_rejected(self):  # H5
        params = dict(self.OK, attestation={"covers": "ffff", "for": B})
        self.assertEqual(gw.evaluate_nda_gate(params, verifier=self.bound)[:2],
                         (False, "attestation_invalid"))

    def test_self_authorization_is_rejected(self):  # H5
        self.assertEqual(
            gw.evaluate_nda_gate(self.OK, verifier=self.bound, requester=B)[:2],
            (False, "self_authorization"))

    def test_requires_passkey_digest_and_attestation(self):
        for patch, reason in [
            ({"authorized_by": "nope"}, "bad_authorized_by"),
            ({"passkeyConfirmed": False}, "passkey_required"),
            ({"subject_digest": "NOTHEX"}, "bad_subject_digest"),
            ({"attestation": None}, "attestation_required"),
        ]:
            self.assertEqual(
                gw.evaluate_nda_gate(dict(self.OK, **patch), verifier=self.bound)[:2],
                (False, reason), patch)

    def test_verifier_raising_denies(self):
        def boom(att, **kw):
            raise RuntimeError("bad signer")
        self.assertEqual(gw.evaluate_nda_gate(self.OK, verifier=boom)[:2],
                         (False, "attestation_error"))

    def test_bound_attestation_authorizes(self):
        ok, reason, who, subj = gw.evaluate_nda_gate(
            self.OK, verifier=self.bound, requester=A)
        self.assertEqual((ok, reason, who, subj), (True, "ok", B, "ab12"))


class StepUpTests(unittest.TestCase):
    """M1: a configured step-up verifier requires a bound signed assertion; the
    bare passkeyConfirmed bool no longer suffices (fail closed)."""

    @staticmethod
    def verifier(assertion, *, actor, context):
        return assertion.get("actor") == actor and assertion.get("context") == context

    def test_bool_path_only_when_no_verifier(self):
        self.assertTrue(gw._passkey_ok({"passkeyConfirmed": True}, None, actor=A, context="r1"))
        self.assertFalse(gw._passkey_ok({"passkeyConfirmed": "yes"}, None, actor=A, context="r1"))

    def test_bare_bool_rejected_when_verifier_configured(self):
        self.assertFalse(gw._passkey_ok(
            {"passkeyConfirmed": True}, self.verifier, actor=A, context="r1"))

    def test_bound_assertion_passes_mismatch_fails(self):
        self.assertTrue(gw._passkey_ok(
            {"stepup": {"actor": A, "context": "r1"}}, self.verifier, actor=A, context="r1"))
        self.assertFalse(gw._passkey_ok(
            {"stepup": {"actor": B, "context": "r1"}}, self.verifier, actor=A, context="r1"))
        self.assertFalse(gw._passkey_ok(
            {"stepup": {"actor": A, "context": "rX"}}, self.verifier, actor=A, context="r1"))

    def test_missing_assertion_or_verifier_raising_denies(self):
        self.assertFalse(gw._passkey_ok({}, self.verifier, actor=A, context="r1"))

        def boom(a, **k):
            raise RuntimeError("x")
        self.assertFalse(gw._passkey_ok({"stepup": {}}, boom, actor=A, context="r1"))


def hold(**kw):
    return dict({"request_id": "h1", "status": "pending",
                 "deadline_ms": 10_000_000_000_000}, **kw)


class ApplyCommandGatingTests(unittest.TestCase):
    def apply(self, cfg, command, holds):
        calls = []

        def fake_internal_json(c, name, method, path, body=None, bearer=None, headers=None):
            calls.append((name, method, path, body))
            if method == "GET" and path.startswith("/oversight/fetch/"):
                h = holds.get("h1")
                return (200, {"action": h}) if h else (200, {})
            if path == "/oversight/decide":
                holds["h1"]["status"] = "approved"
                return (200, {"action": {"status": "approved"}})
            return (200, {"action": {"status": "ok"}})

        orig = gw.internal_json
        gw.internal_json = fake_internal_json
        try:
            return gw.apply_command(cfg, command), calls
        finally:
            gw.internal_json = orig

    def decide(self, actor=A, passkey=True):
        params = {"request_id": "h1", "decision": "approved", "rationale": "ok"}
        if passkey is not None:
            params["passkeyConfirmed"] = passkey
        return {"id": "cmd-00000001", "kind": "oversight.decide",
                "requested_by": actor, "params": params}

    def test_single_approval_unchanged_without_quorum_policy(self):
        holds = {"h1": hold()}
        res, calls = self.apply(fake_cfg(), self.decide(), holds)
        self.assertTrue(res["ok"], res)
        self.assertTrue(any(p == "/oversight/decide" for _, _, p, _ in calls))

    def test_unverifiable_quorum_hold_fails_closed(self):  # H1/H2
        # quorum policy present but no revision/originator -> never reaches Ephor.
        holds = {"h1": hold(policy={"quorum": 2, "version": "pol-1"},
                            approvals=[seat(B)])}
        res, calls = self.apply(fake_cfg(), self.decide(actor=A), holds)
        self.assertEqual(res["error"], "quorum_unverifiable")
        self.assertTrue(res["outcome"].startswith("quorum_missing_"))
        self.assertFalse(any(p == "/oversight/decide" for _, _, p, _ in calls))

    def test_quorum_not_met_does_not_reach_ephor(self):
        holds = {"h1": full_hold([seat(B)])}  # B + final A = 2 of 3
        res, calls = self.apply(fake_cfg(), self.decide(actor=A), holds)
        self.assertEqual((res["error"], res["outcome"]), ("quorum_not_met", "quorum_2_of_3"))
        self.assertFalse(any(p == "/oversight/decide" for _, _, p, _ in calls))

    def test_quorum_met_applies(self):
        holds = {"h1": full_hold([seat(B), seat(C)])}  # B + C + final A = 3 of 3
        res, calls = self.apply(fake_cfg(), self.decide(actor=A), holds)
        self.assertTrue(res["ok"], res)
        self.assertTrue(any(p == "/oversight/decide" for _, _, p, _ in calls))

    def test_fully_seated_hold_still_requires_applying_actor_stepup(self):  # P1 (@codex)
        # Three prior approvals already seat quorum (3 of 3). The originator then
        # applies with passkeyConfirmed false: the lost final seat must NOT be
        # silently covered by the prior seats -- refused, never sent to Ephor.
        holds = {"h1": full_hold([seat(A), seat(B), seat(C)])}
        res, calls = self.apply(fake_cfg(), self.decide(actor=ORIG, passkey=False), holds)
        self.assertEqual(res["error"], "stepup_required")
        self.assertFalse(any(p == "/oversight/decide" for _, _, p, _ in calls))

    def test_fully_seated_hold_rejects_originator_applying(self):  # P1 (@codex)
        # Even with a passkey, the originator may not apply a fully-seated hold:
        # the recorded reviewer must be a non-originator, independent of quorum.
        holds = {"h1": full_hold([seat(A), seat(B), seat(C)])}
        res, calls = self.apply(fake_cfg(), self.decide(actor=ORIG, passkey=True), holds)
        self.assertEqual(res["error"], "self_application")
        self.assertFalse(any(p == "/oversight/decide" for _, _, p, _ in calls))

    def test_fully_seated_hold_applies_for_verified_nonoriginator(self):  # P1
        # The legitimate counterpart: a passkey-confirmed non-originator applies.
        holds = {"h1": full_hold([seat(A), seat(B), seat(C)])}
        res, calls = self.apply(fake_cfg(), self.decide(actor="d@x", passkey=True), holds)
        self.assertTrue(res["ok"], res)
        self.assertTrue(any(p == "/oversight/decide" for _, _, p, _ in calls))

    def test_two_racing_finals_only_one_applies(self):
        holds = {"h1": full_hold([seat(B)], policy={"quorum": 2, "version": "pol-1"})}
        first, _ = self.apply(fake_cfg(), self.decide(actor=A), holds)
        self.assertTrue(first["ok"])
        second, calls = self.apply(fake_cfg(), self.decide(actor=C), holds)
        self.assertEqual(second["error"], "not_pending")
        self.assertFalse(any(p == "/oversight/decide" for _, _, p, _ in calls))

    def test_quorum_final_seat_requires_bound_stepup_when_verifier_configured(self):  # M1
        cfg = fake_cfg()
        cfg.stepup_verifier = (lambda a, *, actor, context:
                               a.get("actor") == actor and a.get("context") == context)
        # B + C seated; final A needs step-up to reach 3 of 3.
        res, calls = self.apply(cfg, self.decide(actor=A), {"h1": full_hold([seat(B), seat(C)])})
        # The applying actor must clear step-up independently, before the seat
        # count -- a bare bool fails that even though B + C already seat quorum.
        self.assertEqual(res["error"], "stepup_required")
        self.assertFalse(any(p == "/oversight/decide" for _, _, p, _ in calls))

        cmd = {"id": "cmd-00000005", "kind": "oversight.decide", "requested_by": A,
               "params": {"request_id": "h1", "decision": "approved", "rationale": "ok",
                          "stepup": {"actor": A, "context": "r1"}}}
        res2, calls2 = self.apply(cfg, cmd, {"h1": full_hold([seat(B), seat(C)])})
        self.assertTrue(res2["ok"], res2)  # a bound step-up assertion seats A
        self.assertTrue(any(p == "/oversight/decide" for _, _, p, _ in calls2))

    def test_nda_fail_closed_without_verifier(self):
        cmd = {"id": "cmd-00000002", "kind": "nda.authorize", "requested_by": A,
               "params": {"authorized_by": B, "passkeyConfirmed": True,
                          "subject_digest": "ab12", "attestation": {"covers": "ab12", "for": B}}}
        res, _ = self.apply(fake_cfg(verifier=None), cmd, {})
        self.assertEqual(res["error"], "attestation_unverifiable")

    def test_nda_self_authorization_rejected(self):  # H5
        cmd = {"id": "cmd-00000004", "kind": "nda.authorize", "requested_by": B,
               "params": {"authorized_by": B, "passkeyConfirmed": True,
                          "subject_digest": "ab12", "attestation": {"covers": "ab12", "for": B}}}
        res, _ = self.apply(fake_cfg(verifier=lambda a, **k: True), cmd, {})
        self.assertEqual(res["error"], "self_authorization")

    def test_nda_records_shared_to_edge_when_verified(self):
        events = []
        cfg = fake_cfg(verifier=lambda a, *, subject_digest, authorized_by:
                       a.get("covers") == subject_digest and a.get("for") == authorized_by)
        cfg.nostoi_writer = lambda **kw: events.append(kw) or {"digest": "d" * 64}
        cmd = {"id": "cmd-00000003", "kind": "nda.authorize", "requested_by": A,
               "params": {"authorized_by": B, "passkeyConfirmed": True,
                          "subject_digest": "ab12", "attestation": {"covers": "ab12", "for": B}}}
        res, _ = self.apply(cfg, cmd, {})
        self.assertEqual((res["ok"], res["outcome"]), (True, "authorized"))
        edges = [e for e in events if e["kind"] == "rebekah.nda.authorized"]
        self.assertEqual(len(edges), 1)
        body = edges[0]["body"]
        self.assertEqual((body["kind"], body["authorized_by"], body["subject"]),
                         ("shared_to", B, "ab12"))


if __name__ == "__main__":
    unittest.main()
