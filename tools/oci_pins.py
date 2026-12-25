"""Fetch only the four immutable OCI test inputs. Never execute while authenticated."""
import hashlib
import os
from pathlib import Path
from tempfile import TemporaryDirectory
import urllib.error
import urllib.request

INPUTS = [
    [
        "tabenius/pieces.ragbaz",
        "035fea0fdd50a49bf58179d2bacc6d1f491ac97d",
        "shared/oci-inspection.js",
        "237f815d2e7cbabb5762dbf3a0fd6db874d739ccf98cdaa87bde9fce3b2a9aab"
    ],
    [
        "tabenius/Mouseion",
        "42c5b2fd5c19bfed521d8605f817255c4f13ef92",
        "src/oci-inspection.mjs",
        "1490c0fd0ca994e8bcbeee3ec9de63a8c29ca2757852e464726182d4a1749f49"
    ],
    [
        "tabenius/artifacts",
        "1f8d7fdbc46f5f6993f14d876518e306812609e1",
        "artifact-builder/src/oci-layout.js",
        "d15797d6bfa4ae61a7e9551c8dcdf0deaf431d9d6e8cec7d826ac54b876e6372"
    ],
    [
        "tabenius/pieces.ragbaz",
        "035fea0fdd50a49bf58179d2bacc6d1f491ac97d",
        "shared/oci-layout-browser.js",
        "b09aa1bdfa7f7535b614c02e99e5a0af363122d3a21985f9f413962331adcfe7"
    ]
]

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def fetch_inputs(staging: Path):
    opener = urllib.request.build_opener(NoRedirect)
    for repo, ref, path, digest in INPUTS:
        token = os.environ.get("PUBLIC_TOKEN" if repo == "tabenius/artifacts" else "READ_TOKEN")
        if not token:
            raise SystemExit(f"Missing read-only access for {repo}")
        request = urllib.request.Request(
            f"https://api.github.com/repos/{repo}/contents/{path}?ref={ref}",
            headers={"Authorization": f"Bearer {token}", "Accept": "application/vnd.github.raw+json"},
        )
        try:
            with opener.open(request, timeout=30) as response:
                data = response.read(1024 * 1024 + 1)
        except urllib.error.HTTPError as error:
            raise SystemExit(f"{repo}: HTTP {error.code}. Check the pinned commit and Contents: read access.") from None
        if len(data) > 1024 * 1024 or hashlib.sha256(data).hexdigest() != digest:
            raise SystemExit(f"Unexpected bytes for {repo}/{path}")
        target = staging / repo.split("/")[1] / path
        target.parent.mkdir(parents=True, exist_ok=True)
        with target.open("xb") as output:
            output.write(data)


def main():
    destination = Path("consumers")
    if destination.exists():
        raise SystemExit("Expected a clean checkout without a consumers directory")
    # Keep incomplete inputs private and publish the verified set in one rename.
    with TemporaryDirectory(dir=".") as temporary:
        staging = Path(temporary) / "consumers"
        fetch_inputs(staging)
        staging.rename(destination)


if __name__ == "__main__":
    main()
