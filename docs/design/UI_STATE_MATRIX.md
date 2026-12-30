# Ui State Matrix

**Status:** Proposed — Phase 0.2 design blueprint, pending review  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)
| State | Rule |
|---|---|
| Loading | Progress + cancel where long-running |
| Empty | Explain + next useful action |
| Success | Verified result + location |
| Partial | What succeeded/failed, per file |
| Failure | Cause, recovery, originals intact |
| Permission required/denied | Why, scope, grant/revoke path |
| Insufficient evidence | Missing info named, no false pass |
| Offline | Local capabilities continue, network ones labelled |
