import unittest

from governance_projection import standing, turn_status


class ProjectionTests(unittest.TestCase):
    def test_room(self):
        row = dict(kind="room", state="held", generation=3, deadline=20, expires=15)
        self.assertEqual(turn_status(row, now=14, previous=2), "held")
        for previous in (3, 4, True):
            self.assertEqual(turn_status(row, now=14, previous=previous), "stale")
        for change in (dict(deadline=14), dict(expires=14)):
            self.assertEqual(turn_status(row | change, now=14), "expired")
        for state in ("released", "revoked"):
            self.assertEqual(turn_status(row | dict(state=state), now=14), state)
        del row["expires"]
        self.assertEqual(turn_status(row, now=14), "stale")
        self.assertEqual(turn_status(row | dict(kind="claim"), now=14), "held")

    def test_depth_limit_includes_cached_subtree(self):
        proof = dict(commit="abc", observed_at=90, clean=True, live=True)
        nodes = {"leaf": dict(children=[], required=["ci"], commit="abc", evidence={"ci": proof}),
                 "shared": dict(children=["leaf"], required=[])}
        for index in range(63):
            child = str(index + 1) if index < 62 else "shared"
            nodes[str(index)] = dict(children=[child], required=[])
        for children in (["shared", "0"], ["0", "shared"]):
            nodes["root"] = dict(children=children, required=[])
            self.assertEqual(standing(nodes, "root", now=100, max_age=10), "stale")
        nodes["root"]["children"] = ["shared", "1"]
        self.assertEqual(standing(nodes, "root", now=100, max_age=10), "fresh")

    def test_shared_descendant(self):
        proof = dict(commit="abc", observed_at=90, clean=True, live=True)
        leaf = dict(children=[], required=["ci"], commit="abc", evidence={"ci": proof})
        nodes = {"root": dict(children=["a", "b"], required=[]),
                 "a": dict(children=["b"], required=[]), "b": leaf}

        def check():
            return standing(nodes, "root", now=100, max_age=10)

        self.assertEqual(check(), "fresh")
        for change in (dict(observed_at=89), dict(observed_at=101), dict(live=False),
                       dict(commit="other"), dict(clean=False), dict(observed_at=True)):
            leaf["evidence"]["ci"] = proof | change
            self.assertEqual(check(), "stale")
        leaf["evidence"]["ci"] = proof
        for child in ("missing", "root", "b", None):
            leaf["children"] = [child]
            self.assertEqual(check(), "stale")
        nodes["root"]["evidence"] = {"ci": proof}
        for invalid in ({}, dict(required=[], children=[]), leaf | dict(children=[], evidence={})):
            nodes["b"] = invalid
            self.assertEqual(check(), "stale")


if __name__ == "__main__":
    unittest.main()
