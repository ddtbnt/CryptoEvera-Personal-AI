# Job Orchestration

**Status:** Proposed — Phase 0.2 design blueprint, pending review  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)
One task model: identity, input/output references, state machine (queued/running/paused/cancelled/failed/partial/succeeded/verified), progress, cancellation, retry policy, timeout, resource limits, error detail, recovery, result verification. Per-file isolation in batches; cancelled jobs leave no invalid/misleading outputs; temporary files have owned lifecycle + cleanup; concurrency budgeted per engine (parser/runtime/download lanes); UI stays responsive; background indexing cancellable.
