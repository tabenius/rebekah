# Session history (Mneme, opt-in)

Rebekah can keep a searchable index of its own OpenCode sessions, built by
[Mneme](https://github.com/tabenius/mneme). It is off by default. Set
`REBEKAH_MNEME_ENABLE=1` to turn it on.

## What runs

| Process | UID | Does |
| --- | --- | --- |
| `mneme collect --follow` | 10008 | Reads OpenCode over loopback (GET only) and indexes sessions into `/var/lib/rebekah/mneme/index.sqlite` (`0750`). |
| `rebekah-mcp-bridge serve … -- mneme mcp` | 10008 | Runs Mneme's read-only MCP server for each connection on `/run/rebekah/mneme/mcp.sock`, and admits only UID 10005 (the gateway, checked with `SO_PEERCRED`). |

- **Password.** The collector gets OpenCode's password as a fresh `0400` file
  owned by 10008. It is never put in Mneme's environment, and Mneme receives no
  other secret.
- **Retention.** `REBEKAH_MNEME_RETAIN` (e.g. `30d`) and
  `REBEKAH_MNEME_MAX_SIZE` (e.g. `1G`) are passed through to Mneme's retention.
- **Health.** `doctor` and `health` count Mneme only when it is enabled. An
  empty index is history state, not a health failure: a fresh OpenCode has no
  sessions, and Mneme reports that in its own status.

## Gateway views

All of these are authenticated, `GET` only, `schema: rebekah.history.v1`,
`trusted: false`:

| Route | Mneme tool | Bounds |
| --- | --- | --- |
| `/api/v1/history/status` | `history_index_status` | state, ok, healthy, integer counts only |
| `/api/v1/history/sessions?limit&cursor` | `history_list_sessions` | ≤50 items, whitelisted fields |
| `/api/v1/history/search?q&mode=ranked&limit&cursor` | `history_search` | `q` ≤200 chars, text ≤2000 chars per hit |
| `/api/v1/history/messages?session&limit&cursor` | `history_get_messages` | session id pattern-checked, text ≤2000 chars |

- **States.** Without Mneme every view is `status: "disabled"`. If the socket
  is unreachable or a query fails, the view is `unavailable` and Mneme's error
  text is not passed on.
- **Console.** It shows a History block under Runs, rendered with `textContent`.
- **Agents.** Agents cannot query the index: OpenCode (10002) is refused at the
  socket. That keeps recorded text from being fed back to an agent as if it
  were instructions.

## History stays on the host

None of these views is part of `DashPusher.views()`, and
`tests/gateway-history.py` checks that.

History may leave the host only **end-to-end encrypted to the same person**.
It is fully disclosed to them and readable by no service on the way: not
Dash, not R2, and not the gateway once it has sealed the data.

1. **Keys.** The person makes an X25519 key on Dash (**Keys & access →
   Session history keys**), one per browser. The private key stays in that
   browser as a non-extractable WebCrypto key, and Dash stores only the public
   key. A key made *with a backup file* can be imported in another browser:
   the file holds the private key sealed under a passphrase (PBKDF2-SHA256 →
   AES-256-GCM); both browsers keep it non-extractable.
2. **Pinning.** The operator pins the keys explicitly with
   `REBEKAH_HISTORY_RECIPIENT=<key> [<key> …]`: up to 8 base64url public keys,
   separated by spaces or commas (Dash shows one line with all active keys).
   Nothing fetches them. At start the gateway logs each key's SHA-256
   fingerprint, so they can be compared with Dash. The gateway refuses to
   start if a key is invalid, if there are more than 8, if Mneme is off, or if
   there is no Dash connection (a push key, or `REBEKAH_DASH_TRANSPORT=rbq`).
3. **Sealing.** Every `REBEKAH_HISTORY_EXPORT_INTERVAL` seconds (default
   900), and only when the history changed, the gateway seals an export:
   - Format: `rebekah.sealed-history.v1`, built as ephemeral X25519 →
     HKDF-SHA256 → AES-256-GCM, with the header as associated data.
   - Contents: `rebekah.history-export.v1`, at most 20 recent sessions with
     their latest 20 messages, ≤192 KiB, using the bounded projections above.
   - One envelope per pinned key, each with its own export id, tracked per
     key: a key Dash refuses (revoked: HTTP 422) is retried alone and never
     blocks the others.
   - Destination: `POST /api/connector/history` with a push key, or the
     closed `rbq dash connector history` action over a paired RBQ connector
     grant (Dash `/api/rbq/{id}/connector/history`). Primary Dash target only;
     mirrors never receive it.
   - Logging: content is never logged, only the HTTP outcome.
4. **Dash.** It accepts an envelope only if it is sealed to an active key whose
   owner can view this instance. It serves envelopes only to that owner, who
   opens them in the browser. See ragbaz-dash `docs/SEALED-HISTORY.md`.

Interoperability is pinned in both directions with synthetic known-answer
envelopes:
- `tests/sealed-history-webcrypto.json`, sealed by WebCrypto and opened here.
- Dash's `test/fixtures/sealed-history-python.json`, sealed here and opened by
  WebCrypto.

There is no key backup or passkey-PRF wrapping yet. If the browser loses the
key, revoke it on Dash and pin a new one.
