# Existing Technology Inventory (0.2.1)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Verified in-repo technology: Markdown documentation, JSON Schema catalog, Python validation script, GitHub Actions docs validation, Apache-2.0 license. **No runtime dependency, framework, database, parser, model or binary is integrated.** Everything below is candidate/reference status from the registry and Phase 0.2 research; none is Approved.

| Area | Candidates on record | Status |
|---|---|---|
| Desktop | Tauri 2, Electron, Avalonia, Qt, Wails, native | Proposed; ADR-001 |
| Frontend/editor | React/TypeScript, CodeMirror 6, Milkdown | Proposed; ADR-017/018 |
| Storage/search | Filesystem+Markdown, SQLite/FTS5, Tantivy, LanceDB, DuckDB | Proposed; ADR-004/005 |
| Document | Docling, MinerU, MarkItDown, LiteParse, OCRmyPDF, RapidOCR, office_oxide | Under Review; ADR-014/015 |
| Recognition | mimetype, filetype (rejected: stale), layered design | Proposed; ADR-006 |
| Runtime | llama.cpp, Ollama, Jan (reference) | Proposed; ADR-019 |
| Hardware info | OSHI, heim, psutil, hwinfo, tauri-plugin-hwinfo, others | Under Review; ADR-009 |
| Packaging | Tauri bundler/updater, Sparkle, WinSparkle, MSIX/MSI/NSIS, AppImage, Flatpak, deb/rpm, DMG | Proposed; ADR-016/021 |
| Reference only | Jade, Filee, Jan, GlintIndex (unverified), UniversalSearch (unidentifiable) | Reference / blocked |
