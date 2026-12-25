# Scope: a shared lease primitive (scope-claims and room holder-turns)

Status: **design/scoping record, not an implemented change.** Task `RB-2` of the
Dash × RebSync × Rebekah integration
([coordination board](https://github.com/tabenius/artifacts/blob/main/doc/plans/INTEGRATION-DASH-REBSYNC-REBEKAH.md)),
builds on `RB-1` ([`docs/PROVENANCE-EDGES-SCOPE.md`](PROVENANCE-EDGES-SCOPE.md)).

Two parts of the suite already express "one holder at a time, for a while,
revocable": a worker **claiming a change set** to work it, and a **presentation
room's holder-turn**. This scopes the small shared shape behind both —
`generation / deadline / holder / revoke`, attested on change — and how the
gateway projects it read-only, exactly as it projects the Change Set spine.
It adds no code.

## 1. The two existing expressions

- **Scope-claims (fleet).** WeftMark change-set *claims* already record that a
  session holds a change set *right now, before it has produced evidence*. The
  gateway surfaces them in the Change Set detail as
  `claims.active[].session` (+ `claims.active_ids`), tagged `active: true` to
  distinguish "working now" from "has run" (`nix/gateway.py` ~2350–2399,
  `docs/WEFTMARK-RUNTIME-LINKS-SCOPE.md`). This is the fleet scope-lease: a
  worker (OpenCode/Sylvae session, or a human) is the current holder of a scope.
- **Room holder-turns (rooms).** A presentation room (Dash `canvas_rooms`,
  `PieceCanvas`, prototype 14) is an **ephemeral control plane**: a `host`, a
  current `holder`, a `generation` that increments on each hand-off, a
  `deadline`/`expires`, and `revoke`/`release`/`end`. Only camera positions are
  shared — never the document or identities server-side.

They are the same primitive seen twice. RB-2 names it once.

## 2. The primitive

A **lease** is the right to be the sole holder of a *subject* for a bounded
time, handed off by monotonic generation, always revocable:

| field | meaning |
|-------|---------|
| `subject` | what is held — a change-set id (scope-claim) or a room id (holder-turn) |
| `holder` | who holds it now — a session id (`opencode:session/<id>`, `sylvae:run/<id>`) or a room participant handle; never a stored human identity for rooms |
| `generation` | monotonic counter; every grant/hand-off increments it, so a stale holder is detectable and cannot resurrect a turn |
| `deadline` | when the lease lapses if not renewed; UTC. A **scope-claim** is bounded by `deadline` alone; a **room** also carries `expires` |
| `state` | `held` / `released` / `revoked` / `expired` |

**Validity is strict and generation-gated** (per `@codex`, matching
[#76](https://github.com/tabenius/rebekah/pull/76)). A room's turn is live only
while `now < min(deadline, expires)` — the comparison is strict, so **equality at
either boundary expires the turn**. A scope-claim is bounded by `deadline` alone.
A hand-off increments `generation`, and the projection accepts a **newer
generation for a camera write even when the `holder` is unchanged**: a renewed
turn is a new generation, so monotonicity — not holder identity — is what gates a
write, and a holder on an older generation is stale.

A lease **change is attested**: who/what caused a grant, hand-off or revoke is
recorded, so the sequence is auditable. The lease is **advisory coordination**,
not an authorization: holding a change-set claim does not grant any capability —
capability stays with WeftMark review and governance (`RB-3`).

## 3. How Rebekah serves it (later PR)

Like every `v1_*` view, the gateway would project lease state **read-only**,
bounded, with the `schema` / `source` / `observed_at` envelope and the same
auth/fail-closed guards — it does not own the lease:

- Scope-claims already arrive from WeftMark; the projection names them leases
  with the fields above (additive, no `weftmark.kanban-projection.v0` bump).
- Room holder-turns live in Dash's ephemeral `canvas_rooms`; Rebekah does not
  store rooms. Where a room is bound to a change set, the projection may *link*
  to it, never mirror its holder identities.
- A lease **grant**/**revoke** that a human must decide flows through the
  gateway's existing HITL path (`COMMAND_KINDS`, authenticated Dash response,
  strict id/actor patterns) — never self-approved (CLAUDE.md invariant 11).

## 4. Reconciliation with `RB-1`

A lease event can be recorded as a provenance edge, anchored to the subject,
without duplicating the live lease state:

- grant / hand-off → a `grants` edge (holder ← subject), if `grants` is adopted
  (board Q7 keeps `grants` open until a case needs it — a lease is a candidate
  case; flag on the board rather than assume).
- revoke / expire → a `retracts` edge; the lease's history is kept (append-only),
  the live `state` just moves to `revoked`/`expired`.

The **live** lease (who holds it now) is coordination state, not authority; the
**edge** is the durable record that it happened. A reader must still check the
live lease, exactly as a case share is re-checked on every read (board §2a).

## 5. Invariants (keep)

1. **Lease ≠ authorization.** Holding a claim or a turn grants no capability;
   capability stays with review/governance.
2. **Monotonic generation.** A hand-off increments `generation`; a holder on an
   older generation is stale and cannot act (a newer generation is accepted for a
   camera write even if the holder is unchanged). No clock trust beyond the
   bound: a turn is live only while `now < min(deadline, expires)`, equality
   expiring it; a scope-claim uses `deadline` alone.
3. **Rooms stay camera-only and ephemeral.** No document, no server-side
   identities; Rebekah never stores a room.
4. **Attested, HITL through the gateway.** A human-decided grant/revoke comes
   only from an authenticated Dash response; never self-approved; audited.
5. **Read-only projection, fail-closed.** Unknown/stale source is marked stale,
   never fabricated; bounded; `textContent` render.

## 6. Open items / follow-ups

- Whether to adopt `grants` (board **Q7**) now that a lease gives it a concrete
  case; otherwise record grant/revoke only as `shared_to`/`retracts`.
- The WeftMark read model that names claims as leases with `generation`/
  `deadline` (additive) — coordinate on the board; it is WeftMark-side like
  `WEFTMARK-RUNTIME-LINKS-SCOPE.md`.
- Dash side (`DA-2`): surface holder-lease framing in `PieceCanvas`; wire the
  room↔change-set link where one exists. Dash owns `canvas_rooms`.
