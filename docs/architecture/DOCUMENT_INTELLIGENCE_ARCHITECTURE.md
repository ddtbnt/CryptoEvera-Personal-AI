# Document Intelligence Architecture

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

Layered file recognition: 1 extension hint (never trusted) → 2 magic-byte/container sniffing → 3 structural validation → 4 parser confirmation → 5 content classification. Spoofed, polyglot, malformed and archive-contained files are handled explicitly; archives inspected with traversal/size limits; macros never executed. Canonical structured document preserves text, headings, lists, tables, images, formulas, metadata, reading order, page/sheet/cell references, bounding boxes, confidence, extraction warnings, provenance. Markdown is the portable exchange format, not the only internal representation. Tiered engines: lightweight extraction → structured parsing → OCR only when text layer insufficient; partial success with explicit limitations; originals never modified.

```mermaid
flowchart TD
  F[File] --> L1[Extension hint] --> L2[Magic bytes] --> L3[Structure] --> L4[Parser confirm] --> L5[Classify]
  L5 --> T{Tier} -->|light| E1[Fast extraction] --> S[Structured document + provenance]
  T -->|structured| E2[Layout/table engine] --> S
  T -->|scan| E3[OCR engine] --> S
  S --> M[Markdown export] & I[Search index] & C[Context package]
```
