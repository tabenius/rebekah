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


class Mneme(socketserver.StreamRequestHandler):
    def handle(self):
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
