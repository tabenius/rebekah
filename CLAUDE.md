# CLAUDE.md

Guidance for working in this repository. Rebekah packages a reproducible,
self-hosted OCI image (built with Nix) that supervises four services for
governed agentic software work: **OpenCode**, **Ollama**, **Sylvae**, and
**WeftMark**, plus a fail-closed **Ephor/KAGP** governance connector. Ephor
itself is **opt-in**: the baseline image has no Ephor; `image-ephor` bundles
its bridge, which runs only with `REBEKAH_EPHOR_ENABLE=1`.

## Layout

- `flake.nix` — inputs and outputs (`packages.<system>.image`, `.image-ephor`,
  `.weftmark`, `.sylvae`, `.ephor`; `checks.<system>` = a `shellcheck`
  derivation plus the weftmark and sylvae package builds — never Ephor).
  `ephor-src` defaults to the placeholder `nix/ephor-absent/`; `nix/ephor.rev`
  pins the private revision the opt-in build overrides it with.
- `nix/image.nix` — the `dockerTools.buildLayeredImage`: contents, `/etc/passwd`
  and `/etc/group`, state-dir modes, entrypoint install, OCI config.
- `nix/entrypoint.sh` — supervisor: `serve` / `doctor` / `health`. Sets up state
  dirs, drops privileges per service, health-checks, forwards termination.
- `nix/ephor-connector.sh` — `rebekah-ephor`: the governance connector (talks to
  Ephor over loopback HTTP, emits normalized evidence, fails closed). Ephor
  keeps its audit chain in `REBEKAH_EPHOR_DB` (append-only SQLite, verified on
  start); `start_audit_replica` in the entrypoint runs Litestream (image-ephor
  only) when `REBEKAH_EPHOR_REPLICA_URL` or `REBEKAH_EPHOR_LITESTREAM_CONFIG`
  is set.
- `nix/govern.sh` — `rebekah-govern`: attaches connector output to WeftMark as
  `governance` evidence and requires it for a review decision.
- `nix/sylvae-evidence.sh` — `rebekah-sylvae-evidence`: the Sylvae↔WeftMark
  bridge. Preallocates a Sylvae run id and records a Sylvae skill run as WeftMark
  evidence on a Change Set, attributed `--producer-id sylvae:run/<id>`, by
  running `sylvae run … --run-id <id>` through `weftmark evidence run` (WeftMark
  stays the evidence authority). The gateway then resolves the `related.sylvae`
  link from that producer id.
- `nix/opencode-evidence.sh` — `rebekah-opencode-evidence`: the OpenCode↔WeftMark
  bridge, symmetric to the Sylvae one. OpenCode mints its own session id, so this
  *receives* it in `REBEKAH_OPENCODE_SESSION_ID` (validated `[A-Za-z0-9._-]`, fails
  closed) rather than preallocating, and records the operator's verification
  command as WeftMark evidence attributed `--producer-id opencode:session/<id>`.
  The gateway then resolves the `related.opencode` link from that producer id.
- `nix/mcp-bridge.py` — `rebekah-mcp-bridge`: joins Ephor's agent-proxy (UID
  10007) to a service's stdio MCP server across the UID boundary. `serve` (as the
  service) accepts only the proxy's UID (`SO_PEERCRED`) on a Unix socket and
  starts the server per connection; `connect` is the proxy's upstream program.
- `nix/ephor-policy.json` — the MCP gate's default policy (`/etc/rebekah/`,
  overridable with `REBEKAH_EPHOR_POLICY`): which tool calls wait for a person.
- `nix/packages/mcp2.nix` — the MCP Python SDK 2.x (+ `mcp-types`, `httpx2`,
  `httpcore2`) from pinned wheels, for `weftmark-mcp` and `sylvae mcp`.
