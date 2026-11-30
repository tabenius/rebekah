#!/usr/bin/env python3
"""Build a pinned operator bundle from a clean, authorized Dash checkout.
No GitHub credentials are read or copied here. No runtime network dependency.
"""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
import os

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "nix/ui/operator-views"

def run(args, cwd):
    subprocess.run(args, cwd=cwd, check=True)

def git(dash, *args):
    return subprocess.check_output(["git", "-C", str(dash), *args], text=True).strip()

def install(dash):
    pin = json.loads((DEST / "PIN.json").read_text())
    if git(dash, "rev-parse", "HEAD") != pin["commit"]:
        raise SystemExit("Dash checkout must be at the exact pinned commit")
    if git(dash, "status", "--porcelain", "--untracked-files=normal"):
        raise SystemExit("Dash checkout must be clean; use a disposable worktree")
    run(["npm", "ci"], dash)
    run(["npm", "run", "build:operator-views"], dash)
    run(["node", "--test", "test/operator-agenda.test.mjs"], dash)
    env = dict(os.environ)
    env.setdefault("PLAYWRIGHT_MODULE", "playwright-core")
    subprocess.run(["node", "test/ui/operator-views.mjs"], cwd=dash, env=env, check=True)
    if git(dash, "rev-parse", "HEAD") != pin["commit"] or git(dash, "status", "--porcelain", "--untracked-files=normal"):
        raise SystemExit("Build changed the pinned checkout")
    out = dash / "dist-operator-views"
    if sorted(x.name for x in out.iterdir()) != [pin["asset"]]:
        raise SystemExit("Expected a single self-contained module")
    source = out / pin["asset"]
    if source.is_symlink() or not source.is_file() or not 0 < source.stat().st_size <= 2 * 1024 * 1024:
        raise SystemExit("Invalid operator bundle")
    payload = source.read_bytes()
    receipt = {**pin, "schema":"rebekah.vendored-asset.v1",
        "sha256":hashlib.sha256(payload).hexdigest(), "bytes":len(payload),
        "build":"npm ci && npm run build:operator-views",
        "validation":"operator-agenda Node tests and operator-views Chromium fixture passed"}
    # Stage in the same directory; if the process is interrupted between
    # replacements, the gateway refuses to advertise mismatched bytes.
    for name, data in [(pin["asset"],payload),("PROVENANCE.json",(json.dumps(receipt,indent=2)+"\n").encode())]:
        with tempfile.NamedTemporaryFile(dir=DEST, delete=False) as tmp:
            tmp.write(data)
            temporary = Path(tmp.name)
        try:
            temporary.chmod(0o644)
            temporary.replace(DEST / name)
        finally:
            temporary.unlink(missing_ok=True)
    print("Vendored pinned operator bundle:", receipt["sha256"])

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dash",type=Path,required=True,help="clean checkout at PIN.json commit")
    install(parser.parse_args().dash.resolve())
