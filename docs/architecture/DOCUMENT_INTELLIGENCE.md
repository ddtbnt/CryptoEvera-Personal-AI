# Document Intelligence

**Status:** Proposed — Phase 0.2 design blueprint, pending review  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)
Canonical structured document (not Markdown-only): text, headings, paragraphs, lists, tables, images, formulas, metadata, reading order, page references, bounding boxes, sheet/cell references, extraction warnings, source provenance. Markdown is portable exchange. Tiered adapters: lightweight extraction (MarkItDown-class), structured parsing (Docling-class), complex/OCR (MinerU-class, legal review), spreadsheet profiling (never execute macros, distinguish cached formula values). Partial success and limitations are explicit; originals unchanged.
