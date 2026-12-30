# Failure Mode Analysis (0.2.6)

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

| Failure | Detection | Containment | Recovery | User message |
|---|---|---|---|---|
| Parser crash/exploit attempt | Process exit, watchdog | Isolated process, resource limits | Mark file failed, continue batch | File + reason + alternative engine |
| Dependency missing/corrupt | Health check, hash mismatch | Capability disabled | Reinstall/rollback package | Capability unavailable + fix action |
| Download interruption | Checksum/resume state | Partial file quarantined | Resume or restart, never enable partial | Progress + resume choice |
| Update failure | Post-update health check | Prior version retained | Atomic rollback | Rolled back + version shown |
| Memory pressure | Pressure signals, budget breach | Shed optional/background work | Reduce context/concurrency | What was reduced and why |
| DB corruption | Integrity check | Read-only safe mode | Restore backup / rebuild metadata | Data status + recovery steps |
| Index corruption | Query/integrity errors | Search degraded, files intact | Rebuild index | Rebuilding + ETA class |
| GPU/driver failure | Probe failure | CPU fallback | Revalidate environment | Backend not verified + fallback |
| Crash during job | Job journal on restart | Temp outputs discarded | Resume/retry per policy | Recovered jobs listed |
| OS upgrade | Revalidation triggers | Capabilities rechecked | Re-probe backends/packages | What changed |
