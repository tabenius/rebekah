#!/usr/bin/env python3
"""RB-3: v1_evidence computes evidence standing UP from descendants.

A change set is proven only when its own and every bound task's required
evidence is present and current. A missing or malformed descendant count is
`unknown` and lowers the standing to `incomplete` -- never fabricated to proven.
Read-only, bounded; authority stays with WeftMark.
"""
import importlib.util
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("gateway", ROOT / "nix/gateway.py")
gw = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gw)


def kanban(cards, plan_cards=None, links=None):
    return {"cards": cards, "plan_cards": plan_cards or [], "task_change_set_links": links or []}


CS = lambda cid, total, current: {  # noqa: E731
    "kind": "change_set", "id": cid, "evidence": {"total": total, "current": current}}
TASK = lambda tid, total, current: {  # noqa: E731
    "kind": "task", "id": tid, "evidence": {"total": total, "current": current}}
LINK = lambda tid, cid: {  # noqa: E731
    "task_id": tid, "change_set_id": cid, "claim_id": "c", "binding_state": "active"}


class EvidenceFreshnessTests(unittest.TestCase):
    def items(self, k):
        return {i["id"]: i for i in gw.v1_evidence(k)["items"]}

    def test_envelope(self):
        v = gw.v1_evidence(kanban([CS("chg-1", 2, 2)]))
        self.assertEqual(v["schema"], "rebekah.evidence.v1")
        self.assertEqual(v["source"], "rebekah-gateway")
        self.assertFalse(v["stale"])
        self.assertEqual(v["count"], len(v["items"]))
        self.assertRegex(v["observed_at"], r"^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$")

    def test_own_evidence_complete_is_proven(self):
        it = self.items(kanban([CS("chg-1", 3, 3)]))["chg-1"]
        self.assertEqual(it["standing"], "proven")
        self.assertEqual((it["required"], it["current"]), (3, 3))
        self.assertTrue(it["complete_evidence"])

    def test_own_evidence_partial_is_incomplete(self):
        self.assertEqual(self.items(kanban([CS("chg-1", 3, 2)]))["chg-1"]["standing"], "incomplete")

    def test_no_evidence_anywhere_is_incomplete_not_proven(self):
        it = self.items(kanban([{"kind": "change_set", "id": "chg-1"}]))["chg-1"]
        self.assertEqual(it["standing"], "incomplete")
        self.assertFalse(it["complete_evidence"])

    def test_proof_is_computed_up_a_descendant_gap_lowers_standing(self):
        # Change set itself is complete, but a bound task is short -> incomplete.
        k = kanban([CS("chg-1", 2, 2)],
                   plan_cards=[TASK("t1", 2, 1)],
                   links=[LINK("t1", "chg-1")])
        it = self.items(k)["chg-1"]
        self.assertEqual(it["standing"], "incomplete")
        self.assertEqual((it["required"], it["current"], it["descendants"]), (4, 3, 1))

    def test_descendant_with_unknown_evidence_is_never_fabricated_proven(self):
        # A bound task carrying no evidence is unknown -> complete_evidence False.
        k = kanban([CS("chg-1", 2, 2)],
                   plan_cards=[{"kind": "task", "id": "t1"}],
                   links=[LINK("t1", "chg-1")])
        it = self.items(k)["chg-1"]
        self.assertEqual(it["standing"], "incomplete")
        self.assertFalse(it["complete_evidence"])

    def test_all_descendants_complete_is_proven(self):
        k = kanban([CS("chg-1", 1, 1)],
                   plan_cards=[TASK("t1", 2, 2)],
                   links=[LINK("t1", "chg-1")])
        it = self.items(k)["chg-1"]
        self.assertEqual(it["standing"], "proven")
        self.assertEqual((it["required"], it["current"]), (3, 3))

    def test_malformed_counts_are_unknown_not_coerced(self):
        for bad in ({"total": True, "current": True}, {"total": 2, "current": 3}, {"total": "2"}):
            k = kanban([{"kind": "change_set", "id": "chg-1", "evidence": bad}])
            self.assertEqual(self.items(k)["chg-1"]["standing"], "incomplete")

    def test_absent_kanban_is_stale(self):
        v = gw.v1_evidence(None)
        self.assertTrue(v["stale"])
        self.assertEqual(v["items"], [])

    def test_bounded(self):
        many = kanban([CS(f"chg-{i}", 1, 1) for i in range(300)])
        self.assertEqual(gw.v1_evidence(many)["count"], 200)

    def test_truncated_descendant_list_is_never_proven(self):  # P1 (@codex)
        # _change_set_tasks caps bound tasks at 20. A change set with 21 bound
        # tasks must not be reported proven from the visible 20 -- the unseen
        # descendant could be unproven, so any truncated rollup fails closed
        # even when every task we *can* see is complete.
        tasks = [TASK("t%02d" % i, 1, 1) for i in range(21)]
        links = [LINK("t%02d" % i, "chg-1") for i in range(21)]
        it = self.items(kanban([CS("chg-1", 1, 1)], plan_cards=tasks, links=links))["chg-1"]
        self.assertEqual(it["standing"], "incomplete")
        self.assertFalse(it["complete_evidence"])
        self.assertEqual(it["descendants"], 21)  # true count, not the capped 20

    def test_exactly_twenty_bound_tasks_is_not_truncation(self):
        # 20 is the cap, not truncation: a fully proven set stays proven.
        tasks = [TASK("t%02d" % i, 1, 1) for i in range(20)]
        links = [LINK("t%02d" % i, "chg-1") for i in range(20)]
        it = self.items(kanban([CS("chg-1", 1, 1)], plan_cards=tasks, links=links))["chg-1"]
        self.assertEqual(it["standing"], "proven")
        self.assertTrue(it["complete_evidence"])
        self.assertEqual(it["descendants"], 20)


if __name__ == '__main__':
    unittest.main()
