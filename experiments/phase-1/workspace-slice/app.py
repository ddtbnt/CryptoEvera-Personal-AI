#!/usr/bin/env python3
"""CryptoEvera Personal AI — Phase 1 first runnable slice.

Usage:
  python app.py scan <workspace>          # recognize + index + report (JSON)
  python app.py search <workspace> <q>    # Vietnamese diacritic-insensitive search
  python app.py hardware                  # environment probe (local only)
  python app.py serve [workspace] [port]  # localhost web UI (default 8765)

Stdlib only. No network calls except the localhost UI you start yourself.
"""
from __future__ import annotations

import json
import sys
from dataclasses import asdict
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

sys.path.insert(0, str(Path(__file__).parent))
from cepa_slice import core, hardware  # noqa: E402
from cepa_slice.jobs import JobRunner  # noqa: E402


def build_index(workspace: Path):
    recs = core.scan_workspace(workspace)
    index, texts = core.SearchIndex(), {}
    for rec in recs:
        if rec.kind in core.TEXT_KINDS:
            try:
                text = core.extract_text(Path(rec.path), rec.kind)
            except Exception:
                continue
            texts[rec.path] = text
            index.add(rec, text)
    return recs, index, texts


def cmd_scan(workspace: str) -> None:
    recs, _, _ = build_index(Path(workspace))
    print(json.dumps([asdict(r) for r in recs], ensure_ascii=False, indent=1))


def cmd_search(workspace: str, query: str) -> None:
    _, index, _ = build_index(Path(workspace))
    print(json.dumps(index.search(query), ensure_ascii=False, indent=1))


PAGE = """<!doctype html><html lang="vi"><meta charset="utf-8">
<title>CryptoEvera Personal AI — Phase 1 slice</title>
<style>body{font-family:system-ui;max-width:880px;margin:2rem auto;padding:0 1rem;line-height:1.55}
input{width:70%;padding:.5rem}button{padding:.5rem 1rem}pre{background:#111;color:#eee;padding:1rem;overflow:auto}
.card{border:1px solid #ccc;border-radius:8px;padding:1rem;margin:.6rem 0}</style>
<h1>CryptoEvera Personal AI <small>Phase 1 slice — prototype, not production</small></h1>
<p><b>Your AI. Your Device. Your Data.</b> Understand · Verify · Protect.
Workspace: <code>{ws}</code> · {n} files recognized · local only, no upload.</p>
<input id="q" placeholder="Tìm kiếm (gõ không dấu cũng được)…">
<button onclick="go()">Tìm</button>
<button onclick="hw()">Phần cứng</button>
<button onclick="pkg()">Context Package (preview)</button>
<div id="out"></div>
<script>
async function show(url){{const r=await fetch(url);const d=await r.json();
document.getElementById('out').innerHTML='<pre>'+JSON.stringify(d,null,1).replace(/</g,'&lt;')+'</pre>';}}
function go(){{show('/api/search?q='+encodeURIComponent(document.getElementById('q').value));}}
function hw(){{show('/api/hardware');}}
function pkg(){{show('/api/context-package');}}
</script><h2>Files</h2>{files}</html>"""


def serve(workspace: str, port: int) -> None:
    ws = Path(workspace)
    recs, index, texts = build_index(ws)
    runner = JobRunner("lightweight")

    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *a):  # quiet
            pass

        def _json(self, obj):
            body = json.dumps(obj, ensure_ascii=False).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self):
            url = urlparse(self.path)
            if url.path == "/api/search":
                q = parse_qs(url.query).get("q", [""])[0]
                self._json(index.search(q))
            elif url.path == "/api/hardware":
                probe = hardware.probe(str(ws))
                probe["example_model_fit_4gb"] = core.compatibility(
                    probe["ram_total_gb"]["value"], probe["ram_available_gb"]["value"], 4.0)
                self._json(probe)
            elif url.path == "/api/context-package":
                items = [(r, texts[r.path]) for r in recs if r.path in texts]
                self._json(core.context_package(items))
            elif url.path == "/api/jobs":
                self._json([j.report() for j in runner.jobs.values()])
            else:
                files = "".join(
                    f'<div class="card"><b>{Path(r.path).name}</b> — {r.kind} '
                    f'(confidence {r.confidence})<br><small>{", ".join(r.signals)}'
                    f'{" · CONFLICT" if r.conflict else ""}<br>'
                    f'Operations: {", ".join(r.operations) or "none"}</small></div>'
                    for r in recs)
                body = PAGE.replace("{ws}",str(ws)).replace("{n}",str(len(recs))).replace("{files}",files).encode()
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)

    print(f"Phase 1 slice: http://127.0.0.1:{port}/  (workspace={ws}, files={len(recs)})")
    HTTPServer(("127.0.0.1", port), Handler).serve_forever()


if __name__ == "__main__":
    args = sys.argv[1:]
    if args[:1] == ["scan"] and len(args) == 2:
        cmd_scan(args[1])
    elif args[:1] == ["search"] and len(args) >= 3:
        cmd_search(args[1], " ".join(args[2:]))
    elif args[:1] == ["hardware"]:
        print(json.dumps(hardware.probe(), ensure_ascii=False, indent=1))
    elif args[:1] == ["serve"]:
        serve(args[1] if len(args) > 1 else "sample-workspace",
              int(args[2]) if len(args) > 2 else 8765)
    else:
        print(__doc__)
