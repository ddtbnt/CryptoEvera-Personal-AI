# Technology Evaluation

**Status:** Proposed — ADRs pending evidence  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

| Area | Options | Recommendation (confidence) | Reconsider when |
|---|---|---|---|
| Desktop framework | Tauri 2 / Electron / native Windows | Evaluate Tauri first (medium) — WebView2, capability model, bundler; Electron fallback for editor maturity | 8 GB footprint, accessibility, signing benchmark fails |
| Frontend/editor | React+TS; CodeMirror 6 / Milkdown | React+TS + CodeMirror 6 baseline (medium) | Large-document performance test |
| Storage/search | Filesystem + SQLite + FTS5; Tantivy; DuckDB analytics | FTS5 default (medium-high); Tantivy only if Rust host + Lucene needs | Reference-corpus search >1 s |
| Document engines | MarkItDown light / Docling structured / MinerU complex | Tiered adapters into canonical structured document (medium) | Measured fidelity/footprint on Windows corpus |
| Runtime | llama.cpp adapter; Ollama convenience | llama.cpp direct for pinning/control (medium) | Backend matrix failures |
| Jobs | In-process modular-monolith job orchestration | One task model, per-file isolation, cancellable (high) | Measured need for process isolation per engine |
Every row requires an ADR (Part XIII list) with benchmark evidence before Accepted status. Popularity/star counts were not used as evidence.
