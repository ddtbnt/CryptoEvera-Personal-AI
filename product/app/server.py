#!/usr/bin/env python3
"""CryptoEvera Personal AI — Phase 2 Windows working product (trial scope).

Local-only desktop product shell: workspace create/open/switch/import,
recognition, PDF/MD/TXT/DOCX extraction+preview, FTS5 search, jobs
(cancel/retry), hardware probe, redaction/context export, optional local
AI adapter (llama.cpp-compatible endpoint, never required).
Stdlib only. Binds 127.0.0.1. Cross-platform core; Windows-first packaging.
"""
from __future__ import annotations
import json, shutil, sys, time, urllib.request
from dataclasses import asdict
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse, unquote
sys.path.insert(0, str(Path(__file__).parent))
from cepa_slice import core, hardware
from cepa_slice.jobs import JobRunner

STATE = {"ws": None, "recs": [], "index": None, "texts": {}, "recent": []}
RUNNER = JobRunner("balanced")
AI = {"endpoint": None}  # optional llama.cpp server, e.g. http://127.0.0.1:8080

def open_workspace(path: str):
    ws = Path(path).expanduser(); ws.mkdir(parents=True, exist_ok=True)
    recs = core.scan_workspace(ws)
    index, texts = core.SearchIndex(), {}
    for rec in recs:
        if rec.kind in core.TEXT_KINDS:
            try: text = core.extract_text(Path(rec.path), rec.kind)
            except Exception: continue
            texts[rec.path] = text; index.add(rec, text)
    STATE.update(ws=str(ws), recs=recs, index=index, texts=texts)
    if str(ws) not in STATE["recent"]: STATE["recent"].insert(0, str(ws))
    return {"workspace": str(ws), "files": [asdict(r) for r in recs], "recent": STATE["recent"]}

PAGE = """<!doctype html><html lang="vi"><meta charset="utf-8">
<title>CryptoEvera Personal AI</title>
<style>
:root{--bg:#fff;--fg:#17202a;--card:#f4f6f8;--line:#d5dbe1;--acc:#0b6e4f}
[data-theme=dark]{--bg:#14181d;--fg:#e8edf2;--card:#1d232b;--line:#333d47;--acc:#3ecf8e}
body{background:var(--bg);color:var(--fg);font-family:system-ui;max-width:960px;margin:1.5rem auto;padding:0 1rem;line-height:1.55}
input,button,select{padding:.5rem;margin:.2rem}button{cursor:pointer}
.card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:.8rem;margin:.5rem 0}
pre{white-space:pre-wrap;word-break:break-word}small{opacity:.75}a{color:var(--acc)}
</style>
<h1>CryptoEvera Personal AI</h1>
<p><b>Your AI. Your Device. Your Data.</b> Understand · Verify · Protect<br>
<small>Phase 2 trial — Windows working product, chưa phải bản production. Dữ liệu chỉ ở máy bạn.</small>
<button onclick="theme()">Light/Dark</button></p>
<div class="card"><b>Workspace</b><br>
<input id="ws" size="52" placeholder="Đường dẫn thư mục workspace">
<button onclick="openWs()">Mở / Tạo</button>
<select id="recent" onchange="document.getElementById('ws').value=this.value;openWs()"></select><br>
<input id="imp" size="52" placeholder="Đường dẫn file/thư mục để import (copy vào workspace)">
<button onclick="imp()">Import</button></div>
<div class="card"><input id="q" size="40" placeholder="Tìm kiếm (gõ không dấu cũng được)…">
<button onclick="go()">Tìm</button><button onclick="show('/api/hardware')">Phần cứng</button>
<button onclick="show('/api/context-package')">Context Package + redaction</button>
<button onclick="show('/api/jobs')">Jobs</button>
<button onclick="show('/api/ai/status')">AI adapter (tùy chọn)</button></div>
<div id="out"></div><h2>Files</h2><div id="files"></div>
<script>
const $=id=>document.getElementById(id);
function theme(){const h=document.documentElement;h.dataset.theme=h.dataset.theme==='dark'?'light':'dark';localStorage.theme=h.dataset.theme}
document.documentElement.dataset.theme=localStorage.theme||'light';
async function j(u,o){const r=await fetch(u,o);return r.json()}
function render(d){$('ws').value=d.workspace;$('recent').innerHTML=d.recent.map(r=>`<option>${r}</option>`).join('');
 $('files').innerHTML=d.files.map(f=>`<div class="card"><b>${f.path.split(/[\\\\/]/).pop()}</b> — ${f.kind} (${f.confidence})${f.conflict?' · CONFLICT':''}<br><small>${f.signals.join(', ')}<br>${f.operations.join(', ')}</small><br><button onclick="preview('${encodeURIComponent(f.path)}')">Preview</button></div>`).join('')||'<p>Workspace trống — import file để bắt đầu.</p>'}
async function openWs(){render(await j('/api/workspace/open',{method:'POST',body:JSON.stringify({path:$('ws').value})}))}
async function imp(){render(await j('/api/workspace/import',{method:'POST',body:JSON.stringify({path:$('imp').value})}))}
async function preview(p){const d=await j('/api/preview?path='+p);$('out').innerHTML='<div class="card"><pre>'+(d.text||d.error).replace(/</g,'&lt;')+'</pre></div>'}
async function show(u){const d=await j(u);$('out').innerHTML='<div class="card"><pre>'+JSON.stringify(d,null,1).replace(/</g,'&lt;')+'</pre></div>'}
function go(){show('/api/search?q='+encodeURIComponent($('q').value))}
j('/api/workspace').then(render);
</script></html>"""

