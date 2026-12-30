# Adaptive Environment Intelligence Architecture

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

Six layers, separately testable, detection never conflated with recommendation or installation:
1. **Detection** — raw field providers per platform (OS/CPU/RAM/GPU/storage/power/permissions).
2. **Normalization** — canonical environment model with per-field confidence, timestamp, failure reason.
3. **Compatibility evaluation** — deterministic rules/formula; states verified/conditions/possible/unsupported/unknown.
4. **Recommendation** — ranked options with explanation, limiting factor, alternatives.
5. **Installation planning** — package set, sizes, licenses, permissions, consent.
6. **Verification & monitoring** — probe execution, health checks, resource observation, revalidation on change.

```mermaid
flowchart TD
  D[1 Detection] --> N[2 Normalization + confidence] --> C[3 Compatibility] --> R[4 Recommendation]
  R --> P[5 Installation plan] --> A{Consent} --> V[6 Verify + monitor]
  V -. revalidate .-> D
```
Privacy: fields classified in [security architecture](SECURITY_ARCHITECTURE.md); collection is purpose-bound, local, deletable.
