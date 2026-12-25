#!/usr/bin/env python3
"""The forge list (with tokens) reaches the gateway only as a Podman secret."""
import os
from pathlib import Path
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]


def launch(secrets):
    with tempfile.TemporaryDirectory() as directory:
        fake = Path(directory) / "podman"
        fake.write_text('#!/bin/sh\n[ "$1 $2" = "container exists" ] && exit 1\n'
                        'if [ "$1 $2" = "secret exists" ]; then case " $SECRETS " in *" $3 "*) exit 0;; esac; exit 1; fi\n'
                        'if [ "$1" = run ]; then printf "%s\\n" "$@"; fi\n')
        fake.chmod(0o755)
        return subprocess.run(["bash", str(ROOT / "deploy/podman/rebekah-run")], capture_output=True, text=True,
            env={**os.environ, "PATH": directory + ":" + os.environ["PATH"], "SECRETS": " ".join(secrets),
                 "REBEKAH_IMAGE": "sha256:fixture", "REBEKAH_WORKSPACE": str(ROOT),
                 "REBEKAH_ENV_FILE": directory + "/none"})


class ForgeSecretTests(unittest.TestCase):
    def test_forge_secret_is_passed_as_env_secret(self):
        result = launch(["rebekah-forge-repos"])
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("rebekah-forge-repos,type=env,target=REBEKAH_FORGE_REPOS", result.stdout)

    def test_absent_secret_adds_nothing(self):
        result = launch([])
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertNotIn("REBEKAH_FORGE_REPOS", result.stdout)


if __name__ == "__main__":
    unittest.main()