- `nix/gateway.py` — `rebekah-gateway`: the single authenticated entry point for
  Rebekah's API (password, token and/or OIDC auth), fronting the loopback
  backends. Also serves the built-in web console, `GET /api/info`, and the
  versioned aggregation API (`GET /api/v1/session|system|attention`, and
  `GET /api/v1/change-sets[/{id}]` — the Change Set spine correlating WeftMark
  git/evidence/review/handoff/claims/tasks, resolving OpenCode/Sylvae links from
  WeftMark evidence producer ids *and active-claim sessions* where present — a
  past run or a session working the change set now) the
  console consumes instead of reverse-engineering each backend — every response
  carries a `schema`, `source`, and `observed_at` (see
  `docs/HUMAN-INTERFACE-PLAN.md` and `docs/UI-INSPIRATION-RAGBAZ-KANBAN.md`).
  Those payloads are built by module-level `v1_*` functions, which the
  optional **Dash pusher** (`DashPusher`, a daemon thread started when
  `REBEKAH_DASH_URL` + `REBEKAH_DASH_PUSH_KEY` are set) also sends to RAGBAZ
  Dash (`POST /api/connector/push`, poll `GET /api/connector/pending`); it
  also applies human-in-the-loop decisions Dash queues (`apply_command`:
  Ephor holds, WeftMark reviews) and reports them (`POST /api/connector/results`).
  `GET /api/v1/oversight` / `v1_oversight` lists pending Ephor holds from both
  surfaces — the bridge and each MCP gate (`source`: `bridge` /
  `mcp:<name>`) — and `apply_command` decides each where it is held.
- `nix/ui/index.html` — the gateway's built-in web console (static, same-origin).
  Work includes a private Daily Agenda card/tab backed by the opt-in
  `GET /api/v1/daily-agenda` projection; source/artifact configuration and
  freshness semantics are in `docs/DAILY-AGENDA.md`.
  Goal-based nav (Work / Review / Runs / Models / System / Advanced): Work is the
  WeftMark board (five lanes on desktop, a single attention-first list with a
  lane filter on narrow screens) whose change-set cards open a Change Set detail
  dialog (`/api/v1/change-sets/{id}`); Review is the "What needs attention?"
  queue (`/api/v1/attention`); Runs lists OpenCode sessions (Sylvae runs to
  follow); System is four-state service health (`/api/v1/system`); Advanced is
  the authenticated API console.
  Its language is chosen as on every RAGBAZ site (`?lang=`, then
  `ragbaz.language`, then the browser): `nix/ui/languages/languages.js` is
  vendored from ragbaz-common (`PIN.json`; never edit it by hand). Wrap the
  console's own texts in `tr('English {n}', { n })`, always as literals, and
  add them to every `nix/ui/languages/<code>.json`. Never translate what a
  backend sends. All of them, Swedish included, are machine-translated.
- `tests/console-languages.py` (catalogues complete, pin) and
  `tests/console-languages.mjs` (the choice, in Chromium).
- `nix/packages/{weftmark,sylvae}.nix` — Python package builds from pinned src.
- `nix/packages/mneme.nix` — Mneme (Rust, pinned public `mneme-src`), the opt-in
  session-history index (`REBEKAH_MNEME_ENABLE=1`, `start_mneme` in the
  entrypoint). The gateway serves `GET /api/v1/history/{status,sessions,search,messages}`
  (`v1_history`) from it through `rebekah-mcp-bridge`; see `docs/HISTORY.md`.
- `nix/hypomnema-evac.sh` — `rebekah-hypomnema-push BUNDLE CREDENTIAL_FILE`:
  sends a reviewed Hypomnema bundle to Dash only through Mneme (`mneme evac
  verify`, then `mneme evac push --credential-file`). The token travels as an
  owner-only file, never in argv or env. Guarded by `tests/hypomnema-push.sh`.
- `tests/gateway-history.py` — those views against a fake Mneme MCP socket
  (bounded projection, validation, auth, never in the Dash push).
- `deploy/podman/` — rootless Podman deployment: `rebekah-run` (the
  least-privilege run, Podman secrets as container-only env, pinned digest),
  a systemd user unit, and setup notes (workspace ACLs for UIDs 10002/10004).
- `tests/smoke.sh` — end-to-end container test (Docker).
- `tests/ephor-connector.sh` + `tests/ephor-mock.py` — connector unit tests.
- `tests/opencode-evidence.sh` — the OpenCode↔WeftMark bridge (fail-closed
  guards + `opencode:session/<id>` attribution) against a stubbed `weftmark`.
- `tests/gateway.sh` + `tests/gateway-oidc.py` — gateway auth/proxy unit test
  (token + fail-closed guards on stdlib; OIDC when PyJWT is present).
- `tests/dash-push.py` — the Dash push client against mock WeftMark and Dash
  (stdlib `unittest`, fake clock, one real gateway process).
