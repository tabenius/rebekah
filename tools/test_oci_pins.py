"""Exercise the OCI input fetcher without network access or real credentials."""
import hashlib
import io
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
from urllib.error import HTTPError

import oci_pins


class PinnedInputsTest(unittest.TestCase):
    def setUp(self):
        workspace = tempfile.TemporaryDirectory()
        self.addCleanup(workspace.cleanup)
        self.addCleanup(os.chdir, Path.cwd())
        os.chdir(workspace.name)
        digest = hashlib.sha256(b"fixture").hexdigest()
        inputs = [
            ("tabenius/example", "a" * 40, "src/input.js", digest),
            ("tabenius/artifacts", "b" * 40, "src/layout.js", digest),
        ]
        self.enterContext(patch.object(oci_pins, "INPUTS", inputs))
        self.enterContext(patch.dict(os.environ, {
            "READ_TOKEN": "private-fixture", "PUBLIC_TOKEN": "public-fixture",
        }, clear=True))
        self.opener = self.enterContext(patch("urllib.request.build_opener")).return_value

    def test_partial_failure_then_clean_retry(self):
        failures = [
            HTTPError("https://example.invalid", 401, "unauthorized", {}, None),
            io.BytesIO(b"corrupt"),
        ]
        for failure in failures:
            with self.subTest(failure=type(failure).__name__):
                self.opener.open.side_effect = [io.BytesIO(b"fixture"), failure]
                with self.assertRaises(SystemExit):
                    oci_pins.main()
                self.assertEqual(list(Path.cwd().iterdir()), [])

        self.opener.open.side_effect = [io.BytesIO(b"fixture"), io.BytesIO(b"fixture")]
        oci_pins.main()
        for path in ("example/src/input.js", "artifacts/src/layout.js"):
            self.assertEqual((Path("consumers") / path).read_bytes(), b"fixture")
        requests = [call.args[0] for call in self.opener.open.call_args_list[-2:]]
        self.assertEqual(requests[0].get_header("Authorization"), "Bearer private-fixture")
        self.assertEqual(requests[1].get_header("Authorization"), "Bearer public-fixture")

    def test_missing_private_access_stops_before_fetch(self):
        del os.environ["READ_TOKEN"]
        with self.assertRaisesRegex(SystemExit, "Missing read-only access"):
            oci_pins.main()
        self.opener.open.assert_not_called()
        self.assertFalse(Path("consumers").exists())

    def test_existing_directory_is_preserved(self):
        existing = Path("consumers/keep")
        existing.parent.mkdir()
        existing.write_bytes(b"existing")
        with self.assertRaisesRegex(SystemExit, "clean checkout"):
            oci_pins.main()
        self.opener.open.assert_not_called()
        self.assertEqual(existing.read_bytes(), b"existing")
