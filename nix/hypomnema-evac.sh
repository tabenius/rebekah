#!/bin/bash
set -euo pipefail

# Hypomnema evacuation client for Rebekah
# Pushes pre-staged handoff bundles to Dash over the connector push credential

DASH_URL="${HYPNOMEMA_DASH_URL:-https://dash.ragbaz.cc}"
CRED="${REBEKAH_CONNECTOR_PUSH_CREDENTIAL:-${HYPNOMEMA_PUSH_CREDENTIAL:-}}"
BUNDLE_DIR="${HYPNOMEMA_BUNDLE_DIR:-/var/lib/rebekah/hypomnema}"
BUNDLE_FILE="${HYPNOMEMA_BUNDLE_FILE:-$BUNDLE_DIR/evac.bundle.tar.gz}"
MANIFEST_FILE="${HYPNOMEMA_MANIFEST_FILE:-$BUNDLE_DIR/bundle.json}"

if [[ -z "$CRED" ]]; then
  echo "hypomnema: no push credential configured" >&2
  exit 1
fi
if [[ ! -f "$BUNDLE_FILE" ]]; then
  echo "hypomnema: bundle not found: $BUNDLE_FILE" >&2
  exit 1
fi
if [[ ! -f "$MANIFEST_FILE" ]]; then
  echo "hypomnema: manifest not found: $MANIFEST_FILE" >&2
  exit 1
fi

# Read manifest
BUNDLE_ID="$(jq -r '.bundle_id // empty' "$MANIFEST_FILE")"
NAME="$(jq -r '.name // "hypomnema-evac"' "$MANIFEST_FILE")"
OBSERVED_AT="$(jq -r '.observed_at // empty' "$MANIFEST_FILE")"
ITEMS_JSON="$(jq -c '.items // []' "$MANIFEST_FILE")"

# Compute hashes
BUNDLE_HASH="$(sha256sum "$BUNDLE_FILE" | awk '{print $1}')"
B64="$(base64 -w0 "$BUNDLE_FILE")"

# Build payload
PAYLOAD="$(jq -cn \
  --arg schema "hypomnema.bundle.v1" \
  --arg bundle_id "$BUNDLE_ID" \
  --arg name "$NAME" \
  --argjson items "$ITEMS_JSON" \
  --arg data "$B64" \
  --arg content_type "application/gzip" \
  --argjson observed_at "$( [[ -n "$OBSERVED_AT" && "$OBSERVED_AT" != "null" ]] && echo "$OBSERVED_AT" || echo null )" \
  '{schema: $schema, bundle_id: $bundle_id, name: $name, observed_at: $observed_at, content_type: $content_type, items: $items, data: $data}')"

curl --fail --silent --show-error \
  --connect-timeout 10 --max-time 30 \
  -H "Authorization: Bearer $CRED" \
  -H "Content-Type: application/json" \
  --data "$PAYLOAD" \
  "$DASH_URL/api/connector/hypomnema/push"

echo
