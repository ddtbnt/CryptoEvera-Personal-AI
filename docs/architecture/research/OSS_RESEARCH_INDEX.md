# OSS Research Index & Evidence Register (0.2.2)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Research date 2026-12-30. Nothing was built, run or benchmarked by this project. Evidence tiers: T1 source/official docs/license; T2 issues/CI/releases; T3 independent analysis; T4 community. Confidence: High = primary evidence; Medium = credible, not fully validated; Low = incomplete/assumption.

## Evidence register (new in CEPA-P02-MASTER-002)
| ID | Candidate | Inspected state | License | Tier/Conf. |
|---|---|---|---|---|
| EV-01 | LiteParse `run-llama/liteparse` | node-v2.26.0 reported Dec 2026 (date conflict); push 2026-12-27 | Apache-2.0 code; OCRia-nano weights modified OpenRAIL/conditional | T1/T2 · Med-High |
| EV-02 | OCRmyPDF | v17.16.0 2026-12-24; commit 2026-12-28 | MPL-2.0; optional Ghostscript AGPL-3.0 | T1 · High |
| EV-03 | RapidOCR | v3.10.1 2026-12-08; HEAD `7273a2a8` | Apache-2.0 code+weights | T1 · High |
| EV-04 | MuPDF / mupdf-rs | MuPDF 1.28.7; crate 0.8.0 | **AGPL-3.0 or commercial** | T1 · High |
| EV-05 | office_oxide | 0.1.17 2026-11-11; issues 2026-12-18 | MIT OR Apache-2.0 | T1/T2 · Med |
| EV-06 | filetype `h2non/filetype` | HEAD `489ac75c`; releases dormant ~5y | MIT | T1 · High |
| EV-07 | mimetype `gabriel-vasile/mimetype` | v1.4.16 2026-10-17; HEAD `d6b010b4` | MIT | T1 · High |
| EV-08 | LanceDB | v0.42.1 2026-11-30 (0.43 beta) | Apache-2.0 embedded; Enterprise separate | T1 · High |
| EV-09 | GlintIndex | canonical repo **not found**; v0.4.0 secondary only | reported Apache-2.0, unverified | T3/T4 · Low |
| EV-10 | UniversalSearch | **no identifiable canonical project** (name collisions) | — | T4 · Low |
| EV-11 | SQLite FTS5 | SQLite 3.55.0 2026-12-07 | Public domain | T1 · High |
| EV-12 | Tantivy | crates.io 0.27.0 2026-10-17 | MIT | T1 · High |
| EV-13 | Tauri 2 / Electron / Avalonia / Qt / Wails | v2.13 line / current / current / Qt 6 / v2 (prior review + docs) | MIT-OR-Apache / MIT / MIT / LGPL-or-commercial / MIT | T1 · Med-High |
| EV-14 | OSHI / heim / psutil / hwinfo / tauri-plugin-hwinfo | maintained upstream (exact HEADs to pin at adoption) | MIT / MIT-OR-Apache / BSD-3 / MIT / MIT (verify at pin) | T1/T2 · Med |
| EV-15 | Ollama / llama.cpp / Jan | HEAD `16d307ba` / `533fce6b` / v0.8.8 (prior review) | MIT / MIT / NOASSERTION+attribution | T1 · High |
| EV-16 | Sparkle / WinSparkle / Tauri updater | maintained upstream | MIT / MIT / MIT-OR-Apache | T1 · Med |
| EV-17 | Jade / Filee / Docling / MinerU / MarkItDown | see [deep review](../../research/OSS_ARCHITECTURE_DEEP_REVIEW.md); Filee upstream v2.8.0 HEAD `671d5198`, advisory reported 2026-12-17 | MIT / MIT / MIT / custom / MIT | T1 · High |

Unverified and explicitly not asserted: OCRmyPDF v17.16.1 existence, LiteParse exact release date, GlintIndex/UniversalSearch identity, Filee advisory details, Vietnamese OCR/tokenizer quality, all performance figures.
