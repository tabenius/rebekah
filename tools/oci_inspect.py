#!/usr/bin/env python3
"""Bounded, read-only OCI image-layout inspector. Integrity is not trust."""
import hashlib
import json
import os
import stat
import re
from pathlib import Path

DIGEST = re.compile(r"^sha256:[0-9a-f]{64}$")
MAX_INDEX = 1024 * 1024
MAX_MANIFEST = 4 * 1024 * 1024
MAX_BLOB = 128 * 1024 * 1024
MAX_DESCRIPTORS = 256
MAX_TOTAL = 256 * 1024 * 1024
MANIFEST_TYPE = "application/vnd.oci.image.manifest.v1+json"
CONFIG_TYPES = ("application/vnd.oci.empty.v1+json", "application/vnd.oci.image.config.v1+json")

def _read_regular(path, limit, expected=None):
    """Bound regular-file reads; no FIFO/device reads or final-component symlinks.
    The layout must be staged in a trusted, non-concurrently-mutated directory.
    """
    if path.is_symlink() or not path.is_file():
        raise ValueError("missing or unsafe OCI file")
    flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0)
    with os.fdopen(os.open(path, flags), "rb") as stream:
        info = os.fstat(stream.fileno())
        if not stat.S_ISREG(info.st_mode) or info.st_size > limit:
            raise ValueError("unsafe or oversized OCI file")
        if expected is not None and info.st_size != expected:
            raise ValueError("OCI blob size mismatch")
        data = stream.read(info.st_size + 1)
    if len(data) != info.st_size:
        raise ValueError("OCI file changed during read")
    return data

def _object(data, label):
    try:
        value = json.loads(data)
    except (ValueError, UnicodeDecodeError) as exc:
        raise ValueError(f"invalid {label} JSON") from exc
    if not isinstance(value, dict):
        raise ValueError(f"invalid {label} object")
    return value

def _read(root, descriptor, limit, budget):
    if not isinstance(descriptor, dict):
        raise ValueError("invalid OCI descriptor")
    digest, size = descriptor.get("digest"), descriptor.get("size")
    if not isinstance(digest, str) or not DIGEST.fullmatch(digest):
        raise ValueError("unsupported OCI digest")
    if not isinstance(descriptor.get("mediaType"), str) or not descriptor["mediaType"]:
        raise ValueError("invalid OCI descriptor media type")
    if type(size) is not int or not 0 <= size <= limit:
        raise ValueError("invalid OCI blob size")
    path = root / "blobs" / "sha256" / digest[7:]
    if (root / "blobs").is_symlink() or (root / "blobs" / "sha256").is_symlink() or path.is_symlink() or not path.is_file():
        raise ValueError("missing or unsafe OCI blob")
    # Account for actual verification work, including repeated references.
    if size > budget[0]:
        raise ValueError("OCI aggregate verification byte budget exceeded")
    budget[0] -= size
    data = _read_regular(path, limit, size)
    if len(data) != size or hashlib.sha256(data).hexdigest() != digest[7:]:
        raise ValueError("OCI blob digest mismatch")
    return data

