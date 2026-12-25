#!/bin/bash
# rebekah-hypomnema-push: send a reviewed Hypomnema bundle to Dash.
#
# This is a thin wrapper around Mneme, the bundle's producer and verifier.
# It never builds bundle JSON itself:
#   1. `mneme evac verify` checks the bundle offline: byte integrity, strict
#      parsing, every MVH referenced, and no UNREVIEWED DRAFT handoff.
#   2. `mneme evac push` uploads it with the push credential read from a
#      file, so the token never appears in argv or the environment of any
#      child process.
# Fails closed on a missing file, a world-readable credential, a failed
# verification or a non-https endpoint.
#
# Usage: rebekah-hypomnema-push BUNDLE CREDENTIAL_FILE [ENDPOINT]
set -euo pipefail

bundle="${1:-}"
credential="${2:-}"
endpoint="${3:-https://dash.ragbaz.cc/api/connector/hypomnema/push}"

fail() { printf 'rebekah-hypomnema-push: %s\n' "$1" >&2; exit 1; }

[[ -n "$bundle" && -n "$credential" ]] || fail "usage: rebekah-hypomnema-push BUNDLE CREDENTIAL_FILE [ENDPOINT]"
command -v mneme >/dev/null 2>&1 || fail "mneme is not installed"
[[ -f "$bundle" && ! -L "$bundle" ]] || fail "bundle is not a regular file: $bundle"
[[ -f "$credential" && ! -L "$credential" ]] || fail "credential is not a regular file"
mode="$(stat -c '%a' "$credential")"
(( (8#$mode & 8#077) == 0 )) || fail "credential file must be owner-only (chmod 600)"
[[ "$endpoint" == https://* ]] || fail "endpoint must be https"

# Offline first: nothing is sent unless Mneme accepts the bundle.
mneme evac verify --bundle "$bundle" >/dev/null || fail "bundle failed verification; nothing was sent"
exec mneme evac push --bundle "$bundle" --credential-file "$credential" --endpoint "$endpoint"
