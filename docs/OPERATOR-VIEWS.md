# Shared operator views — consumer migration

Dash PR #46 is merged at da95fb68a14fe34f9b8df6c97a9c37ca824809c6; its CI run 46416543525
passed all four jobs, including the combined module browser fixture and real
rbq interoperability. Rebekah's pinned consumer uses one static module for
FrogBoard and Daily Agenda once the exact asset is built and vendored. The
existing gateway still owns reads, credentials, permissions and transport.

The generated module and matching PROVENANCE.json are now vendored at the
original reviewed Dash pin. The previous PR CI passed the synthetic host
fixture and image smoke. Real combined-renderer gateway parity and deployed
image verification remain separate gates. Existing images without the asset
retain their old renderers. No new runtime service.
The gateway advertises operator_views only for complete matching pinned
asset/receipt bytes (bounded checks). This is local package integrity,
not a cryptographic signature or permission. Assets must remain in the
trusted immutable UI directory. No external runtime code fetch.

## Reproduce and install on Kali-1

Use an authorized clean detached Dash checkout at the exact PIN.json commit,
Node 22, npm and Chromium (install playwright-core Chromium after npm ci,
or set CHROMIUM_PATH). From Rebekah:

```sh
python3 tools/vendor-operator-views.py --dash /path/to/clean/dash
python3 tests/operator-views.py
python3 tests/daily-agenda.py
PLAYWRIGHT_MODULE=/absolute/path/to/dash/node_modules/playwright-core/index.mjs CHROMIUM_PATH=/usr/bin/chromium python3 tests/frog-board-ui.py
```

Set PLAYWRIGHT_MODULE/CHROMIUM_PATH to actual installed locations; if
using the Playwright browser cache, omit CHROMIUM_PATH. Review the build
receipt, commit both asset and PROVENANCE.json alongside the pin, and
validate the real gateway browser with both views. The vendoring script
runs Dash's Node and browser fixture and requires a clean checkout before
and after. It will not install a failing or multi-file build. Do not copy
credentials or deploy from this script.

Before deleting the old renderers: test the existing Dash cross-host
daily-agenda fixture against an actual gateway with the new module, including
selection, stale/contract-mismatch state, hostile strings, command copying,
mobile, logout/reconnect and delayed responses. Confirm exactly one module
load for both views, no new remote requests, byte and gzip size comparison,
and real image inclusion. Update test harnesses for shadow DOM if needed.
The legacy board and agenda remain intentionally present until that gate.
The browser's signout clears views immediately; old async results are ignored.
No local browser or container execution was performed by the connector.

C1 is the current scope; C2 pairing and C3 preservation still use existing
rbq contracts. Never merge UI authorization with native operations.

## Host lifecycle regression

The separate operator-views-host CI job exercises the real local gateway and
console using a temporary, synthetic module with the same mount API. It
requires no private Dash checkout. It checks anonymous denial, one module
import for both views, immediate logout clearing, delayed agenda and reconnect
responses, and remount on a subsequent sign-in. It is intentionally not an
assertion that the real Dash renderer is installed or that its visual parity
has been tested. The package check also verifies receipt byte count, refuses
in-tree symlinks, special files and deeply nested invalid JSON. Run the same
job locally with PLAYWRIGHT_MODULE set to the pinned Playwright module.

## Reconciliation — 30 November 2026

Reconciled with Rebekah main 0f92891012f090477e96a8871029060bdb3504e0, retaining published-binaries and
Change Set / Frog task correlation code and CI tests. The asset remains at
the reviewed Dash pin; do not silently repin it. Combined CI must pass before
removing the legacy rendering path. Prior CI 46432012122 was green;
OCI interoperability 46432012246 failed independently. No production rollout
or real-asset browser parity was verified in this connector session.

The operator-views-host CI job now also runs the exact checked-in module
through the real gateway with valid synthetic agenda and Frog projections.
It checks selection retention, text escaping, single module load, no external
requests, and logout/reconnect races for the real asset. Missing vendored
bytes fail this test; the synthetic mount API fixture remains separately tested.
The real-asset run still mocks upstream data, not a deployed image or live Frog.

## Runtime host preparation

The System panel now bounds its response, invalidates late service and inventory
responses on logout/reconnect/refresh, and immediately unmounts the runtime view.
When the checked-in operator module offers the optional `mountRuntimeInventory`
export, the panel passes only the raw runtime member. The local diagnostics
remain a separate disclosure. The current reviewed pin has no runtime export;
it intentionally retains the older display until a successful Dash build and
reviewed receipt can be adopted. The host browser fixture covers the additive
mount and the old pin, plus a delayed authenticated system response after logout.
No change to the pinned bundle or deployment is included.

## Preservation host and verified artifact import

Dash #53 merged at 071c2dfd6094d0884dc9aa8150918258fa8226fd. Its main
CI run 46583896543 passed all four jobs. The exact Actions artifact
15455852190 was checked against archive SHA-256
`f4335dbd62eef1003d86fced83899130f1b1d5b30a431736ae48640349856302`;
its module is 481074 bytes with SHA-256
`a9fccbba5a78373d26347e170901d7ed026df1dceb825fc53b33338dd2011111`.
The host supports both additive inventory exports and clears them with the
same request/session boundary. Until the checked-in bytes are replaced,
older pins display a conservative local fallback. The host fixture exercises
both paths. To adopt the downloaded, reviewed archive from an authorized
workstation, run:

```sh
python3 tools/import-operator-artifact.py /path/to/operator-views-071c2dfd.zip \
  --commit 071c2dfd6094d0884dc9aa8150918258fa8226fd \
  --archive-sha256 f4335dbd62eef1003d86fced83899130f1b1d5b30a431736ae48640349856302
python3 tests/operator-views.py
PLAYWRIGHT_MODULE=/absolute/path/to/playwright-core/index.mjs python3 tests/operator-views-host.py
```

Check the entire Actions run and trusted artifact digest before import. The
importer does not fetch, execute JavaScript, create a token, commit or deploy.
It checks archive and receipt integrity, refuses additional or oversized
entries, and stages the bytes, receipt and pin together (pin last). Review
and commit all three files in one change, only after the real browser fixture
passes. The public consumer receives only the explicitly reviewed static
asset, not the private producer source or credentials.

## Workspace (shared shell)

The pin points at RAGBAZ/ragbaz-dash `c91b9f0` (main after dash#102, #103, #107,
#108 and #109: the shared shell, its design pass, the capped Frog notice and the
Change Sets aspect). The bundle adds
`mountOperatorShell`, the control-room chrome Dash uses at `/shell`, and the
console mounts it in a **Workspace** tab. The tab is shown only when the
gateway advertises `operator_views` and the module exports the function; an
older bundle says so rather than falling back.

The console passes a `ShellSource`. It reads the gateway's own
`/api/v1/{oversight,frog-kanban,evidence,provenance}` documents through the
console's `api()` (bounded at 512 KiB). The shell never sees the token and
makes no requests of its own. It validates and projects each document with
Dash's `checkPushedView`, the same checks the cloud applies to pushed views.
The instance is `local` (no Dash pairing required, SUITE-TOPOLOGY D2), and
layout storage is keyed by a SHA-256 prefix of the session principal. Lock is
the console's own sign-out and reports whether `/api/logout` was confirmed.
Read-only: decisions stay in Review.

`tests/operator-views-host.py` checks the Workspace with both the synthetic
module (older-bundle message) and the actual vendored module through the real
gateway (Oversight reports "Ephor not available." on the fixture host, and
sign-out hides and clears the tab).
