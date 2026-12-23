# Preservation observation

Opt-in only. A host running the RebSync preservation exporter (rebsync #48)
may write its minimal `rbq.preservation-observation.v1` report to a dedicated
directory named `rbq-preservation` as `preservation.json`. Use a host-owned
scheduler with atomic replacement, accepting only valid JSON from exit 0 or 2.
No scheduler is installed here.

Set `REBEKAH_PRESERVATION_HOST_DIR` to that absolute dedicated directory when
using the Podman launcher, or mount it read-only and set
`REBEKAH_PRESERVATION_DIR` inside the gateway. Do not mount the rbq home,
credentials, journals or object store. The directory must be readable by the
gateway UID and writable only by the trusted producer.

**Disclosure:** configuring this exposes counts and mirror configuration to
authenticated System readers and to the existing linked Dash connector, if
configured. Do not enable it unless that audience may see these private metrics.
No new routes or permissions are introduced. Unconfigured gateways omit the
member entirely; configured but invalid/missing reports are unavailable, not
empty. Freshness uses the producer timestamp (300 seconds); future timestamps
are clock-skew. All six layer names, states and counters are checked and only
the fixed projection is returned. Presence is local chunk accounting, not
digest verification, remote synchronization or recovery evidence.

The System panel can mount the shared preservation renderer from a verified
operator bundle and clears it on refresh, reconnect and logout. Older bundles
show a conservative fallback. See [OPERATOR-VIEWS.md](OPERATOR-VIEWS.md) for
the verified artifact import and real-browser gate. Native atomic report
publication is proposed in RebSync #49; no scheduler is enabled by this change.
