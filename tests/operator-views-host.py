#!/usr/bin/env python3
"""Exercise real gateway/host lifecycle with a synthetic mount API fixture.

The fixture is NOT the Dash asset. It tests session handoff, module reuse,
bounded host fetch, and late responses without private source or credentials.
Real renderer and image parity remain a separate required gate.
"""
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import threading
import unittest
from datetime import datetime, timezone
from http.server import ThreadingHTTPServer
from unittest.mock import patch

ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location("gateway",ROOT/"nix/gateway.py")
gw=importlib.util.module_from_spec(spec)
spec.loader.exec_module(gw)

MODULE = """
export const VERSION='ragbaz-operator-views.v1';
window.__operatorModuleLoads=(window.__operatorModuleLoads||0)+1;
export function mountDailyAgenda(host) {
  const shadow=host.attachShadow({mode:'open'});
  let active=true;
  return {update(raw) {
    if(!active)return false;
    shadow.textContent=raw?.items?.[0]?.title||'Fixture unavailable';
    return !!raw;
  },unmount(){active=false;shadow.replaceChildren();}};
}
export function mountFrogBoard(host,options) {
  const shadow=host.shadowRoot||host.attachShadow({mode:'open'});
  let active=true;
  async function refresh(){
    try {const raw=await options.load();if(active)shadow.textContent=raw.items[0].title;}
    catch (_) {if(active)options.onError('Fixture unavailable');}
  }
  void refresh();
  return {refresh,unmount(){active=false;shadow.replaceChildren();}};
}
"""
NOW=datetime.now(timezone.utc).isoformat()
AGENDA={"schema":"rebekah.daily-agenda.v1","source":"rebekah-gateway","status":"ready",
        "source_observed_at":NOW,"observed_at":NOW,"items":[{"title":"Private synthetic agenda"}]}
FROG={"schema":"rebekah.frog-kanban.v1","source":"rebekah-gateway","status":"ready",
      "source_observed_at":NOW,"revision":1,"items":[{"title":"Private synthetic task"}]}

class OperatorHost(unittest.TestCase):
    def test_authorized_shared_module_and_late_session_responses(self):
        self.assertTrue(os.environ.get("PLAYWRIGHT_MODULE"),"browser test requires PLAYWRIGHT_MODULE")
        with tempfile.TemporaryDirectory() as temp:
            ui=Path(temp)
            shutil.copyfile(ROOT/"nix/ui/index.html",ui/"index.html")
            assets=ui/"operator-views"; assets.mkdir()
            pin=json.loads((ROOT/"nix/ui/operator-views/PIN.json").read_text())
            payload=MODULE.encode()
            (assets/"PIN.json").write_text(json.dumps(pin))
            (assets/pin["asset"]).write_bytes(payload)
            (assets/"PROVENANCE.json").write_text(json.dumps({**pin,
                "schema":"rebekah.vendored-asset.v1","bytes":len(payload),
                "sha256":hashlib.sha256(payload).hexdigest()}))
            self.assertTrue(gw.operator_views_available(str(ui)))
            cfg=gw.Config({"REBEKAH_GATEWAY_EXPOSE":"frog","FROG_HOST":"127.0.0.1","FROG_PORT":"1",
                "REBEKAH_GATEWAY_TOKEN":"fixture-token","REBEKAH_AUTH_PASSWORD":"0",
                "REBEKAH_GATEWAY_UI_DIR":str(ui)})
            server=ThreadingHTTPServer(("127.0.0.1",0),gw.make_handler(cfg,gw.Authenticator(cfg)))
            with patch.object(gw,"v1_daily_agenda",return_value=AGENDA), patch.object(gw,"v1_frog_kanban",return_value=FROG):
                threading.Thread(target=server.serve_forever,daemon=True).start()
                try:
                    env=dict(os.environ,GATEWAY=f"http://127.0.0.1:{server.server_port}")
                    result=subprocess.run(["node",str(ROOT/"tests/operator-views-host.mjs")],
                        env=env,capture_output=True,text=True,timeout=100)
                    self.assertEqual(result.returncode,0,result.stdout[-2000:]+result.stderr[-3000:])
                finally:
                    server.shutdown()
                    server.server_close()

if __name__=="__main__":
    unittest.main()
