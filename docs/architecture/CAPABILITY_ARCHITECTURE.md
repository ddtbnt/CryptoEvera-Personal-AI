# Capability Architecture

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

Capability = contract (ID, inputs/outputs, formats, preconditions, dependencies, platform, resources, permissions, network, failure modes, version, availability, verification). Planner: Recognize → Identify intent → Discover → Evaluate (compatibility/resources/permissions) → Plan (route through capability graph where composition is justified, e.g. conversion chains with bounded hops) → Authorize → Execute as jobs → Verify outputs. Deterministic evaluation; AI may rank/explain. Unavailable capability explains why and offers alternatives. V1 uses a simple catalog + bounded route planning, not a general workflow engine (ADR-007). Generalized from Filee's conversion graph without cloning Filee.

```mermaid
flowchart LR
  R[Recognize] --> I[Intent] --> D[Discover capabilities] --> E[Evaluate: compat/resources/permissions]
  E --> P[Plan route] --> A{Authorize} -->|approved| J[Jobs execute] --> V[Verify outputs]
  A -->|denied| X[Explain + alternatives]
```
