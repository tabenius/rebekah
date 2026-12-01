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
It is fully disclosed to them and readable by no service on the way: not Dash,
not R2, and not the gateway after it has sealed the data. The planned shape is
below. It is not implemented yet.

1. **Key.** The person creates an X25519 key pair in their browser. The private
   key stays in that browser, either wrapped by a passkey-derived key (WebAuthn
   PRF) or exported by them. Dash stores only the public key and its
   fingerprint.
2. **Pairing.** The person pairs the instance with that public key through the
   console. This is never automatic, and the gateway pins the fingerprint.
3. **Sealing.** The gateway seals a history export to the pinned key with HPKE
   (X25519, HKDF-SHA256, ChaCha20-Poly1305). The export is the same bounded
   projections as above. The associated data binds the instance id, the export
   id and `observed_at`.
4. **Transport.** Dash relays and stores only ciphertext plus non-content
   metadata: sizes, times and the key fingerprint. It cannot render the
   history, and neither its MCP tools nor its staff can read it.
5. **Reading.** Only the person's browser decrypts, and it renders the result
   as untrusted text.

Until that exists, read history through the local console or the gateway API.
