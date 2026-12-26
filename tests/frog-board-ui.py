#!/usr/bin/env python3
"""End to end: the console's Frog tab renders Dash's vendored FrogBoard through the gateway.

Real gateway (this tree) + its UI directory + a fake Frog source; a headless Chromium signs
in with a bearer token and opens the Frog tab. Needs Node and Playwright:
  PLAYWRIGHT_MODULE=/path/to/node_modules/playwright-core CHROMIUM_PATH=/usr/bin/chromium
Skipped when PLAYWRIGHT_MODULE is unset.
"""
import hashlib
import importlib.util
import json
import os
import subprocess
import threading
import unittest
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("gateway", ROOT / "nix/gateway.py")
gw = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gw)

NOW = datetime.now(timezone.utc).isoformat()
CARD = dict(priority="p1", repository="frog", assignee=None, ready=False, unmet_dependencies=[], dependencies=[],
            blocks=[], tags=[], status_observed_at=NOW, updated_at=NOW, created_at=NOW)
SOURCE = {"schema": "frog.kanban-projection.v0", "source": "frog", "read_only": True, "observed_at": NOW, "revision": 569,
          "lanes": [{"id": lane, "title": lane} for lane in ["idea", "blocked", "in_progress", "done"]],
          "cards": [dict(CARD, id="needs-prior", title="Needs prior", status="todo", lane="blocked",
                         unmet_dependencies=["prior"], dependencies=["prior"]),
                    dict(CARD, id="prior", title="Prior <b>work</b>", status="in_progress", lane="in_progress",
                         assignee="agent-a", blocks=["needs-prior"]),
                    dict(CARD, id="queued", title="Queued", status="todo", lane="idea", ready=True),
                    dict(CARD, id="review", title="Review me", status="review", lane="in_progress"),
                    dict(CARD, id="finished", title="Finished", status="done", lane="done")]}

BROWSER = r"""
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE)
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, headless: true })
const out = { problems: [] }
try {
  const page = await browser.newPage()
  page.on('pageerror', e => out.problems.push(e.message))
  // Other tabs' sources are not configured here; only this tab's requests must succeed.
  out.missing = []
  page.on('response', r => { if (r.status() >= 400) out.missing.push(new URL(r.url()).pathname + ' ' + r.status()) })
  await page.addInitScript(() => sessionStorage.setItem('rebekah.token', 'test-token'))
  await page.goto(process.env.GATEWAY + '/')
  await page.locator('#tab-frog').waitFor({ state: 'visible' })
  await page.locator('#tab-frog').click()
  const board = page.locator('#frogBoard')
  await board.getByText('Needs prior').first().waitFor({ timeout: 15000 })
  out.lanes = await board.locator('.frog-lane h5').allTextContents()
  out.shadow = await page.evaluate(() => !!document.querySelector('#frogBoard').shadowRoot)
  out.titles = await page.evaluate(() => document.querySelector('#frogBoard').shadowRoot.textContent.includes('Prior <b>work</b>'))
  out.bold = await page.evaluate(() => document.querySelector('#frogBoard').shadowRoot.querySelectorAll('b').length)
  out.status = await page.locator('#frogStatus').textContent()
  await page.evaluate(() => document.querySelector('#signout').click())
  await page.waitForFunction(() => document.querySelector('#frogBoard').shadowRoot.childNodes.length === 0)
  out.unmounted = true
} finally { await browser.close() }
console.log(JSON.stringify(out))
"""


class FrogSource(BaseHTTPRequestHandler):
    def do_GET(self):
        body = json.dumps(SOURCE).encode()
        self.send_response(200 if self.path.split("?")[0] == "/api/v1/kanban" else 404)
        self.send_header("Content-Type", "application/json"); self.send_header("Content-Length", str(len(body)))
        self.end_headers(); self.wfile.write(body)

    def log_message(self, *_):
        pass


@unittest.skipUnless(os.environ.get("PLAYWRIGHT_MODULE"), "set PLAYWRIGHT_MODULE (and CHROMIUM_PATH) to run")
class FrogBoardUi(unittest.TestCase):
    def test_vendored_board_matches_provenance(self):
        provenance = json.loads((ROOT / "nix/ui/frog-board/PROVENANCE.json").read_text())
        digest = hashlib.sha256((ROOT / "nix/ui/frog-board/frog-board.js").read_bytes()).hexdigest()
        self.assertEqual(digest, provenance["sha256"])

    def test_console_frog_tab_renders_dash_board_through_the_gateway(self):
        source = ThreadingHTTPServer(("127.0.0.1", 0), FrogSource)
        threading.Thread(target=source.serve_forever, daemon=True).start()
        cfg = gw.Config({"REBEKAH_GATEWAY_EXPOSE": "frog", "FROG_HOST": "127.0.0.1", "FROG_PORT": str(source.server_port),
                         "REBEKAH_GATEWAY_TOKEN": "test-token", "REBEKAH_AUTH_PASSWORD": "0",
                         "REBEKAH_GATEWAY_UI_DIR": str(ROOT / "nix/ui")})
        gateway = ThreadingHTTPServer(("127.0.0.1", 0), gw.make_handler(cfg, gw.Authenticator(cfg)))
        threading.Thread(target=gateway.serve_forever, daemon=True).start()
        try:
            env = dict(os.environ, GATEWAY=f"http://127.0.0.1:{gateway.server_port}")
            run = subprocess.run(["node", "--input-type=module", "-e", BROWSER], env=env, capture_output=True, text=True, timeout=120)
            self.assertEqual(run.returncode, 0, run.stderr[-2000:])
            out = json.loads(run.stdout.strip().splitlines()[-1])
        finally:
            gateway.shutdown(); source.shutdown()
        self.assertEqual(out["problems"], [])
        self.assertEqual([m for m in out["missing"] if "frog" in m], [], out["missing"])
        self.assertEqual(out["lanes"], ["Ideas (0)", "Ready (1)", "Blocked (1)",
                                        "In progress (1)", "Review (1)", "Done (0)"])
        self.assertTrue(out["shadow"], "Dash's board renders in a shadow root")
        self.assertTrue(out["titles"]); self.assertEqual(out["bold"], 0, "titles are text, never markup")
        self.assertIn("revision 569", out["status"])
        self.assertTrue(out["unmounted"], "sign-out discards the private board")


if __name__ == "__main__":
    unittest.main()
