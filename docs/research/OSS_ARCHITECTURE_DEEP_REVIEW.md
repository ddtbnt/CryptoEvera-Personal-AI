# OSS Architecture Deep Review

**Status:** Evidence review — no candidate Approved  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

Research date 2026-12-30. No project was built, run or benchmarked by this project; vendor figures are labelled self-reported and never treated as measured evidence.

| Project | Inspected state (2026-12-30) | License | Evidence |
|---|---|---|---|
| Jade `ianchitdas/Jade` | main `faff0566`, 2026-12-28; v0.2.0 only release; created 2026-12-22, 3 commits | MIT | Source listings + in-repo docs; not built |
| Filee forks `FleetOptimus/filee` / `icryblade/filee` | `c63a261b` 2026-10-20 / `ff56a0cd` 2026-10-17; 0 releases/tags in forks; upstream is KnifeLemon/Filee | MIT core; engines own licenses | Source listings + docs; forks stale |
| Docling | main `2da627f4`, 2026-12-30; v2.159.2 2026-12-23 | MIT code; model weights separate | Source + pyproject read at HEAD |
| MinerU | master `1408d2bf`, 2026-12-29; version 4.5.7 in tree | Apache-2.0 **plus** commercial thresholds + attribution (LicenseRef) | LICENSE.md + pyproject read |
| MarkItDown | main `3ad018d0`, 2026-12-14; 0.1.10 in tree; Beta | MIT (+ Apache-2.0 incorporated code) | Source read |
| llama.cpp | master `533fce6b`, 2026-12-30; nightly pre-releases, semver in transition (1.2.0-dev) | MIT (+ bundled notices) | Source/docs read |
| Jan | main `49a84bde`, 2026-11-18; v0.8.8 | Apache-2.0 intent, GitHub NOASSERTION, attribution requested | Source listings + release notes |
| Tauri | dev `c85537e4`, 2026-12-28; v2.13 line, 3.0.0-alpha.7 prerelease | MIT OR Apache-2.0 | Official capabilities docs + source listings |
| Ollama | HEAD `16d307ba`, 2026-12-30 | MIT | README/license |
| Tantivy / DuckDB | HEADs `472077ab` / `dcb7f0c7` | MIT / MIT | README/license |
| SQLite FTS5 | sqlite.org docs | Public domain | Official docs |

## Jade — local-first knowledge workspace
Tauri 2 + Rust (`src-tauri/src/{main,vault,catalog,pdf,ai}.rs`), React 19/TypeScript, CodeMirror 6, Tantivy in-memory search, per-vault SQLite `.jade/workspace.sqlite`, Markdown on disk as source of truth. Strong patterns: single command dispatcher, vault containment (traversal/ADS/symlink rejection), BLAKE3 revision-checked atomic saves, raw HTML disabled, restrictive CSP, hosted-AI traffic via Rust with prompt preview. Weaknesses: 3 commits, single author, unsigned, no installer/pipeline, AI in main ahead of v0.2.0 release, tiny tests, rename does not rewrite links, retrieval re-reads Markdown, large-vault performance unbenchmarked (author-reported ~239 MiB vs 150 MiB target). **Lesson:** filesystem-canonical + rebuildable SQLite/index + containment; do not adopt implementation wholesale. Status: Under Review (reference).

## Filee — contextual file productivity
.NET 10/Avalonia (not Tauri/Electron): `Filee.Core` JobQueue, RoutePlanner (Dijkstra over converter edges, max 3 hops), FormatRegistry, presets; `Filee.Engines` per-category; optional engines (FFmpeg/LibreOffice/Pandoc/calibre/Ghostscript) pinned in `engines.json`; originals preserved; constrained browser-drop downloads. Weaknesses: supplied repos are stale forks with no releases; unsigned Windows builds; global input hook/Explorer fragility; huge parser attack surface; format counts are unverified marketing. **Lesson:** capability graph + route planning + per-file job isolation, generalized beyond conversion. Status: Under Review; re-base on KnifeLemon upstream.

## Docling — structured document intelligence
Python, `docling-slim` extras-driven; unified `DoclingDocument`; `ProvenanceItem(page_no, bbox, charspan)` first-class; pluggable OCR; local/air-gapped claimed; Windows x86_64/arm64. Default `standard` bundle pulls torch stack + model downloads; slim minimal base vendor-stated ~50 MB. Model weights not under repo MIT. Fast cadence — pin versions. **Lesson:** canonical structured document + provenance + partial success. Status: Under Review (optional engine candidate).

## MinerU — complex document parsing
Tiered flash/basic/standard/advanced; native Office parsing; Middle JSON with `page_idx`+`bbox`; OCR/VLM core; Windows first-class. Custom license: commercial license above 100M MAU or USD 20M monthly revenue, attribution for online services, auto-termination; downloaded model terms unverified. Basic model bundle vendor-stated ~400 MB; accuracy/speed claims self-reported, not reproduced. **Lesson:** optional high-quality engine tier only, after legal review. Status: Under Review.

## MarkItDown — lightweight conversion
Per-format converters `accepts() → convert()`, Markdown-only result (`markdown` + optional `title`), **no provenance**, no local OCR, Beta, permissive I/O (caller sanitizes). Lightest footprint; cloud Azure/LLM features are separate billable services. **Lesson:** lightweight extraction tier; never the universal document representation. Status: Under Review.

## llama.cpp — local inference runtime
GGUF + quantization (Q4_K_M default), KV-cache types, ctx/RoPE controls, CPU/CUDA/Vulkan/SYCL/OpenVINO/ROCm backends (largely build-time), Windows x64/arm64 CPU/CUDA/Vulkan/SYCL/OpenVINO/ROCm assets, OpenAI/Anthropic-compatible server. Risks: nightly pre-releases vs semver transition — pin commit/tag + exact asset/DLL bundle + SHA-256 + attestations; server `--api-key` default none, experimental agent/tools off by default must stay off; GGUF conversion/quantization quality loss. **Lesson:** runtime adapter + deterministic compatibility + pinned provenance. Status: Proposed candidate, not Approved.

## Jan — local AI desktop product
Tauri + React, bundled llama.cpp, local API `localhost:1337`, MCP/agent tooling, split capability files, signed distribution. Risks: license NOASSERTION/attribution, broad API/MCP/shell attack surface with recent security-fix releases, heavy Windows build, breaking churn. **Lesson:** distribution/model-lifecycle patterns and security-default warnings; independent runtime abstraction preferred. Status: Under Review (reference/companion).

## Tauri — desktop security
Rust + system WebView2; capabilities per window/webview; bundler NSIS/WiX; updater. Critical defaults to override: capability files auto-enabled unless enumerated in `tauri.conf.json`; all registered commands callable by all windows unless `AppManifest::commands` restricts them. Capabilities do not protect against insecure Rust code or WebView 0-days. **Lesson:** enumerate capabilities, restrict commands, policy in application layer. Status: Proposed, ADR-001 pending benchmark.

## Search/storage comparators
SQLite FTS5 (public domain, BM25, transactional, one-file backup; lexical only, verify build includes FTS5) is the default candidate. Tantivy (MIT, Lucene-class, immutable docs, separate index store) if Rust host needs it. DuckDB (MIT, OLAP over files) complements, not replaces, the app store. Ollama (MIT) is a convenience layer over llama.cpp hiding KV/ctx/quant controls.
