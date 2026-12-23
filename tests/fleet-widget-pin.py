"""Check shared fleet widget source identity; not a signature or trust proof."""
import hashlib
import json
from pathlib import Path
import re
import unittest

class PinTests(unittest.TestCase):
    def test_exact_common_source(self):
        directory = Path(__file__).resolve().parents[1] / "nix/ui/fleet-widget"
        pin = json.loads((directory / "PIN.json").read_text())
        self.assertEqual(pin["repository"], "tabenius/ragbaz-common")
        self.assertRegex(pin["commit"], r"^[a-f0-9]{40}$")
        self.assertEqual(set(pin["files"]), {"LICENSE", "fleet-file-picker.js", "fleet-observations.js", "fleet-widget.css", "fleet-widget.js", "operator-theme.css"})
        for name, digest in pin["files"].items():
            data = (directory / name).read_bytes()
            self.assertEqual(hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest(), digest, name)

    def test_exact_v2_common_source(self):
        directory = Path(__file__).resolve().parents[1] / "nix/ui/fleet-v2"
        pin = json.loads((directory / "PIN.json").read_text())
        self.assertEqual(pin["repository"], "tabenius/ragbaz-common")
        self.assertRegex(pin["commit"], r"^[a-f0-9]{40}$")
        self.assertEqual(set(pin["files"]), {
            "LICENSE", "widgets/fleet-dashboard.js", "widgets/fleet-dashboard-widget.js",
            "widgets/fleet-observations.js", "widgets/fleet-widget.css",
            "content/oci-inspection.js", "content/evidence-inspector.js",
        })
        for name, digest in pin["files"].items():
            data = (directory / name).read_bytes()
            self.assertEqual(hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest(), digest, name)

if __name__ == "__main__":
    unittest.main()
