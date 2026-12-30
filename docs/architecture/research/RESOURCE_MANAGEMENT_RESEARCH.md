# Resource Management Research (0.2.3)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Budgets are testable targets set in [resource budget](../validation/RESOURCE_BUDGET.md), measured in Phase 1 — not claimed now. Dimensions: startup/idle CPU+RAM, foreground vs background priority, concurrency (jobs, inference), memory ceilings per job class, GPU memory policy, temporary storage, battery-aware deferral, memory-pressure response (shed optional work first), cancellation latency, backpressure queues. Platform mechanisms: Windows Job Objects/priority classes, macOS QoS classes, Linux nice/cgroups where permitted. Thermal behaviour only where reliable APIs exist; otherwise state unknown. Resource manager may reduce optional workloads; it must never compromise workspace integrity or silently kill user-initiated work.
