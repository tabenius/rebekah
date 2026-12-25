# Scope: the runtime as a named recipient of a shared case

Status: **design/scoping record, not an implemented change.** Task `RB-5` of the
Dash × RebSync × Rebekah integration
([coordination board](https://github.com/tabenius/artifacts/blob/main/doc/plans/INTEGRATION-DASH-REBSYNC-REBEKAH.md)),
depends on `RB-3`
([`GOVERNANCE-EVIDENCE-SCOPE.md`](GOVERNANCE-EVIDENCE-SCOPE.md)).

Scopes how a Rebekah runtime becomes a **named recipient** of one shared case
(`ragbaz.arendedelning/v1` / `ragbaz.arendepaket-krypterat/v1`): it has **its own
key card**, opens a case **per case**, logs its **model choice per case**, and
**honours revocation**. It reuses the runtime's existing sealing model,
**inverted in direction**. No code here.

## 1. What already exists — invert the direction

The runtime already seals **outbound**: `seal_history` encrypts to a pinned
recipient public key (`REBEKAH_HISTORY_RECIPIENT`, an X25519 key; fingerprint
pinned, `SEAL_SCHEMA`/`SEAL_SUITE`, never to mirrors — `nix/gateway.py` ~1348,
CLAUDE.md invariant 14). The runtime is the *sender*; a human owner is the
recipient. Model is already logged per session (`model`, `model_digest` columns,
`nix/gateway.py` ~1160).

`RB-5` **inverts** this: the runtime is now the **recipient** of an inbound case
sealed **to its own key**. That is the one new thing — a recipient key card the
runtime holds — and it is scoped to stay inside the existing invariants.

## 2. The runtime's key card

- The runtime holds **its own recipient identity** — an X25519 key card whose
  **private half is a runtime secret**: injected at runtime only, never in the
  image or Nix store (invariant 6), delivered to **only the gateway UID** as a
  `0400` file it owns, never `export`ed, never on argv, never logged (invariant
  10 pattern). Call it `REBEKAH_CASE_IDENTITY` (private).
- **How a sharer seals to it** (per `@codex`): the runtime publishes an
  **authenticated public key card** — the X25519 **public key** *and* its
  **fingerprint** — because a fingerprint alone cannot be sealed to; the sharer
  needs the public key itself. The sharer fetches the card from an authenticated
  endpoint (`GET /api/info`, same-origin), **verifies the fingerprint over the
  published key**, and seals only if it matches a fingerprint pinned out-of-band
  (exactly as `REBEKAH_HISTORY_RECIPIENT` is fingerprint-pinned). The **private
  half is never published** — only the public key and its fingerprint are.
- It is **one named recipient**, not a universal opener. The runtime opens
  **only** a case sealed to *its own* fingerprint; it never opens a case not
  addressed to it, never re-seals or forwards plaintext, and never opens anyone
  else's sealed content. This preserves "the substrate holds no key and cannot
  open" (`case_share.rs`): the runtime is the legitimate recipient endpoint, the
  same way a human recipient holds their own key — not a server-side open.

## 3. Opened per case

- A case is opened **individually, on receipt, into an ephemeral per-case
  context** — never a standing bulk decrypt of a vault. The open fails closed if
  the package is not sealed to the runtime's fingerprint, if its digest does not
  verify, or if its schema is unknown (`case_share.rs` verify-before-open).
- **The active grant must match on all four facets** (per `@codex`): **case id,
  the fixed revision, the package digest, and the recipient fingerprint**. Any
  mismatch — a grant for a different revision, a package whose digest the grant
  does not name, or a different recipient — fails closed. A valid package is not
  openable on a grant that does not name exactly it.
- Case **plaintext stays in the runtime** and is **never added to the Dash
  push** (symmetric to invariant 14: content leaves the host only sealed). What
  the runtime emits about a case is **governed evidence**, not the case bytes.
- The per-case context is dropped when the case is done or its share is revoked
  (§5); nothing persists a decrypted case past its need.

## 4. Model choice per case, logged

- When the runtime works an opened case, the **model it used is recorded as
  WeftMark evidence attributed to that case** — reusing the existing
  `model` / `model_digest` attribution and the producer-id convention
  (`sylvae:run/<id>` / `opencode:session/<id>`). One case → an auditable record
  of which model opened and acted on it.
- This feeds `RB-3` computed-up evidence: the case's standing includes *which
  model under which governance* touched it. A governed action on a case still
  routes through the gateway HITL path (`COMMAND_KINDS`, `passkeyConfirmed`,
  `RB-3`); opening a case is not self-authorisation to act on it.

## 5. Revocation honoured

- A case share is a **fixed-revision grant with revocation** (board §2a; the
  reading link resolves a saved revision, revoke keeps history). Revocation is a
  `retracts` edge (`RB-1`), not a delete.
- The runtime **re-checks the share's validity on every open**, exactly as Dash
  re-checks a share on every read (board §2a) — it never caches an open past a
  revocation. A revoked case **cannot be opened**, and any live per-case context
  for it is **dropped**. Fail-closed: an unresolvable or stale share → treated as
  revoked, never opened on a guess.

## 6. Invariants (keep)

1. **Named recipient, not universal opener.** Opens only cases sealed to its own
   fingerprint; never others' sealed content; never re-seals or forwards
   plaintext.
2. **Key card is a runtime secret.** Private half injected at runtime, `0400` to
   the gateway UID only, never in image/store, never exported, never logged.
3. **Per-case, ephemeral, fail-closed open.** Verify-before-open; unknown
   schema / bad digest / wrong recipient → refused.
4. **Case plaintext stays in the runtime.** Not in the Dash push; only governed
   evidence (incl. model choice) is emitted, never the case bytes. (Content
   leaves the host only sealed, per invariant 14.)
5. **Revocation re-checked every open.** Revoked or stale share → not opened,
   live context dropped. `retracts` edge, never a delete.
6. **Acting on a case is governed.** Opening ≠ authority to act; governed actions
   go through the gateway HITL path (`RB-3`), Ephor opt-in, Frog read-only,
   WeftMark the evidence authority.

## 7. Changes, smallest first (later PRs)

1. **This doc.**
2. **Case identity** — generate/pin the runtime key card (private `0400` to the
   gateway UID, published fingerprint), wired like `REBEKAH_HISTORY_RECIPIENT`
   but inbound; `doctor`/`health` report it present/absent, never the key.
3. **Per-case open** — a verify-before-open path reusing `case_share`
   verification; fail-closed unit tests like `tests/gateway-history.py`;
   validated in a real container (`tests/smoke.sh`) per CLAUDE.md. Negative
   fixture (`@codex`): **two valid packages addressed to the same runtime with
   different grants** — assert each opens only under the grant that names its own
   case id / revision / package digest / recipient, and neither opens under the
   other's grant.
4. **Model-choice evidence** — record the per-case model as WeftMark evidence
   (existing attribution); surfaced read-only, never the plaintext.
5. **Revocation** — re-check on open against the fixed-revision share; drop live
   context on `retracts`.
6. **Dash** (`DA-6`): show a case the runtime holds, its model choice, and its
   revocation state — no plaintext, no key.

## 8. Open questions (track on the board)

- Is the runtime's case identity **one key per runtime**, or **per deployment /
  per tenant**? (Leaning one per runtime instance, pinned like the history
  recipient.)
- Does a revoked-mid-work case raise an `RB-3`/`RB-4`-style oversight
  observation (surfaced, never auto-acted), or just drop silently with an
  evidence note? (Leaning: emit an evidence note; surface, never auto-act.)
- Where is the case identity's **public key card** (public key + fingerprint)
  published for a sharer to seal to — via `GET /api/info`, or a dedicated
  authenticated endpoint? (Leaning `/api/info`: the **public key and its
  fingerprint**, so a sharer can seal and verify; the private half is never
  published — §2.)
