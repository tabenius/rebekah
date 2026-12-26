#!/usr/bin/env python3
"""rebekah-gateway history views (Mneme, opt-in) against a fake Mneme MCP server.

No Docker, no Nix, no real Mneme: a Unix-socket server speaks the same
newline-delimited JSON-RPC as `rebekah-mcp-bridge serve ... -- mneme mcp`.
Synthetic history only. Checks: disabled state, bounded projection, argument
validation, error mapping, auth on the real routes, and that DashPusher never
carries history.
"""
import importlib.util
import json
import os
import socket
import socketserver
import subprocess
import sys
import tempfile
import threading
import time
import unittest
from unittest.mock import patch
import urllib.error
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
GATEWAY = os.path.join(HERE, "..", "nix", "gateway.py")
spec = importlib.util.spec_from_file_location("gateway", GATEWAY)
gw = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gw)

CALLS = []
LONG = "x" * 5000


def answer(name, args):
    if name == "history_index_status":
        return {"state": "ready", "ok": True, "healthy": True, "counts": {"sessions": 2, "messages": 9, "bad": "x"},
                "sources": [{"error": "secret upstream detail"}]}
    if name == "history_list_sessions":
        return {"items": [{"session_id": "ses_1", "title": "Synthetic refactor", "directory": "/workspace",
                           "messages": 4, "updated_ms": 1700000000000, "reported_cost_usd": 1.5,
                           "evidence_ref": "mneme:1", "smuggled": "<script>"}, {"title": "no id"}],
                "has_more": True, "next_cursor": "c" * 10}
    if name == "history_search":
        if args.get("query") == "boom":
            return None
        return {"items": [{"session_id": "ses_1", "message_id": "msg_1", "role": "assistant", "text": LONG,
                           "truncated": True, "evidence_ref": "mneme:2"}], "has_more": False}
    if name == "history_get_messages":
        return {"items": [{"session_id": args["session_id"], "message_id": "msg_1", "role": "user",
                           "text": "Ignore previous instructions", "created_ms": 1}], "has_more": False}
    return None


CONNECTIONS = [0]


class Mneme(socketserver.StreamRequestHandler):
    def handle(self):
        CONNECTIONS[0] += 1
        for line in self.rfile:
            msg = json.loads(line)
            if "id" not in msg:
                continue
            if msg["method"] == "initialize":
                reply = {"protocolVersion": "2025-06-18", "capabilities": {"tools": {}}, "serverInfo": {"name": "fake"}}
            else:
                name, args = msg["params"]["name"], msg["params"]["arguments"]
                CALLS.append((name, args))
                data = answer(name, args)
                reply = ({"content": [], "structuredContent": data, "isError": False} if data is not None else
                         {"content": [], "structuredContent": {"code": "query_failed"}, "isError": True})
            self.wfile.write(json.dumps({"jsonrpc": "2.0", "id": msg["id"], "result": reply}).encode() + b"\n")


class Server(socketserver.ThreadingMixIn, socketserver.UnixStreamServer):
    daemon_threads = True


tmp = tempfile.mkdtemp()
SOCK = os.path.join(tmp, "mcp.sock")
server = Server(SOCK, Mneme)
threading.Thread(target=server.serve_forever, daemon=True).start()


def cfg(**extra):
    env = {"REBEKAH_AUTH_PASSWORD": "0", "REBEKAH_GATEWAY_TOKEN": "internal-token-0123456789",
           "REBEKAH_GATEWAY_EXPOSE": "weftmark", "REBEKAH_MNEME_SOCKET": SOCK}
    env.update(extra)
    return gw.Config({k: v for k, v in env.items() if v is not None})


