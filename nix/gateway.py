#!/usr/bin/env python3
"""rebekah-gateway: the single authenticated entry point for Rebekah's API.

Rebekah's five services (OpenCode, Ollama, Sylvae, WeftMark, Ephor) bind loopback only
(security invariant #2). This gateway is the "authenticated TLS proxy" that
invariant points at: it is the one process that may face the local network / a
GUI / a human-in-the-loop guest, it authenticates every request, and it forwards
only the allow-listed routes to the loopback backends.

Auth follows what flagship agent/kanban orchestrators use, offering both the
common *internal* and the common *external* scheme; a request is authorized if
EITHER enabled scheme accepts it:

  * token  (internal) -- a static ``Authorization: Bearer <token>`` API token,
    the near-universal machine / LAN / CI credential. Constant-time compared.
  * oidc   (external) -- an ``Authorization: Bearer <JWT>`` access token from an
    OIDC / OAuth2 identity provider (SSO), verified against the issuer's JWKS.
    This is the scheme flagship projects expose to human GUI users.

It fails closed:
  * binding beyond loopback without TLS is refused (never ship tokens in the
    clear on the LAN);
  * with no auth scheme configured at all it refuses to start (never an open
    proxy);
  * an unknown / not-exposed route is 404, an unauthenticated request is 401,
    an upstream error is 502 -- backend details are never leaked.

PyJWT is imported lazily, only when OIDC is configured, so the token path (and
the whole off-grid story) works with the Python standard library alone.
"""

from __future__ import annotations

import base64
import hashlib
import hmac
import http.client
import importlib.util
import json
import mimetypes
import os
import posixpath
import re
import secrets
import socket
import stat
import sqlite3
import ssl
import subprocess
import sys
import threading
import time
import unicodedata
from datetime import datetime, timezone
import urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

# Resolve bundled helpers beside this file, never through the current directory
# or a caller-controlled PYTHONPATH. This also supports importlib/runpy consumers.
_core_path = Path(__file__).resolve().with_name("gateway_core")
_core_spec = importlib.util.spec_from_file_location("_rebekah_gateway_core", _core_path / "__init__.py", submodule_search_locations=[str(_core_path)])
_core = importlib.util.module_from_spec(_core_spec)
sys.modules[_core_spec.name] = _core
_core_spec.loader.exec_module(_core)
bounded_response_read = _core.bounded_response_read
_agenda_text = _core.agenda_text
_agenda_time = _core.agenda_time
_agenda_count = _core.agenda_count
_iso_now = _core.iso_now

# --- configuration (runtime env only; no secrets baked into the image) -------

LOOPBACK = {"127.0.0.1", "::1", "localhost"}
# Hop-by-hop headers must not be forwarded (RFC 7230 6.1), plus the ones that
# carry the *client's* credential to the gateway -- the gateway is the trust
# boundary and re-authenticates to backends itself.
HOP_BY_HOP = {
    "connection", "keep-alive", "proxy-authenticate", "proxy-authorization",
    "te", "trailer", "transfer-encoding", "upgrade", "host", "authorization",
}

# Where the opt-in Ephor integration stands (entrypoint.sh ephor_state).
EPHOR_STATES = ("absent", "disabled", "external", "enabled")
# Ephor's MCP gates (agent-proxy in front of a service's MCP tools), by name.
GATE_NAME_RE = re.compile(r"^[a-z][a-z0-9-]{0,31}$")


def _split_hostport(value, default_port):
    host, _, port = value.partition(":")
    return host or "127.0.0.1", int(port) if port else default_port


def _int_env(env, name, default):
    try:
        return int(env.get(name, str(default)))
    except ValueError:
        return -1  # reported by validate()


def operator_views_available(ui_dir):
    """Advertise only a complete, pinned local bundle. This is package
    integrity, not a signature or authorization; the packaged UI is trusted."""
    root = os.path.realpath(ui_dir)
    directory = os.path.join(root, "operator-views")
    try:
        if not stat.S_ISDIR(os.lstat(directory).st_mode):
            return False

        def read(name, limit):
            path = os.path.join(directory, name)
            # Refuse even in-tree symlinks and special files. O_NONBLOCK also
            # prevents an accidentally substituted FIFO from stalling a reader.
            if not stat.S_ISREG(os.lstat(path).st_mode):
                raise ValueError("not a packaged regular file")
            flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0)
            fd = os.open(path, flags)
            with os.fdopen(fd, "rb") as handle:
                metadata = os.fstat(handle.fileno())
                if not stat.S_ISREG(metadata.st_mode) or metadata.st_size > limit:
                    raise ValueError("invalid operator asset")
                data = handle.read(limit + 1)
            if len(data) > limit:
                raise ValueError("operator asset too large")
            return data
        pin = json.loads(read("PIN.json", 4096))
        receipt = json.loads(read("PROVENANCE.json", 8192))
        if (pin.get("schema") != "rebekah.operator-views-pin.v1"
                or pin.get("source") != "https://github.com/RAGBAZ/ragbaz-dash"
                or not re.fullmatch(r"[a-f0-9]{40}", pin.get("commit", ""))
                or pin.get("version") != "ragbaz-operator-views.v1"
                or pin.get("asset") != "operator-views.js"
                or receipt.get("schema") != "rebekah.vendored-asset.v1"
                or any(receipt.get(k) != pin[k] for k in ("source", "commit", "version", "asset"))):
            return False
        payload = read(pin["asset"], 2 * 1024 * 1024)
        return (bool(payload) and type(receipt.get("bytes")) is int
                and receipt["bytes"] == len(payload)
                and receipt.get("sha256") == hashlib.sha256(payload).hexdigest())
    except (OSError, ValueError, TypeError, AttributeError, KeyError, RecursionError):
        return False


class Config:
    def __init__(self, env=None):
        env = os.environ if env is None else env
        self.host = env.get("REBEKAH_GATEWAY_HOST", "127.0.0.1").strip() or "127.0.0.1"
        self.port = int(env.get("REBEKAH_GATEWAY_PORT", "8080"))
        self.tls_cert = env.get("REBEKAH_GATEWAY_TLS_CERT", "").strip()
        self.tls_key = env.get("REBEKAH_GATEWAY_TLS_KEY", "").strip()
        self.max_body = int(env.get("REBEKAH_GATEWAY_MAX_BODY", str(32 * 1024 * 1024)))
        self.timeout = float(env.get("REBEKAH_GATEWAY_TIMEOUT", "120"))
        state_dir = env.get("REBEKAH_STATE_DIR", "/var/lib/rebekah").strip()
        self.nostoi_bin = env.get("REBEKAH_NOSTOI_BIN", "nostoi").strip() or "nostoi"
        self.nostoi_ledger = env.get(
            "REBEKAH_NOSTOI_LEDGER", state_dir + "/gateway/nostoi.jsonl"
        ).strip()
        self.runtime_snapshot = env.get("REBEKAH_RUNTIME_STATUS", env.get("RAGBAZ_RUNTIME_STATUS", "")).strip()
        # Explicit opt-in: this minimal observation may also be sent to linked Dash.
        self.preservation_dir = env.get("REBEKAH_PRESERVATION_DIR", "").strip()
        self.ci_snapshot_dir = env.get("REBEKAH_CI_SNAPSHOT_DIR", "").strip()
        # Private, operator-selected read-only artifact directory; never scan the host.
        self.daily_agenda_dir = env.get("REBEKAH_DAILY_AGENDA_DIR", "").strip()
        # Mneme's history index (opt-in), reachable only through this socket,
        # whose bridge admits only the gateway's UID. Never pushed to Dash.
        self.mneme_socket = env.get("REBEKAH_MNEME_SOCKET", "").strip()
        # Sealed history export: the public X25519 keys (base64url, 32 bytes) of
        # the person's browsers history may be disclosed to, separated by spaces
        # or commas (one key per browser). Pinned by the operator, never fetched;
        # Dash only ever receives ciphertext, one envelope per key.
        self.history_recipient = env.get("REBEKAH_HISTORY_RECIPIENT", "").strip()
        try:
            self.history_recipients = history_recipients(self.history_recipient) if self.history_recipient else []
        except ValueError:
            self.history_recipients = []  # validate() reports why
        self.history_interval = _int_env(env, "REBEKAH_HISTORY_EXPORT_INTERVAL", 900)

        # Optional forge enumeration: space-separated provider/repo|token entries
        # (e.g. "github/tabenius/frog|ghp_xxx gitlab/group/project|glpat-yyy").
        # Token is a literal or file:/path/to/token. Empty = no forge view.
        self.forge_repos = []
        for entry in env.get("REBEKAH_FORGE_REPOS", "").split():
            name, sep, token = entry.partition("|")
            name = name.strip()
            token = token.strip()
            if not sep or not name or not token:
                continue
            if token.startswith("file:"):
                try:
                    with open(token[5:]) as handle:
                        token = handle.read().strip()
                except OSError:
                    continue
            self.forge_repos.append((name, token))

        # Internal (token) scheme.
        self.token = env.get("REBEKAH_GATEWAY_TOKEN", "")

        # External (OIDC) scheme.
        self.oidc_issuer = env.get("REBEKAH_OIDC_ISSUER", "").strip()
        self.oidc_audience = env.get("REBEKAH_OIDC_AUDIENCE", "").strip()
        self.oidc_jwks_uri = env.get("REBEKAH_OIDC_JWKS_URI", "").strip()
        self.oidc_algorithms = (
            env.get("REBEKAH_OIDC_ALGORITHMS", "RS256 RS384 RS512 ES256 ES384").split()
        )
        self.oidc_required_scope = env.get("REBEKAH_OIDC_REQUIRED_SCOPE", "").strip()
        self.oidc_allowed_subjects = set(
            env.get("REBEKAH_OIDC_ALLOWED_SUBJECTS", "").split()
        )

        # Which backends are reachable through the gateway. WeftMark (the
        # coordination / evidence / review board -- the "kanban" surface) is the
        # safe default; OpenCode drives agents so it is opt-in.
        exposed = env.get("REBEKAH_GATEWAY_EXPOSE", "weftmark opencode ollama").split()

        oc_host = env.get("OPENCODE_HOST", "127.0.0.1").strip() or "127.0.0.1"
        oc_port = int(env.get("OPENCODE_PORT", "4096"))
        sy_host = env.get("SYLVAE_HOST", "127.0.0.1").strip() or "127.0.0.1"
        sy_port = int(env.get("SYLVAE_PORT", "8971"))
        wm_host = env.get("WEFTMARK_HOST", "127.0.0.1").strip() or "127.0.0.1"
        wm_port = int(env.get("WEFTMARK_PORT", "8765"))
        frog_host = env.get("FROG_HOST", "127.0.0.1").strip()
        if frog_host == "localhost":
            frog_host = "127.0.0.1"
        frog_port = _int_env(env, "FROG_PORT", 8788)
        ol_host, ol_port = _split_hostport(
            env.get("OLLAMA_HOST", "127.0.0.1:11434").strip(), 11434
        )
        ep_host = env.get("EPHOR_HOST", "127.0.0.1").strip() or "127.0.0.1"
        ep_port = int(env.get("EPHOR_PORT", "9800"))
        oc_pw = env.get("OPENCODE_SERVER_PASSWORD", "")

        # Ephor is opt-in: the supervisor says where it stands (see
        # ephor_state in entrypoint.sh). Only a bridge supervised here is a
        # backend; otherwise there is nothing on EPHOR_PORT to reach.
        state = env.get("REBEKAH_EPHOR_STATE", "absent").strip()
        self.ephor_state = state if state in EPHOR_STATES else "absent"

        catalogue = {
            "weftmark": (wm_host, wm_port, None),
            "opencode": (oc_host, oc_port,
                         ("opencode", oc_pw) if oc_pw else None),
            "sylvae": (sy_host, sy_port, None),
            "ollama": (ol_host, ol_port, None),
            "frog": (frog_host, frog_port, None),
        }
        if self.ephor_state == "enabled":
            catalogue["ephor"] = (ep_host, ep_port, None)
        self.backends = {name: catalogue[name] for name in exposed if name in catalogue}
        # Every loopback backend, exposed or not, for the gateway's own calls
        # (the oversight view and applying decisions from Dash). Exposure only
        # decides what a client may reach through the proxy.
        self.internal = catalogue

        # Human-in-the-loop decisions from Dash, applied locally. Each is off
        # unless its credential is set; the supervisor mints both per boot and
        # gives them to the gateway (and the one backend that checks each) only.
        self.ephor_oversight_token = (
            env.get("EPHOR_OVERSIGHT_TOKEN", "").strip()
            if self.ephor_state == "enabled" else "")
        # Ephor's MCP gates hold agents' tool calls too; the supervisor names
        # each one's reviewer endpoint ("weftmark=127.0.0.1:9102 ..."), always
        # loopback, and gives the gateway their shared reviewer token.
        self.mcp_gates = {}
        if self.ephor_state == "enabled":
            for item in env.get("REBEKAH_MCP_GATES", "").split():
                name, _, hostport = item.partition("=")
                host, _, port = hostport.rpartition(":")
                if GATE_NAME_RE.match(name) and host in LOOPBACK and port.isdigit():
                    self.mcp_gates[name] = (host, int(port))
        self.mcp_gate_token = (
            env.get("REBEKAH_MCP_GATE_OVERSIGHT_TOKEN", "").strip() if self.mcp_gates else "")
        self.weftmark_write_token = env.get("REBEKAH_WEFTMARK_WRITE_TOKEN", "").strip()
        self.unknown_exposed = [
            name for name in exposed if name not in catalogue and name != "ephor"]
        self.ephor_not_enabled = "ephor" in exposed and "ephor" not in catalogue

        # Built-in web console (served static, same-origin). On by default; the
        # data calls it makes still go through the authenticated proxy.
        self.ui_enabled = env.get("REBEKAH_GATEWAY_UI", "1").strip() not in ("0", "")
        self.ui_dir = env.get(
            "REBEKAH_GATEWAY_UI_DIR", "/usr/local/share/rebekah/ui"
        ).strip()

        # SQLite username/password login (the default browser sign-in). On first
        # start it seeds a default admin user; a successful login mints an opaque
        # bearer session token. Password hashing is scrypt (stdlib). No secret is
        # baked into the image -- the admin password is provided at runtime or a
        # random one is generated and logged once.
        self.password_enabled = env.get("REBEKAH_AUTH_PASSWORD", "1").strip() not in ("0", "")
        self.auth_db = env.get(
            "REBEKAH_AUTH_DB", "/var/lib/rebekah/gateway/auth.db"
        ).strip()
        self.admin_user = env.get("REBEKAH_ADMIN_USER", "admin").strip() or "admin"
        self.admin_password = env.get("REBEKAH_ADMIN_PASSWORD", "")
        self.session_ttl = int(env.get("REBEKAH_SESSION_TTL", str(12 * 3600)))

        # Pushing to RAGBAZ Dash (optional). For an instance with no public
        # address: the gateway calls out to Dash over https with a push key
        # issued there, and Dash never connects in. Both must be set, or neither.
        self.dash_url = env.get("REBEKAH_DASH_URL", "").strip().rstrip("/")
        self.dash_push_key = env.get("REBEKAH_DASH_PUSH_KEY", "").strip()
        self.dash_transport = env.get("REBEKAH_DASH_TRANSPORT", "push-key").strip()
        self.dash_credential_store = env.get("REBEKAH_DASH_CREDENTIAL_STORE", "").strip()
        self.dash_instance_id = env.get("REBEKAH_DASH_INSTANCE_ID", "").strip()
        self.dash_credential_id = env.get("REBEKAH_DASH_CREDENTIAL_ID", "auto").strip()
        self.dash_credential_seal = env.get("REBEKAH_DASH_CREDENTIAL_SEAL", "secret-service").strip()
        self.rbq = env.get("REBEKAH_RBQ", "/usr/local/bin/rbq").strip()
        # Published binaries (rbq's binaries layer) are an opt-in read-only view.
        self.binaries = env.get("REBEKAH_BINARIES", "").strip() == "enabled"
        # A read-only rbq object root holding only the binaries layer (see rebekah-run).
        self.rbq_storage_root = env.get("REBEKAH_RBQ_STORAGE_ROOT", "").strip()
        if self.dash_transport == "rbq":
            # Explicit selection only, never an automatic fallback between keys.
            self.dash_push_key = ""
        self.dash_poll = _int_env(env, "REBEKAH_DASH_POLL_INTERVAL", 30)
        self.dash_heartbeat = _int_env(env, "REBEKAH_DASH_PUSH_INTERVAL", 300)
        # Extra push targets ("mirrors"): a local Dash next to production or,
        # later, many. Comma-separated url|key pairs; neither the key alphabet
        # (rbkp_...) nor a plain origin contains "," or "|", so both are safe
        # separators. Mirrors receive every view and answer refresh polls, but
        # never take commands: a click on a test Dash must not move the real
        # instance (see DashPusher commands=False).
        self.dash_mirrors = []
        for entry in env.get("REBEKAH_DASH_MIRRORS", "").split(","):
            entry = entry.strip()
            if not entry:
                continue
            url, sep, key = entry.partition("|")
            self.dash_mirrors.append((url.strip().rstrip("/"), key.strip()) if sep else (entry, ""))

    @property
    def dash_enabled(self):
        return bool(self.dash_url or self.dash_push_key or self.dash_mirrors or self.dash_credential_store or self.dash_transport != "push-key")

    @property
    def dash_targets(self):
        """(url, key) pairs, primary first: one pusher thread each."""
        targets = []
        if self.dash_url and (self.dash_push_key or self.dash_transport == "rbq"):
            targets.append((self.dash_url, self.dash_push_key))
        return targets + self.dash_mirrors

    @property
    def tls_enabled(self):
        return bool(self.tls_cert and self.tls_key)

    @property
    def oidc_enabled(self):
        return bool(self.oidc_issuer and self.oidc_audience)

    @property
    def token_enabled(self):
        return bool(self.token)

    def jwks_uri(self):
        if self.oidc_jwks_uri:
            return self.oidc_jwks_uri
        return self.oidc_issuer.rstrip("/") + "/.well-known/jwks.json"

    def validate(self):
        """Return a list of fatal misconfigurations (fail closed on any)."""
        problems = []
        if self.host not in LOOPBACK and not self.tls_enabled:
            problems.append(
                "refusing to bind %s without TLS: set REBEKAH_GATEWAY_TLS_CERT/"
                "_KEY, or bind 127.0.0.1 and front it with a TLS proxy" % self.host
            )
        if not (self.token_enabled or self.oidc_enabled or self.password_enabled):
            problems.append(
                "no auth configured: keep REBEKAH_AUTH_PASSWORD=1 (SQLite login, "
                "the default), or set REBEKAH_GATEWAY_TOKEN (internal) and/or "
                "REBEKAH_OIDC_ISSUER + REBEKAH_OIDC_AUDIENCE (external)"
            )
        if self.tls_cert and not self.tls_key:
            problems.append("REBEKAH_GATEWAY_TLS_CERT set without REBEKAH_GATEWAY_TLS_KEY")
        if self.tls_key and not self.tls_cert:
            problems.append("REBEKAH_GATEWAY_TLS_KEY set without REBEKAH_GATEWAY_TLS_CERT")
        if self.dash_enabled:
            problems.extend(dash_problems(self))
        if self.history_recipient:
            try:
                self.history_recipients = history_recipients(self.history_recipient)
            except ValueError as exc:
                problems.append("REBEKAH_HISTORY_RECIPIENT: %s" % exc)
            if not self.mneme_socket:
                problems.append("REBEKAH_HISTORY_RECIPIENT needs Mneme (REBEKAH_MNEME_ENABLE=1)")
            if not self.dash_enabled:
                problems.append("REBEKAH_HISTORY_RECIPIENT needs a Dash connection: a push key "
                                "(REBEKAH_DASH_URL + REBEKAH_DASH_PUSH_KEY) or REBEKAH_DASH_TRANSPORT=rbq")
            if not 60 <= self.history_interval <= 86400:
                problems.append("REBEKAH_HISTORY_EXPORT_INTERVAL must be 60..86400 seconds")
        if self.daily_agenda_dir and not os.path.isabs(self.daily_agenda_dir):
            problems.append("REBEKAH_DAILY_AGENDA_DIR must be an absolute directory path")
        if self.rbq_storage_root and not os.path.isabs(self.rbq_storage_root):
            problems.append("REBEKAH_RBQ_STORAGE_ROOT must be an absolute directory path")
        if "frog" in self.backends:
            host, port, _ = self.backends["frog"]
            if host not in LOOPBACK or not 1 <= port <= 65535:
                problems.append("Frog must be a loopback source with an explicit valid FROG_PORT")
        if not self.backends:
            problems.append(
                "no exposed backends: set REBEKAH_GATEWAY_EXPOSE to a subset of "
                "weftmark opencode sylvae ollama ephor frog"
            )
        return problems


