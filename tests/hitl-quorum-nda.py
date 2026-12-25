#!/usr/bin/env python3
"""RB-3 write-path: quorum and the NDA attestation gate in apply_command.

Invariant 11 holds throughout: decisions come only through the gateway, never
self-approved, applied once, never past deadline. Quorum counts DISTINCT
passkey-confirmed approvers bound to the hold's current (revision, subject,
policy); the NDA gate is fail-closed. Pure logic is tested directly; the gating
is tested against a fake Ephor via a monkeypatched internal_json.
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


def seat(actor, revision="r1", passkey=True, **kw):
    return dict({"actor": actor, "revision": revision, "passkeyConfirmed": passkey}, **kw)


def fake_cfg(verifier=None):
    cfg = types.SimpleNamespace()
    cfg.ephor_oversight_token = "tok"
    cfg.weftmark_write_token = "wtok"
    cfg.mcp_gates = set()
    cfg.nda_attestation_verifier = verifier
    cfg.nostoi_writer = lambda **kw: {"digest": "d" * 64}
    return cfg


class QuorumPureTests(unittest.TestCase):
    def test_default_quorum_is_one_without_policy(self):
        self.assertEqual(gw._hold_quorum({}), 1)
        self.assertEqual(gw._hold_quorum({"policy": {}}), 1)
        self.assertEqual(gw._hold_quorum({"policy": {"quorum": 3}}), 3)

    def test_quorum_rejects_bool_and_below_one_and_bounds(self):
        self.assertEqual(gw._hold_quorum({"policy": {"quorum": True}}), 1)
        self.assertEqual(gw._hold_quorum({"policy": {"quorum": 0}}), 1)
        self.assertEqual(gw._hold_quorum({"policy": {"quorum": 9999}}), 64)

    def test_distinct_passkey_confirmed_seats_count(self):
        held = {"revision": "r1", "approvals": [seat(A), seat(B)]}
        self.assertEqual(gw.count_quorum_seats(held, final_actor=C, final_passkey=True),
                         {A, B, C})

    def test_same_actor_cannot_fill_two_seats(self):
        held = {"revision": "r1", "approvals": [seat(A), seat(A)]}
        self.assertEqual(gw.count_quorum_seats(held, final_actor=A, final_passkey=True), {A})

    def test_originator_is_never_a_seat(self):
        held = {"revision": "r1", "requested_by": ORIG, "approvals": [seat(ORIG), seat(A)]}
        self.assertEqual(gw.count_quorum_seats(held, final_actor=ORIG, final_passkey=True), {A})

    def test_seat_without_passkey_drops(self):
        held = {"revision": "r1", "approvals": [seat(A, passkey=False)]}
        self.assertEqual(gw.count_quorum_seats(held, final_actor=B, final_passkey=False), set())

    def test_revoked_seat_drops(self):
        held = {"revision": "r1", "approvals": [seat(A, revoked=True), seat(B)]}
        self.assertEqual(gw.count_quorum_seats(held, final_actor=C, final_passkey=True), {B, C})

    def test_revision_changed_between_seats_drops_earlier_seats(self):
        # @codex fixture: two prior seats on r1; the decision is now on r2, so the
        # r1 seats no longer count and quorum must re-form on r2.
        held = {"revision": "r2", "policy": {"quorum": 3},
                "approvals": [seat(A, revision="r1"), seat(B, revision="r1")]}
        self.assertEqual(gw.count_quorum_seats(held, final_actor=C, final_passkey=True), {C})

    def test_wrong_policy_version_or_subject_drops(self):
        held = {"revision": "r1", "subject": "s1", "policy": {"version": "p2"},
                "approvals": [seat(A, subject="sX"), seat(B, policy_version="p1")]}
        self.assertEqual(gw.count_quorum_seats(held, final_actor=C, final_passkey=True), {C})


class NdaGatePureTests(unittest.TestCase):
    OK = {"authorized_by": A, "passkeyConfirmed": True,
          "subject_digest": "ab12", "attestation": {"sig": "x"}}

    def test_fail_closed_without_verifier(self):
        ok, reason, *_ = gw.evaluate_nda_gate(self.OK, verifier=None)
        self.assertEqual((ok, reason), (False, "attestation_unverifiable"))

    def test_requires_authorizer_passkey_digest_and_attestation(self):
        for patch, reason in [
            ({"authorized_by": "nope"}, "bad_authorized_by"),
            ({"passkeyConfirmed": False}, "passkey_required"),
            ({"subject_digest": "NOTHEX"}, "bad_subject_digest"),
            ({"attestation": None}, "attestation_required"),
        ]:
            params = dict(self.OK, **patch)
            ok, got, *_ = gw.evaluate_nda_gate(params, verifier=lambda a: True)
            self.assertEqual((ok, got), (False, reason), patch)

    def test_verifier_false_or_raising_denies(self):
        self.assertFalse(gw.evaluate_nda_gate(self.OK, verifier=lambda a: False)[0])

        def boom(a):
            raise RuntimeError("bad signer")
        ok, reason, *_ = gw.evaluate_nda_gate(self.OK, verifier=boom)
        self.assertEqual((ok, reason), (False, "attestation_error"))

    def test_verified_attestation_authorizes(self):
        ok, reason, who, subj = gw.evaluate_nda_gate(self.OK, verifier=lambda a: True)
        self.assertEqual((ok, reason, who, subj), (True, "ok", A, "ab12"))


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
                holds["h1"]["status"] = "approved"  # a real decision flips it
                return (200, {"action": {"status": "approved"}})
            return (200, {"action": {"status": "ok"}})

        orig = gw.internal_json
        gw.internal_json = fake_internal_json
        try:
            return gw.apply_command(cfg, command), calls
        finally:
            gw.internal_json = orig

    def decide(self, rid="h1", actor=A, passkey=None):
        params = {"request_id": rid, "decision": "approved", "rationale": "ok"}
        if passkey is not None:
            params["passkeyConfirmed"] = passkey
        return {"id": "cmd-00000001", "kind": "oversight.decide",
                "requested_by": actor, "params": params}

    def test_single_approval_unchanged_without_quorum_policy(self):
        holds = {"h1": hold()}
        res, calls = self.apply(fake_cfg(), self.decide(), holds)
        self.assertTrue(res["ok"], res)
        self.assertTrue(any(p == "/oversight/decide" for _, _, p, _ in calls))

    def test_quorum_not_met_does_not_reach_ephor(self):
        holds = {"h1": hold(revision="r1", policy={"quorum": 3}, approvals=[seat(B)])}
        res, calls = self.apply(fake_cfg(), self.decide(actor=A, passkey=True), holds)
        self.assertEqual(res["error"], "quorum_not_met")
        self.assertEqual(res["outcome"], "quorum_2_of_3")
        self.assertFalse(any(p == "/oversight/decide" for _, _, p, _ in calls))

    def test_quorum_met_applies(self):
        holds = {"h1": hold(revision="r1", policy={"quorum": 3},
                            approvals=[seat(B), seat(C)])}
        res, calls = self.apply(fake_cfg(), self.decide(actor=A, passkey=True), holds)
        self.assertTrue(res["ok"], res)
        self.assertTrue(any(p == "/oversight/decide" for _, _, p, _ in calls))

    def test_two_racing_finals_only_one_applies(self):
        holds = {"h1": hold(revision="r1", policy={"quorum": 2}, approvals=[seat(B)])}
        first, _ = self.apply(fake_cfg(), self.decide(actor=A, passkey=True), holds)
        self.assertTrue(first["ok"])
        # The hold is no longer pending; the second final is refused, not applied.
        second, calls = self.apply(fake_cfg(), self.decide(actor=C, passkey=True), holds)
        self.assertEqual(second["error"], "not_pending")
        self.assertFalse(any(p == "/oversight/decide" for _, _, p, _ in calls))

    def test_nda_authorize_fail_closed_without_verifier(self):
        cmd = {"id": "cmd-00000002", "kind": "nda.authorize", "requested_by": A,
               "params": {"authorized_by": B, "passkeyConfirmed": True,
                          "subject_digest": "ab12", "attestation": {"sig": "x"}}}
        res, _ = self.apply(fake_cfg(verifier=None), cmd, {})
        self.assertEqual(res["error"], "attestation_unverifiable")

    def test_nda_authorize_records_shared_to_edge_when_verified(self):
        events = []
        cfg = fake_cfg(verifier=lambda a: True)
        cfg.nostoi_writer = lambda **kw: events.append(kw) or {"digest": "d" * 64}
        cmd = {"id": "cmd-00000003", "kind": "nda.authorize", "requested_by": A,
               "params": {"authorized_by": B, "passkeyConfirmed": True,
                          "subject_digest": "ab12", "attestation": {"sig": "x"}}}
        res, _ = self.apply(cfg, cmd, {})
        self.assertTrue(res["ok"], res)
        self.assertEqual(res["outcome"], "authorized")
        edges = [e for e in events if e["kind"] == "rebekah.nda.authorized"]
        self.assertEqual(len(edges), 1)
        body = edges[0]["body"]
        self.assertEqual((body["kind"], body["authorized_by"]), ("shared_to", B))
        # The confidential bytes never appear; only the subject digest.
        self.assertEqual(body["subject"], "ab12")


if __name__ == "__main__":
    unittest.main()