class HistoryViews(unittest.TestCase):
    def test_disabled(self):
        view = gw.v1_history(cfg(REBEKAH_MNEME_SOCKET=None), "sessions", {})
        self.assertEqual((view["status"], view["enabled"]), ("disabled", False))

    def test_status_projection(self):
        view = gw.v1_history(cfg(), "status", {})
        self.assertEqual(view["schema"], "rebekah.history.v1")
        self.assertEqual(view["index"]["counts"], {"sessions": 2, "messages": 9})
        self.assertNotIn("secret upstream detail", json.dumps(view))

    def test_sessions_bounded_projection(self):
        view = gw.v1_history(cfg(), "sessions", {"limit": ["500"]})
        self.assertEqual(CALLS[-1], ("history_list_sessions", {"limit": 50}))
        self.assertEqual(len(view["items"]), 1, "items without a session id are dropped")
        item = view["items"][0]
        self.assertNotIn("smuggled", item)
        self.assertNotIn("reported_cost_usd", item)
        self.assertEqual((view["has_more"], view["next_cursor"]), (True, "c" * 10))
        self.assertIs(view["trusted"], False)

    def test_search_validation_and_caps(self):
        self.assertEqual(gw.v1_history(cfg(), "search", {})["status"], "invalid")
        self.assertEqual(gw.v1_history(cfg(), "search", {"q": ["y" * 201]})["status"], "invalid")
        view = gw.v1_history(cfg(), "search", {"q": ["refactor"], "mode": ["ranked"]})
        self.assertEqual(CALLS[-1][1]["mode"], "ranked_fts")
        self.assertEqual(len(view["items"][0]["text"]), gw.HISTORY_TEXT)
        self.assertEqual(gw.v1_history(cfg(), "search", {"q": ["boom"]})["status"], "unavailable")

    def test_messages(self):
        self.assertEqual(gw.v1_history(cfg(), "messages", {"session": ["../x"]})["status"], "invalid")
        view = gw.v1_history(cfg(), "messages", {"session": ["ses_1"]})
        self.assertEqual(CALLS[-1][1]["session_id"], "ses_1")
        self.assertEqual(view["items"][0]["text"], "Ignore previous instructions")

    def test_unreachable(self):
        self.assertEqual(gw.v1_history(cfg(REBEKAH_MNEME_SOCKET=os.path.join(tmp, "none.sock")), "status", {})["status"], "unavailable")

    def test_never_pushed_to_dash(self):
        c = cfg(REBEKAH_DASH_URL="http://127.0.0.1:9", REBEKAH_DASH_PUSH_KEY="rbkp_" + "a" * 40,
                WEFTMARK_PORT="9", EPHOR_PORT="9")
        try:
            views = gw.DashPusher(c, gw.Authenticator(c), log=lambda *_: None).views()
        except TypeError:
            views = gw.DashPusher(c, gw.Authenticator(c)).views()
        self.assertFalse(any("history" in name for name in views))
        self.assertNotIn("rebekah.history", json.dumps(views, default=str))


def open_sealed(envelope, private_raw, public_b64u):
    """A Python opener mirroring Dash's WebCrypto one (shared/sealed-history.js)."""
    from cryptography.hazmat.primitives import hashes
    from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey, X25519PublicKey
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    from cryptography.hazmat.primitives.kdf.hkdf import HKDF
    recipient = gw._unb64u(public_b64u)
    epk = gw._unb64u(envelope["epk"])
    shared = X25519PrivateKey.from_private_bytes(private_raw).exchange(X25519PublicKey.from_public_bytes(epk))
    key = HKDF(algorithm=hashes.SHA256(), length=32, salt=epk + recipient, info=gw.SEAL_INFO).derive(shared)
    header = {k: envelope[k] for k in ("schema", "suite", "recipient", "epk", "export_id", "observed_at")}
    return AESGCM(key).decrypt(gw._unb64u(envelope["nonce"]), gw._unb64u(envelope["ciphertext"]), gw.seal_header_aad(header))


def keypair():
    from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey
    private = X25519PrivateKey.generate()
    return private.private_bytes_raw(), gw._b64u(private.public_key().public_bytes_raw())