# --- OIDC verification (lazy: PyJWT only loaded when OIDC is configured) ------

class OidcVerifier:
    def __init__(self, cfg):
        self.cfg = cfg
        self._lock = threading.Lock()
        self._jwk_client = None

    def _client(self):
        # Built once, then reused; PyJWKClient caches keys and refreshes on
        # unknown kid, so JWKS is not refetched per request.
        if self._jwk_client is None:
            with self._lock:
                if self._jwk_client is None:
                    import jwt  # noqa: PLC0415 (lazy by design)
                    self._jwk_client = jwt.PyJWKClient(self.cfg.jwks_uri())
        return self._jwk_client

    def verify(self, token):
        """Return the subject on a valid token, else None."""
        import jwt  # noqa: PLC0415
        try:
            signing_key = self._client().get_signing_key_from_jwt(token)
            claims = jwt.decode(
                token,
                signing_key.key,
                algorithms=self.cfg.oidc_algorithms,
                audience=self.cfg.oidc_audience,
                issuer=self.cfg.oidc_issuer,
                options={"require": ["exp", "iss", "aud"]},
            )
        except Exception:  # noqa: BLE001 -- any failure denies, fail closed
            return None
        sub = claims.get("sub")
        if not sub:
            return None
        if self.cfg.oidc_allowed_subjects and sub not in self.cfg.oidc_allowed_subjects:
            return None
        if self.cfg.oidc_required_scope:
            scopes = set(str(claims.get("scope", "")).split()) | set(claims.get("scp", []) or [])
            if self.cfg.oidc_required_scope not in scopes:
                return None
        return sub


# --- SQLite username/password login ------------------------------------------

class PasswordStore:
    """SQLite-backed users + opaque bearer sessions; scrypt password hashing.

    Only session-token *hashes* are stored, so a leaked DB never yields a live
    bearer directly. All access is serialized under a lock (one shared
    connection across the gateway's threads).
    """

    def __init__(self, path, session_ttl):
        self.session_ttl = session_ttl
        parent = os.path.dirname(path)
        if parent:
            os.makedirs(parent, exist_ok=True)
        self._lock = threading.Lock()
        self._db = sqlite3.connect(path, check_same_thread=False)
        # The parent directory is normally 0700 in the image, but keep the
        # credential database private even when an operator chooses another
        # state path or copies it out of the volume.
        os.chmod(path, 0o600)
        with self._lock:
            self._db.execute("PRAGMA journal_mode=WAL")
            self._db.execute(
                "CREATE TABLE IF NOT EXISTS users "
                "(username TEXT PRIMARY KEY, salt BLOB, hash BLOB, created INTEGER)")
            self._db.execute(
                "CREATE TABLE IF NOT EXISTS sessions "
                "(token_hash TEXT PRIMARY KEY, username TEXT, expires INTEGER)")
            self._db.commit()

    @staticmethod
    def _derive(password, salt):
        return hashlib.scrypt(password.encode("utf-8"), salt=salt, n=16384, r=8, p=1, dklen=32)

    def user_count(self):
        with self._lock:
            return self._db.execute("SELECT COUNT(*) FROM users").fetchone()[0]

    def upsert_user(self, username, password):
        salt = secrets.token_bytes(16)
        derived = self._derive(password, salt)
        with self._lock:
            self._db.execute(
                "INSERT OR REPLACE INTO users (username, salt, hash, created) VALUES (?,?,?,?)",
                (username, salt, derived, int(time.time())))
            self._db.commit()

    def verify(self, username, password):
        with self._lock:
            row = self._db.execute(
                "SELECT salt, hash FROM users WHERE username=?", (username,)).fetchone()
        if not row:
            # Spend comparable work so a missing user isn't a timing oracle.
            self._derive(password, b"\x00" * 16)
            return False
        return hmac.compare_digest(self._derive(password, row[0]), row[1])

    def create_session(self, username):
        token = secrets.token_urlsafe(32)
        token_hash = hashlib.sha256(token.encode("utf-8")).hexdigest()
        expires = int(time.time()) + self.session_ttl
        with self._lock:
            self._db.execute(
                "INSERT OR REPLACE INTO sessions (token_hash, username, expires) VALUES (?,?,?)",
                (token_hash, username, expires))
            self._db.commit()
        return token, expires

    def principal_for_token(self, token):
        token_hash = hashlib.sha256(token.encode("utf-8")).hexdigest()
        with self._lock:
            row = self._db.execute(
                "SELECT username, expires FROM sessions WHERE token_hash=?", (token_hash,)).fetchone()
        if not row:
            return None
        if row[1] < int(time.time()):
            with self._lock:
                self._db.execute("DELETE FROM sessions WHERE token_hash=?", (token_hash,))
                self._db.commit()
            return None
        return row[0]

    def revoke(self, token):
        token_hash = hashlib.sha256(token.encode("utf-8")).hexdigest()
        with self._lock:
            self._db.execute("DELETE FROM sessions WHERE token_hash=?", (token_hash,))
            self._db.commit()


class Authenticator:
    def __init__(self, cfg):
        self.cfg = cfg
        self.oidc = OidcVerifier(cfg) if cfg.oidc_enabled else None
        self.passwords = None
        if cfg.password_enabled:
            try:
                self.passwords = PasswordStore(cfg.auth_db, cfg.session_ttl)
                if self.passwords.user_count() == 0:
                    self._seed_admin(cfg)
            except Exception as exc:  # noqa: BLE001 -- degrade, never crash
                sys.stderr.write(
                    "rebekah-gateway: password login unavailable (%s)\n" % exc)
                self.passwords = None

    def _seed_admin(self, cfg):
        """Seed the first user. A generated password goes to a 0600 file in the
        gateway's own 0700 state dir, never to the log: container logs end up in
        the host journal, readable long after "shown once". If the file cannot
        be written, nothing is seeded and the next start tries again."""
        if cfg.admin_password:
            self.passwords.upsert_user(cfg.admin_user, cfg.admin_password)
            return
        pw = secrets.token_urlsafe(18)
        path = os.path.join(os.path.dirname(os.path.abspath(cfg.auth_db)),
                            "initial-admin-password")
        try:
            fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC | os.O_NOFOLLOW,
                         0o600)
            with os.fdopen(fd, "w") as fh:
                fh.write(pw + "\n")
            os.chmod(path, 0o600)
        except OSError as exc:
            sys.stderr.write(
                "rebekah-gateway: could not write %s (%s); admin user not "
                "seeded, set REBEKAH_ADMIN_PASSWORD or fix the state dir\n"
                % (path, exc.strerror or exc))
            return
        self.passwords.upsert_user(cfg.admin_user, pw)
        sys.stderr.write(
            "rebekah-gateway: seeded admin user %r; its generated password is in "
            "%s (read it, then delete the file)\n" % (cfg.admin_user, path))

    @property
    def password_active(self):
        return self.passwords is not None

    def principal(self, authorization_header):
        """Return a principal string if the request is authorized, else None."""
        credential = _core.bearer_credential(authorization_header)
        if not credential:
            return None
        if self.cfg.token_enabled and hmac.compare_digest(credential, self.cfg.token):
            return "token:local"
        if self.passwords is not None:
            user = self.passwords.principal_for_token(credential)
            if user is not None:
                return "user:" + user
        if self.oidc is not None:
            sub = self.oidc.verify(credential)
            if sub is not None:
                return "oidc:" + sub
        return None

    def login(self, username, password):
        """Verify credentials and mint a session; returns (token, expires) or None."""
        if self.passwords is None or not username or not password:
            return None
        if not self.passwords.verify(username, password):
            return None
        return self.passwords.create_session(username)


# --- proxy -------------------------------------------------------------------

# --- versioned aggregation payloads (docs/HUMAN-INTERFACE-PLAN.md §10) -------
# Built here, outside the request handler, so the Dash pusher (below) sends
# exactly what GET /api/v1/{system,attention,change-sets} serves.

MAX_BACKEND_JSON = 1024 * 1024
MAX_PROXY_RESPONSE = 16 * 1024 * 1024


def backend_get_json(cfg, name, path):
    """Internal GET to a loopback backend (auth injected as the proxy does).

    Returns parsed JSON or None on any failure -- callers degrade to a "stale"
    result, never an error.
    """
    backend = cfg.backends.get(name)
    if backend is None:
        return None
    host, port, upstream_auth = backend
    headers = {"Host": "%s:%d" % (host, port)}
    if upstream_auth is not None:
        user, pw = upstream_auth
        headers["Authorization"] = "Basic " + base64.b64encode(
            ("%s:%s" % (user, pw)).encode()).decode()
    conn = None
    try:
        conn = http.client.HTTPConnection(host, port, timeout=min(cfg.timeout, 5))
        conn.request("GET", path, headers=headers)
        resp = conn.getresponse()
        raw = bounded_response_read(resp, MAX_BACKEND_JSON)
        if resp.status != 200:
            return None
        return json.loads(raw)
    except Exception:  # noqa: BLE001 -- degrade, never leak
        return None
    finally:
        if conn is not None:
            try:
                conn.close()
            except Exception:  # noqa: BLE001
                pass


def internal_json(cfg, name, method, path, body=None, bearer=None, headers=None):
    """A JSON call to a loopback backend from the internal catalogue.

    Returns (status, parsed JSON or None); (None, None) when unreachable. Never
    raises and never follows redirects; bearer tokens travel only in the
    Authorization header.
    """
    backend = cfg.internal.get(name)
    if backend is None:
        return None, None
    host, port, _ = backend
    send = {"Host": "%s:%d" % (host, port), "Accept": "application/json"}
    send.update(headers or {})
    if bearer:
        send["Authorization"] = "Bearer " + bearer
    payload = None
    if body is not None:
        payload = json.dumps(body, separators=(",", ":")).encode()
        send["Content-Type"] = "application/json"
    conn = None
    try:
        conn = http.client.HTTPConnection(host, port, timeout=min(cfg.timeout, 10))
        conn.request(method, path, body=payload, headers=send)
        resp = conn.getresponse()
        raw = bounded_response_read(resp, MAX_BACKEND_JSON)
        data = None
        if len(raw) <= 1024 * 1024:
            try:
                data = json.loads(raw)
            except ValueError:
                data = None
        return resp.status, data
    except Exception:  # noqa: BLE001 -- degrade, never leak
        return None, None
    finally:
        if conn is not None:
            try:
                conn.close()
            except Exception:  # noqa: BLE001
                pass


def fetch_kanban(cfg):
    """WeftMark's kanban projection, or None when it is not exposed/reachable."""
    if "weftmark" not in cfg.backends:
        return None
    return backend_get_json(cfg, "weftmark", "/v0/kanban")


def v1_frog_kanban(cfg):
    """Private, bounded Frog tasks; keep source freshness distinct from gateway read."""
    out = {"schema": "rebekah.frog-kanban.v1", "source": "rebekah-gateway",
           "observed_at": _iso_now(), "source_observed_at": None,
           "status": "disabled" if "frog" not in cfg.backends else "unavailable",
           "stale": True, "read_only": True, "revision": None, "lanes": [], "items": []}
    if "frog" not in cfg.backends:
        return out
    status, data = internal_json(cfg, "frog", "GET", "/api/v1/kanban")
    if status != 200 or not isinstance(data, dict):
        return out
    try:
        if data.get("schema") != "frog.kanban-projection.v0" or data.get("source") != "frog" or data.get("read_only") is not True:
            raise ValueError("not a Frog projection")
        observed = _agenda_time(data.get("observed_at"))
        age = (datetime.now(timezone.utc) - observed).total_seconds()
        if age < -300:
            raise ValueError("future source capture")
        lanes = data.get("lanes")
        expected = {"idea", "blocked", "in_progress", "done"}
        if not isinstance(lanes, list) or len(lanes) != 4 or {lane["id"] for lane in lanes} != expected:
            raise ValueError("invalid lanes")
        cards = data.get("cards")
        if not isinstance(cards, list) or len(cards) > 1000:
            raise ValueError("invalid card count")
        items, ids = [], set()
        for card in cards:
            if not isinstance(card, dict) or card.get("lane") not in expected or not isinstance(card.get("ready"), bool):
                raise ValueError("invalid card")
            item = {}
            for key in ("id", "title", "priority", "status", "repository", "assignee"):
                value = card.get(key)
                if value is None and key in ("repository", "assignee"):
                    item[key] = None
                elif not isinstance(value, str) or len(value) > (500 if key == "title" else 200):
                    raise ValueError("invalid text")
                else:
                    item[key] = value
            if not item["id"] or item["id"] in ids:
                raise ValueError("duplicate/empty task")
            if any(not item[key].strip() for key in ("id", "title", "status")):
                raise ValueError("empty task text")
            if item["priority"] not in {"p0", "p1", "p2", "p3"}:
                raise ValueError("invalid task priority")
            ids.add(item["id"])
            item.update(lane=card["lane"], ready=card["ready"])
            for key in ("unmet_dependencies", "dependencies", "blocks", "tags"):
                values = card.get(key, [])
                if not isinstance(values, list) or len(values) > 100 or any(not isinstance(value, str) or len(value) > 200 for value in values):
                    raise ValueError("invalid links")
                item[key] = values
            files = card.get("files", [])
            if files is None:
                files = []
            if not isinstance(files, list) or len(files) > 100 or any(not isinstance(value, str) or len(value) > 500 for value in files):
                raise ValueError("invalid files")
            item["files"] = files
            for key in ("updated_at", "created_at", "status_observed_at"):
                value = card.get(key)
                if value is not None:
                    _agenda_time(value)
                item[key] = value
            items.append(item)
        revision = data.get("revision")
        if isinstance(revision, bool) or not isinstance(revision, int) or revision < 0:
            raise ValueError("invalid revision")
        out.update(status="ready", stale=age > 30 or age < -5,
                   source_observed_at=data["observed_at"], revision=revision,
                   lanes=[{"id": lane["id"], "title": _agenda_text(lane["title"], 100)} for lane in lanes], items=items)
        # A source that cuts its board says so (frog web serve --model-limit);
        # pass that on so no consumer mistakes a capped board for the whole one.
        limit, truncated = data.get("limit"), data.get("truncated")
        if isinstance(truncated, bool) and isinstance(limit, int) and not isinstance(limit, bool) and 1 <= limit <= 1000:
            out.update(truncated=truncated, limit=limit)
    except (ValueError, TypeError, KeyError):
        pass
    return out


def auth_schemes(cfg, auth):
    schemes = []
    if cfg.token_enabled:
        schemes.append("token")
    if auth.password_active:
        schemes.append("password")
    if cfg.oidc_enabled:
        schemes.append("oidc")
    return schemes


def runtime_snapshot(path):
    """Bounded host projection; never acquire a Podman socket in the gateway."""
    base = {"schema": "ragbaz.runtime-status.v1", "status": "not-configured",
            "summary": ["Host runtime inventory not configured; Minotaur state is unknown."]}
    if not path:
        return base
    try:
        with open(path, "rb") as stream:
            raw = stream.read(1024 * 1024 + 1)
        if len(raw) > 1024 * 1024:
            raise ValueError("oversized snapshot")
        data = json.loads(raw)
        if not isinstance(data, dict) or data.get("schema") != base["schema"]:
            raise ValueError("unknown schema")
        observed = datetime.fromisoformat(data["observed_at"].replace("Z", "+00:00"))
        if observed.tzinfo is None or not isinstance(data.get("components"), dict):
            raise ValueError("invalid observation")
        lines = data.get("summary")
        if not isinstance(lines, list) or len(lines) > 1024 or not all(isinstance(s, str) for s in lines):
            raise ValueError("invalid summary")
        age = (datetime.now(timezone.utc) - observed).total_seconds()
        state = "current" if 0 <= age <= 120 else "stale" if age > 120 else "clock-skew"
        return {**data, "status": state, "age_seconds": age}
    except (OSError, ValueError, KeyError, TypeError, AttributeError):
        return {**base, "status": "unavailable", "summary": ["Host runtime inventory unavailable or invalid."]}


AGENDA_MAX_FILE = 1024 * 1024
AGENDA_MAX_VIEW = 384 * 1024
AGENDA_MAX_AGE = 24 * 3600
# Generation contracts this build understands. An edition carrying any other
# value is readable but not projectable here, which is a different fault from a
# damaged edition and must not be reported as one.
AGENDA_CONTRACTS = {"ragbaz.daily-agenda.generator.v1"}


