# Scope: provenance edge ledger as a projection over WeftMark authority

Status: **design/scoping record, not an implemented change.** Task `RB-1` of the
Dash × RebSync × Rebekah integration
([coordination board](https://github.com/tabenius/artifacts/blob/main/doc/plans/INTEGRATION-DASH-REBSYNC-REBEKAH.md)).
It scopes how the `provenance.edge.v1` edge ledger behind the Dash Lineage/Spine
aspects (prototypes 03/06/12/13) becomes real **without moving authority**: the
edges live where WeftMark already holds the change-set/evidence/review spine, and
Rebekah's gateway projects them read-only, exactly as it does the Change Set
spine today (`docs/WEFTMARK-RUNTIME-LINKS-SCOPE.md`, `docs/HUMAN-INTERFACE-PLAN.md`).

## 1. Authority stays with WeftMark

The CRUD-as-provenance-edges model from the prototypes (create = origin edge,
update = superseding version, delete = `retracts` edge; read = the projection) is
**not a new store**. Rebekah owns no ledger: WeftMark is the evidence/review
authority, and the gateway's `/api/v1` aggregation is a bounded, read-only
projection carrying `schema` / `source` / `observed_at` (CLAUDE.md, gateway
`v1_*`). So RB-1 adds:

- a **WeftMark-side** read model that surfaces the edges it already implies, and
- a **Rebekah-side** gateway projection + Dash push that serves them,

in the established "additive optional fields, no schema bump" way
(`weftmark.kanban-projection.v0` versioning rule; Rebekah ignores unknown keys).

## 2. Edge kinds → existing WeftMark facts

The eight edge kinds the board names are mostly **already present** in WeftMark's
domain, dropped only on the read path (as link slots were in
`WEFTMARK-RUNTIME-LINKS-SCOPE.md`):

| `provenance.edge.v1` kind | where it already lives in WeftMark |
|---------------------------|-------------------------------------|
| `refines` / `derived_from` | change-set lineage / ancestry (draft → plan → task → change-set altitudes) |
| `instantiates` | a change-set/piece created from a template (bound-template instance) |
| `shared_to` | sharing + review authorization (`authorized_by`, reviewer grants) — references the subject by digest |
| `promotes` | **WeftMark authority node → the Frog observation** it was promoted from (Q7 edge direction; the operator starts *from* Frog, but the edge is not reversed — see §4) |
| `supersedes` | a new evidence/change-set version replacing a prior one |
| `retracts` / `restores` | a withdrawn (or reinstated) version/decision — an edge, never a delete |

Relation names follow the adopted **Q7** set in
`artifacts/doc/plans/PROVENANCE-ENVELOPE.md` §3: `supersedes`, `retracts`,
`restores`, `promotes`, `instantiates`, `shared_to`. `grants` stays open until a
case needs it, so this doc uses `shared_to` for sharing today.

Edge endpoints are the identifiers WeftMark already stores: change-set ids,
evidence `producer.id` (`sylvae:run/<id>`, `opencode:session/<id>`), and
`ArtifactReference(uri, digest)`. No new core schema — the id stays an opaque
string, as with the producer-id convention.

## 3. Cross-repo anchor to RS-1 (two chains; Q5 signing stays open)

An edge's subject/artifact anchors to the **payload subject digest** — the
SHA-256 of the complete payload bytes (`RS-1` §5, chunk-independent), surfaced as
WeftMark's `ArtifactReference.digest` — never inline bytes, and **never the
recipe digest** (`RS-1`, `rebsync/docs/PIECES-PLANS-STORE.md`; the multi-chunk
subject is tracked in [rebsync#79](https://github.com/tabenius/rebsync/pull/79)).
This keeps the two chains distinct and non-duplicating:

- **rbq receipts** = integrity/preservation evidence (bytes intact, observed);
- **`provenance.edge.v1`** = governed semantic authority (altitude, supersession).

The edge ledger points *at* preserved bytes; rbq preserves bytes without
asserting governance. Supersession and retraction are **edge facts**, never
storage deletes — consistent with rbq (`storage.rs`: no sync propagates deletes).

## 4. Invariants (do not regress)

These extend the repo's security invariants and the integration board's §7:

1. **WeftMark never writes Frog.** `promotes` reads a Frog observation and writes
   a WeftMark edge; it never writes back to Frog's db. The edge direction is
   **the new WeftMark authority node → the Frog observation** it was promoted
   from (Q7): the operator starts *from* Frog, but the arrow is not reversed. The
   projection is read-only and the Dash push is outbound-only (CLAUDE.md
   invariant 7).
2. **Append-only.** Edges are never deleted; `supersedes`/`retracts` are new
   edges. The projection must not synthesize a deletion.
3. **HITL only through the gateway.** A `shared_to`/`promotes`/review edge that
   needs a human decision is applied only from an authenticated Dash response,
   validated against `COMMAND_KINDS` and strict id/actor patterns (invariant 11).
   The projection surfaces pending edges; it never self-approves.
4. **Fail-closed, bounded, read-only.** Like every `v1_*` view: unknown/stale
   source → marked stale, never fabricated; bounded size; `textContent` render.
5. **Ephor opt-in.** No baseline build, check, or Dash view may require Ephor
   (invariant 12). Governance edges are present only when a decision exists;
   their absence is not a failure.

## 5. Changes, smallest first (later PRs, not this one)

1. **This doc** — the scoping record (RB-1, PR 1).
2. **WeftMark read model** — surface the edges implied by change-set lineage,
   evidence producers/artifacts, review and promotion as additive optional
   fields on the existing projection (`weftmark.kanban-projection.v0` stays
   valid). Design in `tabenius/WeftMark`; coordinate on the board.
3. **Rebekah gateway projection** — a `v1_provenance` (or additive fields on
   `v1_change_sets`) serving `rebekah.provenance-edges.v1` with the standard
   envelope, behind the same auth/fail-closed guards; unit-tested against a fake
   WeftMark like `tests/gateway-history.py`. Validated in a real container
   (`tests/smoke.sh`) per CLAUDE.md before any push.
4. **Dash push + render** — include the edge projection in the `v1_*` payloads
   the `DashPusher` sends (outbound-only), and render it in Dash's Lineage/Spine
   aspects (`DA-3`, `DA-4`).

## 6. Open questions (track on the integration board)

- **Q5** — edges vs. receipts: §3 settles the *two-chains* distinction (edges
  anchor to the RS-1 payload subject digest), but Q5's **signing authority stays
  open** — this scope adds none, matching `RS-1` §5. Confirm with RS-1.
- Does the edge read model extend `v1_change_sets` with additive fields, or get
  its own `v1_provenance` view? Leaning a separate view so Lineage can project
  the whole DAG, with change-set cards carrying a compact edge summary.
- `shared_to` for pieces sharing (`grants` deferred, Q7): does the edge carry the sealed-share
  reference (`case_share` / `ragbaz.arendedelning/v1`) by digest only, so the
  projection never holds share plaintext? (Leaning yes.)