- `nix/dash-pair.py` / `tests/dash-rbq.py` — explicit existing-instance connector
  pairing through the pinned RBQ credential boundary. Never export a bearer to
  the gateway; its child gets neither gateway nor governance credentials. Keep
  manual push-key support, require exact origin/instance and explicit sealing,
  and never auto-approve the operator's passkey ceremony.

## Build & validate

Everything CI runs is reproducible locally with Nix + Docker:

```bash
nix flake check --print-build-logs      # shellcheck + weftmark/sylvae builds+tests
nix build .#image --print-build-logs    # build the OCI image
docker load < result
bash tests/smoke.sh                      # full container smoke test
bash tests/ephor-connector.sh           # connector pass/fail-closed cases
shellcheck --severity=warning nix/*.sh tests/*.sh
```

The baseline (`nix flake check`, `.#image`) needs public sources only. Nix
fetches every locked input, so the private Ephor source is never locked: the
opt-in build overrides the placeholder input with the pinned revision, and
needs a GitHub token (`access-tokens = github.com=<token>` in `nix.conf`; in
CI the `EPHOR_READ_TOKEN` secret, used only by the `ephor` job):

```bash
nix build .#image-ephor \
  --override-input ephor-src "github:tabenius/BAZ.AI-governance/$(cat nix/ephor.rev)"
docker load < result && REBEKAH_SMOKE_EPHOR=1 bash tests/smoke.sh
```

**Always validate a change in a real container** (build the image, `docker
load`, run `tests/smoke.sh`) before pushing — a runtime regression will not show
up in `nix flake check` alone.

## Runtime architecture

The supervisor (PID-1 via `tini`) runs as root only long enough to create and
`chown` the state dirs, then launches each service under `setpriv` with a
distinct UID/GID and no ambient privileges. All ports are loopback-only.

| Service  | UID:GID       | Port   | State dir                  | Health |
| -------- | ------------- | ------ | -------------------------- | ------ |
| ollama   | 10001:10001   | 11434  | `/var/lib/rebekah/ollama`   | `/api/version` |
| opencode | 10002:10002   | 4096   | `/var/lib/rebekah/opencode` | `/global/health` |
| sylvae   | 10003:10003   | 8971   | `/var/lib/rebekah/sylvae`   | `/` |
| weftmark | 10004:10004   | 8765   | `/var/lib/rebekah/weftmark` | `/healthz` |
| ephor (opt-in) | 10006:10006 | 9800 | `/var/lib/rebekah/ephor` | `/health` |
| MCP gate (opt-in, agent-proxy) | 10007:10007 | 9101/9103 (MCP), 9102/9104 (reviewer) | `/var/lib/rebekah/agent-proxy` | `/mcp` answers 401 |
| gateway  | 10005:10005   | 8080   | `/var/lib/rebekah/gateway` (`0700`) | `/healthz` |
| mneme (opt-in) | 10008:10008 | none (Unix socket `/run/rebekah/mneme/mcp.sock`, gateway only) | `/var/lib/rebekah/mneme` | socket present |

The four core services bind loopback only. The **gateway** is the exception by
design: it is the one process meant to face the LAN / a GUI / a HITL guest, and
it authenticates every request before forwarding an allow-listed route to a
loopback backend. It still binds loopback by *default*; operators expose it with
`REBEKAH_GATEWAY_HOST` + TLS. Its `0700` state directory holds the SQLite auth DB
(password hashes + sessions), readable only by UID 10005. It needs no extra Linux
capability (it binds a port ≥1024).

WeftMark operates on the Git repo mounted at `/workspace` (requires a valid
`HEAD`). The image ships no model weights — `ollama pull` is required before
inference.

## Security invariants — do not regress

These are enforced by the runtime and, where noted, guarded by tests. Preserve
them in any change:

1. **Per-service isolation.** Each service has its own UID *and* primary group
   (`gid == uid`); state dirs are `0750`, so no service can read another's state
   directory. Services run with `setpriv --clear-groups --no-new-privs`. Do not
   reintroduce a shared group or widen state-dir modes. Guarded by
   `tests/smoke.sh` (opencode must be denied the weftmark/ollama state dirs).
2. **Loopback only.** All services bind `127.0.0.1`. Remote access belongs behind
   an authenticated TLS proxy, never by binding `0.0.0.0`.
