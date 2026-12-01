#!/usr/bin/env python3
"""Import a reviewed Dash Actions ZIP without fetching or executing its contents."""
import argparse
import hashlib
import io
import json
import os
from pathlib import Path
import re
import stat
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "nix/ui/operator-views"
SOURCE = "https://github.com/RAGBAZ/ragbaz-dash"
ASSET = "operator-views.js"
VERSION = "ragbaz-operator-views.v1"
MAX_ARCHIVE = 3 * 1024 * 1024
MAX_ASSET = 2 * 1024 * 1024


def digest(data):
    return hashlib.sha256(data).hexdigest()


def read_archive(path, commit, expected):
    if not re.fullmatch(r"[a-f0-9]{40}", commit) or not re.fullmatch(r"[a-f0-9]{64}", expected):
        raise ValueError("exact commit and archive SHA-256 required")
    with path.open("rb") as stream:
        raw = stream.read(MAX_ARCHIVE + 1)
    if len(raw) > MAX_ARCHIVE or digest(raw) != expected:
        raise ValueError("archive size or digest mismatch")
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        entries = archive.infolist()
        if sorted(e.filename for e in entries) != ["PROVENANCE.json", ASSET]:
            raise ValueError("expected exactly two named entries")
        for entry in entries:
            limit = 8192 if entry.filename == "PROVENANCE.json" else MAX_ASSET
            kind = stat.S_IFMT(entry.external_attr >> 16)
            if kind not in (0, stat.S_IFREG) or not 0 < entry.file_size <= limit:
                raise ValueError("invalid archive entry")
        payload = archive.read(ASSET)
        receipt_bytes = archive.read("PROVENANCE.json")
    receipt = json.loads(receipt_bytes)
    pin = {"schema": "rebekah.operator-views-pin.v1", "source": SOURCE,
           "commit": commit, "version": VERSION, "asset": ASSET}
    if (not isinstance(receipt, dict)
            or receipt.get("schema") != "rebekah.vendored-asset.v1"
            or any(receipt.get(k) != pin[k] for k in ("source", "commit", "version", "asset"))
            or type(receipt.get("bytes")) is not int
            or receipt["bytes"] != len(payload)
            or receipt.get("sha256") != digest(payload)):
        raise ValueError("receipt mismatch")
    return pin, receipt, payload


def install(path, commit, expected, dest=DEST):
    pin, receipt, payload = read_archive(path, commit, expected)
    if not stat.S_ISDIR(dest.lstat().st_mode):
        raise ValueError("destination must be a real trusted directory")
    files = [(ASSET, payload),
             ("PROVENANCE.json", (json.dumps(receipt, indent=2) + "\n").encode()),
             ("PIN.json", (json.dumps(pin, indent=2) + "\n").encode())]
    for name, _ in files:
        target = dest / name
        if not stat.S_ISREG(target.lstat().st_mode):
            raise ValueError("refusing nonregular destination")
    staged = []
    try:
        for name, data in files:
            with tempfile.NamedTemporaryFile(dir=dest, delete=False) as stream:
                temporary = Path(stream.name)
                staged.append((temporary, dest / name))
                stream.write(data)
                stream.flush()
                os.fchmod(stream.fileno(), 0o644)
                os.fsync(stream.fileno())
        # Pin last; a partial replacement fails the gateway integrity check.
        for temporary, target in staged:
            temporary.replace(target)
        fd = os.open(dest, os.O_RDONLY | os.O_DIRECTORY)
        try:
            os.fsync(fd)
        finally:
            os.close(fd)
    finally:
        for temporary, _ in staged:
            temporary.unlink(missing_ok=True)
    return receipt


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("--commit", required=True)
    parser.add_argument("--archive-sha256", required=True)
    args = parser.parse_args()
    receipt = install(args.archive, args.commit, args.archive_sha256)
    print("Imported reviewed bundle:", receipt["sha256"])
    print("Run the real host browser test before committing or deploying.")
