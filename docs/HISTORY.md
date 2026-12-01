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

1. **Key.** The person makes an X25519 key on Dash (**Keys & access →
   Session history keys**). The private key stays in their browser, as a
   non-extractable WebCrypto key, and Dash stores only the public key.
2. **Pinning.** The operator pins that key explicitly with
   `REBEKAH_HISTORY_RECIPIENT=<base64url public key>`. Nothing fetches it. At
   start the gateway logs the key's SHA-256 fingerprint, so it can be compared
   with Dash. The gateway refuses to start if the key is invalid, if Mneme is
   off, or if no Dash push key is set.
3. **Sealing.** Every `REBEKAH_HISTORY_EXPORT_INTERVAL` seconds (default
   900), and only when the history changed, the gateway seals an export:
   - Format: `rebekah.sealed-history.v1`, built as ephemeral X25519 →
     HKDF-SHA256 → AES-256-GCM, with the header as associated data.
   - Contents: `rebekah.history-export.v1`, at most 20 recent sessions with
     their latest 20 messages, ≤192 KiB, using the bounded projections above.
   - Destination: `POST /api/connector/history`, primary Dash target only.
     Mirrors never receive it, and the RBQ transport does not carry it.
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
