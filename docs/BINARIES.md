# Published binaries view

Rebekah can report the tool binaries published into rbq's binaries layer
(`rbq binaries publish`, mirrored to private R2 when configured), with the
provenance the publisher recorded. It is off by default.

```sh
REBEKAH_BINARIES=enabled
REBEKAH_RBQ=/usr/local/bin/rbq   # absolute path; same binary as the RBQ connector
```

Under `deploy/podman/rebekah-run`, set `REBEKAH_BINARIES_HOST_DIR` to the host's
rbq binaries layer (for example `~/.rbq/objects/binaries`). The launcher mounts
only that layer read-only at `/run/rbq-binaries/binaries` and sets
`REBEKAH_RBQ_STORAGE_ROOT=/run/rbq-binaries`, which the gateway passes to
`rbq binaries list --storage-root`. Other layers, rbq configuration and
credentials never enter the container.

`GET /api/v1/binaries` (gateway auth, read-only) returns
`rebekah.binaries.v1`: one item per published tool, newest first, at most 500.
Each item carries `tool`, `version`, `sha256`, `bytes`, `target`, `source`,
`source_commit`, `build_command`, `install_path`, `note`, `snapshot_id` and
`published_at`. When enabled, the same view is pushed to Dash as `binaries`.

- The gateway runs `rbq binaries list --json --no-fetch`; it never fetches,
  restores or publishes. Credentials stay with rbq.
- `source_commit` is set only when `source` ends in `@<40-hex commit>`, as
  `scripts/publish_binaries.py` in rebsync records it. Older snapshots show
  `null`, not a guessed revision.
- Provenance is what the publisher declared. Evidence that a binary was built
  from that commit is WeftMark's to record, not this view's.
- Any malformed listing, non-zero exit or timeout reports `unavailable` with no
  items, never a partial or empty-but-ready list.
