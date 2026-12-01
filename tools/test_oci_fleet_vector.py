"""Cross-language known-byte vector; no network or private checkout required."""
import hashlib
import json
import tempfile
import unittest
from pathlib import Path
from oci_inspect import inspect


class FleetVectorTests(unittest.TestCase):
    def test_artifacts_known_bytes(self):
        vector = json.loads((Path(__file__).parent / "fixtures/oci-layout.v1.json").read_text())
        self.assertEqual(vector["schema"], "ragbaz.oci-layout-vector/v1")
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for path, content in vector["files"].items():
                data = content.encode()
                if path.startswith("blobs/sha256/"):
                    self.assertEqual(hashlib.sha256(data).hexdigest(), path.split("/")[-1])
                target = root / path
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(data)
            report = inspect(root)
            artifacts = {a["digest"]: a for a in report["artifacts"]}
            primary = vector["primary"]["digest"]
            refs = sorted(x["digest"] for x in vector["referrers"])
            self.assertEqual(set(artifacts), {primary, *refs})
            self.assertEqual(artifacts[primary]["referrers"], refs)
            for ref in refs:
                self.assertEqual(artifacts[ref]["subjectStatus"], "verified-local-association")
                self.assertEqual(artifacts[ref]["subject"]["digest"], primary)
            for item in artifacts.values():
                self.assertEqual(item["publication"], "not-authorized")
                self.assertEqual(item["signature"], "not-verified")
            payload = next(path for path, data in vector["files"].items() if data == vector["inputs"]["zip"])
            (root / payload).write_bytes(b"x" * len(vector["inputs"]["zip"]))
            with self.assertRaises(ValueError):
                inspect(root)
