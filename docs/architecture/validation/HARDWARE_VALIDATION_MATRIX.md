# Hardware Validation Matrix (0.2.6)

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

Profiles × checks: detection accuracy (field-by-field vs ground truth), compatibility state correctness, formula prediction vs measured memory, backend probe ladder, profile behaviour under pressure, battery/power policy. Profiles: 8 GB x86_64, mainstream laptop, high-memory desktop, NVIDIA, AMD, Intel iGPU, Apple Silicon, macOS Intel, Linux x86_64, Linux ARM64. A profile passes only with executed evidence attached; empty cells mean not verified.
