# Technology Recommendations (0.2.4, Proposed)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Adopt-candidates for Phase 1 prototyping (not Approved): Tauri 2 vs Electron head-to-head; filesystem-canonical + SQLite FTS5; layered recognition; LiteParse/RapidOCR/office_oxide parser-OCR-Office pilots with fallbacks; llama.cpp runtime adapter with pinned assets; per-platform hardware field providers; core + optional capability packages with signed manifests. Monitor: Avalonia, Wails, Tantivy, LanceDB, Docling footprint, Ollama. Legal-gated: Qt, MinerU, Jan, OCRia weights, per-model licenses. Reject: MuPDF embedding, filetype, native-per-OS V1, mandatory vector DB, general workflow engine. Reference-only: Jade, Filee, GlintIndex. Blocked: UniversalSearch. Every recommendation reverses if Phase 1 evidence contradicts it; reversal costs are in the ADRs.