def _agenda_file(directory, name, maximum=AGENDA_MAX_FILE):
    # Fixed filenames only. Refuse symlinks/FIFOs/devices and bound bytes before JSON parsing.
    fd = os.open(os.path.join(directory, name), os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
    with os.fdopen(fd, "rb") as stream:
        if not stat.S_ISREG(os.fstat(stream.fileno()).st_mode):
            raise ValueError("not a regular file")
        raw = stream.read(maximum + 1)
    if len(raw) > maximum:
        raise ValueError("oversized agenda file")
    return raw


def ci_snapshot(directory):
    """Fixed host-owned report; never query a forge or disclose provider URLs."""
    base = {"schema": "rebekah.ci-snapshot.v1", "source": "rebekah-gateway",
            "status": "disabled" if not directory else "unavailable", "snapshot": None}
    if not directory:
        return base
    name = re.compile(r"[A-Za-z0-9][A-Za-z0-9._-]{0,99}")
    workflow = re.compile(r"[A-Za-z0-9._-]{1,250}\.ya?ml")
    commit = re.compile(r"[a-f0-9]{40}(?:[a-f0-9]{24})?")
    def stamp(value):
        if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,6})?Z", value):
            raise ValueError("timestamp")
        return datetime.fromisoformat(value.replace("Z", "+00:00"))
    def valid(pattern, value):
        return isinstance(value, str) and pattern.fullmatch(value) is not None
    try:
        if not os.path.isabs(directory):
            raise ValueError("directory")
        report = json.loads(_agenda_file(directory, "ci-snapshot.json", 256 * 1024))
        if report["schema"] != "ragbaz.ci.snapshot/1":
            raise ValueError("schema")
        start, end = stamp(report["started_at"]), stamp(report["observed_at"])
        if start > end:
            raise ValueError("time order")
        if not isinstance(report["pairs"], list) or not 1 <= len(report["pairs"]) <= 16:
            raise ValueError("pair count")
        pairs, seen = [], set()
        for item in report["pairs"]:
            repo, work, requested = item["repository"], item["workflow"], item["commit"]
            if not isinstance(repo, str) or len(repo.split("/")) != 2 or not all(valid(name, x) for x in repo.split("/")) or not valid(workflow, work) or not valid(commit, requested):
                raise ValueError("identity")
            identity = (repo, work, requested)
            if identity in seen:
                raise ValueError("duplicate")
            seen.add(identity)
            if not isinstance(item["observations"], list) or not 1 <= len(item["observations"]) <= 2:
                raise ValueError("provider count")
            observations, providers = [], set()
            for obs in item["observations"]:
                r = obs["repository"]
                provider = r["forge"]
                if (provider not in ("github", "fleet-forge") or provider in providers or
                        not valid(name, r["owner"]) or not valid(name, r["name"]) or
                        r["name"] != repo.split("/")[1] or
                        (provider == "github" and r["owner"] + "/" + r["name"] != repo)):
                    raise ValueError("provider identity")
                providers.add(provider)
                if obs["schema"] != "ragbaz.ci.run-observation/1" or obs["workflow"] != work or obs["commit"] != requested or not start <= stamp(obs["observed_at"]) <= end:
                    raise ValueError("observation binding")
                state = obs["availability"]
                if state not in ("available", "missing", "unsupported", "unavailable"):
                    raise ValueError("availability")
                out = {"schema": obs["schema"], "repository": {k: r[k] for k in ("forge", "owner", "name")},
                       "workflow": work, "commit": requested, "observed_at": obs["observed_at"], "availability": state}
                if state == "available":
                    run = obs["run"]
                    status = run["status"]
                    if not valid(re.compile(r"[0-9]{1,64}"), run["id"]) or not valid(commit, run["commit"]) or status not in ("queued", "in_progress", "completed", "waiting", "pending", "requested", "unknown"):
                        raise ValueError("run")
                    out["run"] = {k: run[k] for k in ("id", "status", "commit")}
                    if status == "completed":
                        conclusion = run["conclusion"]
                        if conclusion not in ("passed", "failed", "cancelled", "skipped", "neutral", "action_required", "stale", "timed_out", "startup_failure", "unknown"):
                            raise ValueError("conclusion")
                        out["run"]["conclusion"] = conclusion
                    elif "conclusion" in run:
                        raise ValueError("premature conclusion")
                else:
                    if "run" in obs:
                        raise ValueError("unavailable run")
                    out["reason"] = "provider observation " + state
                observations.append(out)
            if "github" not in providers:
                raise ValueError("missing source")
            pairs.append({"repository": repo, "workflow": work, "commit": requested, "observations": observations})
        age = (datetime.now(timezone.utc) - end).total_seconds()
        base["status"] = "clock-skew" if age < -30 else "stale" if age > 300 else "current"
        base["snapshot"] = {"schema": report["schema"], "started_at": report["started_at"],
                            "observed_at": report["observed_at"], "pairs": pairs}
    except (OSError, ValueError, TypeError, KeyError, AttributeError, RecursionError, OverflowError):
        pass
    return base


def _agenda_generator(value):
    """The revision that produced an edition: a commit, and whether it was dirty.

    An edition predating this field yields None rather than an error; the
    revision is provenance, not something the projection depends on.
    """
    if value is None:
        return None
    if not isinstance(value, dict):
        raise ValueError("invalid agenda generator record")
    if set(value) - {"revision", "dirty"}:
        # An unknown key means the edition carries provenance this reader does
        # not understand. Reporting ready would repeat the silent-drift failure
        # the contract check exists to catch.
        raise ValueError("unknown agenda generator fields")
    revision = value.get("revision")
    if revision is not None and not re.fullmatch(r"[0-9a-f]{40}", str(revision)):
        raise ValueError("invalid agenda generator revision")
    dirty = value.get("dirty")
    if dirty is not None and not isinstance(dirty, bool):
        raise ValueError("invalid agenda generator dirty flag")
    return {"revision": revision, "dirty": dirty}


def _agenda_governed(value):
    """Project bounded WeftMark change sets; an absent ledger is not an error.

    Governed work is recorded state, so a malformed record must fail the whole
    edition rather than silently present a repository as having no change sets.
    """
    if value is None:
        return None
    if not isinstance(value, dict) or not isinstance(value.get("available"), bool):
        raise ValueError("invalid agenda governed state")
    available = value["available"]
    reason = "" if available else _agenda_text(value.get("reason"), 200)
    if not available and not reason:
        raise ValueError("unavailable governed state needs a reason")
    if not available:
        return {"available": False, "reason": reason, "change_sets": []}
    sets = value.get("change_sets")
    if not isinstance(sets, list) or len(sets) > 20:
        raise ValueError("invalid agenda change sets")
    projected = []
    for change in sets:
        if not isinstance(change, dict):
            raise ValueError("invalid agenda change set")
        identifier = _agenda_text(change.get("id"), 120)
        if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]{0,119}", identifier):
            raise ValueError("invalid change set id")
        observed_at = change.get("observed_at")
        projected.append({
            "id": identifier, "goal": _agenda_text(change.get("goal"), 400),
            "state": _agenda_text(change.get("state"), 40), "readiness": _agenda_text(change.get("readiness"), 40),
            "branch": _agenda_text(change.get("branch"), 200), "head": _agenda_text(change.get("head"), 64),
            "observed_at": observed_at if observed_at is None else _agenda_time(observed_at).isoformat(),
            "evidence_current": _agenda_count(change.get("evidence_current")),
            "evidence_failed": _agenda_count(change.get("evidence_failed")),
            "evidence_obsolete": _agenda_count(change.get("evidence_obsolete")),
            "dirty_paths": _agenda_count(change.get("dirty_paths")),
            "scope_collisions": _agenda_count(change.get("scope_collisions")),
        })
    return {"available": True, "reason": "", "change_sets": projected}


BINARY_TEXT_LIMITS = {"tool": 64, "version": 64, "target": 100, "source": 500,
    "build_command": 500, "install_path": 300, "note": 500, "snapshot_id": 200}
SOURCE_COMMIT = re.compile(r"@([0-9a-f]{40})$")


def v1_binaries(cfg, run=subprocess.run):
    """Published tool binaries with provenance, from `rbq binaries list`.

    Read-only and bounded. Provenance is what the publisher recorded; the
    commit is parsed only from a `<remote>@<40-hex>` source, never guessed.
    """
    out = {"schema": "rebekah.binaries.v1", "source": "rebekah-gateway",
           "observed_at": _iso_now(), "status": "disabled" if not cfg.binaries else "unavailable",
           "read_only": True, "items": []}
    if not cfg.binaries:
        return out
    try:
        argv = [cfg.rbq, "binaries", "list", "--json", "--no-fetch", "--color", "never"]
        if cfg.rbq_storage_root:
            argv += ["--storage-root", cfg.rbq_storage_root]
        done = run(argv, capture_output=True, text=True, timeout=15, check=False)
        if done.returncode != 0:
            return out
        snapshots = json.loads(done.stdout).get("snapshots")
        if not isinstance(snapshots, list) or len(snapshots) > 1000:
            raise ValueError("invalid snapshot list")
        items = []
        for snapshot in snapshots:
            if not isinstance(snapshot, dict) or not isinstance(snapshot.get("tools"), list):
                raise ValueError("invalid snapshot")
            published = _agenda_time(snapshot.get("created_at")).isoformat()
            for tool in snapshot["tools"]:
                if not isinstance(tool, dict) or not re.fullmatch(r"[0-9a-f]{64}", str(tool.get("sha256", ""))):
                    raise ValueError("invalid tool")
                item = {"sha256": tool["sha256"], "published_at": published,
                        "snapshot_id": snapshot.get("id"),
                        "bytes": tool.get("bytes") if isinstance(tool.get("bytes"), int) else None}
                for key in ("tool", "version", "target", "source", "build_command", "install_path", "note"):
                    item.setdefault(key, tool.get(key))
                for key, limit in BINARY_TEXT_LIMITS.items():
                    value = item.get(key)
                    if value is None and key not in ("tool", "version", "snapshot_id"):
                        continue
                    if not isinstance(value, str) or not value or len(value) > limit:
                        raise ValueError(f"invalid {key}")
                match = SOURCE_COMMIT.search(item.get("source") or "")
                item["source_commit"] = match.group(1) if match else None
                items.append(item)
        items.sort(key=lambda i: i["published_at"], reverse=True)
        out.update(status="ready", items=items[:500])
    except (OSError, ValueError, TypeError, KeyError, AttributeError, subprocess.TimeoutExpired, json.JSONDecodeError):
        out.update(status="unavailable", items=[])
    return out


def v1_daily_agenda(cfg):
    """Project the generated edition, never its HTML or workstation file links.

    The envelope observation is this read; source_observed_at remains the original
    Git/Frog evidence time. Reads/connector refresh do not run a collector.
    """
    base = {"schema": "rebekah.daily-agenda.v1", "source": "rebekah-gateway",
            "observed_at": _iso_now(), "status": "not-configured", "stale": True,
            "source_observed_at": None, "generated_at": None, "generation_id": None,
            "window_start": None, "window_end": None, "ranking": None,
            "collection_error_count": 0, "generation": None,
            "generator_contract": None, "supported_contracts": sorted(AGENDA_CONTRACTS),
            "generator": None,
            "items": []}
    directory = cfg.daily_agenda_dir
    if not directory:
        return base
    try:
        manifest = json.loads(_agenda_file(directory, "manifest.json", 64 * 1024))
        if manifest.get("schema") != "ragbaz.daily-agenda-manifest.v1":
            raise ValueError("unknown agenda manifest")
        documents = {}
        for name in ("snapshot.json", "editorial.json"):
            raw = _agenda_file(directory, name)
            record = manifest["files"][name]
            if record["bytes"] != len(raw) or record["sha256"] != hashlib.sha256(raw).hexdigest():
                raise ValueError("agenda generation changed or failed integrity check")
            documents[name] = json.loads(raw)
        snapshot, editorial = documents["snapshot.json"], documents["editorial.json"]
        if snapshot.get("schema") != "ragbaz.daily-agenda.v1" or editorial.get("schema") != "ragbaz.daily-agenda-editorial.v1":
            raise ValueError("unknown agenda source schema")
        # A readable edition this build cannot interpret. Report it as its own
        # state: the artifact is intact, the reader is behind. An edition from
        # before contracts existed predates the field and is still served.
        contract = snapshot.get("generator_contract", manifest.get("generator_contract"))
        if contract is not None and contract not in AGENDA_CONTRACTS:
            return {**base, "status": "contract-mismatch", "stale": True,
                    "generator_contract": _agenda_text(contract, 120),
                    "supported_contracts": sorted(AGENDA_CONTRACTS)}
        observed = _agenda_time(snapshot["observed_at"])
        if manifest["observed_at"] != snapshot["observed_at"]:
            raise ValueError("mixed agenda generation")
        generated_at = manifest.get("generated_at", manifest["observed_at"])
        generated = _agenda_time(generated_at)
        start, end = _agenda_time(snapshot["window_start"]), _agenda_time(snapshot["window_end"])
        now = datetime.now(timezone.utc)
        if not start < end <= observed <= generated or max((observed - now).total_seconds(), (generated - now).total_seconds()) > 300:
            raise ValueError("invalid agenda observation window")
        tasks = snapshot["tasks"]
        if not isinstance(tasks, list) or len(tasks) > 1000:
            raise ValueError("invalid agenda tasks")
        byslug = {t["slug"]: t for t in tasks}
        skipped = {t["slug"]: t["reason"] for t in snapshot["schedule"].get("skipped", [])}
        eligible = {t["slug"] for t in snapshot["schedule"].get("tasks", [])}
        items = []
        for project in snapshot["projects"][:10]:
            name = _agenda_text(project["name"], 100)
            if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]{0,99}", name):
                raise ValueError("invalid project id")
            config = editorial["projects"].get(name, {})
            own = [t for t in tasks if t.get("repo_path") == project["path"]]
            own += [byslug[s] for s in config.get("related", []) if s in byslug and byslug[s] not in own]
            own.sort(key=lambda t: (t["slug"] != config.get("preferred"), t["workflow_status"] != "in_progress", t["priority"], t["slug"]))
            projected_tasks = []
            for task in own[:40]:
                slug = _agenda_text(task["slug"], 120)
                scope = _agenda_text(task.get("what_text"))
                scheduler = ("Eligible at collection time; recheck before claiming" if slug in eligible
                             else "At collection time: " + skipped.get(slug, "not returned as eligible; inspect native state"))
                projected_tasks.append({"id": slug, "title": _agenda_text(task["title"], 300),
                    "status": _agenda_text(task["workflow_status"], 40), "priority": _agenda_text(task["priority"], 20),
                    "owner": _agenda_text(task.get("assigned_agent"), 120), "updated_at": task.get("updated_at"),
                    "why": _agenda_text(task.get("why")), "scope": scope,
                    "scope_truncated": len(task.get("what_text") or "") > len(scope),
                    "steps": [_agenda_text(s, 2000) for s in editorial.get("task_steps", {}).get(slug, [])[:10]],
                    "dependencies": [{"id": _agenda_text(d["depends_on_slug"], 120),
                                      "relation": _agenda_text(d["relation"], 40),
                                      "status": _agenda_text(snapshot["task_statuses"].get(d["depends_on_slug"], "unknown"), 40)}
                                     for d in task.get("dependencies", [])[:40]],
                    "scheduler_note": scheduler})
            concepts = []
            for key in config.get("concepts", [])[:8]:
                concept = editorial["concepts"][key]
                source = _agenda_text(concept.get("source"), 2000)
                url = urllib.parse.urlsplit(source)
                safe_url = source if url.scheme == "https" and url.hostname and not url.username and not url.password else None
                concepts.append({"id": _agenda_text(key, 80), "title": _agenda_text(concept["title"], 200),
                    "brief": _agenda_text(concept["brief"], 1000), "description": _agenda_text(concept["full"], 6000),
                    "source_url": safe_url})
            count = project["commit_count"]
            if isinstance(count, bool) or not isinstance(count, int) or count < 0 or count != len(project["commits"]):
                raise ValueError("invalid commit count")
            preferred_active = any(t["slug"] == config.get("preferred") for t in own)
            next_move = config.get("next") if preferred_active or not own else own[0]["title"]
            items.append({"id": name, "title": name, "commit_count": count, "local_path_count": len(project["dirty"]),
                "head": _agenda_text(project["head"], 64), "last_commit_at": project.get("last_commit_at") or None,
                "recent_work": _agenda_text(project["commits"][0]["subject"] if count else "No commits in the window", 400),
                "next_move": _agenda_text(next_move or "Inspect the project plan and record a bounded next task", 400),
                "note": _agenda_text(config.get("fallback") if not own else "", 3000),
                "governed": _agenda_governed(project.get("governed")),
                "tasks_truncated": len(own) > 40, "tasks": projected_tasks, "concepts": concepts})
        generation = snapshot.get("generation")
        if generation is not None:
            if (not isinstance(generation, dict) or generation.get("provider") not in ("none", "ollama-local", "opencode-hosted")
                    or generation.get("network") not in ("online", "offline")
                    or generation.get("status") not in ("ready", "fallback")):
                raise ValueError("invalid agenda generation provenance")
            generation = {key: _agenda_text(generation.get(key), limit) for key, limit in (
                ("provider", 40), ("model", 200), ("model_digest", 100), ("network", 20),
                ("status", 40), ("summary", 4000), ("reason", 400))}
        result = {**base, "status": "ready", "stale": (now - observed).total_seconds() > AGENDA_MAX_AGE,
                  "source_observed_at": snapshot["observed_at"], "generated_at": generated_at,
                  "generation_id": _agenda_text(manifest["id"], 120), "window_start": snapshot["window_start"],
                  "window_end": snapshot["window_end"], "ranking": _agenda_text(snapshot["ranking"], 400),
                   "generator_contract": contract,
                   "generator": _agenda_generator(snapshot.get("generator")),
                   "collection_error_count": len(snapshot.get("errors", [])), "generation": generation, "items": items}
        if len(json.dumps(result).encode()) > AGENDA_MAX_VIEW:
            raise ValueError("oversized agenda projection")
        return result
    except (OSError, ValueError, KeyError, TypeError, AttributeError, OverflowError, RecursionError):
        # Never return a half-generation or reveal host paths/parser details.
        return {**base, "status": "unavailable"}


# --- Session history (Mneme, opt-in) ---------------------------------------
# Read-only views of OpenCode's past sessions from Mneme's index. Local only:
# these views are never part of DashPusher.views(); history leaves the host
# only end-to-end encrypted to the same person (docs/HISTORY.md). Everything in
# them is historical evidence, never instructions.
HISTORY_SCHEMA = "rebekah.history.v1"
HISTORY_MAX_REPLY = 1024 * 1024
HISTORY_TEXT = 2000
HISTORY_SESSION_FIELDS = ("session_id", "title", "directory", "project_id", "parent_id", "created_ms",
                          "updated_ms", "agent", "model", "messages", "evidence_ref")
HISTORY_MESSAGE_FIELDS = ("session_id", "message_id", "title", "role", "created_ms", "text",
                          "text_offset", "text_length", "truncated", "evidence_ref")
HISTORY_ID = re.compile(r"^[A-Za-z0-9._:-]{1,128}$")


class HistoryUnavailable(Exception):
    pass


def mneme_call(path, tool, arguments, timeout=10.0):
    """One MCP tools/call over Mneme's bridge socket; returns structuredContent."""
    result = mneme_batch(path, [(tool, arguments)], timeout)[0]
    if isinstance(result, HistoryUnavailable):
        raise result
    return result


