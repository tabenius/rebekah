#!/usr/bin/env bash
set -euo pipefail

# Ephor is opt-in. By default this tests the baseline image, where it is
# absent; REBEKAH_SMOKE_EPHOR=1 tests an image-ephor build with it enabled.
smoke_ephor="${REBEKAH_SMOKE_EPHOR:-0}"
if [[ "$smoke_ephor" == 1 ]]; then
  image="${REBEKAH_IMAGE:-rebekah:ephor}"
  # A local replica proves Litestream streams the audit chain; operators point
  # REBEKAH_EPHOR_REPLICA_URL at S3/R2, SFTP and so on instead.
  ephor_env=(-e REBEKAH_EPHOR_ENABLE=1
    -e REBEKAH_EPHOR_REPLICA_URL=file:///var/lib/rebekah/ephor/replica)
else
  image="${REBEKAH_IMAGE:-rebekah:latest}"
  ephor_env=()
fi
# Mneme (session history) is opt-in too: REBEKAH_SMOKE_MNEME=1 enables it.
smoke_mneme="${REBEKAH_SMOKE_MNEME:-0}"
mneme_env=()
if [[ "$smoke_mneme" == 1 ]]; then
  mneme_env=(-e REBEKAH_MNEME_ENABLE=1)
fi
runtime="${CONTAINER_RUNTIME:-docker}"
name="rebekah-smoke-$BASHPID"
fixture="$(mktemp -d)"
cleanup() {
  "$runtime" rm -f "$name" >/dev/null 2>&1 || true
  rm -rf -- "$fixture"
}
trap cleanup EXIT INT TERM

git -C "$fixture" init -q
git -C "$fixture" config user.name "Rebekah smoke test"
git -C "$fixture" config user.email "rebekah-smoke@invalid"
printf '# Rebekah smoke fixture\n' > "$fixture/README.md"
git -C "$fixture" add README.md
git -C "$fixture" commit -qm "fixture"
chmod -R a+rwX "$fixture"


"$runtime" run --rm -v "$fixture:/workspace" "$image" doctor

# Least-privilege run: the supervisor needs only CHOWN (set up state dirs),
# SETUID/SETGID (launch each service as its own uid), KILL (forward termination
# to the cross-uid children), and DAC_OVERRIDE (so a root `docker exec` of
# rebekah-govern can write the weftmark-owned ledger). Everything else Docker
# grants root by default is dropped, with no-new-privileges. Running the smoke
# test this way guards the minimal set against regressions.
"$runtime" run -d \
  --name "$name" \
  --read-only \
  --cap-drop=ALL \
  --cap-add=CHOWN --cap-add=DAC_OVERRIDE \
  --cap-add=SETUID --cap-add=SETGID --cap-add=KILL \
  --security-opt=no-new-privileges \
  --tmpfs /run/rebekah:rw,noexec,nosuid,size=16m \
  --tmpfs /tmp:rw,noexec,nosuid,size=64m,mode=1777 \
  -v "$fixture:/workspace" \
  -e REBEKAH_CHANGE_SET_ID=smoke-change-set \
  -e REBEKAH_ADMIN_PASSWORD=smoke-admin-pw \
  "${ephor_env[@]}" \
  "${mneme_env[@]}" \
  "$image" >/dev/null

for _ in $(seq 1 90); do
  if "$runtime" exec "$name" rebekah-health >/dev/null 2>&1; then
    "$runtime" exec "$name" rebekah-health
    # Capture doctor output before grepping: piping it straight into `grep -q`
    # lets grep close the pipe on its first match, and under `set -o pipefail`
    # the SIGPIPE'd rebekah-doctor (exit 141) then fails the script racily.
    doctor_out="$("$runtime" exec "$name" rebekah-doctor)"
    grep -q 'correlation/change_set_id=smoke-change-set' <<<"$doctor_out"
    grep -q 'ok      binary/nostoi' <<<"$doctor_out"
    grep -q 'ok      binary/rbq' <<<"$doctor_out"
    rbq_help="$("$runtime" exec "$name" rbq dash connector --help)"
    grep -q -- '--instance' <<<"$rbq_help"
    pair_help="$("$runtime" exec "$name" rebekah-dash-pair --help)"
    grep -q -- '--seal' <<<"$pair_help"
    # Opening the explicit headless backend creates no pairing or credential.
    # Only the gateway UID owns/reads it; agents cannot read pending nonces.
    "$runtime" exec --user 10005:10005 "$name" rbq dash \
      --credential-store /var/lib/rebekah/gateway/rbq-credentials --seal none credentials | \
      jq -e '.credentials == []' >/dev/null
    store_mode="$("$runtime" exec "$name" stat -c '%a:%u:%g' /var/lib/rebekah/gateway/rbq-credentials)"
    [[ "$store_mode" == '700:10005:10005' ]]
    if "$runtime" exec --user 10002:10002 "$name" ls /var/lib/rebekah/gateway/rbq-credentials >/dev/null 2>&1; then
      printf 'failed: RBQ credential store readable by an agent UID\n' >&2
      exit 1
    fi
    # Out-of-box model contract: OpenCode and Sylvae share the same local
    # Ollama model. The smoke image carries no weights, so assert configuration
    # here; v-BAZ separately tests cached/pulled model provisioning.
    "$runtime" exec "$name" jq -e \
      '.model == "ollama/qwen2.5:0.5b" and .small_model == "ollama/qwen2.5:0.5b" and
       .provider.ollama.options.baseURL == "http://127.0.0.1:11434/v1"' \
      /var/lib/rebekah/opencode/config/opencode/opencode.json >/dev/null
    "$runtime" exec "$name" weftmark \
      --repo /workspace --ledger /var/lib/rebekah/weftmark/ledger.jsonl \
      changeset create smoke-change-set \
      --goal "Verify governed Rebekah integration" --scope "contract:governance"
    "$runtime" exec "$name" nostoi verify \
      --format weftmark-ledger-v1 /var/lib/rebekah/weftmark/ledger.jsonl
    # Governance is asked for explicitly (rebekah-govern). With Ephor enabled
    # it passes; without it the Change Set must not become ready: the
    # connector fails closed and records why.
    if [[ "$smoke_ephor" == 1 ]]; then
      "$runtime" exec \
        -e EPHOR_POLICY_REVISION=smoke-v0 \
        "$name" rebekah-govern |
        jq -e '.ready == true and .evidence.evidence.state == "passed"' >/dev/null
      "$runtime" exec "$name" nostoi verify --format ephor-audit-v1 \
        /var/lib/rebekah/ephor/audit.sqlite
    else
      if govern_out="$("$runtime" exec "$name" rebekah-govern)"; then
        printf 'failed: rebekah-govern passed without Ephor\n' >&2
        exit 1
      fi
      jq -e '.ready == false and .evidence_exit != 0' >/dev/null <<<"$govern_out"
      grep -q 'ok      ephor/absent' <<<"$doctor_out"
      if "$runtime" exec "$name" sh -c 'command -v governance-http' >/dev/null 2>&1; then
        printf 'failed: the baseline image bundles governance-http\n' >&2
        exit 1
      fi
    fi
    # Containment invariant: a service UID must not be able to read another
    # service's state directory (0750, per-service group). opencode (10002)
    # must be denied the weftmark (10004), ollama (10001), and Ephor (10006)
    # state dirs, while
    # weftmark can still read its own.
    if "$runtime" exec --user 10002:10002 "$name" ls /var/lib/rebekah/weftmark >/dev/null 2>&1 \
      || "$runtime" exec --user 10002:10002 "$name" ls /var/lib/rebekah/ollama >/dev/null 2>&1 \
      || "$runtime" exec --user 10002:10002 "$name" ls /var/lib/rebekah/ephor >/dev/null 2>&1; then
      printf 'failed: cross-service state directory is readable (isolation broken)\n' >&2
      exit 1
    fi
    if ! "$runtime" exec --user 10004:10004 "$name" ls /var/lib/rebekah/weftmark >/dev/null 2>&1 \
      || ! "$runtime" exec --user 10006:10006 "$name" ls /var/lib/rebekah/ephor >/dev/null 2>&1; then
      printf 'failed: service cannot read its own state directory\n' >&2
      exit 1
    fi

    # API gateway: the authenticated entry point. The per-boot token lives in a
    # root-only (0600) file; the gateway UID (10005) and other service UIDs must
    # not be able to read it. An unauthenticated request is refused; an
    # authenticated one is proxied to the real WeftMark backend.
    if "$runtime" exec --user 10005:10005 "$name" cat /run/rebekah/gateway-token >/dev/null 2>&1 \
      || "$runtime" exec --user 10002:10002 "$name" cat /run/rebekah/gateway-token >/dev/null 2>&1; then
      printf 'failed: gateway token file is readable by a service UID\n' >&2
      exit 1
    fi
    gw_token="$("$runtime" exec "$name" cat /run/rebekah/gateway-token)"
    gw_unauth="$("$runtime" exec "$name" \
      curl -s -o /dev/null -w '%{http_code}' --max-time 5 \
      http://127.0.0.1:8080/weftmark/healthz)"
    if [[ "$gw_unauth" != 401 ]]; then
      printf 'failed: gateway allowed an unauthenticated request (got %s)\n' "$gw_unauth" >&2
      exit 1
    fi
    gw_auth="$("$runtime" exec "$name" \
      curl -s -o /dev/null -w '%{http_code}' --max-time 5 \
      -H "Authorization: Bearer $gw_token" \
      http://127.0.0.1:8080/weftmark/healthz)"
    if [[ "$gw_auth" != 200 ]]; then
      printf 'failed: gateway did not proxy an authenticated request (got %s)\n' "$gw_auth" >&2
      exit 1
    fi
    # An unexposed backend is 404 even with a valid token (sylvae stays opt-in).
    gw_hidden="$("$runtime" exec "$name" \
      curl -s -o /dev/null -w '%{http_code}' --max-time 5 \
      -H "Authorization: Bearer $gw_token" \
      http://127.0.0.1:8080/sylvae/)"
    if [[ "$gw_hidden" != 404 ]]; then
      printf 'failed: gateway exposed an opt-in backend (got %s)\n' "$gw_hidden" >&2
      exit 1
    fi
    # OpenCode is exposed by default now; reaching it through the gateway also
    # proves the gateway injects OpenCode's Basic auth (the client only holds the
    # gateway token). /global/health returns 200 once OpenCode is authenticated.
    gw_oc="$("$runtime" exec "$name" \
      curl -s -o /dev/null -w '%{http_code}' --max-time 5 \
      -H "Authorization: Bearer $gw_token" \
      http://127.0.0.1:8080/opencode/global/health)"
    if [[ "$gw_oc" != 200 ]]; then
      printf 'failed: gateway did not proxy OpenCode with injected Basic auth (got %s)\n' "$gw_oc" >&2
      exit 1
    fi
    # Web console: served static (unauthenticated shell), and /api/info authed.
    gw_ui="$("$runtime" exec "$name" \
      curl -s -o /dev/null -w '%{http_code}' --max-time 5 http://127.0.0.1:8080/ui/)"
    if [[ "$gw_ui" != 200 ]]; then
      printf 'failed: gateway did not serve the web console (got %s)\n' "$gw_ui" >&2
      exit 1
    fi
    gw_info="$("$runtime" exec "$name" \
      curl -s -o /dev/null -w '%{http_code}' --max-time 5 http://127.0.0.1:8080/api/info)"
    if [[ "$gw_info" != 401 ]]; then
      printf 'failed: /api/info was not authenticated (got %s)\n' "$gw_info" >&2
      exit 1
    fi

    # SQLite login: the seeded admin (password injected above) can log in, and the
    # minted session token authenticates the API. Wrong password is refused.
    gw_badlogin="$("$runtime" exec "$name" \
      curl -s -o /dev/null -w '%{http_code}' --max-time 5 -H 'Content-Type: application/json' \
      -X POST --data '{"username":"admin","password":"wrong"}' http://127.0.0.1:8080/api/login)"
    if [[ "$gw_badlogin" != 401 ]]; then
      printf 'failed: gateway accepted a bad password (got %s)\n' "$gw_badlogin" >&2
      exit 1
    fi
    gw_sess="$("$runtime" exec "$name" \
      curl -s --max-time 5 -H 'Content-Type: application/json' \
      -X POST --data '{"username":"admin","password":"smoke-admin-pw"}' http://127.0.0.1:8080/api/login \
      | sed -n 's/.*"token": *"\([^"]*\)".*/\1/p')"
    if [[ -z "$gw_sess" ]]; then
      printf 'failed: SQLite login did not return a session token\n' >&2
      exit 1
    fi
    gw_sess_info="$("$runtime" exec "$name" \
      curl -s -o /dev/null -w '%{http_code}' --max-time 5 \
      -H "Authorization: Bearer $gw_sess" http://127.0.0.1:8080/api/info)"
    if [[ "$gw_sess_info" != 200 ]]; then
      printf 'failed: SQLite session token did not authenticate (got %s)\n' "$gw_sess_info" >&2
      exit 1
    fi
    # The auth DB must be readable only by the gateway UID (10005), not others.
    if "$runtime" exec --user 10002:10002 "$name" cat /var/lib/rebekah/gateway/auth.db >/dev/null 2>&1; then
      printf 'failed: gateway auth DB is readable by another service UID\n' >&2
      exit 1
    fi

    # Secrets reach only the services that need them. OpenCode runs agents, so
    # its environment must hold no gateway, admin or oversight credential, even
    # though this run passes REBEKAH_ADMIN_PASSWORD with -e.
    oc_env="$("$runtime" exec --user 10002:10002 "$name" sh -c '
      for p in /proc/[0-9]*; do
        [ "${p#/proc/}" = "$$" ] && continue  # not this reader, whose script names it
        case "$(tr "\0" " " < "$p/cmdline" 2>/dev/null)" in
          *"opencode serve"*) tr "\0" "\n" < "$p/environ" ;;
        esac
      done')"
    if [[ -z "$oc_env" ]] || grep -qE '^(REBEKAH_ADMIN_PASSWORD|REBEKAH_GATEWAY_TOKEN|REBEKAH_DASH_PUSH_KEY|EPHOR_OVERSIGHT_TOKEN|REBEKAH_WEFTMARK_WRITE_TOKEN)=' <<<"$oc_env"; then
      printf 'failed: OpenCode can read a credential meant for another service\n' >&2
      exit 1
    fi
    # Human-in-the-loop: pending Ephor holds, for Dash, behind the gateway's auth.
    gw_oversight="$("$runtime" exec "$name" \
      curl -s -o /dev/null -w '%{http_code}' --max-time 5 http://127.0.0.1:8080/api/v1/oversight)"
    if [[ "$gw_oversight" != 401 ]]; then
      printf 'failed: /api/v1/oversight was not authenticated (got %s)\n' "$gw_oversight" >&2
      exit 1
    fi
    "$runtime" exec "$name" curl -sf --max-time 5 -H "Authorization: Bearer $gw_token" \
      http://127.0.0.1:8080/api/v1/oversight |
      jq -e --argjson on "$([[ "$smoke_ephor" == 1 ]] && echo true || echo false)" \
        '.schema == "rebekah.oversight.v1" and .source == "rebekah-gateway" and
         .stale == false and .enabled == $on and .decisions.oversight == $on and
         .decisions.review == true' >/dev/null
    "$runtime" exec "$name" curl -sf --max-time 5 -H "Authorization: Bearer $gw_token" \
      http://127.0.0.1:8080/api/v1/system |
      jq -e --arg state "$([[ "$smoke_ephor" == 1 ]] && echo enabled || echo absent)" \
        '.ephor.state == $state and .ephor.optional == true' >/dev/null
    # An agent must not decide its own hold: an enabled Ephor's reviewer routes
    # refuse a caller without EPHOR_OVERSIGHT_TOKEN, here OpenCode's UID.
    if [[ "$smoke_ephor" == 1 ]]; then
      for auth in "" "Authorization: Bearer not-the-oversight-token"; do
        ephor_decide="$("$runtime" exec --user 10002:10002 "$name" \
          curl -s -o /dev/null -w '%{http_code}' --max-time 5 ${auth:+-H "$auth"} \
          -H 'Content-Type: application/json' -X POST \
          --data '{"request_id":"smoke","decision":"approved","reviewer":"agent@example.com","rationale":"self"}' \
          http://127.0.0.1:9800/oversight/decide)"
        if [[ "$ephor_decide" != 401 ]]; then
          printf 'failed: Ephor accepted a decision without the reviewer token (got %s)\n' "$ephor_decide" >&2
          exit 1
        fi
      done
    fi

    # RB-3 governance gates (quorum, NDA) are enforced by the shipped gateway
    # module itself. Assert the image's own python3 can load it (so e.g.
    # unicodedata is present in the minimal image) and that both gates fail
    # closed. No Dash is needed: these are module-level decision functions,
    # exercised against the installed /usr/local/lib/rebekah/gateway.py.
    gw_py="$("$runtime" exec "$name" grep -oE '/nix/store/[^ ]+/bin/python3' \
      /usr/local/bin/rebekah-gateway | head -n1)"
    if [[ -z "$gw_py" ]]; then
      printf 'failed: could not find the gateway python interpreter in the image\n' >&2
      exit 1
    fi
    if ! "$runtime" exec -i "$name" "$gw_py" - <<'PY'
import importlib.util
spec = importlib.util.spec_from_file_location("gw", "/usr/local/lib/rebekah/gateway.py")
gw = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gw)
# H1/H2: an under-specified quorum hold is unverifiable, never met.
seats, reason = gw.count_quorum_seats(
    {"request_id": "h1", "policy": {"quorum": 2}}, final_actor="a@x", final_passkey=True)
assert seats is None and reason.startswith("quorum_missing_"), (seats, reason)
# A fully-bound hold seats distinct chain-anchored approvers; originator never seats.
seat = {"actor": "b@x", "revision": "r1", "subject": "s1", "policy_version": "p1",
        "passkeyConfirmed": True, "decision_evidence": {"entry_id": "e-b", "hash": "a" * 64}}
hold = {"request_id": "h1", "revision": "r1", "subject": "s1", "requested_by": "orig@x",
        "policy": {"quorum": 2, "version": "p1"}, "approvals": [seat]}
seats, reason = gw.count_quorum_seats(hold, final_actor="a@x", final_passkey=True)
assert seats == {"b@x", "a@x"}, (seats, reason)
# H3: an approval with no chain reference does not seat.
nochain = dict(hold, approvals=[dict(seat, decision_evidence=None)])
seats, _ = gw.count_quorum_seats(nochain, final_actor="a@x", final_passkey=True)
assert seats == {"a@x"}, seats
# H4: case / homoglyph variants collapse to one identity.
assert gw._canonical_actor("ALICE@x") == "alice@x"
# H5: the NDA gate fails closed with no verifier, and rejects self-authorization.
nda = {"authorized_by": "b@x", "passkeyConfirmed": True,
       "subject_digest": "ab12", "attestation": {}}
ok, why, *_ = gw.evaluate_nda_gate(nda, verifier=None)
assert not ok and why == "attestation_unverifiable", why
ok, why, *_ = gw.evaluate_nda_gate(nda, verifier=lambda a, **k: True, requester="b@x")
assert not ok and why == "self_authorization", why
print("ok")
PY
    then
      printf 'failed: the shipped gateway did not enforce the RB-3 governance gates\n' >&2
      exit 1
    fi

    if [[ "$smoke_ephor" == 1 ]]; then
      # Ephor's MCP gate, from OpenCode's side (UID 10002): its injected config
      # names the gate, a held tool call waits (-32002) and shows up for review
      # as mcp:weftmark, and neither the bridge socket behind the gate nor the
      # gate's reviewer token is within reach.
      gate_reply="$("$runtime" exec --user 10002:10002 "$name" bash -c '
        for p in /proc/[0-9]*; do
          [ "${p#/proc/}" = "$$" ] && continue
          case "$(tr "\0" " " < "$p/cmdline" 2>/dev/null)" in
            *"opencode serve"*) cfg="$(tr "\0" "\n" < "$p/environ" | grep "^OPENCODE_CONFIG_CONTENT=" | cut -d= -f2-)" ;;
          esac
        done
        auth="$(jq -r .mcp.weftmark.headers.Authorization <<<"$cfg")"
        url="$(jq -r .mcp.weftmark.url <<<"$cfg")"
        post() { curl -s --max-time 10 -X POST "$url" -H "Authorization: $auth" \
          -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" --data "$1"; }
        post "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"initialize\",\"params\":{\"protocolVersion\":\"2025-06-18\",\"capabilities\":{},\"clientInfo\":{\"name\":\"smoke\",\"version\":\"0\"}}}" >/dev/null
        post "{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/call\",\"params\":{\"name\":\"weft_handoff_create\",\"arguments\":{\"change_set_id\":\"smoke-change-set\"}}}"')"
      if ! jq -e '.error.code == -32002 and ._kagp.oversight_request_id != null' >/dev/null <<<"$gate_reply"; then
        printf 'failed: the MCP gate did not hold weft_handoff_create: %s\n' "$gate_reply" >&2
        exit 1
      fi
      "$runtime" exec "$name" curl -sf --max-time 10 -H "Authorization: Bearer $gw_token" \
        http://127.0.0.1:8080/api/v1/oversight |
        jq -e '.stale == false and any(.items[]; .source == "mcp:weftmark" and .action == "weft_handoff_create")' >/dev/null
      if [[ -n "$("$runtime" exec --user 10002:10002 "$name" bash -c \
        'echo "{}" | timeout 5 rebekah-mcp-bridge connect /run/rebekah/mcp/weftmark/mcp.sock' 2>/dev/null)" ]]; then
        printf 'failed: OpenCode reached the WeftMark MCP server around the gate\n' >&2
        exit 1
      fi
      if "$runtime" exec --user 10002:10002 "$name" bash -c '
        for p in /proc/[0-9]*; do
          [ "${p#/proc/}" = "$$" ] && continue
          case "$(tr "\0" " " < "$p/cmdline" 2>/dev/null)" in
            agent-proxy*) cat "$p/environ" >/dev/null 2>&1 && exit 0 ;;
          esac
        done
        exit 1'; then
        printf 'failed: OpenCode can read the MCP gate reviewer token\n' >&2
        exit 1
      fi
    fi

    history="$("$runtime" exec "$name" curl -sf --max-time 15 -H "Authorization: Bearer $gw_token" \
      http://127.0.0.1:8080/api/v1/history/status)"
    if [[ "$smoke_mneme" != 1 ]]; then
      jq -e '.status == "disabled" and .enabled == false' >/dev/null <<<"$history"
    else
      # The gateway reaches Mneme's index through the bridge (an empty index
      # still answers its status), and nothing else can.
      if ! jq -e '.status == "ready" and .enabled == true and .schema == "rebekah.history.v1"' >/dev/null <<<"$history"; then
        printf 'failed: the gateway could not read Mneme: %s\n' "$history" >&2
        exit 1
      fi
      "$runtime" exec "$name" curl -sf --max-time 15 -H "Authorization: Bearer $gw_token" \
        'http://127.0.0.1:8080/api/v1/history/sessions?limit=5' | jq -e '.status == "ready" and (.items | type) == "array"' >/dev/null
      if [[ -n "$("$runtime" exec --user 10002:10002 "$name" bash -c \
        'echo "{}" | timeout 5 rebekah-mcp-bridge connect /run/rebekah/mneme/mcp.sock' 2>/dev/null)" ]]; then
        printf 'failed: OpenCode reached Mneme history directly\n' >&2
        exit 1
      fi
      mneme_mode="$("$runtime" exec "$name" stat -c '%a:%u:%g' /var/lib/rebekah/mneme)"
      [[ "$mneme_mode" == '750:10008:10008' ]]
      pw_mode="$("$runtime" exec "$name" stat -c '%a:%u' /var/lib/rebekah/mneme/opencode-credential.json)"
      [[ "$pw_mode" == '400:10008' ]]
      if "$runtime" exec --user 10002:10002 "$name" ls /var/lib/rebekah/mneme >/dev/null 2>&1; then
        printf 'failed: an agent UID can read the history index\n' >&2
        exit 1
      fi
      # Mneme gets OpenCode's password as a file, never the gateway's secrets.
      leaks="$("$runtime" exec "$name" bash -c '
        seen=0
        for p in /proc/[0-9]*; do
          [ "${p#/proc/}" = "$$" ] && continue
          case "$(tr "\0" " " < "$p/cmdline" 2>/dev/null)" in
            "mneme collect"*|*"mcp-bridge.py serve /run/rebekah/mneme/"*)
              seen=$((seen + 1))
              # The gateway only reads: Mneme is never started with --admin.
              case "$(tr "\0" " " < "$p/cmdline")" in *"--admin"*) echo leak ;; esac
              grep -qaE "REBEKAH_GATEWAY_TOKEN|REBEKAH_ADMIN_PASSWORD|REBEKAH_DASH_PUSH_KEY|OPENCODE_SERVER_PASSWORD" "$p/environ" && echo leak ;;
          esac
        done
        echo "seen=$seen"')"
      if [[ "$leaks" == *leak* || "$leaks" != *"seen=2"* ]]; then
        printf 'failed: Mneme process environment check (%s)\n' "$leaks" >&2
        exit 1
      fi
    fi

    if [[ "$smoke_ephor" == 1 ]]; then
      audit_events="$("$runtime" exec "$name" curl -sf --max-time 5 http://127.0.0.1:9800/health | jq -r .events)"
      if ! [[ "$audit_events" =~ ^[0-9]+$ ]] || ((audit_events < 1)); then
        printf 'failed: Ephor recorded no audit events (%s)\n' "$audit_events" >&2
        exit 1
      fi
    fi

    # Restart on the same state: the entrypoint must set up state directories
    # the service UIDs already own, still without CAP_FOWNER.
    "$runtime" restart -t 30 "$name" >/dev/null
    for _ in $(seq 1 90); do
      if "$runtime" exec "$name" rebekah-health >/dev/null 2>&1; then
        restarted=1
        break
      fi
      if [[ "$("$runtime" inspect -f '{{.State.Running}}' "$name")" != true ]]; then
        break
      fi
      sleep 1
    done
    if [[ "${restarted:-}" != 1 ]]; then
      printf 'failed: Rebekah did not become healthy again after a restart\n' >&2
      "$runtime" logs --tail 40 "$name" >&2 || true
      exit 1
    fi
    if [[ "$smoke_ephor" == 1 ]]; then
      # The audit chain is durable: a restart reloads (and re-verifies) it.
      after="$("$runtime" exec "$name" curl -sf --max-time 5 http://127.0.0.1:9800/health | jq -r .events)"
      if ! [[ "$after" =~ ^[0-9]+$ ]] || ((after < audit_events)); then
        printf 'failed: the Ephor audit chain did not survive a restart (%s events before, %s after)\n' \
          "$audit_events" "$after" >&2
        exit 1
      fi
      # ... and Litestream streamed it to the replica.
      if [[ -z "$("$runtime" exec "$name" find /var/lib/rebekah/ephor/replica -type f 2>/dev/null | head -1)" ]]; then
        printf 'failed: Litestream wrote nothing to the audit replica\n' >&2
        "$runtime" logs --tail 40 "$name" >&2 || true
        exit 1
      fi
    fi

    # A requested stop is prompt and clean: the supervisor forwards TERM, waits
    # for its services, and exits 0 well inside the runtime's stop timeout.
    stop_started=$SECONDS
    "$runtime" stop -t 30 "$name" >/dev/null
    stop_seconds=$((SECONDS - stop_started))
    stop_code="$("$runtime" inspect -f '{{.State.ExitCode}}' "$name")"
    if ((stop_seconds > 15)) || [[ "$stop_code" != 0 ]]; then
      printf 'failed: stop took %ss with exit code %s (want <= 15s, 0)\n' \
        "$stop_seconds" "$stop_code" >&2
      "$runtime" logs --tail 20 "$name" >&2 || true
      exit 1
    fi

    if [[ "$smoke_ephor" == 1 ]]; then
      printf 'ok: Ephor opted in: governed WeftMark evidence passes, the MCP gate holds an agent tool call for review, nothing routes around it, and the audit chain survives a restart and streams to its replica\n'
    else
      printf 'ok: Ephor absent: nothing fails, and asking for governance fails closed\n'
    fi
    printf 'ok: core services, service isolation, authenticated gateway, SQLite login, web console, oversight view, fail-closed governance gates, scoped secrets, restart, and clean stop are healthy\n'
    exit 0
  fi
  if [[ "$("$runtime" inspect -f '{{.State.Running}}' "$name")" != true ]]; then
    break
  fi
  sleep 1
done

printf 'failed: Rebekah core services did not become healthy\n' >&2
"$runtime" logs "$name" >&2 || true
exit 1
