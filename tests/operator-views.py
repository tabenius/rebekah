#!/usr/bin/env python3
"""Package integrity checks. No executable fixture or real credentials."""
import hashlib
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location("gateway",ROOT/"nix/gateway.py")
gw=importlib.util.module_from_spec(spec)
spec.loader.exec_module(gw)

class OperatorViewsTests(unittest.TestCase):
    def setUp(self):
        temp=tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root=Path(temp.name)
        self.directory=self.root/"operator-views"
        self.directory.mkdir()
        self.pin=json.loads((ROOT/"nix/ui/operator-views/PIN.json").read_text())
        self.write("PIN.json",self.pin)
        self.payload=b"synthetic bundle bytes, never executed"
        self.receipt={**self.pin,"schema":"rebekah.vendored-asset.v1","sha256":hashlib.sha256(self.payload).hexdigest()}

    def write(self,name,data):
        (self.directory/name).write_text(json.dumps(data))

    def test_absent_and_valid(self):
        self.assertFalse(gw.operator_views_available(str(self.root)))
        (self.directory/self.pin["asset"]).write_bytes(self.payload)
        self.assertFalse(gw.operator_views_available(str(self.root)))
        self.write("PROVENANCE.json",self.receipt)
        self.assertTrue(gw.operator_views_available(str(self.root)))

    def test_invalid_receipt_or_changed_bytes(self):
        (self.directory/self.pin["asset"]).write_bytes(self.payload)
        for key,value in [("commit","b"*40),("sha256","0"*64),("version","v9"),("asset","else.js")]:
            self.write("PROVENANCE.json",{**self.receipt,key:value})
            self.assertFalse(gw.operator_views_available(str(self.root)))
        self.write("PROVENANCE.json",self.receipt)
        (self.directory/self.pin["asset"]).write_bytes(b"changed")
        self.assertFalse(gw.operator_views_available(str(self.root)))

    def test_malformed_oversized_and_external_asset(self):
        self.write("PROVENANCE.json",self.receipt)
        asset=self.directory/self.pin["asset"]
        asset.write_bytes(b"x"*(2*1024*1024+1))
        self.assertFalse(gw.operator_views_available(str(self.root)))
        asset.unlink()
        with tempfile.NamedTemporaryFile() as f:
            f.write(self.payload); f.flush()
            asset.symlink_to(f.name)
            self.assertFalse(gw.operator_views_available(str(self.root)))
        self.write("PIN.json",[])
        self.assertFalse(gw.operator_views_available(str(self.root)))

if __name__=="__main__":
    unittest.main()
