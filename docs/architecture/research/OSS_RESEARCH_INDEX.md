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

## Evidence addendum (desktop/hardware/runtime/packaging, 2026-12-30)
| ID | Candidate | Inspected state | License | Tier/Conf. |
|---|---|---|---|---|
| EV-18 | Tauri 2 | HEAD `c85537e`; core 2.12.5–2.13.1 reports conflict (monorepo); bundler 2.11.1, updater plugin 2.14.1 | MIT OR Apache-2.0 | T1/T2 · High |
| EV-19 | Electron | HEAD `54b8578`; npm 45.8.3 2026-12-29 | MIT (+Chromium/Node terms) | T1 · High |
| EV-20 | Avalonia | HEAD `8fda205`; 12.2.x | MIT core; XPF/premium commercial | T1/T2 · High |
| EV-21 | Qt 6 | 6.12.1; 6.8 LTS | LGPL-3.0/GPL/commercial; some modules GPL-only | T1 · High |
| EV-22 | Wails | v3.2.0 2026-12-23; HEAD `86b60ab`; partly-fixed GHSA-2p5f-2gx8-mh8m | MIT | T1/T2 · Med-High |
| EV-23 | OSHI | 7.9.1; HEAD `10d7879` | MIT; optional sensor DLLs MPL-2.0 | T1 · High |
| EV-24 | heim | v0.1.0-rc.1 (2020); last push 2024-07-14 — effectively abandoned | MIT OR Apache-2.0 | T1 · High |
| EV-25 | psutil | 7.2.2; HEAD `6cd3813` | BSD-3-Clause | T1 · High |
| EV-26 | hwinfo (lfreist) | tag c++17 2026-10; HEAD unverified | MIT (stated) | T2 · Med |
| EV-27 | Device-Viewer | canonical repo not identifiable | — | T4 · Low |
| EV-28 | hardware-query | HEAD `e7ebe09`; version conflict 0.2.1/0.3.0; build issue | MIT OR Apache-2.0 | T1/T2 · Med |
| EV-29 | cpuzeez | v1.1.0 reported; app not library; unsigned | MIT OR Apache-2.0 (stated) | T2/T3 · Med-Low |
| EV-30 | tauri-plugin-hwinfo | 1.2.1 crates.io 2026-12-24; HEAD `15ba8ec` | MIT | T1 · Med |
| EV-31 | llama.cpp | v1.2.0 2026-12-16 (b13368); rolling builds continue | MIT | T1 · High |
| EV-32 | Ollama | v0.40.26 2026-12-24 | MIT app; cloud separate | T1 · High |
| EV-33 | Sparkle / WinSparkle | 2.11.1 / 0.9.4 | MIT / MIT | T1 · High |
| EV-34 | NSIS / WiX / Flatpak | 3.13 / 7.0.1 (maintenance-fee terms ≥6) / 1.18.6 | zlib-style / MS-RL+fee / LGPL-2.1+ | T1/T2 · Med-High |
