# Phase 1 — First runnable slice (prototype, not production)

Stdlib-only Python vertical slice proving the core loop without AI:
**Recognize → Understand → Evaluate → Recommend → Confirm → Execute → Verify**
(file recognition with conflict signals, text extraction, Vietnamese
diacritic-insensitive FTS5 search, hardware probe, deterministic model-fit
estimate, bounded jobs with cancellation, redaction + context-package preview,
localhost web UI). No dependencies, no upload, no model download.

## Run (Windows / macOS / Linux, Python 3.10+)

```powershell
cd experiments\phase-1\workspace-slice
python app.py serve sample-workspace 8765
# open http://127.0.0.1:8765/
python app.py scan sample-workspace
python app.py search sample-workspace "lai suat"
python app.py hardware
python -m unittest discover tests -v
python benchmark.py
```

On macOS/Linux use `python3` and forward slashes.

## What this proves / does not prove

Proves: layered recognition, extraction (txt/md/csv/json/html/docx/xlsx/pptx),
FTS5 Vietnamese search, unknown-never-compatible logic, job cancel/failure
isolation, deterministic redaction preview — all test-covered.

Does not prove: Tauri vs Electron (no Rust toolchain / Windows machine in this
environment), PDF/OCR quality, llama.cpp runtime, GPU backend, Windows
sandbox, installer. Those remain Phase 1 experiments P1-01…P1-06; see
`docs/architecture/phase-1/`.