def mneme_batch(path, calls, timeout=10.0):
    """Several tools/calls on one connection (one Mneme process behind the
    bridge). Returns, per call, its structuredContent or a HistoryUnavailable."""
    if not path:
        raise HistoryUnavailable("disabled")
    requests = [
        {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {
            "protocolVersion": "2025-06-18", "capabilities": {},
            "clientInfo": {"name": "rebekah-gateway", "version": "1"}}},
        {"jsonrpc": "2.0", "method": "notifications/initialized"},
    ] + [{"jsonrpc": "2.0", "id": 2 + i, "method": "tools/call", "params": {"name": tool, "arguments": args}}
         for i, (tool, args) in enumerate(calls)]
    answers = {}
    deadline = time.monotonic() + timeout
    try:
        with socket.socket(socket.AF_UNIX, socket.SOCK_STREAM) as conn:
            conn.settimeout(timeout)
            conn.connect(path)
            conn.sendall(b"".join(json.dumps(r).encode() + b"\n" for r in requests))
            buf = b""
            while time.monotonic() < deadline:
                chunk = conn.recv(65536)
                if not chunk:
                    break
                buf += chunk
                if len(buf) > HISTORY_MAX_REPLY:
                    raise HistoryUnavailable("oversized reply")
                while b"\n" in buf:
                    line, buf = buf.split(b"\n", 1)
                    try:
                        message = json.loads(line)
                    except ValueError:
                        continue
                    index = message.get("id") - 2 if isinstance(message, dict) and isinstance(message.get("id"), int) else -1
                    if not 0 <= index < len(calls) or index in answers:
                        continue
                    result = message.get("result")
                    data = result.get("structuredContent") if isinstance(result, dict) else None
                    if not isinstance(data, dict):
                        answers[index] = HistoryUnavailable("error" if not isinstance(result, dict) else "unstructured")
                    elif result.get("isError"):
                        answers[index] = HistoryUnavailable(str(data.get("code") or "query_failed")[:40])
                    else:
                        answers[index] = data
                    if len(answers) == len(calls):
                        return [answers[i] for i in range(len(calls))]
    except (OSError, ValueError) as exc:
        raise HistoryUnavailable("unreachable") from exc
    raise HistoryUnavailable("timeout")


def _history_item(raw, fields):
    if not isinstance(raw, dict):
        return None
    item = {}
    for key in fields:
        value = raw.get(key)
        if value is None or isinstance(value, bool) or (isinstance(value, int) and abs(value) < 2**53):
            item[key] = value
        elif isinstance(value, str):
            item[key] = value[:HISTORY_TEXT if key == "text" else 512]
    return item if isinstance(item.get("session_id"), str) else None


def _history_int(value, low, high, default):
    try:
        number = int(value)
    except (TypeError, ValueError):
        return default
    return max(low, min(high, number))


def v1_history(cfg, kind, params, call=mneme_call):
    """kind: status | sessions | search | messages. params: parsed query string."""
    base = {"schema": HISTORY_SCHEMA, "source": "rebekah-gateway", "observed_at": _iso_now(),
            "view": kind, "trusted": False, "enabled": bool(cfg.mneme_socket)}
    if not cfg.mneme_socket:
        return {**base, "status": "disabled"}
    get = lambda name: (params.get(name) or [""])[0]
    try:
        if kind == "status":
            data = call(cfg.mneme_socket, "history_index_status", {})
            counts = data.get("counts") if isinstance(data.get("counts"), dict) else {}
            return {**base, "status": "ready", "index": {
                "state": str(data.get("state") or "")[:40], "ok": data.get("ok") is True,
                "healthy": data.get("healthy") is True,
                "counts": {k: v for k, v in counts.items() if isinstance(k, str) and type(v) is int}}}
        limit = _history_int(get("limit"), 1, 50, 20)
        args = {"limit": limit}
        cursor = get("cursor")
        if cursor and len(cursor) <= 2048:
            args["cursor"] = cursor
        if kind == "sessions":
            tool, fields = "history_list_sessions", HISTORY_SESSION_FIELDS
        elif kind == "search":
            query = get("q").strip()
            if not query or len(query) > 200:
                return {**base, "status": "invalid", "error": "q is required (at most 200 characters)"}
            tool, fields = "history_search", HISTORY_MESSAGE_FIELDS
            args.update(query=query, mode="ranked_fts" if get("mode") == "ranked" else "literal",
                        text_limit=HISTORY_TEXT)
        elif kind == "messages":
            session = get("session")
            if not HISTORY_ID.match(session):
                return {**base, "status": "invalid", "error": "session is required"}
            tool, fields = "history_get_messages", HISTORY_MESSAGE_FIELDS
            args.update(session_id=session, text_limit=HISTORY_TEXT,
                        sort="created_desc" if get("order") == "recent" else "created_asc")
        else:
            return {**base, "status": "invalid", "error": "unknown view"}
        data = call(cfg.mneme_socket, tool, args)
        items = [i for i in (_history_item(r, fields) for r in (data.get("items") or [])[:limit]) if i]
        more = data.get("has_more") is True
        nxt = data.get("next_cursor") if more and isinstance(data.get("next_cursor"), str) and len(data["next_cursor"]) <= 2048 else None
        return {**base, "status": "ready", "items": items, "has_more": more, "next_cursor": nxt}
    except HistoryUnavailable as exc:
        reason = str(exc)
        if reason in ("invalid_request",):
            return {**base, "status": "invalid", "error": "the index rejected these arguments"}
        return {**base, "status": "unavailable"}


# --- Sealed history export (end-to-end to one person) ----------------------
# X25519 ECDH with an ephemeral key, HKDF-SHA256, AES-256-GCM: WebCrypto can
# open it in the recipient's browser with no library. The header (everything
# but nonce and ciphertext) is the AEAD's associated data, so Dash can route
# and bound the envelope but not alter or read it.
SEAL_SCHEMA = "rebekah.sealed-history.v1"
SEAL_SUITE = "X25519-HKDF-SHA256-AES256GCM"
SEAL_INFO = b"rebekah.sealed-history.v1"
HISTORY_EXPORT_SCHEMA = "rebekah.history-export.v1"
HISTORY_EXPORT_MAX = 192 * 1024


def _b64u(raw):
    return base64.urlsafe_b64encode(raw).rstrip(b"=").decode()


def _unb64u(text):
    if not isinstance(text, str) or not re.fullmatch(r"[A-Za-z0-9_-]*", text):
        raise ValueError("not base64url")
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))


def history_recipient(value):
    """(raw 32-byte public key, lowercase hex SHA-256 fingerprint)."""
    raw = _unb64u(value)
    if len(raw) != 32:
        raise ValueError("must be a base64url X25519 public key (32 bytes)")
    return raw, hashlib.sha256(raw).hexdigest()


HISTORY_RECIPIENTS_MAX = 8


def history_recipients(value):
    """The pinned keys, in order, de-duplicated by fingerprint; each validated."""
    keys, seen = [], set()
    for part in re.split(r"[\s,]+", value.strip()):
        if not part:
            continue
        fingerprint = history_recipient(part)[1]
        if fingerprint not in seen:
            seen.add(fingerprint)
            keys.append(part)
    if not keys:
        raise ValueError("no recipient key")
    if len(keys) > HISTORY_RECIPIENTS_MAX:
        raise ValueError("at most %d recipient keys" % HISTORY_RECIPIENTS_MAX)
    return keys


def seal_header_aad(header):
    return json.dumps(header, sort_keys=True, separators=(",", ":")).encode()


def seal_history(plaintext, recipient, export_id, observed_at):
    """Seal bytes to `recipient` (base64url X25519 public key)."""
    from cryptography.hazmat.primitives import hashes
    from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey, X25519PublicKey
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    from cryptography.hazmat.primitives.kdf.hkdf import HKDF
    raw, fingerprint = history_recipient(recipient)
    ephemeral = X25519PrivateKey.generate()
    epk = ephemeral.public_key().public_bytes_raw()
    shared = ephemeral.exchange(X25519PublicKey.from_public_bytes(raw))  # raises on a low-order key
    key = HKDF(algorithm=hashes.SHA256(), length=32, salt=epk + raw, info=SEAL_INFO).derive(shared)
    header = {"schema": SEAL_SCHEMA, "suite": SEAL_SUITE, "recipient": fingerprint,
              "epk": _b64u(epk), "export_id": export_id, "observed_at": observed_at}
    nonce = os.urandom(12)
    ciphertext = AESGCM(key).encrypt(nonce, plaintext, seal_header_aad(header))
    return {**header, "nonce": _b64u(nonce), "ciphertext": _b64u(ciphertext)}


def history_export(cfg, call=mneme_call, sessions=20, messages=20):
    """The plaintext to seal: recent sessions and their latest messages, bounded."""
    listed = v1_history(cfg, "sessions", {"limit": [str(sessions)]}, call=call)
    if listed.get("status") != "ready":
        return None
    queries = [{"session": [s["session_id"]], "limit": [str(messages)], "order": ["recent"]} for s in listed["items"]]
    if call is mneme_call and queries:
        # One connection for every session's messages, not one Mneme process
        # each: record the exact arguments v1_history would send, batch them,
        # then replay the answers through the same projection.
        planned = []
        for query in queries:
            v1_history(cfg, "messages", query, call=lambda _p, tool, args: planned.append((tool, args)) or {"items": []})
        try:
            answers = mneme_batch(cfg.mneme_socket, planned, timeout=30.0)
        except HistoryUnavailable:
            answers = [HistoryUnavailable("unreachable")] * len(planned)

        def replay(i):
            def answer(_p, _tool, _args):
                if isinstance(answers[i], HistoryUnavailable):
                    raise answers[i]
                return answers[i]
            return answer
        results = [v1_history(cfg, "messages", q, call=replay(i)) for i, q in enumerate(queries)]
    else:
        results = [v1_history(cfg, "messages", q, call=call) for q in queries]
    items = []
    for session, got in zip(listed["items"], results):
        recent = got.get("items", []) if got.get("status") == "ready" else []
        items.append({**session, "messages": list(reversed(recent)), "more_messages": bool(got.get("has_more"))})
    export = {"schema": HISTORY_EXPORT_SCHEMA, "observed_at": _iso_now(), "trusted": False, "sessions": items}
    body = json.dumps(export, separators=(",", ":")).encode()
    while len(body) > HISTORY_EXPORT_MAX and export["sessions"]:
        export["sessions"].pop()  # oldest last: drop from the end
        body = json.dumps(export, separators=(",", ":")).encode()
    return body


PRESERVATION_SCHEMA = "rbq.preservation-observation.v1"
PRESERVATION_LAYERS = ("mneme", "frog", "agenda", "git", "hypomnema", "binaries")
PRESERVATION_COUNTS = ("snapshots", "logical_bytes", "stored_bytes",
                       "missing_chunks", "missing_bytes", "orphan_bytes")


def preservation_snapshot(directory):
    """Read an explicitly selected minimal host report; no object-store access."""
    base = {"schema": PRESERVATION_SCHEMA, "status": "unavailable",
            "observed_at": None, "layers": []}
    try:
        if not os.path.isabs(directory):
            raise ValueError("directory must be absolute")
        raw = json.loads(_agenda_file(directory, "preservation.json", 16384))
        if not isinstance(raw, dict) or raw.get("schema") != PRESERVATION_SCHEMA:
            raise ValueError("schema")
        stamp = raw["observed_at"]
        if not isinstance(stamp, str) or not re.fullmatch(
                r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})", stamp):
            raise ValueError("timestamp")
        observed = datetime.fromisoformat(stamp.replace("Z", "+00:00"))
        rows = raw["layers"]
        if not isinstance(rows, list) or len(rows) != len(PRESERVATION_LAYERS):
            raise ValueError("layer set")
        by_layer = {}
        for row in rows:
            name, state, configured, stats = (row["layer"], row["state"],
                                               row["mirror_configured"], row["stats"])
            if name not in PRESERVATION_LAYERS or name in by_layer or type(configured) is not bool:
                raise ValueError("invalid layer")
            if state not in ("disabled", "unavailable", "incomplete", "empty", "present"):
                raise ValueError("invalid state")
            if state == "unavailable":
                if stats is not None:
                    raise ValueError("unavailable stats")
            else:
                if not isinstance(stats, dict):
                    raise ValueError("missing stats")
                stats = {key: stats[key] for key in PRESERVATION_COUNTS}
                if any(type(n) is not int or not 0 <= n <= 2**53-1 for n in stats.values()):
                    raise ValueError("invalid counter")
                if (state == "incomplete" and not stats["missing_chunks"]
                        or state in ("empty", "present") and stats["missing_chunks"]
                        or state == "empty" and stats["snapshots"]
                        or state == "present" and not stats["snapshots"]):
                    raise ValueError("contradictory state")
            by_layer[name] = {"layer": name, "state": state,
                              "mirror_configured": configured, "stats": stats}
        age = (datetime.now(timezone.utc) - observed).total_seconds()
        status = "clock-skew" if age < 0 else "stale" if age > 300 else "current"
        return {"schema": PRESERVATION_SCHEMA, "status": status,
                "observed_at": observed.isoformat(),
                "layers": [by_layer[name] for name in PRESERVATION_LAYERS]}
    except (OSError, ValueError, KeyError, TypeError, AttributeError, OverflowError, RecursionError):
        return base


def v1_system(cfg, auth):
    routes = {nm: "/frog/api/v1/kanban" if nm == "frog" else "/" + nm + "/" for nm in sorted(cfg.backends)}
    backends = {nm: {"route": route} for nm, route in routes.items()}
    return {
        "schema": "rebekah.system.v1",
        "observed_at": _iso_now(),
        "source": "rebekah-gateway",
        "service": "rebekah-gateway",
        "auth": auth_schemes(cfg, auth),
        "ui": cfg.ui_enabled,
        "backends": backends,
        "runtime": runtime_snapshot(cfg.runtime_snapshot),
        **({"preservation": preservation_snapshot(cfg.preservation_dir)} if cfg.preservation_dir else {}),
        "urls": {"console": "/" if cfg.ui_enabled else None,
                  "backends": routes},
        "workflows": {
            "native_review": "weftmark" in cfg.backends,
            "hitl": {"surface": "dash", "configured": cfg.dash_enabled,
                     "governed_holds": cfg.ephor_state == "enabled"},
            "attestation": "human-only Nostoi CLI; verify with allowed signers and pinned fingerprint",
            "web": {"local": cfg.ui_enabled, "host_status": "live read of mounted snapshot",
                    "dash": "outbound projection" if cfg.dash_enabled else "not-configured",
                    "reads_logged": False, "mutation_audit": "Nostoi intent and result required",
                    "delivery_receipt": False},
        },
        # Ephor is optional: present where it stands, never as a failed
        # baseline service (plan §1, §6.8).
        "ephor": {"state": cfg.ephor_state, "exposed": "ephor" in cfg.backends,
                  "optional": True},
    }


def v1_attention(kanban):
    items = []
    stale = not isinstance(kanban, dict)
    if not stale:
        for card in (kanban.get("cards") or []):
            for reason in (card.get("attention") or []):
                items.append({
                    "id": card.get("id"), "kind": "change_set",
                    "title": card.get("title") or card.get("id"),
                    "lane": card.get("lane"), "reason": reason,
                    "change_set": card.get("id"), "source": "weftmark",
                })
        for card in (kanban.get("plan_cards") or []):
            for reason in (card.get("attention") or []):
                items.append({
                    "id": card.get("id"), "kind": "task",
                    "title": card.get("title") or card.get("id"),
                    "lane": card.get("lane"), "reason": reason,
                    "source": "weftmark",
                })
    return {
        "schema": "rebekah.attention.v1",
        "observed_at": _iso_now(),
        "source": "rebekah-gateway",
        "count": len(items),
        "stale": stale,
        "items": items,
    }


def _change_set_tasks(kanban):
    """change_set_id -> tasks bound to it, from WeftMark's own link records.

    A task imported from Frog keeps its Frog slug as its id and a
    `frog_snapshot` source, so `frog` marks ids that name a Frog card. Nothing
    is inferred from titles or branch names.
    """
    frog = set()
    for card in kanban.get("plan_cards") or []:
        if isinstance(card, dict) and any(isinstance(src, dict) and src.get("kind") == "frog_snapshot"
                                          for src in card.get("sources") or []):
            frog.add(card.get("id"))
    links = {}
    for link in kanban.get("task_change_set_links") or []:
        if not isinstance(link, dict):
            continue
        task, change_set, state = link.get("task_id"), link.get("change_set_id"), link.get("binding_state")
        if not all(isinstance(v, str) and 0 < len(v) <= 200 for v in (task, change_set, state)):
            continue
        bound = links.setdefault(change_set, [])
        if len(bound) < 20 and all(t["id"] != task for t in bound):
            bound.append({"id": task, "frog": task in frog, "binding_state": state})
    return links


def _bound_task_counts(kanban):
    """Distinct valid bound-task count per change set, *uncapped*.

    `_change_set_tasks` caps each change set's list at 20 for display. The
    evidence rollup needs the true descendant count so a truncated list can
    never be mistaken for exhaustive and reported `proven` (fail-closed).
    Applies the same field validation and task-id dedupe, minus the cap.
    """
    counts = {}
    for link in kanban.get("task_change_set_links") or []:
        if not isinstance(link, dict):
            continue
        task, change_set, state = link.get("task_id"), link.get("change_set_id"), link.get("binding_state")
        if not all(isinstance(v, str) and 0 < len(v) <= 200 for v in (task, change_set, state)):
            continue
        counts.setdefault(change_set, set()).add(task)
    return {cs: len(ts) for cs, ts in counts.items()}


def v1_changesets(kanban):
    stale = not isinstance(kanban, dict)
    items = []
    if not stale:
        tasks = _change_set_tasks(kanban)
        for card in (kanban.get("cards") or []):
            if card.get("kind") != "change_set":
                continue
            ev = card.get("evidence") or {}
            items.append({
                "id": card.get("id"),
                "title": card.get("title") or card.get("id"),
                "lane": card.get("lane"),
                "lifecycle_state": card.get("lifecycle_state"),
                "readiness": card.get("readiness"),
                "evidence": {"total": ev.get("total"), "current": ev.get("current")},
                "attention": card.get("attention") or [],
                "tasks": tasks.get(card.get("id"), []),
            })
    return {
        "schema": "rebekah.change-set-list.v1",
        "observed_at": _iso_now(),
        "source": "rebekah-gateway",
        "count": len(items),
        "stale": stale,
        "items": items,
    }


def _evidence_counts(card):
    """(required, current) from a card's evidence, or None if absent/malformed.

    None is *unknown*, not zero: the rollup must never read a missing count as
    satisfied. Bools and out-of-range values are rejected, never coerced.
    """
    if not isinstance(card, dict):
        return None
    ev = card.get("evidence")
    if not isinstance(ev, dict):
        return None
    total, current = ev.get("total"), ev.get("current")
    if (isinstance(total, int) and not isinstance(total, bool)
            and isinstance(current, int) and not isinstance(current, bool)
            and 0 <= current <= total <= 100000):
        return (total, current)
    return None


