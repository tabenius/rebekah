#!/usr/bin/env python3
"""Published-binaries view: opt-in, bounded, provenance only as recorded."""
import copy
import os
import tempfile
import http.client
import importlib.util
import json
from pathlib import Path
import subprocess
import threading
import unittest
from unittest.mock import patch
from http.server import ThreadingHTTPServer

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("gateway", ROOT / "nix/gateway.py")
gw = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gw)

COMMIT = "90ba2b24d08cf961f804061639f55bd1d03c5529"
LISTING = {"snapshots": [
    {"id": "local/20261130T152437.452Z-1e607cea68e0", "created_at": "2026-11-30T15:24:37.452027630Z",
     "tools": [{"tool": "mneme", "version": "0.2.0", "sha256": "5b" * 32}]},
    {"id": "local/20261130T163045.172Z-1e607cea68e0", "created_at": "2026-11-30T16:30:45.172069000Z",
     "tools": [{"tool": "mneme", "version": "0.2.0", "sha256": "5b" * 32, "bytes": 14762888,
                "target": "x86_64-unknown-linux-gnu",
                "source": f"https://github.com/tabenius/mneme@{COMMIT}",
                "build_command": f"git checkout {COMMIT} && cargo build --release --locked -p ragbaz-mneme --bin mneme",
                "install_path": "~/.local/bin/mneme", "note": "declared rev 90ba2b2",
                "password": "must-not-export"}]},
]}


def runner(listing=None, returncode=0, raises=None):
    def run(argv, **kwargs):
        if raises:
            raise raises
        assert argv[1:4] == ["binaries", "list", "--json"], argv
        return subprocess.CompletedProcess(argv, returncode, json.dumps(LISTING if listing is None else listing), "")
    return run