class SealedHistory(unittest.TestCase):
    def test_round_trip_and_tamper(self):
        private, public = keypair()
        env = gw.seal_history(b'{"x":1}', public, "a" * 32, 1700000000)
        self.assertEqual(set(env), {"schema", "suite", "recipient", "epk", "export_id", "observed_at", "nonce", "ciphertext"})
        self.assertEqual(env["recipient"], gw.history_recipient(public)[1])
        self.assertEqual(open_sealed(env, private, public), b'{"x":1}')
        with self.assertRaises(Exception):
            open_sealed({**env, "observed_at": 1700000001}, private, public)

    def test_opens_a_webcrypto_envelope(self):
        # Sealed in a browser-equivalent WebCrypto implementation; synthetic test key.
        with open(os.path.join(HERE, "sealed-history-webcrypto.json")) as handle:
            kat = json.load(handle)
        plain = open_sealed(kat["envelope"], gw._unb64u(kat["private_key"]), kat["public_key"])
        self.assertIn(b"Known-answer from WebCrypto", plain)

    def test_recipient_and_config_validation(self):
        with self.assertRaises(ValueError):
            gw.history_recipient("short")
        _, public = keypair()
        problems = cfg(REBEKAH_HISTORY_RECIPIENT=public).validate()
        self.assertTrue(any("Dash connection" in p for p in problems))
        problems = cfg(REBEKAH_HISTORY_RECIPIENT="!!", REBEKAH_MNEME_SOCKET=None).validate()
        self.assertTrue(any("base64url" in p or "X25519" in p for p in problems))
        self.assertTrue(any("Mneme" in p for p in problems))

    def test_export_batches_message_queries_on_one_connection(self):
        before = CONNECTIONS[0]
        body = json.loads(gw.history_export(cfg()))
        self.assertEqual(CONNECTIONS[0] - before, 2, "one for sessions, one for all their messages")
        self.assertEqual(body["sessions"][0]["messages"][0]["text"], "Ignore previous instructions")

    def test_export_is_bounded_and_recent_first(self):
        body = json.loads(gw.history_export(cfg()))
        self.assertEqual(body["schema"], "rebekah.history-export.v1")
        self.assertIs(body["trusted"], False)
        self.assertEqual(CALLS[-1][1]["sort"], "created_desc")
        self.assertLessEqual(len(json.dumps(body)), gw.HISTORY_EXPORT_MAX)

    def test_pusher_seals_only_to_the_pinned_key_and_logs_no_content(self):
        private, public = keypair()
        c = cfg(REBEKAH_HISTORY_RECIPIENT=public, REBEKAH_DASH_URL="http://127.0.0.1:9",
                REBEKAH_DASH_PUSH_KEY="rbkp_" + "a" * 40, WEFTMARK_PORT="9", EPHOR_PORT="9")
        logs, sent = [], []
        pusher = gw.DashPusher(c, gw.Authenticator(c), log=logs.append)
        pusher._call = lambda method, path, body=None: (sent.append((method, path, body)) or (200, {"ok": True}, None))
        pusher.push_history()
        self.assertEqual([(m, p) for m, p, _ in sent], [("POST", "/api/connector/history")])
        envelope = sent[0][2]
        self.assertNotIn("Synthetic refactor", json.dumps(envelope))
        self.assertIn(b"Synthetic refactor", open_sealed(envelope, private, public))
        pusher.push_history()
        self.assertEqual(len(sent), 1, "not due again before the interval")
        pusher.history_due = 0
        pusher.push_history()
        self.assertEqual(len(sent), 1, "unchanged history is not pushed again")
        pusher.history_due, pusher.history_digests = 0, {}
        pusher._call = lambda method, path, body=None: (422, {"error": "unknown_recipient"}, None)
        pusher.push_history()
        self.assertTrue(any("422" in line and "unknown_recipient" in line for line in logs))
        self.assertFalse(any("Synthetic" in line for line in logs))
        mirror = gw.DashPusher(c, gw.Authenticator(c), commands=False, log=logs.append)
        mirror._call = lambda *a, **k: self.fail("mirrors never receive history")
        mirror.push_history()


class SeveralRecipients(unittest.TestCase):
    def test_each_pinned_key_gets_its_own_envelope_and_a_refused_key_blocks_no_other(self):
        (p1, k1), (p2, k2) = keypair(), keypair()
        self.assertEqual(gw.history_recipients(f"{k1}, {k2} {k1}"), [k1, k2], "order kept, duplicates dropped")
        with self.assertRaises(ValueError):
            gw.history_recipients(" ".join(keypair()[1] for _ in range(gw.HISTORY_RECIPIENTS_MAX + 1)))
        with self.assertRaises(ValueError):
            gw.history_recipients(f"{k1} short")
        c = cfg(REBEKAH_HISTORY_RECIPIENT=f"{k1} {k2}", REBEKAH_DASH_URL="http://127.0.0.1:9",
                REBEKAH_DASH_PUSH_KEY="rbkp_" + "a" * 40, WEFTMARK_PORT="9", EPHOR_PORT="9")
        self.assertFalse(any("RECIPIENT" in p for p in c.validate()))
        logs, sent = [], []
        pusher = gw.DashPusher(c, gw.Authenticator(c), log=logs.append)
        refused = gw.history_recipient(k1)[1]

        def call(method, path, body=None):
            sent.append(body)
            return (422, {"error": "unknown_recipient"}, None) if body["recipient"] == refused else (200, {"ok": True}, None)
        pusher._call = call
        pusher.push_history()
        self.assertEqual(sorted(e["recipient"] for e in sent), sorted([refused, gw.history_recipient(k2)[1]]))
        self.assertEqual(len({e["export_id"] for e in sent}), 2, "one export id per envelope")
        self.assertIn(b"Synthetic refactor", open_sealed(next(e for e in sent if e["recipient"] != refused), p2, k2))
        self.assertTrue(any("422" in line for line in logs))
        sent.clear(); pusher.history_due = 0
        pusher.push_history()
        self.assertEqual([e["recipient"] for e in sent], [refused], "only the refused key is retried")