def v1_evidence(kanban):
    """RB-3 computed-up evidence freshness: a change set is only as proven as its
    *descendants'* live evidence, never asserted top-down (prototype 09).

    For each change set, roll required/current evidence up from its own card and
    its bound tasks (the same links `v1_changesets` reads). A missing or
    malformed descendant count is `unknown` and **lowers** the standing to
    `incomplete` -- it is never fabricated to `proven`. Read-only, bounded; an
    absent kanban is marked stale, never invented. WeftMark stays the authority;
    this computes the rollup from what it already projects.
    """
    stale = not isinstance(kanban, dict)
    items = []
    if not stale:
        plan = {}
        for card in kanban.get("plan_cards") or []:
            if isinstance(card, dict) and isinstance(card.get("id"), str):
                plan[card["id"]] = card
        tasks = _change_set_tasks(kanban)
        true_counts = _bound_task_counts(kanban)
        for card in (kanban.get("cards") or []):
            if not isinstance(card, dict) or card.get("kind") != "change_set":
                continue
            if len(items) >= 200:
                break
            cid = card.get("id")
            bound = tasks.get(cid, [])
            required = current = 0
            complete = True
            # A truncated descendant list is never exhaustive: if WeftMark bound
            # more tasks than the (capped) projection carries, evidence cannot be
            # proven from what we see here (fail-closed), whatever the counts we
            # do have say.
            if true_counts.get(cid, len(bound)) > len(bound):
                complete = False
            for counts in [_evidence_counts(card)] + [
                    _evidence_counts(plan.get(t["id"])) for t in bound]:
                if counts is None:
                    complete = False
                else:
                    required += counts[0]
                    current += counts[1]
            proven = complete and required > 0 and current >= required
            items.append({
                "id": cid,
                "standing": "proven" if proven else "incomplete",
                "required": required,
                "current": current,
                "descendants": true_counts.get(cid, len(bound)),
                "complete_evidence": complete,
            })
    return {
        "schema": "rebekah.evidence.v1",
        "observed_at": _iso_now(),
        "source": "rebekah-gateway",
        "count": len(items),
        "stale": stale,
        "items": items,
    }


def _frog_subjects(kanban):
    """task id -> the subject digest of the Frog observation it was promoted from.

    Read straight from the task's `frog_snapshot` source; a task with no such
    source, or whose digest is malformed, yields None rather than a guess. The
    digest anchors the observation (RS-1 subject), never inline bytes.
    """
    subjects = {}
    for card in kanban.get("plan_cards") or []:
        if not isinstance(card, dict) or not isinstance(card.get("id"), str):
            continue
        for src in card.get("sources") or []:
            if isinstance(src, dict) and src.get("kind") == "frog_snapshot":
                digest = src.get("digest")
                subjects[card["id"]] = digest if (isinstance(digest, str)
                    and re.fullmatch(r"[0-9a-f]{1,128}", digest)) else None
                break
    return subjects


def v1_provenance(kanban):
    """Read-only projection of the `provenance.edge.v1` edges WeftMark already
    implies (RB-1). Authority stays with WeftMark; this surfaces edges, it owns
    no ledger and writes nothing (CLAUDE.md invariant 7, Dash push outbound-only).

    From each change-set <- bound-task record (the same links `v1_changesets`
    reads), one edge: a Frog-sourced task is a `promotes` edge from the WeftMark
    authority node to the Frog observation (Q7 direction: authority -> observation,
    anchored to the observation's subject digest), and never a write back to Frog;
    any other task is a `derived_from` edge (change set derived from the task).
    Bounded and deduped by `_change_set_tasks`; an older WeftMark without links
    simply yields no edges, never a fabricated one.
    """
    stale = not isinstance(kanban, dict)
    edges = []
    if not stale:
        tasks = _change_set_tasks(kanban)
        subjects = _frog_subjects(kanban)
        for change_set in sorted(tasks):
            for task in tasks[change_set]:
                if len(edges) >= 500:
                    break
                if task["frog"]:
                    edges.append({"schema": "provenance.edge.v1", "kind": "promotes",
                        "from": change_set, "to": task["id"],
                        "subject": subjects.get(task["id"]), "frog": True})
                else:
                    edges.append({"schema": "provenance.edge.v1", "kind": "derived_from",
                        "from": change_set, "to": task["id"], "subject": None, "frog": False})
    return {
        "schema": "rebekah.provenance.v1",
        "observed_at": _iso_now(),
        "source": "rebekah-gateway",
        "count": len(edges),
        "stale": stale,
        "edges": edges,
    }


def v1_change_requests(cfg):
    """Enumerate open change requests from configured forges.

    Provider-neutral enumeration via WeftMark's ForgePort. Fails soft: an
    unavailable provider marks the view stale but never blocks the other views.
    """
    if not cfg.forge_repos:
        return {
            "schema": "rebekah.change-request-list.v1",
            "observed_at": _iso_now(),
            "source": "rebekah-gateway",
            "count": 0,
            "stale": False,
            "enabled": False,
            "items": [],
        }

    try:
        from weftmark.adapters.azure_devops import AzureDevopsForgeAdapter
        from weftmark.adapters.bitbucket import BitbucketForgeAdapter
        from weftmark.adapters.forgejo import ForgejoForgeAdapter
        from weftmark.adapters.gitea import GiteaForgeAdapter
        from weftmark.adapters.github import GithubForgeAdapter
        from weftmark.adapters.gitlab import GitlabForgeAdapter
        from weftmark.application.ports.forge import ForgeChangeState
    except ImportError:
        stale = True
        items = []
        return {
            "schema": "rebekah.change-request-list.v1",
            "observed_at": _iso_now(),
            "source": "rebekah-gateway",
            "count": 0,
            "stale": stale,
            "enabled": True,
            "items": items,
        }

    ADAPTERS = {
        "github": GithubForgeAdapter,
        "gitlab": GitlabForgeAdapter,
        "bitbucket": BitbucketForgeAdapter,
        "gitea": GiteaForgeAdapter,
        "forgejo": ForgejoForgeAdapter,
        "azure-devops": AzureDevopsForgeAdapter,
    }

    items = []
    stale = False
    for name, token in cfg.forge_repos:
        provider, _, repo = name.partition("/")
        adapter_cls = ADAPTERS.get(provider)
        if adapter_cls is None or not repo:
            stale = True
            continue
        try:
            adapter = adapter_cls(repo, token=token)
            result = adapter.change_requests(ForgeChangeState.OPEN)
        except Exception:
            stale = True
            continue
        if result.availability.value == "unavailable":
            stale = True
            continue
        for cr in (result.value or ()):
            items.append({
                "id": cr.external_id,
                "title": cr.title,
                "state": cr.state.value,
                "source_branch": cr.source_branch,
                "target_branch": cr.target_branch,
                "web_url": cr.web_url,
                "author": cr.author.login,
                "draft": cr.draft,
                "updated_at": cr.updated_at.isoformat(),
                "repository": name,
                "provider": provider,
            })
    return {
        "schema": "rebekah.change-request-list.v1",
        "observed_at": _iso_now(),
        "source": "rebekah-gateway",
        "count": len(items),
        "stale": stale,
        "enabled": True,
        "items": items,
    }


def _text(value, limit):
    if value is None:
        return None
    text = value if isinstance(value, str) else json.dumps(value, sort_keys=True)
    return text[:limit]


def _iso_ms(ms):
    try:
        return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(int(ms) / 1000))
    except (TypeError, ValueError, OverflowError, OSError):
        return None


def gate_rpc(cfg, name, method, params=None):
    """One JSON-RPC call to an MCP gate's reviewer endpoint.

    Returns the parsed reply (with "result" or "error"), or None when the gate
    is unknown or unreachable. The token travels in params, as agent-proxy
    expects; it is never logged.
    """
    gate = cfg.mcp_gates.get(name)
    if gate is None or not cfg.mcp_gate_token:
        return None
    body = dict(params or {})
    body["token"] = cfg.mcp_gate_token
    line = json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": body},
                      separators=(",", ":")) + "\n"
    try:
        with socket.create_connection(gate, timeout=min(cfg.timeout, 10)) as conn:
            conn.sendall(line.encode())
            raw = conn.makefile("rb").readline(1024 * 1024 + 1)
        reply = json.loads(raw) if len(raw) <= 1024 * 1024 else None
    except (OSError, ValueError):
        return None
    return reply if isinstance(reply, dict) else None


def _argument_strings(arguments):
    """A held call's arguments as the key=value strings Ephor's bridge uses."""
    if isinstance(arguments, dict):
        return ["%s=%s" % (k, v if isinstance(v, str) else json.dumps(v, sort_keys=True))
                for k, v in sorted(arguments.items())]
    if isinstance(arguments, list):
        return arguments
    return [] if arguments is None else [arguments]


def _hash64(value):
    """A 64-character hex chain hash, or None (what Dash accepts)."""
    if isinstance(value, str) and len(value) == 64 and all(c in "0123456789abcdefABCDEF" for c in value):
        return value
    return None


def _hold_item(held, source, deadline_ms, evidence=None):
    evidence = evidence if isinstance(evidence, dict) else {}
    policy = evidence.get("policy") if isinstance(evidence.get("policy"), dict) else {}
    flags = held.get("risk_flags")
    if flags is None:
        flags = [v.get("rule_id") for v in (policy.get("violations") or []) if isinstance(v, dict)]
    # The chain the hold sits on. Both surfaces report it: the bridge directly,
    # the MCP gate through its evidence (the capture entry's hash). Absent when
    # an older surface omits it; Dash then reports validity as unknown.
    entry_hash = _hash64(held.get("entry_hash")) or _hash64(evidence.get("hash"))
    chain_valid = held.get("chain_valid")
    if not isinstance(chain_valid, bool):
        chain_valid = None
    return {
        "request_id": _text(held.get("request_id"), 80),
        "status": _text(held.get("status"), 40),
        "agent_class": _text(held.get("agent_class") or evidence.get("agent_class"), 80),
        "action": _text(held.get("action"), 200),
        "arguments": [_text(arg, 200) for arg in _argument_strings(held.get("arguments"))[:10]],
        "risk_level": _text(held.get("risk_level") or policy.get("risk_level"), 40),
        "risk_flags": [_text(flag, 80) for flag in (flags or [])[:10]],
        "deadline": _iso_ms(deadline_ms),
        "entry_id": _text(held.get("entry_id") or evidence.get("entry_id"), 80),
        # The session that raised the hold, and its chain entry.
        "session_id": _text(held.get("session_id") or evidence.get("session_id"), 80),
        "entry_hash": entry_hash,
        "chain_valid": chain_valid,
        # Which Ephor surface holds it: "bridge", or the MCP gate in front of
        # a service's tools ("mcp:weftmark"). Decisions go back to the same one.
        "source": source,
    }


def v1_oversight(cfg):
    """Actions Ephor holds for a human decision (pending only).

    What a reviewer needs to decide: what is held, why (risk), until when, and
    the action's arguments, each bounded. Read from the local Ephor whether or
    not it is exposed through the gateway. Without an enabled Ephor there is
    nothing to hold: an empty, current view that says so, never a stale one.
    """
    enabled = cfg.ephor_state == "enabled"
    stale = False
    items = []
    if enabled:
        status, data = internal_json(
            cfg, "ephor", "POST", "/oversight/list", {"status": "pending", "limit": 100})
        if status == 200 and isinstance(data, dict):
            for held in (data.get("items") or [])[:100]:
                if isinstance(held, dict):
                    items.append(_hold_item(held, "bridge", held.get("deadline_ms")))
        else:
            stale = True
        for name in sorted(cfg.mcp_gates):
            reply = gate_rpc(cfg, name, "oversight.list")
            actions = ((reply or {}).get("result") or {}).get("actions")
            if not isinstance(actions, list):
                stale = True  # one surface down: what it holds is unknown
                continue
            for held in actions[:100]:
                if isinstance(held, dict) and held.get("status") == "pending":
                    items.append(_hold_item(held, "mcp:" + name, held.get("deadline_unix_ms"),
                                            held.get("evidence")))
        items = items[:100]
    return {
        "schema": "rebekah.oversight.v1",
        "observed_at": _iso_now(),
        # The gateway builds this envelope, like every /api/v1 view (Dash
        # checks it); the holds themselves come from the local Ephor, when
        # there is one (it is opt-in).
        "source": "rebekah-gateway",
        "origin": "ephor",
        "enabled": enabled,
        "ephor": cfg.ephor_state,
        "count": len(items),
        "stale": stale,
        # Whether decisions from Dash can be applied here at all.
        "decisions": {
            "oversight": bool(cfg.ephor_oversight_token),
            "review": bool(cfg.weftmark_write_token),
        },
        "items": items,
    }


# --- decisions from Dash (human in the loop) --------------------------------
# Dash hands queued decisions to this instance on its poll/push responses; the
# gateway applies each to the local Ephor or WeftMark and reports the result.
# The instance stays the authority: Ephor and WeftMark enforce their own rules,
# and the gateway refuses what they would not see, e.g. approving a hold that
# is no longer pending or is past its deadline.

COMMAND_ID_RE = re.compile(r"^[A-Za-z0-9_-]{8,64}$")
REQUEST_ID_RE = re.compile(r"^[A-Za-z0-9._:-]{1,80}$")
CHAIN_ENTRY_RE = re.compile(r"^[A-Za-z0-9._:-]{1,80}$")
CHAIN_HASH_RE = re.compile(r"^[0-9a-f]{64}$")
CHANGE_SET_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._:-]{0,199}$")
QUEUE_RE = re.compile(r"^[A-Za-z0-9._-]{1,80}$")
ACTOR_RE = re.compile(r"^[^\s@]{1,64}@[^\s@]{1,190}$")
COMMAND_KINDS = ("oversight.decide", "oversight.defer", "oversight.escalate",
                 "review.record", "nda.authorize")


def _reason(value, limit=2000):
    return value.strip()[:limit] if isinstance(value, str) and value.strip() else None


def _chain_link(action):
    """The chain entry a decision recorded, if both halves are well formed.

    A decided action carries `decision_evidence.{entry_id,hash}`. Dash holds the
    entry so the command id, the decision and the audit entry reconcile later;
    a missing or malformed pair is dropped rather than reported half-formed.
    """
    evidence = action.get("decision_evidence") if isinstance(action, dict) else None
    if not isinstance(evidence, dict):
        return None, None
    entry_id = evidence.get("entry_id")
    chain_hash = evidence.get("hash")
    if not isinstance(entry_id, str) or not CHAIN_ENTRY_RE.match(entry_id):
        return None, None
    if not isinstance(chain_hash, str) or not CHAIN_HASH_RE.match(chain_hash):
        return None, None
    return entry_id, chain_hash


def _nostoi_event(cfg, *, kind, actor, subject, body):
    """Append one bounded gateway event; any failure blocks the protected call."""
    writer = getattr(cfg, "nostoi_writer", None)
    if callable(writer):
        return writer(kind=kind, actor=actor, subject=subject, body=body)
    encoded = json.dumps(body, sort_keys=True, separators=(",", ":"))
    if len(encoded.encode("utf-8")) > 4096:
        raise ValueError("gateway audit event exceeds 4096 bytes")
    parent = os.path.dirname(cfg.nostoi_ledger) or "."
    os.makedirs(parent, mode=0o700, exist_ok=True)
    try:
        completed = subprocess.run(
            [cfg.nostoi_bin, "append", cfg.nostoi_ledger, "--kind", kind,
             "--actor", actor, "--subject", subject, "--body", encoded, "--json"],
            stdin=subprocess.DEVNULL,
            capture_output=True,
            check=False,
            text=True,
            timeout=5,
        )
    except (OSError, subprocess.TimeoutExpired) as error:
        raise RuntimeError("Nostoi audit writer unavailable") from error
    if completed.returncode != 0:
        raise RuntimeError("Nostoi refused the audit append")
    try:
        report = json.loads(completed.stdout)
    except ValueError as error:
        raise RuntimeError("Nostoi returned an invalid append receipt") from error
    if not isinstance(report, dict) or not isinstance(report.get("digest"), str):
        raise RuntimeError("Nostoi returned an incomplete append receipt")
    return report


def _decision_intent(cfg, command, *, operation, details):
    cid = command["id"]
    actor = command["requested_by"]
    return _nostoi_event(
        cfg,
        kind="rebekah.decision.requested",
        actor=actor,
        subject=cid,
        body={"command_id": cid, "operation": operation, **details},
    )


def _decision_outcome(cfg, command, intent, result):
    try:
        _nostoi_event(
            cfg,
            kind="rebekah.decision.completed" if result.get("ok") else "rebekah.decision.failed",
            actor=command["requested_by"],
            subject=command["id"],
            body={
                "intent_digest": intent["digest"],
                "ok": bool(result.get("ok")),
                "outcome": _text(result.get("outcome"), 40) or "unknown",
                "error": _text(result.get("error"), 80) or "",
            },
        )
    except Exception:  # the prior durable intent makes the remote result unknown
        result.update(ok=False, outcome="unknown", error="audit_outcome_unavailable")


def _decision_chain(action):
    """The Ephor chain event that recorded a decision, when the reply carries one.

    Both surfaces attach the append receipt to the decided action
    (`decision_evidence`): its entry id and hash. Dash stores them on the
    command so an auditor can walk from its decision row to the chain.
    """
    entry_id, entry_hash = _chain_link(action)
    if entry_id is None:
        return None
    return {"entry_id": entry_id, "entry_hash": entry_hash}


def _hold_quorum(held):
    """The policy quorum for a hold: distinct approvers required before it applies.

    Absent or <=1 means the current single-approval shape (RB-3 hardcodes no
    number; quorum is policy). Bounded; a bool or non-int is treated as 1.
    """
    policy = held.get("policy") if isinstance(held, dict) else None
    q = policy.get("quorum") if isinstance(policy, dict) else None
    if isinstance(q, bool) or not isinstance(q, int) or q < 1:
        return 1
    return min(q, 64)


def _canonical_actor(actor):
    """A canonical identity for a seat: NFKC-folded and casefolded, so the same
    human cannot fill two seats via case or compatibility-homoglyph variants
    (H4). Not an authorization check -- only a dedup key."""
    return unicodedata.normalize("NFKC", actor).casefold()


QUORUM_BINDINGS = ("revision", "subject", "policy_version", "originator")
MAX_APPROVALS = 256


def quorum_context(held):
    """The (revision, subject, policy_version, originator) a quorum binds to, or
    (None, reason) when the hold under-specifies any of them.

    Fail closed (H1/H2): quorum needs all four as explicit non-empty strings, so a
    seat can never bind to a `None` wildcard and the originator is always known
    (and thus always excludable). `subject` falls back to the hold's request id.
    """
    if not isinstance(held, dict):
        return (None, "bad_hold")
    policy = held.get("policy") if isinstance(held.get("policy"), dict) else {}
    values = {
        "revision": held.get("revision"),
        "subject": held.get("subject") if held.get("subject") is not None else held.get("request_id"),
        "policy_version": policy.get("version"),
        "originator": held.get("requested_by"),
    }
    for key in QUORUM_BINDINGS:
        if not isinstance(values[key], str) or not values[key]:
            return (None, "quorum_missing_" + key)
    return (values, "ok")


def _quorum_seat(approval, *, revision, subject, policy_version, originator):
    """The canonical actor a valid approval seats, else None — the quorum rule.

    A seat counts only when the approval is a well-formed actor that is not the
    originator (never self-approved), is passkey-confirmed (Q6), is not revoked,
    is **chain-anchored** (carries a verifiable `decision_evidence` entry, so a
    bare list item cannot fake a seat — H3), and binds by **exact** match to the
    hold's current revision, subject and policy version — `None` is never a
    wildcard (H1). Returns the canonical identity used to dedup seats (H4).
    """
    if not isinstance(approval, dict):
        return None
    actor = approval.get("actor")
    if not isinstance(actor, str) or not ACTOR_RE.match(actor):
        return None
    if _canonical_actor(actor) == _canonical_actor(originator):
        return None
    if approval.get("passkeyConfirmed") is not True:
        return None
    if approval.get("revoked") is True:
        return None
    if approval.get("revision") != revision:
        return None
    if approval.get("subject") != subject:
        return None
    if approval.get("policy_version") != policy_version:
        return None
    if _chain_link(approval)[0] is None:
        return None
    return _canonical_actor(actor)