def inspect(root):
    root = Path(root)
    if root.is_symlink() or not root.is_dir():
        raise ValueError("unsafe OCI layout root")
    layout_path = root / "oci-layout"
    index_path = root / "index.json"
    if layout_path.is_symlink() or index_path.is_symlink():
        raise ValueError("unsafe OCI layout path")
    layout_bytes = _read_regular(layout_path, 4096)
    index_bytes = _read_regular(index_path, MAX_INDEX)
    budget = [MAX_TOTAL - len(layout_bytes) - len(index_bytes)]
    if _object(layout_bytes, "layout").get("imageLayoutVersion") != "1.0.0":
        raise ValueError("unsupported OCI layout")
    index = _object(index_bytes, "index")
    manifests = index.get("manifests")
    if index.get("schemaVersion") != 2 or index.get("mediaType") not in (None, "application/vnd.oci.image.index.v1+json") or not isinstance(manifests, list) or not 1 <= len(manifests) <= MAX_DESCRIPTORS:
        raise ValueError("invalid OCI index")
    artifacts = []
    manifest_by_digest = {}
    for descriptor in manifests:
        if not isinstance(descriptor, dict) or descriptor.get("mediaType") != MANIFEST_TYPE:
            raise ValueError("unsupported OCI manifest media type")
        manifest = _object(_read(root, descriptor, MAX_MANIFEST, budget), "manifest")
        artifact_type = manifest.get("artifactType")
        if (manifest.get("schemaVersion") != 2 or manifest.get("mediaType") not in (None, MANIFEST_TYPE)
                or (artifact_type is not None and (not isinstance(artifact_type, str) or len(artifact_type) > 512))
                or not isinstance(manifest.get("layers"), list) or len(manifest["layers"]) > MAX_DESCRIPTORS):
            raise ValueError("invalid OCI manifest")
        config = manifest.get("config")
        if not isinstance(config, dict) or config.get("mediaType") not in CONFIG_TYPES:
            raise ValueError("unsupported OCI configuration media type")
        _read(root, config, MAX_BLOB, budget)
        for layer in manifest["layers"]:
            _read(root, layer, MAX_BLOB, budget)
        subject = manifest.get("subject")
        if subject is not None:
            if not isinstance(subject, dict) or not DIGEST.fullmatch(str(subject.get("digest", ""))) or type(subject.get("size")) is not int or not 0 <= subject["size"] <= MAX_BLOB or not isinstance(subject.get("mediaType"), str) or not subject["mediaType"]:
                raise ValueError("invalid OCI subject descriptor")
        if descriptor["digest"] in manifest_by_digest:
            raise ValueError("duplicate OCI manifest digest")
        manifest_by_digest[descriptor["digest"]] = descriptor
        artifacts.append({
            "digest": descriptor["digest"],
            "artifactType": manifest.get("artifactType"),
            "subject": manifest.get("subject"),
            "layers": [{"digest": x["digest"], "mediaType": x.get("mediaType"), "size": x["size"]} for x in manifest["layers"]],
            "integrity": "verified",
            "signature": "not-verified",
            "identity": "not-verified",
            "trust": "not-assessed",
            "publication": "not-authorized",
        })
    for artifact in artifacts:
        subject = artifact["subject"]
        if subject is None:
            artifact["subjectStatus"] = "none"
        elif subject["digest"] not in manifest_by_digest:
            artifact["subjectStatus"] = "unresolved"
        else:
            target = manifest_by_digest[subject["digest"]]
            if subject["size"] != target["size"] or subject.get("mediaType") != target.get("mediaType"):
                raise ValueError("OCI subject descriptor mismatch")
            artifact["subjectStatus"] = "verified-local-association"
    # Referrers are reverse subject links among verified local manifests.
    # Traversal is bounded by MAX_DESCRIPTORS; cycles are reported, not followed.
    by_digest = {artifact["digest"]: artifact for artifact in artifacts}
    for artifact in artifacts:
        artifact["referrers"] = []
    for artifact in artifacts:
        if artifact["subjectStatus"] == "verified-local-association":
            by_digest[artifact["subject"]["digest"]]["referrers"].append(artifact["digest"])
    for artifact in artifacts:
        artifact["referrers"].sort()
    # Detect cycles in the local subject graph. Cyclic metadata is rejected:
    # it cannot be treated as a coherent provenance hierarchy.
    for artifact in artifacts:
        visited = set()
        current = artifact
        while current["subjectStatus"] == "verified-local-association":
            digest = current["digest"]
            if digest in visited:
                raise ValueError("cyclic OCI subject graph")
            visited.add(digest)
            current = by_digest[current["subject"]["digest"]]
    return {"schemaVersion": "ragbaz.oci-inspection/v1", "artifacts": artifacts}

if __name__ == "__main__":
    import argparse
    import sys
    parser = argparse.ArgumentParser(description="Inspect an offline OCI image layout without publishing or executing artifacts")
    parser.add_argument("layout", help="local OCI image-layout directory")
    args = parser.parse_args()
    try:
        print(json.dumps(inspect(args.layout), indent=2, sort_keys=True))
    except (OSError, ValueError, KeyError, TypeError) as exc:
        print(f"OCI inspection refused: {exc}", file=sys.stderr)
        sys.exit(1)
