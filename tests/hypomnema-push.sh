#!/bin/bash
# rebekah-hypomnema-push against a stub `mneme`: verify always runs before
# push, the credential travels only as a file path, and every guard fails closed.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
script="$here/../nix/hypomnema-evac.sh"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
mkdir "$work/bin"
cat >"$work/bin/mneme" <<'STUB'
#!/bin/bash
printf '%s\n' "$*" >>"$MNEME_STUB_LOG"
[[ "$1 $2" == "evac verify" && -n "${MNEME_STUB_REJECT:-}" ]] && exit 1
exit 0
STUB
chmod +x "$work/bin/mneme"
export PATH="$work/bin:$PATH" MNEME_STUB_LOG="$work/log"
printf 'synthetic' >"$work/bundle.json.gz"
printf 'rbkp_synthetic_secret' >"$work/cred"
chmod 600 "$work/cred"

expect_fail() {
  local name="$1"; shift
  : >"$work/log"
  if "$@" 2>/dev/null; then echo "FAIL: $name succeeded" >&2; exit 1; fi
  if grep -q "evac push" "$work/log"; then echo "FAIL: $name pushed" >&2; exit 1; fi
}

: >"$work/log"
bash "$script" "$work/bundle.json.gz" "$work/cred" >/dev/null
[[ "$(sed -n 1p "$work/log")" == "evac verify --bundle $work/bundle.json.gz" ]]
[[ "$(sed -n 2p "$work/log")" == "evac push --bundle $work/bundle.json.gz --credential-file $work/cred --endpoint https://dash.ragbaz.cc/api/connector/hypomnema/push" ]]
if grep -q rbkp_synthetic_secret "$work/log"; then echo "FAIL: token on argv" >&2; exit 1; fi

expect_fail "missing args" bash "$script"
expect_fail "missing bundle" bash "$script" "$work/none" "$work/cred"
expect_fail "http endpoint" bash "$script" "$work/bundle.json.gz" "$work/cred" http://dash.ragbaz.cc/x
chmod 644 "$work/cred"
expect_fail "readable credential" bash "$script" "$work/bundle.json.gz" "$work/cred"
chmod 600 "$work/cred"
expect_fail "rejected bundle" env MNEME_STUB_REJECT=1 bash "$script" "$work/bundle.json.gz" "$work/cred"
echo "ok: rebekah-hypomnema-push verifies before pushing, passes the token only as a file, fails closed"
