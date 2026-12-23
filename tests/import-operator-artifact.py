#!/usr/bin/env python3
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
import zipfile

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("importer", ROOT / "tools/import-operator-artifact.py")
tool = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tool)


class ImportArtifact(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.dest = self.root / "operator-views"
        self.dest.mkdir()
        for name in ("PIN.json", "PROVENANCE.json", tool.ASSET):
            (self.dest / name).write_bytes(b"old")
        self.path = self.root / "artifact.zip"
        self.commit = "a" * 40
        self.payload = b"export const VERSION='fixture'"
        self.receipt = {"schema": "rebekah.vendored-asset.v1", "source": tool.SOURCE,
                        "version": tool.VERSION, "commit": self.commit, "asset": tool.ASSET,
                        "sha256": tool.digest(self.payload), "bytes": len(self.payload)}

    def archive(self, extra=None):
        with zipfile.ZipFile(self.path, "w") as archive:
            archive.writestr(tool.ASSET, self.payload)
            archive.writestr("PROVENANCE.json", json.dumps(self.receipt))
            if extra:
                archive.writestr(extra, "bad")
        return tool.digest(self.path.read_bytes())

    def test_exact_import(self):
        digest = self.archive()
        tool.install(self.path, self.commit, digest, self.dest)
        self.assertEqual((self.dest / tool.ASSET).read_bytes(), self.payload)
        self.assertEqual(json.loads((self.dest / "PIN.json").read_text())["commit"], self.commit)

    def test_bad_archive_and_receipt_leave_destination_intact(self):
        digest = self.archive()
        with self.assertRaises(ValueError):
            tool.install(self.path, self.commit, "0" * 64, self.dest)
        with self.assertRaises(ValueError):
            tool.install(self.path, "b" * 40, digest, self.dest)
        digest = self.archive("../unexpected")
        with self.assertRaises(ValueError):
            tool.install(self.path, self.commit, digest, self.dest)
        self.receipt["bytes"] = True
        digest = self.archive()
        with self.assertRaises(ValueError):
            tool.install(self.path, self.commit, digest, self.dest)
        self.assertEqual((self.dest / tool.ASSET).read_bytes(), b"old")

    def test_symlink_destination_refused(self):
        digest = self.archive()
        asset = self.dest / tool.ASSET
        asset.unlink()
        asset.symlink_to(self.path)
        with self.assertRaises(ValueError):
            tool.install(self.path, self.commit, digest, self.dest)
        self.assertEqual(tool.digest(self.path.read_bytes()), digest)


if __name__ == "__main__":
    unittest.main()
