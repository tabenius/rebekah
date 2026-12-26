#!/usr/bin/env python3
import importlib.util
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest
from datetime import datetime, timedelta, timezone

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("gateway", ROOT / "nix/gateway.py")
gw = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gw)


class Preservation(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.directory = self.root / "rbq-preservation"
        self.directory.mkdir()
        self.path = self.directory / "preservation.json"

    def report(self, offset=0):
        return {"schema": gw.PRESERVATION_SCHEMA,
                "observed_at": (datetime.now(timezone.utc) + timedelta(seconds=offset)).isoformat(),
                "layers": [{"layer": name, "state": "empty", "mirror_configured": True,
                            "stats": {key: 0 for key in gw.PRESERVATION_COUNTS}}
                           for name in gw.PRESERVATION_LAYERS]}

    def write(self, data):
        self.path.write_text(json.dumps(data))

    def test_explicit_opt_in_and_projection(self):
        auth = type("Auth", (), {"password_active": False})()
        self.assertNotIn("preservation", gw.v1_system(gw.Config({}), auth))
        raw = self.report(-1)
        raw["secret_path"] = "/private/secret"
        raw["layers"][0]["private"] = "secret"
        raw["layers"][0]["stats"]["path"] = "secret"
        self.write(raw)
        cfg = gw.Config({"REBEKAH_PRESERVATION_DIR": str(self.directory)})
        result = gw.v1_system(cfg, auth)["preservation"]
        self.assertEqual(result["status"], "current")
        self.assertEqual(len(result["layers"]), 6)
        self.assertNotIn("secret", json.dumps(result))
        self.assertEqual(result["layers"][0]["state"], "empty")

    def test_stale_skew_invalid_and_unavailable(self):
        for offset, state in [(-301, "stale"), (600, "clock-skew")]:
            self.write(self.report(offset))
            self.assertEqual(gw.preservation_snapshot(str(self.directory))["status"], state)
        for modify in [
            lambda r: r["layers"].pop(),
            lambda r: r["layers"].__setitem__(1, r["layers"][0]),
            lambda r: r["layers"][0]["stats"].__setitem__("stored_bytes", True),
            lambda r: r["layers"][0]["stats"].__setitem__("stored_bytes", 2**53),
            lambda r: r["layers"][0].__setitem__("state", "present"),
        ]:
            raw = self.report()
            modify(raw)
            self.write(raw)
            self.assertEqual(gw.preservation_snapshot(str(self.directory))["status"], "unavailable")
        raw = self.report()
        raw["layers"][0].update(state="unavailable", stats=None)
        self.write(raw)
        self.assertIsNone(gw.preservation_snapshot(str(self.directory))["layers"][0]["stats"])
        self.path.write_bytes(b"x" * 16385)
        self.assertEqual(gw.preservation_snapshot(str(self.directory))["status"], "unavailable")
        self.path.unlink()
        self.path.symlink_to("/dev/null")
        self.assertEqual(gw.preservation_snapshot(str(self.directory))["status"], "unavailable")
        self.path.unlink()
        os.mkfifo(self.path)
        self.assertEqual(gw.preservation_snapshot(str(self.directory))["status"], "unavailable")

    def test_launcher_mounts_only_report_directory_read_only(self):
        fake = self.root / "podman"
        fake.write_text('#!/bin/sh\n[ "$1 $2" = "container exists" ] && exit 1\nif [ "$1" = run ]; then printf "%s\\n" "$@"; fi\n')
        fake.chmod(0o755)
        env = {**os.environ, "PATH": str(self.root) + ":" + os.environ["PATH"],
               "REBEKAH_IMAGE": "sha256:test-fixture", "REBEKAH_WORKSPACE": str(ROOT),
               "REBEKAH_PRESERVATION_HOST_DIR": str(self.directory),
               "REBEKAH_ENV_FILE": str(self.root / "none")}
        result = subprocess.run(["bash", str(ROOT / "deploy/podman/rebekah-run")],
                                env=env, capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn(f"type=bind,src={self.directory},dst=/run/rbq-preservation,ro", result.stdout)
        self.assertIn("REBEKAH_PRESERVATION_DIR=/run/rbq-preservation", result.stdout)
        env["REBEKAH_PRESERVATION_HOST_DIR"] = str(self.root)
        result = subprocess.run(["bash", str(ROOT / "deploy/podman/rebekah-run")],
                                env=env, capture_output=True, text=True)
        self.assertNotEqual(result.returncode, 0)


if __name__ == "__main__":
    unittest.main()