class BinariesViewTests(unittest.TestCase):
    def setUp(self):
        self.cfg = gw.Config({"REBEKAH_BINARIES": "enabled", "REBEKAH_RBQ": "/usr/local/bin/rbq",
                              "REBEKAH_GATEWAY_TOKEN": "test-token", "REBEKAH_AUTH_PASSWORD": "0"})

    def test_newest_first_with_parsed_commit_and_only_known_fields(self):
        view = gw.v1_binaries(self.cfg, run=runner())
        self.assertEqual(view["schema"], "rebekah.binaries.v1")
        self.assertEqual(view["status"], "ready")
        self.assertTrue(view["read_only"])
        newest, oldest = view["items"]
        self.assertEqual(newest["source_commit"], COMMIT)
        self.assertEqual(newest["install_path"], "~/.local/bin/mneme")
        self.assertNotIn("password", newest)
        # Pre-provenance snapshots are shown as such, not given a guessed commit.
        self.assertIsNone(oldest["source"])
        self.assertIsNone(oldest["source_commit"])

    def test_commit_only_from_full_hash_suffix(self):
        listing = copy.deepcopy(LISTING)
        listing["snapshots"][1]["tools"][0]["source"] = "https://github.com/tabenius/mneme@90ba2b2"
        self.assertIsNone(gw.v1_binaries(self.cfg, run=runner(listing))["items"][0]["source_commit"])

    def test_invalid_input_fails_closed(self):
        for mutate in [lambda d: d["snapshots"][0]["tools"][0].update(sha256="nothex"),
                       lambda d: d["snapshots"][0].update(created_at="yesterday"),
                       lambda d: d["snapshots"][1]["tools"][0].update(note="x" * 501),
                       lambda d: d["snapshots"][0].update(tools="not-a-list"),
                       lambda d: d.update(snapshots=d["snapshots"] * 501)]:
            listing = copy.deepcopy(LISTING); mutate(listing)
            view = gw.v1_binaries(self.cfg, run=runner(listing))
            self.assertEqual((view["status"], view["items"]), ("unavailable", []))
        for run in [runner(returncode=1), runner(raises=FileNotFoundError()),
                    runner(raises=subprocess.TimeoutExpired("rbq", 15))]:
            self.assertEqual(gw.v1_binaries(self.cfg, run=run)["status"], "unavailable")

    def test_storage_root_is_passed_only_when_configured(self):
        seen = []
        def run(argv, **kwargs):
            seen.append(argv)
            return runner()(argv, **kwargs)
        gw.v1_binaries(self.cfg, run=run)
        self.assertNotIn("--storage-root", seen[-1])
        cfg = gw.Config({"REBEKAH_BINARIES": "enabled", "REBEKAH_RBQ_STORAGE_ROOT": "/run/rbq-binaries"})
        gw.v1_binaries(cfg, run=run)
        self.assertEqual(seen[-1][-2:], ["--storage-root", "/run/rbq-binaries"])
        bad = gw.Config({"REBEKAH_BINARIES": "enabled", "REBEKAH_RBQ_STORAGE_ROOT": "relative"})
        self.assertTrue(any("REBEKAH_RBQ_STORAGE_ROOT" in p for p in bad.validate()))

    def launch(self, binaries_dir):
        with tempfile.TemporaryDirectory() as directory:
            fake = Path(directory) / "podman"
            fake.write_text('#!/bin/sh\n[ "$1 $2" = "container exists" ] && exit 1\nif [ "$1" = run ]; then printf "%s\\n" "$@"; fi\n')
            fake.chmod(0o755)
            return subprocess.run(["bash", str(ROOT / "deploy/podman/rebekah-run")], capture_output=True, text=True,
                env={**os.environ, "PATH": directory + ":" + os.environ["PATH"], "REBEKAH_IMAGE": "sha256:fixture",
                     "REBEKAH_WORKSPACE": str(ROOT), "REBEKAH_ENV_FILE": directory + "/none",
                     "REBEKAH_BINARIES_HOST_DIR": binaries_dir})

    def test_launcher_mounts_only_the_binaries_layer_read_only(self):
        with tempfile.TemporaryDirectory() as home:
            layer = Path(home) / "objects" / "binaries"; layer.mkdir(parents=True)
            result = self.launch(str(layer))
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertIn(f"type=bind,src={layer},dst=/run/rbq-binaries/binaries,ro", result.stdout)
            self.assertIn("REBEKAH_RBQ_STORAGE_ROOT=/run/rbq-binaries", result.stdout)
            # The rbq home or object root is refused: other layers must stay on the host.
            for wrong in (str(Path(home) / "objects"), home, "relative/binaries", str(layer) + ",x"):
                self.assertNotEqual(self.launch(wrong).returncode, 0, wrong)

    def test_disabled_by_default_and_not_pushed_unless_enabled(self):
        cfg = gw.Config({"REBEKAH_AUTH_PASSWORD": "0"})
        self.assertEqual(gw.v1_binaries(cfg)["status"], "disabled")
        self.assertNotIn("binaries", gw.DashPusher(cfg, gw.Authenticator(cfg)).views())
        with patch.object(gw, "v1_binaries", return_value={"schema": "rebekah.binaries.v1", "items": []}):
            self.assertIn("binaries", gw.DashPusher(self.cfg, gw.Authenticator(self.cfg)).views())

    def test_auth_and_read_only_http(self):
        server = ThreadingHTTPServer(("127.0.0.1", 0), gw.make_handler(self.cfg, gw.Authenticator(self.cfg)))
        thread = threading.Thread(target=server.serve_forever); thread.start()
        try:
            with patch.object(gw, "v1_binaries", return_value={"schema": "rebekah.binaries.v1", "items": []}):
                for token, method, expected in [(None, "GET", 401), ("test-token", "GET", 200),
                                                ("test-token", "POST", 405), ("test-token", "DELETE", 405)]:
                    conn = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=5)
                    conn.request(method, "/api/v1/binaries", headers={"Authorization": "Bearer " + token} if token else {})
                    response = conn.getresponse(); self.assertEqual(response.status, expected); response.read(); conn.close()
        finally:
            server.shutdown(); thread.join(5); server.server_close()


if __name__ == '__main__':
    unittest.main()
