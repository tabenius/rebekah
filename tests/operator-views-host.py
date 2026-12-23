#!/usr/bin/env python3
"""Exercise gateway/host lifecycle with synthetic and actual vendored modules.

Only the data are synthetic in the real-asset run. No private source, real
credentials, or deployed services are needed. Image parity is a separate gate.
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
from datetime import datetime, timedelta, timezone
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
export function mountRuntimeInventory(host) {
  const shadow=host.shadowRoot||host.attachShadow({mode:'open'});
  let active=true;
  return {update(raw) {
    if(!active)return false;
    shadow.textContent=raw?.components?.minotaur?.state||'Fixture unavailable';
    return !!raw;
  },unmount(){active=false;shadow.replaceChildren();}};
}
export function mountPreservationInventory(host) {
  const shadow=host.shadowRoot||host.attachShadow({mode:'open'});
  let active=true;
  return {update(raw) {
    if(!active)return false;
    shadow.textContent=raw?.layers?.[0]?.state==='incomplete'
      ? 'Missing local chunks' : 'No preservation observation shared. State unknown.';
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

def real_fixtures():
    now=datetime.now(timezone.utc)
    source=(now-timedelta(hours=1)).isoformat()
    agenda={"schema":"rebekah.daily-agenda.v1","source":"rebekah-gateway",
        "observed_at":now.isoformat(),"status":"ready","stale":False,
        "source_observed_at":source,"generated_at":source,"generation_id":"operator-fixture",
        "window_start":(now-timedelta(days=7)).isoformat(),"window_end":source,
        "ranking":"Synthetic ranking","collection_error_count":0,"items":[{
            "id":"frog","title":"Private synthetic agenda","commit_count":1,"local_path_count":0,
            "head":"a"*40,"last_commit_at":source,"recent_work":"Fixture change",
            "next_move":"Inspect the fixture","note":"","tasks_truncated":False,
            "tasks":[{"id":"fixture","title":"Fixture task","status":"todo","priority":"p1",
                "owner":"","updated_at":source,"why":"Fixture rationale",
                "scope":"Literal <script>fixture</script> scope","scope_truncated":False,
                "steps":["Fixture step"],"dependencies":[],"scheduler_note":"Fixture only"}],
            "concepts":[]} ]}
    frog={"schema":"rebekah.frog-kanban.v1","source":"rebekah-gateway","status":"ready",
        "observed_at":now.isoformat(),"source_observed_at":now.isoformat(),"stale":False,
        "read_only":True,"revision":1,"lanes":[{"id":lane,"title":lane} for lane in
        ("idea","blocked","in_progress","done")],"items":[{"id":"fixture",
        "title":"Private synthetic task","status":"todo","priority":"p1","repository":"frog",
        "assignee":None,"lane":"idea","ready":False,"unmet_dependencies":[],"dependencies":[],
        "blocks":[],"tags":[],"created_at":source,"updated_at":source,"status_observed_at":source}]}
    return agenda,frog

SYSTEM={"schema":"rebekah.system.v1","source":"rebekah-gateway","observed_at":NOW,
        "backends":{},"ephor":{"state":"absent","exposed":False},
        "runtime":{"schema":"ragbaz.runtime-status.v1","status":"stale","observed_at":NOW,
                   "components":{"minotaur":{"installed":True,"enabled":False,"running":True,
                                             "state":"running-but-not-enabled",
                                             "health":{"status":"auth-required","quality":"http-status-only"}}},
                   "summary":["Private synthetic host diagnostics"]},
        "preservation":{"schema":"rbq.preservation-observation.v1","status":"stale","observed_at":NOW,
                        "layers":[{"layer":name,"state":"incomplete" if name=="mneme" else "empty",
                                   "mirror_configured":name=="mneme",
                                   "stats":{"snapshots":1 if name=="mneme" else 0,
                                            "logical_bytes":1024 if name=="mneme" else 0,"stored_bytes":0,
                                            "missing_chunks":1 if name=="mneme" else 0,
                                            "missing_bytes":1024 if name=="mneme" else 0,"orphan_bytes":0}}
                                  for name in gw.PRESERVATION_LAYERS]},
        "workflows":{},"urls":{}}

class OperatorHost(unittest.TestCase):
    def test_authorized_shared_module_and_late_session_responses(self):
        self.exercise(False)

    def test_actual_vendored_module_through_gateway(self):
        self.exercise(True)

    def exercise(self,real):
        self.assertTrue(os.environ.get("PLAYWRIGHT_MODULE"),"browser test requires PLAYWRIGHT_MODULE")
        with tempfile.TemporaryDirectory() as temp:
            ui=Path(temp)
            shutil.copyfile(ROOT/"nix/ui/index.html",ui/"index.html")
            shutil.copytree(ROOT/"nix/ui/fleet-widget",ui/"fleet-widget")
            shutil.copytree(ROOT/"nix/ui/fleet-v2",ui/"fleet-v2")
            assets=ui/"operator-views"; assets.mkdir()
            pin=json.loads((ROOT/"nix/ui/operator-views/PIN.json").read_text())
            if real:
                # Do not silently skip a missing real asset or substitute the mock.
                for name in ("PIN.json","PROVENANCE.json",pin["asset"]):
                    shutil.copyfile(ROOT/"nix/ui/operator-views"/name,assets/name)
                agenda,frog=real_fixtures()
            else:
                payload=MODULE.encode()
                (assets/"PIN.json").write_text(json.dumps(pin))
                (assets/pin["asset"]).write_bytes(payload)
                (assets/"PROVENANCE.json").write_text(json.dumps({**pin,
                    "schema":"rebekah.vendored-asset.v1","bytes":len(payload),
                    "sha256":hashlib.sha256(payload).hexdigest()}))
                agenda,frog=AGENDA,FROG
            self.assertTrue(gw.operator_views_available(str(ui)))
            from datetime import datetime, timezone
            from tempfile import TemporaryDirectory
            ci_dir = TemporaryDirectory()
            self.addCleanup(ci_dir.cleanup)
            stamp = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            commit = "a"*40
            observations = [
                {"schema":"ragbaz.ci.run-observation/1","repository":{"forge":"github","owner":"fixture","name":"repo"},"workflow":"ci.yml","commit":commit,"observed_at":stamp,"availability":"available","run":{"id":"1","status":"completed","conclusion":"passed","commit":commit}},
                {"schema":"ragbaz.ci.run-observation/1","repository":{"forge":"fleet-forge","owner":"mirrors","name":"repo"},"workflow":"ci.yml","commit":commit,"observed_at":stamp,"availability":"available","run":{"id":"2","status":"completed","conclusion":"passed","commit":"b"*40}},
            ]
            (Path(ci_dir.name)/"ci-snapshot.json").write_text(json.dumps({"schema":"ragbaz.ci.snapshot/1","started_at":stamp,"observed_at":stamp,"pairs":[{"repository":"fixture/repo","workflow":"ci.yml","commit":commit,"observations":observations}]}))
            cfg=gw.Config({"REBEKAH_GATEWAY_EXPOSE":"frog","FROG_HOST":"127.0.0.1","FROG_PORT":"1",
                "REBEKAH_GATEWAY_TOKEN":"fixture-token","REBEKAH_AUTH_PASSWORD":"0",
                "REBEKAH_GATEWAY_UI_DIR":str(ui),"REBEKAH_CI_SNAPSHOT_DIR":ci_dir.name})
            server=ThreadingHTTPServer(("127.0.0.1",0),gw.make_handler(cfg,gw.Authenticator(cfg)))
            with patch.object(gw,"v1_daily_agenda",return_value=agenda), patch.object(gw,"v1_frog_kanban",return_value=frog), patch.object(gw,"v1_system",return_value=SYSTEM):
                threading.Thread(target=server.serve_forever,daemon=True).start()
                try:
                    env=dict(os.environ,GATEWAY=f"http://127.0.0.1:{server.server_port}",
                        OPERATOR_REAL="1" if real else "0",
                        OPERATOR_EXPECT_INVENTORIES="1" if pin["commit"]=="071c2dfd6094d0884dc9aa8150918258fa8226fd" else "0")
                    result=subprocess.run(["node",str(ROOT/"tests/operator-views-host.mjs")],
                        env=env,capture_output=True,text=True,timeout=100)
                    self.assertEqual(result.returncode,0,result.stdout[-2000:]+result.stderr[-3000:])
                finally:
                    server.shutdown()
                    server.server_close()

if __name__=="__main__":
    unittest.main()
