# Technology Comparison Matrix (0.2.4)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Scoring weights defined **before** scoring: functional fit 20, cross-platform parity 15, resource consumption 15, security 15, privacy 10, reliability/maturity 10, maintenance 5, integration complexity 5, license 5, replaceability 5, operational cost 5 (total 115 normalized). **Hard disqualifiers** override any total: AGPL/strong-copyleft embedding without commercial licence; mandatory cloud/account/telemetry; silent install/download/network; unrestricted filesystem/shell; unidentifiable provenance; no offline core function; model/weights licence incompatible with distribution; unverifiable binary provenance.

| Decision | Leading candidate | Runner-up | Deciding evidence still needed |
|---|---|---|---|
| Desktop framework | Tauri 2 | Electron | 8 GB benchmark, accessibility, packaging |
| Storage/search | Filesystem+SQLite FTS5 | Tantivy/LanceDB gated | Vietnamese corpus, scale test |
| Fast parsing | LiteParse (Tesseract mode) | MarkItDown | Accuracy corpus incl. VI |
| Structured parsing | Docling (optional) | MinerU (legal gate) | Footprint measured, legal read |
| OCR | RapidOCR | OCRmyPDF sidecar | VI OCR corpus |
| Office | office_oxide pilot | LiteParse/Docling fallback | Fuzz/corpus validation |
| Recognition | Layered + mimetype signatures | — | Spoof/polyglot corpus |
| Runtime | llama.cpp adapter | Ollama companion | Backend probes, memory measurement |
Scores are engineering judgement on current evidence, not measurements; ADR files carry the full evaluation.