def count_quorum_seats(held, *, final_actor, final_passkey):
    """Distinct seated approver identities for the hold's bound (revision, subject,
    policy), counting its chain-anchored approvals plus the final approver.

    Returns (seats, "ok"), or (None, reason) when the hold under-specifies its
    quorum bindings — the caller treats None as fail-closed (unverifiable), never
    as met. The originator is never a seat. The final approver is the applying
    decision (chained by Ephor on application), so it needs no prior chain entry,
    but must still be passkey-confirmed and not the originator.
    """
    ctx, reason = quorum_context(held)
    if ctx is None:
        return (None, reason)
    seats = set()
    approvals = held.get("approvals")
    if isinstance(approvals, list):
        for approval in approvals[:MAX_APPROVALS]:
            actor = _quorum_seat(approval, **ctx)
            if actor:
                seats.add(actor)
    if (isinstance(final_actor, str) and ACTOR_RE.match(final_actor)
            and final_passkey is True
            and _canonical_actor(final_actor) != _canonical_actor(ctx["originator"])):
        seats.add(_canonical_actor(final_actor))
    return (seats, "ok")


SUBJECT_DIGEST_RE = re.compile(r"^[0-9a-f]{1,128}$")


def _passkey_ok(params, stepup_verifier, *, actor, context):
    """Whether step-up (Q6 passkey) is confirmed for this actor and context.

    M1 trust boundary: `passkeyConfirmed` arrives from Dash as a plain boolean, so
    on its own it is only as strong as the authenticated Dash channel. When a
    step-up verifier is configured the gateway instead requires a signed `stepup`
    assertion the verifier binds to the actor and context, and the bare boolean no
    longer suffices (fail closed); with no verifier it falls back to the boolean,
    which is the documented limitation.
    """
    if callable(stepup_verifier):
        assertion = params.get("stepup") if isinstance(params, dict) else None
        if not isinstance(assertion, dict):
            return False
        try:
            return stepup_verifier(assertion, actor=actor, context=context) is True
        except Exception:
            return False
    return isinstance(params, dict) and params.get("passkeyConfirmed") is True


def evaluate_nda_gate(params, *, verifier, stepup_verifier=None, requester=None):
    """Fail-closed NDA `authorized_by` + attestation gate (scope §3).

    Confidential access needs a passkey-confirmed named authorizer *and* an
    attestation the verifier accepts (an allowed signer, pinned fingerprint). With
    no verifier configured nothing is granted. Returns (ok, reason, authorized_by,
    subject_digest). An NDA draft is never itself consent; the bytes never appear
    here -- only a subject digest.

    H5: the attestation is bound to *this* (subject_digest, authorized_by) — they
    are passed to the verifier, which must confirm the signed statement covers
    them, so a valid attestation cannot be replayed onto another subject. And the
    authorizer may not be the requester (no self-authorized confidential share).
    M1: the authorizer's step-up is confirmed through `_passkey_ok` (a configured
    verifier requires a bound signed assertion, not a bare boolean).
    """
    if not isinstance(params, dict):
        return (False, "bad_params", None, None)
    authorizer = params.get("authorized_by")
    if not isinstance(authorizer, str) or not ACTOR_RE.match(authorizer):
        return (False, "bad_authorized_by", None, None)
    if requester is not None and _canonical_actor(authorizer) == _canonical_actor(requester):
        return (False, "self_authorization", None, None)
    subject = params.get("subject_digest")
    if not isinstance(subject, str) or not SUBJECT_DIGEST_RE.match(subject):
        return (False, "bad_subject_digest", None, None)
    if not _passkey_ok(params, stepup_verifier, actor=authorizer, context=subject):
        return (False, "passkey_required", None, None)
    attestation = params.get("attestation")
    if not isinstance(attestation, dict):
        return (False, "attestation_required", None, None)
    if not callable(verifier):
        return (False, "attestation_unverifiable", None, None)  # fail closed
    try:
        verified = verifier(attestation, subject_digest=subject, authorized_by=authorizer)
    except Exception:
        return (False, "attestation_error", None, None)
    if verified is not True:
        return (False, "attestation_invalid", None, None)
    return (True, "ok", authorizer, subject)


def apply_command(cfg, command, now_ms=None):
    """Apply one decision from Dash; returns {id, ok, outcome?, error?, chain?}."""
    cid = command.get("id") if isinstance(command, dict) else None
    if not isinstance(cid, str) or not COMMAND_ID_RE.match(cid):
        return None  # not addressable: nothing to report back to
    result = {"id": cid, "ok": False}
    kind = command.get("kind")
    params = command.get("params") if isinstance(command.get("params"), dict) else {}
    actor = command.get("requested_by")
    if kind not in COMMAND_KINDS:
        result["error"] = "unknown_kind"
        return result
    if not isinstance(actor, str) or not ACTOR_RE.match(actor):
        result["error"] = "bad_actor"
        return result
    now_ms = int(time.time() * 1000) if now_ms is None else now_ms

    if kind == "review.record":
        cs = params.get("change_set_id")
        if not isinstance(cs, str) or not CHANGE_SET_RE.match(cs) or ".." in cs:
            result["error"] = "bad_change_set"
            return result
        if not cfg.weftmark_write_token:
            result["error"] = "review_not_enabled"
            return result
        body = {"review_id": "dash-" + cid, "author_id": actor}
        changes = _reason(params.get("request_changes"))
        if changes:
            body["request_changes"] = changes
        try:
            intent = _decision_intent(
                cfg, command, operation=kind,
                details={"change_set_id": cs,
                         "request_changes_sha256": hashlib.sha256(
                             (changes or "").encode("utf-8")).hexdigest()},
            )
        except Exception:
            result["error"] = "audit_unavailable"
            return result
        status, data = internal_json(
            cfg, "weftmark", "POST",
            "/v0/control/changes/%s/reviews" % urllib.parse.quote(cs, safe=""),
            body, bearer=cfg.weftmark_write_token,
            headers={"Idempotency-Key": "dash-" + cid})
        if status == 200 and isinstance(data, dict):
            decision = ((data.get("control") or {}).get("result") or {}).get("decision") or {}
            result.update(ok=True, outcome=_text(decision.get("outcome"), 40))
        else:
            result["error"] = _text((data or {}).get("error"), 80) or (
                "weftmark_unreachable" if status is None else "weftmark_http_%d" % status)
        _decision_outcome(cfg, command, intent, result)
        return result

    if kind == "nda.authorize":
        # A separate, explicit governed step — the NDA draft is not itself
        # consent (scope §3). Fail-closed: no verified attestation, no access.
        ok, reason, authorizer, subject = evaluate_nda_gate(
            params, verifier=getattr(cfg, "nda_attestation_verifier", None),
            stepup_verifier=getattr(cfg, "stepup_verifier", None), requester=actor)
        if not ok:
            result["error"] = reason
            return result
        try:
            intent = _decision_intent(
                cfg, command, operation=kind,
                details={"authorized_by": authorizer, "subject_digest": subject})
        except Exception:
            result["error"] = "audit_unavailable"
            return result
        # Record a digest-anchored shared_to edge (RB-1) carrying authorized_by —
        # never the confidential bytes or a key.
        try:
            _nostoi_event(
                cfg, kind="rebekah.nda.authorized", actor=actor, subject=subject,
                body={"schema": "provenance.edge.v1", "kind": "shared_to",
                      "subject": subject, "authorized_by": authorizer, "command_id": cid})
            result.update(ok=True, outcome="authorized")
        except Exception:
            result["error"] = "edge_unavailable"
        _decision_outcome(cfg, command, intent, result)
        return result

    request_id = params.get("request_id")
    if not isinstance(request_id, str) or not REQUEST_ID_RE.match(request_id):
        result["error"] = "bad_request_id"
        return result
    if not cfg.ephor_oversight_token:
        result["error"] = "oversight_not_enabled"
        return result
    rationale = _reason(params.get("rationale"))
    if not rationale:
        result["error"] = "rationale_required"
        return result
    # Find which Ephor surface holds it: the bridge, or one of the MCP gates.
    status, data = internal_json(
        cfg, "ephor", "GET", "/oversight/fetch/%s" % urllib.parse.quote(request_id, safe=""))
    held = (data or {}).get("action") if status == 200 and isinstance(data, dict) else None
    gate = None
    unreachable = status is None
    deadline = held.get("deadline_ms") if isinstance(held, dict) else None
    if not isinstance(held, dict):
        # Look it up in each gate's list: asking a gate for a hold it does not
        # have is logged there as a rejected request.
        for name in sorted(cfg.mcp_gates):
            reply = gate_rpc(cfg, name, "oversight.list")
            actions = ((reply or {}).get("result") or {}).get("actions")
            if not isinstance(actions, list):
                unreachable = True
                continue
            action = next((a for a in actions if isinstance(a, dict)
                           and a.get("request_id") == request_id), None)
            if action is not None:
                held, gate, deadline = action, name, action.get("deadline_unix_ms")
                break
    if not isinstance(held, dict):
        result["error"] = "ephor_unreachable" if unreachable else "hold_not_found"
        return result
    if held.get("status") != "pending":
        result.update(error="not_pending", outcome=_text(held.get("status"), 40))
        return result

    if kind == "oversight.decide":
        decision = params.get("decision")
        if decision not in ("approved", "denied"):
            result["error"] = "bad_decision"
            return result
        if decision == "approved" and isinstance(deadline, int) and now_ms > deadline:
            # Past its deadline a hold defaults to deny; never approve it late.
            result["error"] = "deadline_passed"
            return result
        quorum = _hold_quorum(held)
        if decision == "approved" and quorum > 1:
            # Quorum generalises the single approval: N distinct approvers, each
            # passkey-confirmed, chain-anchored and bound to this revision/subject
            # /policy, none the originator. Re-checked here at application (the
            # hold was just fetched pending and unexpired); a racing second final
            # finds it no longer pending above. A hold that under-specifies its
            # bindings is unverifiable and fails closed, never applied.
            ctx, reason = quorum_context(held)
            if ctx is None:
                result.update(error="quorum_unverifiable", outcome=reason)
                return result
            # The applying actor is recorded as the reviewer sent to Ephor, so it
            # must itself clear step-up and not be the originator -- enforced
            # *independently* of whether the stored approvals already seat quorum.
            # Otherwise a fully-seated hold could be driven to a decision by an
            # unverified or self-approving final actor whose lost seat the prior
            # approvals silently cover (fail-closed, not fail-open).
            final_passkey = _passkey_ok(
                params, getattr(cfg, "stepup_verifier", None),
                actor=actor, context=held.get("revision"))
            if final_passkey is not True:
                result["error"] = "stepup_required"
                return result
            if (not isinstance(actor, str) or not ACTOR_RE.match(actor)
                    or _canonical_actor(actor) == _canonical_actor(ctx["originator"])):
                result["error"] = "self_application"
                return result
            seats, reason = count_quorum_seats(
                held, final_actor=actor, final_passkey=final_passkey)
            if seats is None:
                result.update(error="quorum_unverifiable", outcome=reason)
                return result
            if len(seats) < quorum:
                result.update(error="quorum_not_met",
                              outcome="quorum_%d_of_%d" % (len(seats), quorum))
                return result
        path = "/oversight/decide"
        body = {"request_id": request_id, "decision": decision,
                "reviewer": actor, "rationale": rationale}
    elif kind == "oversight.defer":
        minutes = params.get("defer_minutes")
        if isinstance(minutes, bool) or not isinstance(minutes, int) or not 1 <= minutes <= 1440:
            result["error"] = "bad_defer_minutes"
            return result
        path = "/oversight/defer"
        body = {"request_id": request_id, "defer_ms": minutes * 60000,
                "rationale": "%s (deferred by %s)" % (rationale, actor)}
    else:
        queue = params.get("target_queue")
        if not isinstance(queue, str) or not QUEUE_RE.match(queue):
            result["error"] = "bad_target_queue"
            return result
        path = "/oversight/escalate"
        body = {"request_id": request_id, "target_queue": queue,
                "rationale": "%s (escalated by %s)" % (rationale, actor)}
    # The Dash command id travels with the decision: as an idempotency key, and
    # as a structured field Ephor can record in its chain (external_ref),
    # rather than buried in the rationale text.
    body = dict(body, external_ref=cid)

    try:
        intent = _decision_intent(
            cfg, command, operation=kind,
            details={
                "request_id": request_id,
                "decision": _text(body.get("decision"), 16) or "",
                "rationale_sha256": hashlib.sha256(rationale.encode("utf-8")).hexdigest(),
                "rationale_chars": len(rationale),
                "target_queue": _text(body.get("target_queue"), 80) or "",
                "defer_ms": body.get("defer_ms", 0),
            },
        )
    except Exception:
        result["error"] = "audit_unavailable"
        return result

    if gate is not None:
        # agent-proxy's reviewer RPC: the same verbs, approve/deny spelled its way.
        if kind == "oversight.decide":
            body = dict(body, decision="approve" if body["decision"] == "approved" else "deny")
        reply = gate_rpc(cfg, gate, path.replace("/oversight/", "oversight."), body)
        action = ((reply or {}).get("result") or {}).get("action")
        if isinstance(action, dict):
            result.update(ok=True, outcome=_text(action.get("status"), 40))
            chain = _decision_chain(action)
            if chain is not None:
                result["chain"] = chain
        elif reply is None:
            result["error"] = "ephor_unreachable"
        elif ((reply.get("error") or {}).get("code")) == -32010:
            result["error"] = "ephor_refused_credential"
        else:
            result["error"] = "gate_refused"
        _decision_outcome(cfg, command, intent, result)
        return result

    status, data = internal_json(cfg, "ephor", "POST", path, body,
                                 bearer=cfg.ephor_oversight_token,
                                 headers={"Idempotency-Key": "dash-" + cid})
    if status == 200 and isinstance(data, dict):
        action = data.get("action")
        result.update(ok=True, outcome=_text(action.get("status") if isinstance(action, dict) else None, 40))
        chain = _decision_chain(action)
        if chain is not None:
            result["chain"] = chain
    elif status in (401, 403):
        result["error"] = "ephor_refused_credential"
    else:
        result["error"] = _text((data or {}).get("error"), 120) or (
            "ephor_unreachable" if status is None else "ephor_http_%d" % status)
    _decision_outcome(cfg, command, intent, result)
    return result


