# Architecture Open Questions

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

1. Owner signoff: cross-platform-first vs Windows-first PRD? Support tiers as proposed? 2. Desktop framework benchmark results (Tauri vs Electron) on 8 GB + accessibility + signing all OSes. 3. Vietnamese OCR/tokenizer quality (RapidOCR, FTS5). 4. Legal reads: MinerU, Jan, Qt, OCRia weights, model licenses. 5. Filee upstream advisory verification. 6. GlintIndex/UniversalSearch canonical identity or removal. 7. Signing/notarization operational ownership and cost. 8. Linux distro/package commitment. 9. Measured memory overhead per runtime/backend for the compatibility formula. 10. Capability package hosting/update infrastructure. 11. Shell integration scope per OS. 12. Vector search requirement evidence. Each question names its ADR; none blocks documentation review, several block Phase 1 exit.
