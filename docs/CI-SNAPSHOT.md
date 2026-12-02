# Host CI snapshots

The Forge host runs the explicit Artifacts `Forge/ci/ci_snapshot.py` collector
against a private list of repository/workflow/full-commit targets. Set
`REBEKAH_CI_SNAPSHOT_HOST_DIR` to an absolute dedicated directory named
`fleet-ci-snapshot` when using the Podman launcher, or mount that directory
read-only and set `REBEKAH_CI_SNAPSHOT_DIR` inside the gateway.

The collector writes `ci-snapshot.json` atomically, mode 0600. The host
operator must arrange readable permissions for the actual gateway UID,
without making the report public or mounting any credentials. Run only on
a host with explicitly authorized read-only provider credentials.

In System, **Read host CI snapshot** reads the latest report via authenticated
GET /api/v1/ci-snapshot. It does not collect, dispatch, retry, or fetch
providers. The gateway independently bounds and projects the document,
rejects invalid bindings, removes all provider URLs and raw diagnostics,
and distinguishes disabled, unavailable, stale and clock-skew. Each
provider's run is independently compared with the requested commit.

This endpoint is not included in the linked Dash outbound projection.
Dash's local import accepts the same snapshot if the operator chooses it.
Any future remote disclosure must be a separate explicit opt-in.

**Inspect local reports** accepts OCI/evidence/SBOM, Akka doctor and RebSync
CI-output preservation reports. The shared dashboard has no network
requests or storage. The Markdoc output is a private static snapshot, not
an attestation. No timer is installed; host deployment and actual provider
access are separate qualification gates.
