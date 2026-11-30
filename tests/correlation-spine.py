#!/usr/bin/env python3
"""Change Set <-> task (<-> Frog card) links come only from WeftMark's records."""
import importlib.util
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("gateway", ROOT / "nix/gateway.py")
gw = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gw)

KANBAN = {
    "cards": [{"kind": "change_set", "id": "chg-1", "title": "Pin publisher sources", "lane": "review"},
              {"kind": "change_set", "id": "chg-2", "title": "Unlinked work", "lane": "active"}],
    "plan_cards": [
        {"kind": "task", "id": "publish-binaries", "sources": [{"kind": "frog_snapshot", "label": "frog", "digest": "d"}]},
        {"kind": "task", "id": "native-only", "sources": [{"kind": "native", "label": "native-ledger", "digest": None}]},
    ],
    "task_change_set_links": [
        {"task_id": "publish-binaries", "change_set_id": "chg-1", "claim_id": "clm-1", "binding_state": "active"},
        {"task_id": "native-only", "change_set_id": "chg-1", "claim_id": "clm-2", "binding_state": "completed"},
        {"task_id": "publish-binaries", "change_set_id": "chg-1", "claim_id": "clm-3", "binding_state": "active"},
        {"task_id": "x" * 201, "change_set_id": "chg-1", "claim_id": "clm-4", "binding_state": "active"},
        "not-a-link",
    ],
}


class CorrelationSpineTests(unittest.TestCase):
    def items(self, kanban=KANBAN):
        return {item["id"]: item for item in gw.v1_changesets(kanban)["items"]}

    def test_links_carry_frog_flag_and_binding_state(self):
        self.assertEqual(self.items()["chg-1"]["tasks"], [
            {"id": "publish-binaries", "frog": True, "binding_state": "active"},
            {"id": "native-only", "frog": False, "binding_state": "completed"},
        ])

    def test_unlinked_change_set_has_empty_tasks_not_a_guess(self):
        self.assertEqual(self.items()["chg-2"]["tasks"], [])

    def test_older_weftmark_without_links_still_projects(self):
        legacy = {"cards": KANBAN["cards"]}
        self.assertEqual([i["tasks"] for i in self.items(legacy).values()], [[], []])

    def test_bounded_per_change_set(self):
        many = dict(KANBAN, task_change_set_links=[
            {"task_id": f"t{i}", "change_set_id": "chg-1", "claim_id": f"c{i}", "binding_state": "active"} for i in range(50)])
        self.assertEqual(len(self.items(many)["chg-1"]["tasks"]), 20)


if __name__ == '__main__':
    unittest.main()
