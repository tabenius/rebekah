#!/usr/bin/env python3
"""RB-1: v1_provenance surfaces provenance.edge.v1 edges WeftMark already implies.

Read-only projection, no new store: edges come only from WeftMark's own
change-set <- task links (the same records v1_changesets reads). A Frog-sourced
task yields a `promotes` edge (authority change set -> Frog observation, Q7
direction, anchored to the observation's subject digest); any other task yields
a `derived_from` edge. Nothing is written back to Frog, nothing is fabricated.
"""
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
        {"kind": "task", "id": "publish-binaries", "sources": [{"kind": "frog_snapshot", "label": "frog", "digest": "deadbeef"}]},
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


class ProvenanceEdgeTests(unittest.TestCase):
    def view(self, kanban=KANBAN):
        return gw.v1_provenance(kanban)

    def test_envelope(self):
        v = self.view()
        self.assertEqual(v["schema"], "rebekah.provenance.v1")
        self.assertEqual(v["source"], "rebekah-gateway")
        self.assertFalse(v["stale"])
        self.assertEqual(v["count"], len(v["edges"]))
        self.assertRegex(v["observed_at"], r"^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$")

    def test_frog_task_is_a_promotes_edge_authority_to_observation(self):
        edges = self.view()["edges"]
        promotes = [e for e in edges if e["kind"] == "promotes"]
        self.assertEqual(promotes, [{
            "schema": "provenance.edge.v1", "kind": "promotes",
            "from": "chg-1", "to": "publish-binaries", "subject": "deadbeef", "frog": True,
        }])

    def test_non_frog_task_is_a_derived_from_edge(self):
        edges = self.view()["edges"]
        derived = [e for e in edges if e["kind"] == "derived_from"]
        self.assertEqual(derived, [{
            "schema": "provenance.edge.v1", "kind": "derived_from",
            "from": "chg-1", "to": "native-only", "subject": None, "frog": False,
        }])

    def test_duplicate_link_yields_one_edge(self):
        tos = [e["to"] for e in self.view()["edges"]]
        self.assertEqual(tos.count("publish-binaries"), 1)

    def test_overlong_or_malformed_links_are_dropped_not_guessed(self):
        tos = [e["to"] for e in self.view()["edges"]]
        self.assertNotIn("x" * 201, tos)

    def test_unlinked_change_set_contributes_no_edge(self):
        froms = {e["from"] for e in self.view()["edges"]}
        self.assertNotIn("chg-2", froms)

    def test_malformed_frog_digest_yields_no_subject(self):
        k = {**KANBAN, "plan_cards": [
            {"kind": "task", "id": "publish-binaries",
             "sources": [{"kind": "frog_snapshot", "label": "frog", "digest": "NOT HEX"}]}]}
        promotes = [e for e in gw.v1_provenance(k)["edges"] if e["kind"] == "promotes"]
        self.assertEqual(promotes[0]["subject"], None)

    def test_legacy_weftmark_without_links_projects_no_edges_not_stale(self):
        v = self.view({"cards": KANBAN["cards"]})
        self.assertEqual(v["edges"], [])
        self.assertFalse(v["stale"])

    def test_absent_kanban_is_stale_never_fabricated(self):
        v = self.view(None)
        self.assertTrue(v["stale"])
        self.assertEqual(v["edges"], [])

    def test_bounded_per_change_set(self):
        many = dict(KANBAN, task_change_set_links=[
            {"task_id": f"t{i}", "change_set_id": "chg-1", "claim_id": f"c{i}", "binding_state": "active"}
            for i in range(50)])
        self.assertEqual(len([e for e in gw.v1_provenance(many)["edges"] if e["from"] == "chg-1"]), 20)


if __name__ == '__main__':
    unittest.main()
