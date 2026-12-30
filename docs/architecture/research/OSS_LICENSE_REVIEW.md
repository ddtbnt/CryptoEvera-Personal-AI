# OSS License Review (0.2.2)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Project license Apache-2.0. Rule: dependency license is checked at pin time and on every update; a license change is a fitness-check failure. This is engineering review, not legal advice.

| License class | Candidates | Obligation / gate |
|---|---|---|
| Permissive (MIT/Apache/BSD/public domain) | Tauri, Electron, Avalonia, Wails, LiteParse code, RapidOCR, office_oxide, mimetype, LanceDB, FTS5, Tantivy, llama.cpp, Ollama, Sparkle, WinSparkle, psutil | Notices; pin + SBOM |
| File-level copyleft MPL-2.0 | OCRmyPDF | Separate process, unmodified; share modified files if ever forked |
| Strong copyleft AGPL-3.0 | MuPDF/mupdf-rs, Ghostscript path | **Hard disqualifier for embedding**; commercial licence or exclude |
| LGPL/commercial | Qt | Legal review + dynamic-linking obligations before any adoption |
| Custom/conditional | MinerU (thresholds+attribution), OCRia-nano weights, Jan (NOASSERTION+attribution), model weights generally | Legal read per artifact; weights ≠ code license; never default-enable |
| Unverified | GlintIndex, UniversalSearch, lesser-known hardware libs at pin | Blocked until source license read |