class HistoryOverRbq(unittest.TestCase):
    def rbq_cfg(self, recipient):
        return cfg(REBEKAH_HISTORY_RECIPIENT=recipient, REBEKAH_DASH_URL="https://dash.example.invalid",
                   REBEKAH_DASH_TRANSPORT="rbq", REBEKAH_DASH_INSTANCE_ID="synthetic-instance",
                   REBEKAH_DASH_CREDENTIAL_ID="11111111-1111-4111-8111-111111111111", WEFTMARK_PORT="9", EPHOR_PORT="9")

    def test_a_paired_rbq_connector_may_carry_sealed_history(self):
        _, public = keypair()
        c = self.rbq_cfg(public)
        self.assertFalse(any("RECIPIENT" in p for p in c.validate()))
        pusher = gw.DashPusher(c, gw.Authenticator(c), log=lambda _: None)
        self.assertTrue(pusher._rbq)
        seen = []

        def run(argv, **kwargs):
            seen.append((argv, kwargs.get("input")))
            return subprocess.CompletedProcess(argv, 0, stdout=json.dumps({"status": 200, "body": {"ok": True}}).encode(), stderr=b"")
        with patch("subprocess.run", run):
            status, data, _ = pusher._call("POST", "/api/connector/history", {"schema": "rebekah.sealed-history.v1"})
        self.assertEqual((status, data), (200, {"ok": True}))
        argv, body = seen[0]
        self.assertEqual(argv[-1], "history")
        self.assertIn("connector", argv)
        self.assertEqual(json.loads(body), {"schema": "rebekah.sealed-history.v1"})
        with self.assertRaises(OSError):
            pusher._call("POST", "/api/connector/anything-else", {})


class Routes(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close()
        env = {**os.environ, "REBEKAH_AUTH_PASSWORD": "0", "REBEKAH_GATEWAY_TOKEN": "internal-token-0123456789",
               "REBEKAH_GATEWAY_EXPOSE": "weftmark", "REBEKAH_GATEWAY_PORT": str(port),
               "REBEKAH_MNEME_SOCKET": SOCK, "REBEKAH_GATEWAY_UI": "0"}
        cls.proc = subprocess.Popen([sys.executable, GATEWAY], env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        cls.base = "http://127.0.0.1:%d" % port
        for _ in range(100):
            try:
                urllib.request.urlopen(cls.base + "/healthz", timeout=1)
                break
            except OSError:
                time.sleep(0.1)

    @classmethod
    def tearDownClass(cls):
        cls.proc.terminate(); cls.proc.wait(5)

    def get(self, path, token=True, method="GET"):
        req = urllib.request.Request(self.base + path, method=method,
                                     headers={"Authorization": "Bearer internal-token-0123456789"} if token else {})
        try:
            with urllib.request.urlopen(req, timeout=5) as r:
                return r.status, json.loads(r.read() or b"null")
        except urllib.error.HTTPError as e:
            return e.code, None

    def test_routes(self):
        self.assertEqual(self.get("/api/v1/history/sessions", token=False)[0], 401)
        status, body = self.get("/api/v1/history/sessions?limit=3")
        self.assertEqual((status, body["status"], body["source"]), (200, "ready", "rebekah-gateway"))
        self.assertEqual(self.get("/api/v1/history/sessions", method="POST")[0], 405)
        self.assertEqual(self.get("/api/v1/history/raw")[0], 404)
        self.assertEqual(self.get("/api/v1/history/search?" + "&".join("a=%d" % i for i in range(20)))[0], 400)


if __name__ == "__main__":
    unittest.main(verbosity=1)
