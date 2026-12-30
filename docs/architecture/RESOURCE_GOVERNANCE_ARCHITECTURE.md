# Resource Governance Architecture

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

Logical profiles (not fixed installers): **Lightweight Workspace** (core only, minimal background), **Balanced Personal AI** (advanced docs on demand, optional local AI, limited background), **Advanced Local AI** (verified acceleration, larger models, explicit budgets). Dynamic manager enforces CPU/RAM/GPU/concurrency/temporary-storage budgets, foreground priority, backpressure, battery-aware deferral, memory-pressure shedding of optional work, cancellation. Budgets are measurable targets in [validation](validation/RESOURCE_BUDGET.md); profile switching never requires reinstall.
