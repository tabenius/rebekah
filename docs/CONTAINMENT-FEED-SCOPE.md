# Scope: DetCordon containment observation feed (observe-only)

Status: **design/scoping record, not an implemented change.** Task `RB-4` of the
Dash × RebSync × Rebekah integration
([coordination board](https://github.com/tabenius/artifacts/blob/main/doc/plans/INTEGRATION-DASH-REBSYNC-REBEKAH.md)),
builds on `RB-1` ([`PROVENANCE-EDGES-SCOPE.md`](PROVENANCE-EDGES-SCOPE.md)) and
the workspace boundary contract (`docs/workspace-oci-evidence.md`).

Scopes how **DetCordon** containment signals — hypervisor-level k+1 tracer /
memory-reader observations of code-path boundary traversal — reach the Dash
oversight surface **as evidence**, read-only, through the existing gateway path.
The one hard rule, repeated below as an invariant: this feed is **observe-only
and never interdiction**. No code here.

## 1. Where the boundary actually is

`docs/workspace-oci-evidence.md` already fixes the model RB-4 plugs into:

- The security boundary is the **Firecracker microVM + its egress policy**, not
  a worktree ("a Git worktree is not a security boundary"). An isolated guest
  owns its checkout; no host bind mount for untrusted tasks.
- **DetCordon-derived policy can authorize sandbox requests and ingest audit
  events**; its WAF is not itself a sandbox.
- Evidence **MUST distinguish observation from assertion**, and the pipeline
  **fails closed** on unknown issuer, missing required evidence, or digest
  mismatch.

DetCordon's tracer sits **one level up** from the guest (hypervisor-hidden DOM
k+1 reader), so its observations are **out-of-band**: the guest cannot forge or
suppress them, and collection needs **no in-guest agent**. RB-4 does not build
the tracer; it scopes how its emitted observations become governed evidence.

## 2. Containment signal → evidence (observation, not assertion)

A breach/traversal signal is ingested as a WeftMark **evidence** record, exactly
like any other producer, then projected read-only by the gateway:

- **Producer id** is namespaced like the others (`sylvae:run/<id>`): e.g.
  `detcordon:tracer/<id>`. The record is tagged `observation`, never
  `assertion` — it reports what the tracer saw, it does not adjudicate.
- **Subject anchor** is a content/subject digest, not inline capture bytes:
  the digest of the **immutable guest-run artifact** the run executed (the OCI
  image / workspace snapshot at its pinned revision), as
  `ArtifactReference.digest` (= rbq `cas::ChunkRef.sha256`, the whole-payload
  subject of `RS-1` §5), so Mouseion can already "query provenance/evidence by
  subject digest" (`workspace-oci-evidence.md` §Mouseion). As an `RB-1` edge it
  is `produced` (evidence → subject); the `produced` direction matches Q7.
- **A distinct observation/run id, separate from the subject** (per `@codex`).
  The subject digest identifies *what bytes ran*; it does **not** identify *this
  run*. Each record also carries its own tracer **observation id**
  (`detcordon:tracer/<id>`, the producer id) and the run id it observed, so **two
  executions of identical bytes stay distinguishable** when both are queried by
  the same subject digest. The subject is the join key for provenance; the
  observation id is the identity of the record.
- **Not a covert channel.** The feed is explicit, auditable, white/blue-hat
  evidence — the opposite of an exfiltration path. It carries signal metadata
  (boundary crossed, tracer, timestamps, digests), **never** captured secrets
  or memory contents; guest secrets are task-scoped and excluded from evidence
  bundles (`workspace-oci-evidence.md` §guest secrets).

## 3. Gateway projection (read-only, bounded, fail-closed)

The gateway surfaces the feed the way it surfaces attention today — a bounded,
read-only view with the standard envelope (`schema` / `source` / `observed_at`
/ `stale`), like `v1_attention` (`rebekah.attention.v1`, `nix/gateway.py` ~1506):

- A `v1_containment` view (`rebekah.containment.v1`) or additive items on
  `v1_attention`, each: subject digest, producer id, boundary/kind, severity,
  `observed_at`, and `observation: true`. Rendered as `textContent` (invariant
  against injection).
- **Fail-closed / freshness:** unknown issuer, missing required evidence or a
  stale snapshot → the item is marked `stale`, **never fabricated** and never
  silently dropped into "all clear". Absence of signal is not proof of safety.
- Loopback-only, included in the outbound Dash push (outbound-only), never a
  write path back toward the guest or DetCordon.

## 4. Observe-only — the containment invariant

This is the rule the whole task exists to keep:

- The feed **triggers no automatic action**: Rebekah/Dash never kill, pause,
  quarantine, throttle, or network-isolate a guest *from this feed*. It is
  evidence for humans and governance, full stop.
- Any containment **response** is a separate **governed HITL decision** (`RB-3`:
  gateway `COMMAND_KINDS`, `passkeyConfirmed`, never self-approved, never past
  deadline) or DetCordon's own hypervisor-level policy — **out of scope here**
  and never reachable straight from a feed item.
- Interdiction belongs to the boundary that owns it (the microVM / egress
  policy / DetCordon policy engine), decided deliberately — not inferred by the
  projection. The projection has no authority (Dash invariant 18: evidence,
  never authority).

## 5. Invariants (keep)

1. **Observe-only, never interdiction.** No feed item causes an automatic
   containment action; responses are governed HITL (`RB-3`) or DetCordon policy.
2. **Observation, not assertion.** Records are tagged `observation`; the feed
   adjudicates nothing. Evidence, never authority.
3. **Digest anchor, no capture bytes.** Signals reference subject digests
   (`RS-1`); never secrets or memory contents in the evidence or projection.
4. **Fail-closed.** Unknown issuer / missing evidence / stale → marked stale,
   never fabricated; absence of signal is never proof of safety.
5. **Out-of-band, no in-guest agent.** The tracer is hypervisor-level; Rebekah
   ingests emitted evidence, it runs nothing inside the guest to collect it.
6. **Read-only, loopback, Ephor opt-in, WeftMark-authority, Frog read-only.**
   Same guards as every `v1_*` view.

## 6. Changes, smallest first (later PRs)

1. **This doc.**
2. **Evidence ingest contract** — a DetCordon observation evidence shape
   (observation id + run id, producer id, boundary kind, subject digest,
   severity, `observation: true`), reusing
   `docs/contracts/workspace-handoff.schema.json` conventions; a JSON Schema
   under `docs/contracts/`. Acceptance fixture (`@codex`): **the same subject
   digest twice with two distinct tracer observation ids** — assert **both
   records survive and stay distinguishable** when queried by that subject, and
   that neither carries captured bytes nor any response capability.
3. **Gateway `v1_containment`** projection + fake-producer unit tests like
   `tests/gateway-history.py`; validated in a real container (`tests/smoke.sh`)
   per CLAUDE.md.
4. **Dash** (`DA-4` Spine / oversight): render the containment feed as evidence
   with no action affordance; any response routes through the `RB-3` governed
   decision path, never a one-click kill.

## 7. Open questions (track on the board)

- Does the feed get its own `v1_containment` view, or additive `v1_attention`
  items with a `containment` reason? (Leaning a separate view: different
  severity/retention, and attention stays change-set-centric.)
- Severity vocabulary + retention for breach observations — owned by DetCordon
  policy or by WeftMark evidence kinds?
- Does a containment observation raise an `RB-3` oversight item automatically
  (surfaced for a human), while still never auto-acting? (Leaning yes: surface,
  never act.)