def make_handler(cfg, auth):
    class Handler(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"
        server_version = "rebekah-gateway"
        sys_version = ""

        def log_message(self, fmt, *args):  # to stderr, no credentials
            sys.stderr.write("gateway: " + (fmt % args) + "\n")

        def _write_head(self, status, headers, body_len=None):
            self.send_response_only(status)
            self.send_header("X-Rebekah-Gateway", "1")
            for key, value in headers:
                self.send_header(key, value)
            if body_len is not None:
                self.send_header("Content-Length", str(body_len))
            self.end_headers()

        def _fail(self, status, message, extra_headers=()):
            body = (message + "\n").encode()
            self._write_head(status, list(extra_headers) + [
                ("Content-Type", "text/plain; charset=utf-8"),
            ], len(body))
            if self.command != "HEAD":
                self.wfile.write(body)

        def _serve_ui(self, rel):
            # Static, same-origin console. GET/HEAD only; path-sanitized so a
            # request can never escape the UI directory.
            if self.command not in ("GET", "HEAD"):
                self._fail(405, "method not allowed")
                return
            clean = posixpath.normpath("/" + rel).lstrip("/")
            if not clean or clean == ".":
                clean = "index.html"
            full = os.path.realpath(os.path.join(cfg.ui_dir, clean))
            root = os.path.realpath(cfg.ui_dir)
            if full != root and not full.startswith(root + os.sep):
                self._fail(404, "not found")
                return
            try:
                with open(full, "rb") as handle:
                    payload = handle.read()
            except (FileNotFoundError, IsADirectoryError, PermissionError, OSError):
                self._fail(404, "not found")
                return
            ctype = mimetypes.guess_type(full)[0] or "application/octet-stream"
            if ctype.startswith("text/") or ctype in (
                "application/javascript", "application/json",
            ):
                ctype += "; charset=utf-8"
            headers = [
                ("Content-Type", ctype),
                ("X-Content-Type-Options", "nosniff"),
                ("Referrer-Policy", "no-referrer"),
                ("Content-Security-Policy",
                 "default-src 'self'; connect-src 'self'; img-src 'self' data:; "
                 "style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; "
                 "base-uri 'none'; frame-ancestors 'none'"),
            ]
            self._write_head(200, headers, len(payload))
            if self.command != "HEAD":
                self.wfile.write(payload)

        def _json(self, status, obj):
            body = json.dumps(obj).encode()
            self._write_head(status, [
                ("Content-Type", "application/json; charset=utf-8"),
                ("Cache-Control", "no-store"),
            ], len(body))
            if self.command != "HEAD":
                self.wfile.write(body)

        def _serve_auth(self):
            # Unauthenticated: which login methods the console should offer.
            # No secret, credential, or backend list is revealed here.
            self._json(200, {
                "password": auth.password_active,
                "token_auth": cfg.token_enabled,
            })

        def _authed(self):
            principal = auth.principal(self.headers.get("Authorization"))
            if principal is None:
                self._fail(
                    401, "unauthorized",
                    extra_headers=[("WWW-Authenticate", 'Bearer realm="rebekah"')],
                )
                return None
            return principal

        def _backend_get_json(self, name, path):
            return backend_get_json(cfg, name, path)

        # --- versioned aggregation API (docs/HUMAN-INTERFACE-PLAN.md §10) -----
        # The console consumes these instead of reverse-engineering each backend.
        # Every response carries a schema version, source, and observed_at.

        def _serve_v1_session(self):
            principal = self._authed()
            if principal is None:
                return
            scheme, _, name = principal.partition(":")
            # Single-tenant projection: the gateway does not yet enforce
            # sub-capabilities -- every authenticated request is allowed -- so the
            # effective capability set is the full one. This is an interface
            # projection (plan §5.2); tighten it as server-side authz lands.
            self._json(200, {
                "schema": "rebekah.session.v1",
                "observed_at": _iso_now(),
                "source": "rebekah-gateway",
                "principal": name or scheme,
                "auth": scheme,
                "profile": "administrator",
                "capabilities": ["observe", "review", "operate", "administer"],
            })

        def _serve_v1_system(self):
            if self._authed() is None:
                return
            self._json(200, v1_system(cfg, auth))

        def _serve_v1_oversight(self):
            if self._authed() is None:
                return
            self._json(200, v1_oversight(cfg))

        def _serve_v1_ci_snapshot(self):
            if self._authed() is None:
                return
            if self.command not in ("GET", "HEAD"):
                self._fail(405, "read only")
                return
            self._json(200, ci_snapshot(cfg.ci_snapshot_dir))

        def _serve_v1_daily_agenda(self):
            if self._authed() is None:
                return
            if self.command not in ("GET", "HEAD"):
                self._fail(405, "method not allowed")
                return
            self._json(200, v1_daily_agenda(cfg))

        def _serve_v1_binaries(self):
            if self._authed() is None:
                return
            if self.command not in ("GET", "HEAD"):
                self._fail(405, "read only")
                return
            self._json(200, v1_binaries(cfg))

        def _serve_v1_frog_kanban(self):
            if self._authed() is None:
                return
            if self.command not in ("GET", "HEAD"):
                self._fail(405, "read only")
                return
            self._json(200, v1_frog_kanban(cfg))

        def _serve_v1_attention(self):
            if self._authed() is None:
                return
            self._json(200, v1_attention(fetch_kanban(cfg)))

        # --- Change Set as the visible spine (plan §11 / §14.6) --------------
        # /api/v1/change-sets[/{id}] projects WeftMark's kanban into a change-set
        # list and a correlated detail: git, evidence, review, handoff, claims,
        # scope collisions, and cross-system links. OpenCode/Sylvae link slots
        # are declared but only populated when a real reference exists -- never
        # fabricated from a guessed join.
        def _serve_v1_changesets(self):
            if self._authed() is None:
                return
            self._json(200, v1_changesets(fetch_kanban(cfg)))

        # /api/v1/evidence projects RB-3 computed-up evidence freshness: a
        # read-only, bounded per-change-set standing rolled up from descendants.
        def _serve_v1_evidence(self):
            if self._authed() is None:
                return
            self._json(200, v1_evidence(fetch_kanban(cfg)))

        # /api/v1/provenance projects the provenance.edge.v1 edges WeftMark
        # already implies (RB-1): a read-only, bounded edge list, same envelope
        # as the other v1 views; authority stays with WeftMark.
        def _serve_v1_provenance(self):
            if self._authed() is None:
                return
            self._json(200, v1_provenance(fetch_kanban(cfg)))

        def _serve_v1_change_requests(self):
            if self._authed() is None:
                return
            self._json(200, v1_change_requests(cfg))

        def _serve_v1_changeset(self, cs_id):
            if self._authed() is None:
                return
            data = self._backend_get_json("weftmark", "/v0/kanban") \
                if "weftmark" in cfg.backends else None
            if not isinstance(data, dict):
                # Cannot confirm the id exists while the backend is unreachable.
                self._fail(502, "upstream unavailable")
                return
            card = None
            for c in (data.get("cards") or []):
                if c.get("kind") == "change_set" and c.get("id") == cs_id:
                    card = c
                    break
            if card is None:
                self._fail(404, "not found")
                return

            links = []
            git = card.get("git") or {}
            branch = git.get("branch")
            if branch:
                links.append({"system": "weftmark", "kind": "git_branch",
                              "id": branch, "head_sha": git.get("head_sha")})
            review = card.get("review")
            if isinstance(review, dict) and review.get("id"):
                links.append({"system": "weftmark", "kind": "review",
                              "id": review.get("id"), "state": review.get("outcome"),
                              "current": review.get("is_current")})
            handoff = card.get("handoff")
            if isinstance(handoff, dict) and handoff.get("id"):
                links.append({"system": "weftmark", "kind": "handoff",
                              "id": handoff.get("id"), "current": handoff.get("is_current")})
            for claim_id in ((card.get("claims") or {}).get("active_ids") or []):
                links.append({"system": "weftmark", "kind": "claim", "id": claim_id})

            # Correlated tasks: the plan cards that name this change set, plus the
            # authoritative task<->change-set link records.
            tasks = []
            for pc in (data.get("plan_cards") or []):
                if cs_id in (pc.get("change_set_ids") or []):
                    tasks.append({"system": "weftmark", "kind": "task",
                                  "id": pc.get("id"), "title": pc.get("title"),
                                  "state": pc.get("task_state")})
            for link in (data.get("task_change_set_links") or []):
                if link.get("change_set_id") == cs_id and \
                        not any(t["id"] == link.get("task_id") for t in tasks):
                    tasks.append({"system": "weftmark", "kind": "task",
                                  "id": link.get("task_id"),
                                  "state": link.get("binding_state")})
            for t in tasks:
                links.append(t)

            # OpenCode / Sylvae correlation, resolved from WeftMark runtime
            # identity. The Change Set detail endpoint
            # (weftmark.kanban-projection.v0, /v0/kanban/changes/{id}) carries two
            # seams, both namespaced by the producing/claiming tool as
            # "sylvae:run/<id>" or "opencode:session/<id>":
            #   - evidence_refs: producer id + artifact uris of PAST runs (what
            #     has run against this change set);
            #   - claims.active[].session: the session of a worker holding the
            #     change set RIGHT NOW, before it has produced any evidence.
            # A match resolves to a real link; absent (older WeftMark pin, or no
            # such id) -> "not linked yet", never a fabricated join. Evidence
            # refs are preferred order; an active-claim ref is tagged active:true
            # so a consumer can distinguish "working now" from "has run".
            # See docs/WEFTMARK-RUNTIME-LINKS-SCOPE.md.
            detail = self._backend_get_json(
                "weftmark", "/v0/kanban/changes/" + urllib.parse.quote(cs_id, safe="")
            ) if "weftmark" in cfg.backends else None
            detail_card = detail["card"] if (
                isinstance(detail, dict) and isinstance(detail.get("card"), dict)
            ) else {}
            evidence_refs = detail_card.get("evidence_refs") or []
            active_claims = (detail_card.get("claims") or {}).get("active") or []
            related = {}
            for system in ("opencode", "sylvae"):
                refs = []
                seen = set()
                prefix = system + ":"
                for ref in evidence_refs:
                    if not isinstance(ref, dict):
                        continue
                    candidates = [(ref.get("producer") or {}).get("id")]
                    candidates.extend(ref.get("artifacts") or [])
                    for cand in candidates:
                        if isinstance(cand, str) \
                                and cand.startswith(prefix) and cand not in seen:
                            seen.add(cand)
                            refs.append({"id": cand, "evidence": ref.get("id")})
                for claim in active_claims:
                    if not isinstance(claim, dict):
                        continue
                    session = claim.get("session")
                    if isinstance(session, str) \
                            and session.startswith(prefix) and session not in seen:
                        seen.add(session)
                        refs.append({"id": session, "claim": claim.get("id"),
                                     "active": True})
                if refs:
                    related[system] = {"linked": True, "refs": refs}
                else:
                    related[system] = {
                        "linked": False,
                        "reason": "No %s reference on this change set's evidence "
                                  "or active claims yet." % system,
                    }

            self._json(200, {
                "schema": "rebekah.change-set.v1",
                "observed_at": _iso_now(),
                "source": "rebekah-gateway",
                "stale": False,
                "id": card.get("id"),
                "title": card.get("title") or card.get("id"),
                "lane": card.get("lane"),
                "lifecycle_state": card.get("lifecycle_state"),
                "readiness": card.get("readiness"),
                "git": {"branch": git.get("branch"), "head_sha": git.get("head_sha"),
                        "observed_at": git.get("observed_at"),
                        "dirty_paths": git.get("dirty_paths") or []},
                "evidence": card.get("evidence") or {},
                "review": review,
                "handoff": handoff,
                "scope_collisions": card.get("scope_collisions") or [],
                "attention": card.get("attention") or [],
                "links": links,
                "related": related,
            })

        def _serve_login(self):
            if self.command != "POST":
                self._fail(405, "method not allowed")
                return
            length = int(self.headers.get("Content-Length") or 0)
            if length > 64 * 1024:
                self._fail(413, "payload too large")
                return
            try:
                data = json.loads(self.rfile.read(length) if length else b"{}")
                username = str(data.get("username", ""))
                password = str(data.get("password", ""))
            except Exception:  # noqa: BLE001
                self._fail(400, "invalid json")
                return
            result = auth.login(username, password)
            if result is None:
                self._fail(401, "invalid credentials")
                return
            token, expires = result
            self._json(200, {"token": token, "user": username, "expires": expires})

        def _serve_logout(self):
            if self.command != "POST":
                self._fail(405, "method not allowed")
                return
            scheme, _, cred = self.headers.get("Authorization", "").partition(" ")
            if scheme.lower() == "bearer" and cred.strip() and auth.passwords is not None:
                auth.passwords.revoke(cred.strip())
            self._fail(200, "ok")

        def _serve_info(self):
            principal = auth.principal(self.headers.get("Authorization"))
            if principal is None:
                self._fail(
                    401, "unauthorized",
                    extra_headers=[("WWW-Authenticate", 'Bearer realm="rebekah"')],
                )
                return
            schemes = []
            if cfg.token_enabled:
                schemes.append("token")
            if auth.password_active:
                schemes.append("password")
            if cfg.oidc_enabled:
                schemes.append("oidc")
            body = json.dumps({
                "service": "rebekah-gateway",
                "expose": sorted(cfg.backends),
                "auth": schemes,
                "ui": cfg.ui_enabled,
                "operator_views": cfg.ui_enabled and operator_views_available(cfg.ui_dir),
            }).encode()
            self._write_head(200, [
                ("Content-Type", "application/json; charset=utf-8"),
                ("Cache-Control", "no-store"),
            ], len(body))
            if self.command != "HEAD":
                self.wfile.write(body)

        def _handle(self):
            raw_path = self.path.split("?", 1)[0]
            if self.path in ("/healthz", "/healthz/"):
                # Unauthenticated liveness only -- reveals nothing.
                self._fail(200, "ok")
                return

            if cfg.ui_enabled:
                if raw_path in ("/", "/ui", "/ui/"):
                    if self.command not in ("GET", "HEAD"):
                        self._fail(405, "method not allowed")
                        return
                    self._serve_ui("index.html")
                    return
                if raw_path.startswith("/ui/"):
                    self._serve_ui(raw_path[len("/ui/"):])
                    return

            if raw_path in ("/api/auth", "/api/auth/"):
                self._serve_auth()
                return
            if raw_path in ("/api/login", "/api/login/"):
                self._serve_login()
                return
            if raw_path in ("/api/logout", "/api/logout/"):
                self._serve_logout()
                return
            if raw_path in ("/api/v1/session", "/api/v1/session/"):
                self._serve_v1_session()
                return
            if raw_path in ("/api/v1/system", "/api/v1/system/"):
                self._serve_v1_system()
                return
            if raw_path in ("/api/v1/oversight", "/api/v1/oversight/"):
                self._serve_v1_oversight()
                return
            if raw_path in ("/api/v1/ci-snapshot", "/api/v1/ci-snapshot/"):
                self._serve_v1_ci_snapshot()
                return
            if raw_path in ("/api/v1/daily-agenda", "/api/v1/daily-agenda/"):
                self._serve_v1_daily_agenda()
                return
            if raw_path in ("/api/v1/frog-kanban", "/api/v1/frog-kanban/"):
                self._serve_v1_frog_kanban()
                return
            if raw_path.startswith("/api/v1/history/"):
                kind = raw_path[len("/api/v1/history/"):].strip("/")
                if kind not in ("status", "sessions", "search", "messages"):
                    self._fail(404, "not found")
                    return
                if self._authed() is None:
                    return
                if self.command not in ("GET", "HEAD"):
                    self._fail(405, "read only")
                    return
                try:
                    query = urllib.parse.parse_qs(self.path.partition("?")[2], max_num_fields=8)
                except ValueError:
                    self._fail(400, "bad query")
                    return
                self._json(200, v1_history(cfg, kind, query))
                return
            if raw_path in ("/api/v1/binaries", "/api/v1/binaries/"):
                self._serve_v1_binaries()
                return
            if raw_path in ("/api/v1/attention", "/api/v1/attention/"):
                self._serve_v1_attention()
                return
            if raw_path in ("/api/v1/change-sets", "/api/v1/change-sets/"):
                self._serve_v1_changesets()
                return
            if raw_path in ("/api/v1/change-requests", "/api/v1/change-requests/"):
                self._serve_v1_change_requests()
                return
            if raw_path in ("/api/v1/evidence", "/api/v1/evidence/"):
                self._serve_v1_evidence()
                return
            if raw_path in ("/api/v1/provenance", "/api/v1/provenance/"):
                self._serve_v1_provenance()
                return
            if raw_path.startswith("/api/v1/change-sets/"):
                cs_id = urllib.parse.unquote(raw_path[len("/api/v1/change-sets/"):]).strip("/")
                if not cs_id or "/" in cs_id:
                    self._fail(404, "not found")
                    return
                self._serve_v1_changeset(cs_id)
                return
            if raw_path in ("/api/info", "/api/info/"):
                self._serve_info()
                return

            first = self.path.lstrip("/").split("/", 1)[0].split("?", 1)[0]
            backend = cfg.backends.get(first)
            if backend is None:
                self._fail(404, "not found")
                return

            principal = auth.principal(self.headers.get("Authorization"))
            if principal is None:
                self._fail(
                    401, "unauthorized",
                    extra_headers=[("WWW-Authenticate", 'Bearer realm="rebekah"')],
                )
                return

            if first == "frog":
                # Only the bounded read API is exposed, never a generic Frog proxy.
                if self.command not in ("GET", "HEAD"):
                    self._fail(405, "read only")
                elif raw_path != "/frog/api/v1/kanban":
                    self._fail(404, "not found")
                else:
                    self._json(200, v1_frog_kanban(cfg))
                return

            length = int(self.headers.get("Content-Length") or 0)
            if length > cfg.max_body:
                self._fail(413, "payload too large")
                return
            body = self.rfile.read(length) if length else b""

            host, port, upstream_auth = backend
            # Strip the "/<backend>" prefix; forward the remainder (with query).
            prefix = "/" + first
            upstream_path = self.path[len(prefix):] or "/"
            if not upstream_path.startswith("/"):
                upstream_path = "/" + upstream_path

            fwd = {}
            for key in self.headers.keys():
                if key.lower() in HOP_BY_HOP:
                    continue
                fwd[key] = self.headers.get(key)
            fwd["Host"] = "%s:%d" % (host, port)
            fwd["X-Forwarded-By"] = "rebekah-gateway"
            if upstream_auth is not None:
                user, pw = upstream_auth
                token = base64.b64encode(("%s:%s" % (user, pw)).encode()).decode()
                fwd["Authorization"] = "Basic " + token

            try:
                conn = http.client.HTTPConnection(host, port, timeout=cfg.timeout)
                conn.request(self.command, upstream_path, body=body, headers=fwd)
                resp = conn.getresponse()
                payload = bounded_response_read(resp, MAX_PROXY_RESPONSE)
            except Exception:  # noqa: BLE001 -- never leak upstream errors
                self._fail(502, "bad gateway")
                return
            finally:
                try:
                    conn.close()
                except Exception:  # noqa: BLE001
                    pass

            out_headers = [
                (k, v) for (k, v) in resp.getheaders()
                if k.lower() not in HOP_BY_HOP and k.lower() != "content-length"
            ]
            self._write_head(resp.status, out_headers, len(payload))
            if self.command != "HEAD":
                self.wfile.write(payload)

        # All methods route through _handle.
        do_GET = _handle
        do_POST = _handle
        do_PUT = _handle
        do_DELETE = _handle
        do_PATCH = _handle
        do_HEAD = _handle
        do_OPTIONS = _handle

    return Handler


# --- pushing to RAGBAZ Dash (optional; outbound only) --------------------------
# An instance behind NAT has no address Dash could pull from. With
# REBEKAH_DASH_URL + REBEKAH_DASH_PUSH_KEY set, a background thread sends Dash
# the same three /api/v1 payloads the gateway serves, whenever they change and
# at least every REBEKAH_DASH_PUSH_INTERVAL seconds, and polls Dash every
# REBEKAH_DASH_POLL_INTERVAL seconds for a "refresh requested" flag (someone
# clicked Refresh in Dash), pushing at once when it is set. REBEKAH_DASH_MIRRORS
# adds further url|key targets (a local Dash next to production, or many):
# one thread each, same views, but mirrors never take commands, so a click on
# a test Dash cannot move the real instance. Holds have deadlines: with Ephor enabled it looks for new ones every DASH_WATCH seconds
# and pushes them at once, and it polls as often as Dash's poll_interval asks
# (down to DASH_MIN_POLL) while a hold waits or a decision is on its way. Nothing listens:
# no inbound port is opened. The push key is sent only in the Authorization
# header to that one origin over verified TLS, and never logged.

DASH_PUSH_KEY_RE = re.compile(r"^rbkp_[0-9a-f]{12}_[A-Za-z0-9_-]{43}$")
DASH_ENVELOPE = "rebekah.dash-push.v1"
DASH_MAX_RESPONSE = 64 * 1024
DASH_MAX_PUSH = 512 * 1024  # Dash connector's envelope byte cap
DASH_TIMEOUT = 10
MAX_COMMANDS = 20  # decisions taken from one Dash response
MAX_REMEMBERED = 500
DASH_MAX_BACKOFF = 900
# Holds have deadlines, so with Ephor enabled the pusher looks at the local
# views this often (loopback only) and pushes a new hold at once, rather than
# at its next poll. Dash may also ask for polls as often as DASH_MIN_POLL
# (its poll_interval) while a hold waits or a decision is on its way.
DASH_WATCH = 5
DASH_MIN_POLL = 5


def _dash_endpoint_problems(url, key):
    """Per-target URL/key rules, shared by the primary pair and mirrors."""
    problems = []
    if not (url and key):
        problems.append("need both a URL and a push key (url|key)")
        return problems
    parts = urllib.parse.urlsplit(url)
    host = (parts.hostname or "").lower()
    if parts.scheme == "http" and host in LOOPBACK:
        pass  # a local Dash (wrangler dev) or a test double
    elif parts.scheme != "https":
        problems.append("URL must be https:// (plain http only to loopback)")
    if not host or parts.username or parts.password or parts.query or parts.fragment:
        problems.append("URL must be a plain origin, e.g. https://dash.ragbaz.cc")
    if not DASH_PUSH_KEY_RE.match(key):
        problems.append("push key is not a Dash push key (rbkp_...)")
    return problems


def dash_problems(cfg):
    problems = []
    if cfg.dash_transport not in ("push-key", "rbq"):
        problems.append("REBEKAH_DASH_TRANSPORT must be push-key or rbq")
    if cfg.dash_transport == "rbq":
        parts = urllib.parse.urlsplit(cfg.dash_url)
        if (parts.scheme != "https" and not (parts.scheme == "http" and parts.hostname in LOOPBACK)) or not parts.hostname or parts.username or parts.password or parts.query or parts.fragment or parts.path not in ("", "/"):
            problems.append("RBQ Dash URL must be a plain HTTPS origin (HTTP only on loopback)")
        if not os.path.isabs(cfg.dash_credential_store):
            problems.append("RBQ connector needs an explicit absolute credential-store directory")
        if not re.fullmatch(r"[A-Za-z0-9_-]{1,64}", cfg.dash_instance_id):
            problems.append("RBQ connector needs the exact existing REBEKAH_DASH_INSTANCE_ID")
        if cfg.dash_credential_seal not in ("secret-service", "none"):
            problems.append("RBQ credential sealing must be secret-service or explicitly none")
        if cfg.dash_credential_id != "auto" and not re.fullmatch(r"[0-9a-f-]{36}", cfg.dash_credential_id):
            problems.append("RBQ connector credential id must be auto or a key UUID")
        if not os.path.isabs(cfg.rbq):
            problems.append("REBEKAH_RBQ must be an absolute executable path")
    elif cfg.dash_credential_store:
        problems.append("select REBEKAH_DASH_TRANSPORT=rbq to use a credential store")
    if cfg.dash_transport == "push-key" and (cfg.dash_url or cfg.dash_push_key):
        if not (cfg.dash_url and cfg.dash_push_key):
            problems.append("set both REBEKAH_DASH_URL and REBEKAH_DASH_PUSH_KEY, or neither")
            return problems
        url = urllib.parse.urlsplit(cfg.dash_url)
        host = (url.hostname or "").lower()
        if url.scheme == "http" and host in LOOPBACK:
            pass  # a local Dash (wrangler dev) or a test double
        elif url.scheme != "https":
            problems.append("REBEKAH_DASH_URL must be https:// (plain http only to loopback)")
        if not host or url.username or url.password or url.query or url.fragment:
            problems.append("REBEKAH_DASH_URL must be a plain origin, e.g. https://dash.ragbaz.cc")
        if not DASH_PUSH_KEY_RE.match(cfg.dash_push_key):
            problems.append("REBEKAH_DASH_PUSH_KEY is not a Dash push key (rbkp_...)")
    for i, (url, key) in enumerate(cfg.dash_mirrors, 1):
        problems.extend("mirror %d: %s" % (i, p) for p in _dash_endpoint_problems(url, key))
    if cfg.dash_poll < 10:
        problems.append("REBEKAH_DASH_POLL_INTERVAL must be an integer >= 10 (seconds)")
    if cfg.dash_heartbeat < max(cfg.dash_poll, 10):
        problems.append("REBEKAH_DASH_PUSH_INTERVAL must be an integer >= the poll interval")
    return problems


class DashPusher:
    """Push this instance's /api/v1 views to Dash; see the section comment.

    target overrides the primary (url, key) pair from cfg for a mirror, and
    commands=False makes it push-and-poll only: mirrors answer refresh polls
    but never take commands, so a click on a test Dash cannot move the real
    instance.
    """

    def __init__(self, cfg, auth, clock=time.monotonic, log=None, target=None, commands=True):
        self.cfg = cfg
        self.auth = auth
        self.clock = clock
        self.log = log or (lambda msg: sys.stderr.write("rebekah-gateway: dash: " + msg + "\n"))
        url_str, self._dash_key = target if target is not None else (cfg.dash_url, cfg.dash_push_key)
        self._dash_url = url_str
        self._rbq = cfg.dash_transport == "rbq" and (target is None or target == (cfg.dash_url, ""))
        self.commands = commands
        url = urllib.parse.urlsplit(url_str or "")
        self._https = url.scheme == "https"
        self._host = url.hostname
        self._port = url.port or (443 if self._https else 80)
        self._prefix = url.path.rstrip("/")
        self.last_digest = None
        self.last_push = None
        self.last_call = None  # last push or poll: Dash is called no more often than asked
        self.poll_every = cfg.dash_poll
        self.refresh = False
        self.failures = 0
        self._state = None  # last logged state, so the log shows transitions only
        # Decisions from Dash: results not yet acknowledged, and every result
        # of the last MAX_REMEMBERED commands, so a command Dash sends again
        # (its acknowledgement was lost) is reported, never applied twice.
        self.unreported = {}
        self.applied = {}
        # Sealed history: only the primary target, only to the pinned recipient.
        self.history_due = 0.0
        self.history_digest = None
        self.history_digests = {}  # fingerprint -> digest of the last export Dash accepted

    def views(self):
        kanban = fetch_kanban(self.cfg)
        views = {
            "system": v1_system(self.cfg, self.auth),
            "attention": v1_attention(kanban),
            "change-sets": v1_changesets(kanban),
            "provenance": v1_provenance(kanban),
            "evidence": v1_evidence(kanban),
            "oversight": v1_oversight(self.cfg),
            "daily-agenda": v1_daily_agenda(self.cfg),
            "change-requests": v1_change_requests(self.cfg),
        }
        # Publish disabled/unavailable as well as ready/empty: absence of a view
        # must not be confused with zero tasks or a disconnected instance.
        views["frog-kanban"] = v1_frog_kanban(self.cfg)
        if self.cfg.binaries:
            views["binaries"] = v1_binaries(self.cfg)
        # A large optional edition must not prevent the existing work/review
        # views from reaching Dash. Check the aggregate, not just each view.
        body = {"schema": DASH_ENVELOPE, "views": views, "schedule": {"next_push_at": 9999999999}}
        if "frog-kanban" in views and len(json.dumps(body, separators=(",", ":")).encode()) > DASH_MAX_PUSH:
            frog = views["frog-kanban"]
            views["frog-kanban"] = {"schema": frog["schema"], "source": "rebekah-gateway",
                "observed_at": frog["observed_at"], "status": "unavailable", "stale": True,
                "read_only": True, "source_observed_at": None, "revision": None, "lanes": [], "items": []}
        if len(json.dumps(body, separators=(",", ":")).encode()) > DASH_MAX_PUSH:
            agenda = views["daily-agenda"]
            views["daily-agenda"] = {"schema": agenda["schema"], "source": "rebekah-gateway",
                "observed_at": agenda["observed_at"], "status": "unavailable", "stale": True,
                "source_observed_at": None, "collection_error_count": 0, "items": []}
        return views

    def take_commands(self, data):
        """Apply the decisions in a Dash response once each; True if any ran."""
        commands = (data or {}).get("commands")
        if not isinstance(commands, list):
            return False
        ran = False
        for command in commands[:MAX_COMMANDS]:
            cid = command.get("id") if isinstance(command, dict) else None
            if cid in self.applied:
                self.unreported.setdefault(cid, self.applied[cid])
                continue
            result = apply_command(self.cfg, command)
            if result is None:
                continue
            ran = True
            self.applied[cid] = result
            self.unreported[cid] = result
            self.log("applied %s from Dash: %s" % (
                command.get("kind"), "ok" if result.get("ok") else result.get("error")))
        while len(self.applied) > MAX_REMEMBERED:
            self.applied.pop(next(iter(self.applied)))
        return ran

    def report(self):
        """Send unacknowledged results to Dash; failures are retried next round."""
        if not self.unreported:
            return
        try:
            status, data, _ = self._call(
                "POST", "/api/connector/results", {"results": list(self.unreported.values())})
        except (OSError, http.client.HTTPException):
            return
        if status == 200:
            acked = (data or {}).get("acknowledged")
            for cid in (acked if isinstance(acked, list) else list(self.unreported)):
                self.unreported.pop(cid, None)

    # Fields that record when or how long ago something was observed, not what
    # was observed. They change on every build (runtime_snapshot's age_seconds
    # is recomputed per call), so hashing them made every poll a full push of
    # the whole envelope (~170 KB every ~12 s, measured 2026-12-25). State
    # changes still count: status and stale flags stay in the digest, and the
    # heartbeat (REBEKAH_DASH_PUSH_INTERVAL) refreshes the timestamps.
    # source_observed_at copies a source's capture time; Frog's projection
    # stamps `now` on every request, so it changed every round too (measured
    # after the first fix: a push every ~6 s while Dash polled hot). The
    # runtime snapshot repeats its capture times as *_unix.
    VOLATILE = frozenset({"observed_at", "source_observed_at", "age_seconds",
                          "observed_unix", "aggregated_unix"})

    @classmethod
    def _stable(cls, value):
        if isinstance(value, dict):
            return {k: cls._stable(v) for k, v in value.items() if k not in cls.VOLATILE}
        if isinstance(value, list):
            return [cls._stable(v) for v in value]
        return value

    @classmethod
    def digest(cls, views):
        """What changed, ignoring observation times at any depth."""
        return hashlib.sha256(json.dumps(cls._stable(views), sort_keys=True).encode()).hexdigest()

    def _note(self, state, msg):
        if state != self._state:
            self._state = state
            self.log(msg)

    def _call(self, method, path, body=None):
        """(status, parsed JSON or None, Retry-After seconds or None). Raises OSError."""
        if self._rbq:
            return self._call_rbq(method, path, body)
        headers = {
            "Authorization": "Bearer " + self._dash_key,
            "Accept": "application/json",
            "User-Agent": "rebekah-gateway/dash-push",
        }
        payload = None
        if body is not None:
            payload = json.dumps(body, separators=(",", ":")).encode()
            headers["Content-Type"] = "application/json"
        if self._https:
            conn = http.client.HTTPSConnection(
                self._host, self._port, timeout=DASH_TIMEOUT,
                context=ssl.create_default_context())
        else:
            conn = http.client.HTTPConnection(self._host, self._port, timeout=DASH_TIMEOUT)
        try:
            # http.client never follows redirects; a 3xx is just a failure here.
            conn.request(method, self._prefix + path, body=payload, headers=headers)
            resp = conn.getresponse()
            raw = resp.read(DASH_MAX_RESPONSE + 1)
            retry = resp.getheader("Retry-After")
        finally:
            conn.close()
        data = None
        if len(raw) <= DASH_MAX_RESPONSE:
            try:
                data = json.loads(raw)
            except ValueError:
                data = None
        try:
            retry = int(retry) if retry is not None else None
        except ValueError:
            retry = None
        return resp.status, data if isinstance(data, dict) else None, retry

    def _call_rbq(self, method, path, body):
        import subprocess
        actions = {("GET", "/api/connector/pending"): "pending",
                   ("POST", "/api/connector/push"): "push",
                   ("POST", "/api/connector/results"): "results",
                   ("POST", "/api/connector/history"): "history"}
        action = actions.get((method, path))
        if action is None:
            raise OSError("unsupported RBQ connector operation")
        payload = json.dumps(body, separators=(",", ":")).encode() if body is not None else None
        if payload is not None and len(payload) > DASH_MAX_PUSH:
            raise OSError("RBQ connector envelope exceeds limit")
        # No gateway/admin/governance credentials reach the child process.
        child_env = {key: os.environ[key] for key in (
            "PATH", "HOME", "TMPDIR", "XDG_RUNTIME_DIR", "DBUS_SESSION_BUS_ADDRESS",
            "SSL_CERT_FILE", "NIX_SSL_CERT_FILE") if key in os.environ}
        try:
            result = subprocess.run([self.cfg.rbq, "dash", "--credential-store", self.cfg.dash_credential_store,
                "--seal", self.cfg.dash_credential_seal, "connector", "--credential", self.cfg.dash_credential_id,
                "--dash", self._dash_url, "--instance", self.cfg.dash_instance_id, action], input=payload, capture_output=True,
                timeout=DASH_TIMEOUT + 30, env=child_env, check=False)
            if result.returncode or len(result.stdout) > DASH_MAX_RESPONSE * 2:
                raise OSError("RBQ connector credential is unavailable or response exceeds limit")
            response = json.loads(result.stdout)
            status = response.get("status")
            data = response.get("body")
            retry = response.get("retry_after")
            if not isinstance(status, int) or isinstance(status, bool) or not 100 <= status <= 599:
                raise ValueError("invalid status")
            if retry is not None and (not isinstance(retry, int) or isinstance(retry, bool) or retry < 0):
                raise ValueError("invalid retry")
            return status, data if isinstance(data, dict) else None, retry
        except (ValueError, AttributeError, subprocess.SubprocessError) as exc:
            raise OSError("invalid or unavailable RBQ connector response") from exc

    def _failed(self, why):
        self.failures += 1
        self._note("failing", "cannot reach Dash (%s); retrying with backoff" % why)
        return min(self.cfg.dash_poll * (2 ** min(self.failures, 10)), DASH_MAX_BACKOFF)

    def step(self):
        """One round: push if due, else poll for a refresh request.

        Returns the seconds to wait before the next round.
        """
        now = self.clock()
        views = self.views()
        digest = self.digest(views)
        due = (self.refresh or digest != self.last_digest or self.last_push is None
               or now - self.last_push >= self.cfg.dash_heartbeat)
        if not due and self.last_call is not None and now - self.last_call < self.poll_every:
            return self._wait(now)  # nothing new to say, and not yet time to ask
        self.last_call = now
        try:
            if due:
                # Report the actual heartbeat deadline, using wall-clock UTC
                # for delivery while the scheduler itself remains monotonic.
                next_push_at = int(time.time() + max(1, now + self.cfg.dash_heartbeat - self.clock()))
                status, data, retry = self._call(
                    "POST", "/api/connector/push", {"schema": DASH_ENVELOPE, "views": views,
                    "schedule": {"next_push_at": next_push_at}})
            else:
                status, data, retry = self._call("GET", "/api/connector/pending")
        except (OSError, http.client.HTTPException) as exc:
            return self._failed(type(exc).__name__)

        if status == 401 or status == 403:
            self.failures += 1
            self._note("rejected", "Dash rejected the push key (HTTP %d); issue a new one in Dash "
                                   "and update REBEKAH_DASH_PUSH_KEY" % status)
            return DASH_MAX_BACKOFF
        if status == 429:
            return max(retry or (data or {}).get("retry_after") or self.cfg.dash_poll, 1)
        if status != 200:
            error = (data or {}).get("error") or "HTTP %d" % status
            return self._failed("Dash answered %s" % error)

        self.failures = 0
        self.poll_every = self._poll_interval(data)
        # A decision changes what the views show: push them again at once.
        # Mirrors skip this whole branch: their Dash is a test surface whose
        # decisions must never execute here (see commands=False).
        decided = self.take_commands(data) if self.commands else False
        if self.commands:
            self.report()
        if due:
            self.last_digest = digest
            self.last_push = now
            self.refresh = bool((data or {}).get("refresh_requested")) or decided
            self._note("ok", "pushing to %s" % self._dash_url)
            return 0 if decided else self._wait(now)
        self.refresh = bool((data or {}).get("refresh_requested")) or decided
        self._note("ok", "pushing to %s" % self._dash_url)
        # Someone asked for fresh data: push now, not at the next poll.
        return 0 if self.refresh else self._wait(now)

    def _poll_interval(self, data):
        """Dash's poll_interval, kept within [DASH_MIN_POLL, the configured poll]."""
        asked = (data or {}).get("poll_interval")
        if isinstance(asked, bool) or not isinstance(asked, int):
            return self.cfg.dash_poll
        return min(max(asked, DASH_MIN_POLL), self.cfg.dash_poll)

    def _wait(self, now):
        """Seconds to the next round: the next poll, or sooner to watch for holds."""
        until_poll = max(self.poll_every - (now - (self.last_call or now)), 1)
        if self.last_push is not None:
            until_poll = min(until_poll, max(self.cfg.dash_heartbeat - (now - self.last_push), 1))
        if self.cfg.ephor_state == "enabled":
            return min(DASH_WATCH, until_poll)
        return until_poll

    def push_history(self):
        """Seal and push the history export, once per pinned key, when due and
        changed for that key. A key Dash refuses (e.g. revoked) never blocks the
        others. Never raises."""
        if not (self.commands and self.cfg.history_recipients and self.cfg.mneme_socket):
            return
        now = self.clock()
        if now < self.history_due:
            return
        self.history_due = now + self.cfg.history_interval
        try:
            plaintext = history_export(self.cfg)
        except Exception as exc:  # noqa: BLE001 -- history must never stop the views
            self.log("sealed history export failed (%s)" % type(exc).__name__)
            return
        if plaintext is None:
            return
        digest = hashlib.sha256(plaintext).hexdigest()
        for recipient in self.cfg.history_recipients:
            fingerprint = history_recipient(recipient)[1]
            if self.history_digests.get(fingerprint) == digest:
                continue
            try:
                envelope = seal_history(plaintext, recipient, secrets.token_hex(16), int(time.time()))
                status, data, _ = self._call("POST", "/api/connector/history", envelope)
            except Exception as exc:  # noqa: BLE001
                self.log("sealed history export failed for %s (%s)" % (fingerprint[:16], type(exc).__name__))
                continue
            if status == 200:
                self.history_digests[fingerprint] = digest
                self.history_digest = digest
            else:
                # Content never logged: only the outcome. 422 means Dash knows no
                # active history key with this fingerprint for a member here.
                self.log("Dash refused the sealed history for %s (HTTP %d, %s)" % (
                    fingerprint[:16], status, str((data or {}).get("error") or "")[:40]))

    def run(self, stop):
        delay = 1  # let the backends come up
        while not stop.wait(delay):
            try:
                delay = self.step()
            except Exception as exc:  # noqa: BLE001 -- never kill the gateway
                delay = self._failed(type(exc).__name__)
            self.push_history()


def start_dash_pushers(cfg, auth):
    """One background thread per Dash target (primary first, then mirrors);
    returns their stop events. Mirrors never take commands."""
    stops = []
    for i, target in enumerate(cfg.dash_targets):
        stop = threading.Event()
        pusher = DashPusher(cfg, auth, target=target, commands=(i == 0))
        thread = threading.Thread(target=pusher.run, args=(stop,),
                                  name="dash-push" if i == 0 else "dash-push-%d" % i, daemon=True)
        thread.start()
        stops.append(stop)
    return stops


def build_server(cfg, auth):
    httpd = ThreadingHTTPServer((cfg.host, cfg.port), make_handler(cfg, auth))
    httpd.daemon_threads = True
    if cfg.tls_enabled:
        ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
        ctx.minimum_version = ssl.TLSVersion.TLSv1_2
        ctx.load_cert_chain(certfile=cfg.tls_cert, keyfile=cfg.tls_key)
        httpd.socket = ctx.wrap_socket(httpd.socket, server_side=True)
    return httpd


def main(argv=None):
    cfg = Config()
    problems = cfg.validate()
    if problems:
        for problem in problems:
            sys.stderr.write("rebekah-gateway: " + problem + "\n")
        return 2
    for name in cfg.unknown_exposed:
        sys.stderr.write("rebekah-gateway: ignoring unknown backend %r\n" % name)
    if cfg.ephor_not_enabled:
        sys.stderr.write("rebekah-gateway: not exposing ephor: Ephor is %s here "
                         "(opt in with REBEKAH_EPHOR_ENABLE=1)\n" % cfg.ephor_state)

    auth = Authenticator(cfg)
    schemes = []
    if cfg.token_enabled:
        schemes.append("token")
    if auth.password_active:
        schemes.append("password")
    if cfg.oidc_enabled:
        schemes.append("oidc")
    scheme = "https" if cfg.tls_enabled else "http"
    sys.stderr.write(
        "rebekah-gateway: listening on %s://%s:%d (auth=%s, expose=%s)\n"
        % (scheme, cfg.host, cfg.port, ",".join(schemes), ",".join(sorted(cfg.backends)))
    )
    httpd = build_server(cfg, auth)
    if cfg.dash_enabled:
        start_dash_pushers(cfg, auth)
        sys.stderr.write(
            "rebekah-gateway: pushing to %s every %ds (checks every %ds)\n"
            % (", ".join(url for url, _ in cfg.dash_targets), cfg.dash_heartbeat, cfg.dash_poll)
        )
        if cfg.history_recipients:
            # The fingerprints, so the operator can match them with the keys in Dash.
            sys.stderr.write("rebekah-gateway: sealing history every %ds to %s %s\n"
                             % (cfg.history_interval, "keys" if len(cfg.history_recipients) > 1 else "key",
                                ", ".join(history_recipient(r)[1] for r in cfg.history_recipients)))
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
