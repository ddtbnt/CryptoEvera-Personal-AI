# Job Orchestration Architecture

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

One job model: ID, inputs/outputs, state machine (queued/running/paused/cancelling/completed/partial/failed/cancelled), progress, cancellation, retry policy, timeout, resource limits, checkpoints where meaningful, temporary-file lifecycle, cleanup, recovery after crash, result verification. Per-file isolation: one failure never cancels unrelated files; cancelled jobs leave no misleading outputs (write-to-temp, atomic publish). Concurrency governed by resource profiles; foreground user work preempts background. See also [JOB_ORCHESTRATION](JOB_ORCHESTRATION.md) (001 blueprint, consistent).
