#!/usr/bin/env python3
import importlib.util
import json
import os
from pathlib import Path
import tempfile
import unittest
from datetime import datetime, timedelta, timezone

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("gateway", ROOT / "nix/gateway.py")
gw = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gw)

class CiSnapshotTests(unittest.TestCase):
    def report(self, offset=0):
        at = (datetime.now(timezone.utc) + timedelta(seconds=offset)).strftime("%Y-%m-%dT%H:%M:%SZ")
        commit = "a"*40
        obs = {"schema":"ragbaz.ci.run-observation/1","repository":{"forge":"github","owner":"tabenius","name":"artifacts"},"workflow":"ci.yml","commit":commit,"observed_at":at,"availability":"available","run":{"id":"1","status":"completed","conclusion":"passed","commit":"b"*40,"web_url":"secret"}}
        return {"schema":"ragbaz.ci.snapshot/1","started_at":at,"observed_at":at,"pairs":[{"repository":"tabenius/artifacts","workflow":"ci.yml","commit":commit,"observations":[obs]}]}
    def test_projection_and_freshness(self):
        self.assertEqual(gw.ci_snapshot("")["status"],"disabled")
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)/"ci-snapshot.json"
            for offset,status in [(0,"current"),(-400,"stale"),(100,"clock-skew")]:
                p.write_text(json.dumps(self.report(offset)))
                result=gw.ci_snapshot(tmp)
                self.assertEqual(result["status"],status)
                self.assertNotIn("secret",json.dumps(result))
                self.assertEqual(result["snapshot"]["pairs"][0]["observations"][0]["run"]["commit"],"b"*40)
    def test_fail_closed(self):
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)/"ci-snapshot.json"
            raw=self.report()
            raw["pairs"][0]["observations"][0]["commit"]="c"*40
            p.write_text(json.dumps(raw))
            self.assertEqual(gw.ci_snapshot(tmp)["status"],"unavailable")
            p.unlink()
            os.mkfifo(p)
            self.assertEqual(gw.ci_snapshot(tmp)["status"],"unavailable")
            p.unlink()
            p.symlink_to("/dev/null")
            self.assertEqual(gw.ci_snapshot(tmp)["status"],"unavailable")

if __name__=="__main__":
    unittest.main()