3. **OpenCode HTTP is authenticated.** OpenCode's server is not left open on
   loopback (any co-tenant service could otherwise drive it). The supervisor
   sets `OPENCODE_SERVER_PASSWORD` — operator-provided, or a per-boot random one
   — and persists it root-only at `$run_dir/opencode-password` (`0600`), so the
   health check and an operator can read it but the service UIDs cannot.
   OpenCode then requires HTTP Basic auth (user `opencode`) on every endpoint,
   and the health check authenticates. Do not remove the password or widen the
   file's mode.
4. **Fail-closed governance connector** (`nix/ephor-connector.sh`):
   - Only ever reaches an http(s) endpoint — non-`http(s)` `EPHOR_URL` fails
     closed; curl runs with `--proto '=http,https'` and no `-L`.
   - `entry_id` from the Ephor response is constrained to `^[A-Za-z0-9._-]+$`
     before being interpolated into the finalize URL.
   - `EPHOR_AUTH_TOKEN` is passed via a curl config on stdin, never on argv
     (argv is readable via `/proc/<pid>/cmdline`).
   - Any denial, hold, transport error, malformed response, invalid chain hash,
     or missing config exits non-zero with non-passed evidence.
5. **Evidence binds to a clean commit.** WeftMark's `evidence run` requires a
   clean worktree; keep scratch files out of `/workspace`.
6. **Secrets never enter the image or Nix store** — inject at runtime only.
7. **Authenticated, fail-closed API gateway** (`nix/gateway.py`,
   `rebekah-gateway`, UID 10005): the only process allowed to face the network.
   - Three auth schemes, any sufficient: a **SQLite username/password** login
     (the default browser sign-in — `scrypt` hashes + opaque bearer sessions in
     the `0700` state dir; seeds a default `admin`, password provided via
     `REBEKAH_ADMIN_PASSWORD` or generated into `initial-admin-password`, `0600`
     beside the DB, and never logged); a static bearer
     **token** (internal / LAN / CI; constant-time compared); and **OIDC** JWT
     bearer verified against the issuer's JWKS (external / SSO / HITL). sqlite3 +
     scrypt are stdlib and PyJWT is imported lazily, so the token/password paths
     are stdlib-only. `/api/login` mints a session; `/api/logout` revokes it;
     `/api/auth` (unauthenticated) advertises which methods to offer, revealing
     no secret. Only session-token *hashes* are stored.
   - Fails closed: refuses to start when bound beyond loopback without TLS, when
     no auth scheme is configured (never an open proxy), or with no exposed
     backend; an unexposed/unknown route is `404`, an unauthenticated request is
     `401`, an upstream error is `502` — backend details are never leaked.
   - Only allow-listed backends are reachable (`REBEKAH_GATEWAY_EXPOSE`, default
     `weftmark opencode ollama`; `sylvae` opt-in); the gateway re-authenticates
     to OpenCode itself and never forwards the client's `Authorization` to a
     backend.
   - The per-boot token is persisted root-only (`0600`,
     `/run/rebekah/gateway-token`) and passed to the gateway via env, never
     argv. Guarded by `tests/gateway.sh` and `tests/smoke.sh`. No extra
     capability is required; do not add one.
   - **Pushing to Dash is outbound only** and opens no listener. It calls one
     configured origin (`https://`, or plain http to loopback only), verifies
     TLS, never follows redirects, caps what it reads, and backs off on
     failure. `REBEKAH_DASH_PUSH_KEY` comes from the environment, travels only
     in the `Authorization` header, and is never logged. It sends exactly the
     `v1_*` payloads the gateway serves, nothing from the backends beyond
     them. A half or invalid push configuration refuses to start. Guarded by
     `tests/dash-push.py`.
   - The built-in web console (`nix/ui/`) is served static and same-origin
     (`GET`/`HEAD` only, path-traversal-safe, strict CSP with `connect-src
     'self'`). The page shell is public; every data call it makes is
     authenticated, and `GET /api/info` requires auth. The console renders
     untrusted backend data via `textContent`/`createElement`, never
     `innerHTML` — keep it that way.
8. **Least-privilege run.** The supervisor needs only five Linux capabilities:
   `CHOWN` (set up state dirs), `SETUID`/`SETGID` (launch each service as its own
   uid), `KILL` (forward termination to the cross-uid children), and
   `DAC_OVERRIDE` (a root `docker exec` of `rebekah-govern` writes the
   weftmark-owned ledger). The README run example and `tests/smoke.sh` run with
   `--cap-drop=ALL` plus exactly those five and `--security-opt=no-new-privileges`;
   keep `serve()` taking the state dirs back to root and `chmod`ing them before
   its `chown -R`, so no `CAP_FOWNER` is needed on a first start *or* a restart
   with persistent state, and don't add capabilities without updating both.
   Guarded by the restart in `tests/smoke.sh`.
