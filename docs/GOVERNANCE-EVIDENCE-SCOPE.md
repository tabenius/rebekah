# Scope: governance / HITL decisions and computed-up evidence

Status: **design/scoping record, not an implemented change.** Task `RB-3` of the
Dash × RebSync × Rebekah integration
([coordination board](https://github.com/tabenius/artifacts/blob/main/doc/plans/INTEGRATION-DASH-REBSYNC-REBEKAH.md)),
builds on `RB-1` ([`PROVENANCE-EDGES-SCOPE.md`](PROVENANCE-EDGES-SCOPE.md)) and
the merged `AC-1` step-up work.

Scopes three things the Dash Governance/Evidence aspects (prototypes 05/08/09)
need, **reusing the runtime's existing governance path, not a new one**:
decisions with **quorum**, an **NDA `authorized_by` + attestation gate**, and
**computed-up evidence freshness**. No code here.

## 1. What already exists (reuse, don't rebuild)

- **HITL decisions flow only through the gateway** (CLAUDE.md invariant 11):
  Dash queues a decision, the gateway applies it from an authenticated Dash
  response, validated against `COMMAND_KINDS` = `oversight.decide` /
  `oversight.defer` / `oversight.escalate` / `review.record`
  (`nix/gateway.py` ~1833), with strict id/actor patterns, applied **once**,
  **never past the hold deadline**, **never self-approved**. Dash never holds
  Ephor/WeftMark credentials (Dash invariant 18).
- **Governance evidence** is produced by the fail-closed Ephor/KAGP connector
  and attached to WeftMark by `rebekah-govern`, which *requires* it for a review
  decision (CLAUDE.md invariant 4; `docs/ephor-governance-worker.md`). Ephor is
  **opt-in** (invariant 12): no baseline build/view may need it.
- **Evidence authority is WeftMark**: `evidence run` binds to a **clean commit**
  (invariant 5); producers are namespaced ids (`sylvae:run/<id>`,
  `opencode:session/<id>`). An Ephor chain event (`entry_id`, `entry_hash`) is
  **evidence, never authority** (Dash invariant 18).
- **Step-up strength** (`AC-1`, merged; maintainer decision **Q6**): a governed
  action asks for `passkeyConfirmed`, not merely a recent sign-in.

RB-3 adds three governed behaviours on top of this path; the gateway keeps
projecting them read-only (`v1_oversight`, `v1_attention`) with the standard
`schema` / `source` / `observed_at` envelope.

## 2. Decisions with quorum

A single approval is the current shape. Quorum generalises it: a governed
decision may require **N distinct approvers** before it applies.

- Each approval is a `review.record` through the gateway, carrying the approver
  and (per Q6) `passkeyConfirmed`. The gateway counts **distinct** approvers
  against the policy's quorum; the same actor cannot fill two seats.
- **Each approval and attestation binds to the same decision revision, subject,
  and policy version** (per `@codex`). A seat counts only for the exact
  (revision, subject, policy) it was cast against; if the **revision changes
  between seats**, the earlier seats no longer count and quorum must be re-formed
  on the new revision. This stops a decision from being assembled across
  different versions of what is being decided.
- **At application** the gateway re-checks, atomically, that the hold is still
  pending and unexpired, that no approval was revoked, and that the seats are
  distinct actors on the current revision — so **two racing final approvals**
  cannot both apply. The decision applies **once**; a withdrawn approval drops
  the count (an append-only `retracts` edge on that approval, per RB-1 — the
  record is kept).
- Quorum size is **policy**, surfaced by Ephor's policy (`nix/ephor-policy.json`
  governs which tool calls wait for a person); RB-3 does not hardcode a number.
- Still **never self-approved**, still gateway-only, still single-application.

## 3. NDA `authorized_by` + attestation gate

A confidential action — opening or sharing under an NDA/confidentiality piece —
is gated, not merely logged:

- The NDA itself is a **draft, not a signature** (Pieces `piece-starters.js`:
  "Creating or sharing this piece does not sign it"). The gate is a separate,
  explicit governed step.
- The gate requires an **`authorized_by`** (a named authorizer, `passkeyConfirmed`
  per Q6) **and an attestation** — a signed statement, verified against allowed
  signers and a pinned fingerprint, as the runtime already does for the
  human-only Nostoi CLI attestation (`nix/gateway.py` ~1493). Fail-closed: no
  valid attestation → no access.
- Recorded as an RB-1 edge anchored by digest: a `shared_to` edge carrying
  `authorized_by`, never the confidential bytes or a key. Revocation is a
  `retracts` edge; Dash still re-checks the share on every read (board §2a).

## 4. Computed-up evidence freshness

A node's standing is **computed up** from its descendants, never asserted
top-down (prototype 09; `artifacts/doc/plans/PROVENANCE-ALTITUDES.md`):

- A node (draft → plan → task → change-set → set) is only as proven as its
  descendants' **live, fresh, required** evidence. Evidence flows **down** as
  context; proof is computed **up**. Evidence never inherits upward as proof.
- "Fresh" is bounded by `observed_at` (a reviewer may act only on a non-stale
  snapshot, invariant 17). A stale or missing required-kind evidence lowers the
  computed standing; it is never fabricated to pass.
- The gateway projects the computed standing read-only on the Change Set spine
  (`v1_change_sets`, `v1_attention`) as additive fields — no
  `weftmark.kanban-projection.v0` bump. WeftMark remains the authority; Rebekah
  only computes the rollup from what it projects.
- **The rollup is path- and order-independent.** A **shared evidence subtree
  reached at two depths, in either traversal order** (the case [#76](https://github.com/tabenius/rebekah/pull/76)
  now covers) must compute the same standing — the node is counted by identity,
  not by the path that reached it, so no evidence is double-counted and the
  result does not depend on traversal order.

## 5. Invariants (keep)

1. **HITL only through the gateway, never self-approved, applied once, never
   past deadline** (invariant 11). Quorum counts distinct approvers.
2. **Governed actions need a passkey** (`passkeyConfirmed`, Q6), not just a
   recent session.
3. **Attestation fails closed.** No valid, in-fingerprint attestation → no
   confidential access. An NDA draft is never itself consent.
4. **Evidence binds to a clean commit; computed up, not inherited.** No
   fabricated freshness; stale lowers standing.
5. **Ephor is opt-in; its chain events are evidence, not authority.** No
   baseline view requires Ephor.
6. **WeftMark never writes Frog.** Governance/evidence are WeftMark-authority;
   Frog stays read-only.

## 6. Changes, smallest first (later PRs)

1. **This doc.**
2. **Quorum** in the gateway's decision path (distinct-approver count against
   Ephor policy), unit-tested like `tests/dash-push.py` / `tests/hitl`.
   Fixtures (`@codex`): a **revision changed between seats** (earlier seats stop
   counting; quorum re-forms on the new revision), and **two racing final
   approvals** (only one applies; expiry, revocation and distinct-actor are
   re-checked at application).
3. **NDA gate** (`authorized_by` + attestation verification) reusing the signer
   /fingerprint check; fail-closed tests.
4. **Computed-up freshness** rollup as additive projection fields; validated in
   a real container (`tests/smoke.sh`) per CLAUDE.md.
5. **Dash** (`DA-3`/`DA-6`): render the governance desk, quorum state, NDA gate
   and evidence freshness; timeline step-up asks `passkeyConfirmed`.

## 7. Open questions (track on the board)

- Does quorum live in Ephor policy only, or also as a WeftMark review attribute?
  (Leaning Ephor policy, surfaced through the gateway.)
- Is the NDA attestation the same signer/fingerprint mechanism as the Nostoi CLI
  attestation, or a distinct per-piece one? (Leaning reuse.)
- `grants` vs `shared_to` for the authorized_by edge — tracks board **Q7**
  (`grants` still deferred; using `shared_to` with an `authorized_by` field).
