# OSS Integration Assessment (0.2.2)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Integration rule: every candidate enters behind a replaceable adapter with contract tests, pinned version+hash, license record, failure behaviour and an exit path. Optional engines are capability packages, never core dependencies.

| Candidate | Integration shape | Complexity | Exit cost |
|---|---|---|---|
| Tauri/Electron | Shell + authorized operations only | High (foundational) | High — ADR-001 evidence first |
| SQLite FTS5 | Embedded store, rebuildable index | Low | Low (exportable) |
| LiteParse / office_oxide / MarkItDown | Parser adapters → structured document | Medium | Low-Medium |
| RapidOCR / OCRmyPDF | OCR adapter / sidecar process | Medium | Low |
| Docling / MinerU | Optional capability packages | High (footprint) | Medium |
| mimetype signatures | Recognition layer 2 | Low | Low |
| llama.cpp | Runtime adapter, pinned assets | High | Medium (adapter boundary) |
| LanceDB / Tantivy | Optional index adapters | Medium-High | Medium (export chunks/embeddings) |
| Hardware libs | Per-platform field providers | Medium | Low (field contract) |
