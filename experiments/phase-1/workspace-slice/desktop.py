#!/usr/bin/env python3
"""CryptoEvera Personal AI — Windows desktop shell (Phase 1 prototype).

Tkinter shell over the same stdlib core as app.py. Cross-platform by design:
no Windows-only APIs; packaged for Windows x64 first via PyInstaller + Inno Setup.
Usage: desktop.py [--smoke] [workspace]
"""
from __future__ import annotations
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from cepa_slice import core, hardware  # noqa: E402
from app import build_index  # noqa: E402

def resource_dir() -> Path:
    return Path(getattr(sys, "_MEIPASS", Path(__file__).parent))

def default_workspace() -> Path:
    bundled = resource_dir() / "sample-workspace"
    return bundled if bundled.exists() else Path(__file__).parent / "sample-workspace"

def smoke(workspace: Path) -> int:
    recs, index, _ = build_index(workspace)
    probe = hardware.probe(str(workspace))
    result = {"ok": True, "files": len(recs),
              "search_tai_chinh": len(index.search("tai chinh")),
              "os": probe["os"]["value"]}
    print(json.dumps(result, ensure_ascii=False))
    Path("smoke-result.json").write_text(json.dumps(result), encoding="utf-8")
    return 0

def main() -> int:
    args = [a for a in sys.argv[1:] if a != "--smoke"]
    workspace = Path(args[0]) if args else default_workspace()
    if "--smoke" in sys.argv:
        return smoke(workspace)
    import tkinter as tk
    from tkinter import filedialog, messagebox, scrolledtext
    state = {"ws": workspace}
    recs, index, texts = build_index(workspace)
    root = tk.Tk(); root.title("CryptoEvera Personal AI — Phase 1 prototype"); root.geometry("920x640")
    tk.Label(root, text="CryptoEvera Personal AI", font=("Segoe UI", 16, "bold")).pack(anchor="w", padx=12, pady=(10,0))
    tk.Label(root, text="Your AI. Your Device. Your Data. · Understand · Verify · Protect · Prototype, chưa phải bản production").pack(anchor="w", padx=12)
    ws_label = tk.Label(root, text=f"Workspace: {workspace} · {len(recs)} files · local only, no upload")
    ws_label.pack(anchor="w", padx=12, pady=6)
    row = tk.Frame(root); row.pack(fill="x", padx=12)
    q = tk.Entry(row); q.pack(side="left", fill="x", expand=True)
    out = scrolledtext.ScrolledText(root, wrap="word"); out.pack(fill="both", expand=True, padx=12, pady=10)
    def show(obj):
        out.delete("1.0", "end"); out.insert("1.0", obj if isinstance(obj, str) else json.dumps(obj, ensure_ascii=False, indent=1))
    def listing():
        show("\n\n".join(f"{Path(r.path).name} — {r.kind} (confidence {r.confidence})\n{', '.join(r.signals)}\nOperations: {', '.join(r.operations) or 'none'}" for r in recs))
    def pick():
        nonlocal recs, index, texts
        chosen = filedialog.askdirectory(title="Chọn workspace")
        if not chosen: return
        state["ws"] = Path(chosen); recs, index, texts = build_index(state["ws"])
        ws_label.config(text=f"Workspace: {state['ws']} · {len(recs)} files · local only, no upload"); listing()
    tk.Button(row, text="Tìm", command=lambda: show(index.search(q.get()))).pack(side="left", padx=4)
    tk.Button(row, text="Phần cứng", command=lambda: show(hardware.probe(str(state["ws"])))).pack(side="left", padx=4)
    tk.Button(row, text="Context Package", command=lambda: show(core.context_package([(r, texts[r.path]) for r in recs if r.path in texts]))).pack(side="left", padx=4)
    tk.Button(row, text="Chọn workspace…", command=pick).pack(side="left", padx=4)
    q.bind("<Return>", lambda e: show(index.search(q.get())))
    listing(); root.mainloop(); return 0

if __name__ == "__main__":
    raise SystemExit(main())