class Handler(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def _send(self, body, ctype="application/json; charset=utf-8", code=200):
        if isinstance(body, (dict, list)): body = json.dumps(body, ensure_ascii=False).encode()
        elif isinstance(body, str): body = body.encode()
        self.send_response(code); self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body))); self.end_headers(); self.wfile.write(body)
    def do_GET(self):
        url = urlparse(self.path); q = parse_qs(url.query)
        try:
            if url.path == "/": self._send(PAGE, "text/html; charset=utf-8")
            elif url.path == "/api/workspace": self._send(open_workspace(STATE["ws"]))
            elif url.path == "/api/search": self._send(STATE["index"].search(q.get("q", [""])[0]))
            elif url.path == "/api/preview":
                p = Path(unquote(q.get("path", [""])[0]))
                if STATE["ws"] not in str(p.resolve()): self._send({"error": "ngoài workspace"}, code=403)
                else:
                    rec = core.recognize(p)
                    self._send({"kind": rec.kind, "text": core.extract_text(p, rec.kind)[:20000]})
            elif url.path == "/api/hardware":
                probe = hardware.probe(STATE["ws"])
                probe["example_model_fit_4gb"] = core.compatibility(
                    probe["ram_total_gb"]["value"], probe["ram_available_gb"]["value"], 4.0)
                self._send(probe)
            elif url.path == "/api/context-package":
                items = [(r, STATE["texts"][r.path]) for r in STATE["recs"] if r.path in STATE["texts"]]
                self._send(core.context_package(items))
            elif url.path == "/api/jobs": self._send([j.report() for j in RUNNER.jobs.values()])
            elif url.path == "/api/ai/status":
                if not AI["endpoint"]:
                    self._send({"configured": False, "note": "AI tùy chọn, không bắt buộc. Đặt endpoint llama.cpp qua POST /api/ai/config."})
                else:
                    try:
                        with urllib.request.urlopen(AI["endpoint"] + "/health", timeout=3) as r:
                            self._send({"configured": True, "endpoint": AI["endpoint"], "health": r.status})
                    except Exception as e: self._send({"configured": True, "endpoint": AI["endpoint"], "error": str(e)})
            else: self._send({"error": "not found"}, code=404)
        except Exception as e: self._send({"error": f"{type(e).__name__}: {e}"}, code=500)
    def do_POST(self):
        url = urlparse(self.path)
        body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"{}")
        try:
            if url.path == "/api/workspace/open": self._send(open_workspace(body["path"]))
            elif url.path == "/api/workspace/import":
                src = Path(body["path"]).expanduser(); ws = Path(STATE["ws"])
                def job(cancel):
                    if src.is_dir(): shutil.copytree(src, ws / src.name, dirs_exist_ok=True)
                    else: shutil.copy2(src, ws / src.name)
                    return "imported"
                j = RUNNER.submit(f"import {src.name}", job)
                while j.state in ("queued", "running"): time.sleep(0.05)
                self._send(open_workspace(STATE["ws"]))
            elif url.path == "/api/jobs/cancel": self._send({"ok": RUNNER.cancel(body["id"])})
            elif url.path == "/api/jobs/retry":
                j = RUNNER.retry(body["id"]); self._send({"ok": bool(j), "id": j.id if j else None})
            elif url.path == "/api/ai/config":
                AI["endpoint"] = body.get("endpoint") or None; self._send({"ok": True, "endpoint": AI["endpoint"]})
            else: self._send({"error": "not found"}, code=404)
        except Exception as e: self._send({"error": f"{type(e).__name__}: {e}"}, code=500)

def main():
    ws = sys.argv[1] if len(sys.argv) > 1 else str(Path(__file__).parent / "sample-workspace")
    port = int(sys.argv[2]) if len(sys.argv) > 2 else 8765
    open_workspace(ws)
    print(f"CryptoEvera Personal AI Phase 2: http://127.0.0.1:{port}/ workspace={ws}")
    ThreadingHTTPServer(("127.0.0.1", port), Handler).serve_forever()

if __name__ == "__main__": main()