9. **Prompt, clean stop.** TERM/INT make the supervisor stop its services
   (TERM, then KILL after `REBEKAH_STOP_TIMEOUT`, default 20 s) and exit 0,
   at any point in `serve()`, including the startup health loop. A service
   exiting on its own is still a failure (exit 1). Guarded by the stop check in
   `tests/smoke.sh`.

10. **Secrets reach only the services that need them.** `serve()` un-exports
    every name in `private_env` and passes each, per command, only to the
    processes listed beside it (OpenCode's password to OpenCode and the gateway;
    the gateway token, admin password and Dash push key to the gateway; the
    Ephor oversight token to Ephor and the gateway; the WeftMark write token to
    the gateway, and to WeftMark as a 0400 file it owns; OpenCode's password
    also to Mneme, opt-in, as a 0400 file it owns). An exported secret
    would reach every service, OpenCode's agents included. Never `export` a
    secret; add new ones to `private_env`. Guarded by `tests/smoke.sh` (OpenCode's
    environment holds none of the others' credentials).
11. **Human-in-the-loop decisions come only from Dash, through the gateway.**
    Ephor's reviewer routes need `EPHOR_OVERSIGHT_TOKEN` and WeftMark's review
    route its write token; only the gateway holds both, and it applies a
    decision only from an authenticated Dash response, validated against
    `COMMAND_KINDS` and strict id/actor patterns. It never approves a hold that
    is not pending or is past its deadline, applies each command once, and
    never logs a credential. Guarded by `tests/dash-push.py`.
12. **Ephor is opt-in.** No baseline build, check, health result, console
    state or Dash view may need Ephor: the public flake never locks its
    private source, `doctor`/`health` count it only when
    `REBEKAH_EPHOR_ENABLE=1`, and the gateway reports it as
    `absent`/`disabled`/`external`/`enabled` (`REBEKAH_EPHOR_STATE` from the
    supervisor), never as a failed service. Only an enabled Ephor gets a
    reviewer token or a gateway backend. Asking for governance without it
    still fails closed. Guarded by `tests/smoke.sh` (baseline and
    `REBEKAH_SMOKE_EPHOR=1`), `tests/gateway.sh` and `tests/dash-push.py`.

13. **Ephor's MCP gate cannot be routed around or talked into approving
    itself.** With Ephor enabled, OpenCode gets WeftMark's and Sylvae's MCP
    tools only through agent-proxy (`OPENCODE_CONFIG_CONTENT`, a per-boot
    bearer token). The proxies run as 10007 and alone (with the gateway) hold
    the gate's reviewer token; the MCP servers run as their own service behind
    `rebekah-mcp-bridge`, which admits only UID 10007, so nothing an agent can
    drive shares a UID with that token. WeftMark's `evidence-exec` capability
    (arbitrary commands as WeftMark) is never exposed. Guarded by
    `tests/smoke.sh` with `REBEKAH_SMOKE_EPHOR=1` (a held call, the bridge
    refusing OpenCode, the proxy's environment unreadable to OpenCode) and
    `tests/mcp-bridge.sh`.

14. **Session history stays local unless sealed to its owner.** Mneme
    (opt-in) indexes OpenCode as UID 10008 with OpenCode's password as a 0400
    file it alone owns, and nothing else. Its index is reachable only by the
    gateway's UID, through `rebekah-mcp-bridge`; OpenCode's agents cannot
    query it. The gateway serves bounded, read-only `rebekah.history.v1`
    views and never adds history to the Dash push. History leaves the host only
    sealed (`seal_history`, `rebekah.sealed-history.v1`) to the one pinned
    `REBEKAH_HISTORY_RECIPIENT` key, never in plaintext, never to mirrors
    (`docs/HISTORY.md`). Guarded
    by `tests/gateway-history.py` and `tests/smoke.sh` with
    `REBEKAH_SMOKE_MNEME=1`.

## Conventions

- Shell scripts must pass `shellcheck --severity=warning` (it is a flake check).
- Keep changes minimal and validated; prefer adding a test that guards a fixed
  invariant (see the connector cases and the smoke isolation check).
- Regenerate `flake.lock` with the Nix tooling (`nix flake update <input>`),
  never by hand.
