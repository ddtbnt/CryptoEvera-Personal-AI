# AI Runtime Architecture

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

Separated concerns: model catalogue (replaceable data, per-model license) · model metadata/manifests · environment detection · compatibility evaluation (formula + uncertainty) · runtime adapters (llama.cpp first candidate; Ollama companion; external AI explicit) · model lifecycle (consent, verified download, health probe, rollback, uninstall) · inference orchestration (resource budgets, cancellation, loopback-only authenticated local API, no agent/tool execution by default). Domain logic never binds to one runtime API. Workspace functions fully with no runtime installed.

```mermaid
flowchart LR
  CAT[Model catalogue] --> COMP[Compatibility evaluation]
  ENV[Environment intelligence] --> COMP --> REC[Recommendation + explanation]
  REC --> CONSENT{User approval} --> DL[Verified download] --> PROBE[Probe inference] --> RUN[Runtime adapter]
  RUN --> RES[Resource governance]
```
