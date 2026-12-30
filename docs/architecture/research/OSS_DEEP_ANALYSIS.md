# OSS Deep Analysis (0.2.2)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Per-candidate 30-point evaluation is summarized as: purpose, platforms/arch, footprint class, security/permission surface, failure behaviour, tests/CI signal, integration complexity, reusable concepts, concepts not to reuse, recommended role. Full prior analysis for Jade/Filee/Docling/MinerU/MarkItDown/llama.cpp/Jan/Tauri: [OSS_ARCHITECTURE_DEEP_REVIEW](../../research/OSS_ARCHITECTURE_DEEP_REVIEW.md). Candidate classification: **Adopt-candidate** (pilot behind adapter), **Adapt** (reuse concepts), **Monitor**, **Reference-only**, **Reject**, **Blocked** (identity/legal). No candidate is Approved.

## Desktop frameworks
| Candidate | Platforms | Strengths | Weaknesses/risks | Classification |
|---|---|---|---|---|
| Tauri 2 | Win/mac/Linux, x64/ARM64 | Small footprint class, capability permissions, Rust core | WebView variance; capability/command defaults must be overridden; Rust hiring/learning cost | Adopt-candidate (ADR-001) |
| Electron | All, mature | Uniform Chromium, huge ecosystem, accessibility tooling | Large installer/memory class; Node attack surface | Adopt-candidate (fallback) |
| Avalonia | All (.NET) | Native-feel XAML, Filee proves .NET path | Smaller ecosystem; AOT/trimming caveats | Monitor |
| Qt 6 | All, native widgets | Mature native integration | **LGPL/commercial licensing**; C++/QML complexity | Monitor (legal gate) |
| Wails | All (Go+webview) | Simple Go backend | Younger; webview variance; smaller security model | Monitor |
| Native per-OS | — | Best integration | 3 codebases; small-team cost | Reject for V1 |

## Hardware/system information
OSHI (Java, broadest field coverage, JVM cost — reference for field/API mapping, not embed), psutil (BSD-3, Python, mature process/memory APIs — sidecar candidate), heim (Rust, async, narrower GPU), hwinfo/tauri-plugin-hwinfo (focused, verify maintenance/permissions at pin), Device-Viewer/hardware-query/cpuzeez (reference/experimental until audited). **Design conclusion:** no single library covers CPU ISA + memory pressure + GPU/VRAM + battery accurately on all three OSes; Environment Intelligence must compose platform adapters with per-field confidence and failure values, never one library's schema as truth. Elevated-permission fields are deferred/opt-in.

## Document, recognition, search (new evidence)
LiteParse: fast local parser, layout/bounding boxes, Markdown+JSON; young/churning; **forbid OCRia-nano weights** (conditional licence) — Tesseract mode only. OCRmyPDF: best searchable-PDF sidecar; MPL-2.0, separate process, never fork; Ghostscript AGPL path excluded. RapidOCR: primary OCR engine candidate (Apache-2.0, CPU-first, ONNX); Vietnamese quality must be corpus-tested. MuPDF: **reject embedding** (AGPL). office_oxide: pilot Office extractor behind adapter+fallback (pre-1.0, edge bugs). mimetype: primary magic-byte sniffing if Go, else replicate signature set; sniffing ≠ validation. filetype: reject (stale). SQLite FTS5: default lexical+metadata store. Tantivy: upgrade path only if FTS5 limits measured. LanceDB: pinned vector/hybrid candidate, exportable embeddings, pre-1.0 churn. GlintIndex/UniversalSearch: reference/blocked — identity unverifiable.

## Runtime, packaging, isolation
llama.cpp remains primary runtime candidate behind adapter (pin commit/asset/digest; lock server to loopback, API key required, agent/tools off). Ollama: convenience layer hiding KV/ctx/quant controls — optional companion, not core. Jan: reference for distribution/lifecycle and security-default warnings. Packaging: Tauri bundler/updater or Sparkle (macOS)/WinSparkle (Windows) patterns; MSIX/MSI/NSIS, DMG+notarization, AppImage/Flatpak/deb/rpm each with signing/update/rollback trade-offs (see installation research). Isolation: Windows Job Objects, Linux cgroups/namespaces, macOS sandbox/entitlements — platform adapters, no lowest-common-denominator pretence.
