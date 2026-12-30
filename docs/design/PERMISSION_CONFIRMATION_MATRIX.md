# Permission Confirmation Matrix

**Status:** Proposed — Phase 0.2 design blueprint, pending review  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)
| Operation | Confirm | Shows |
|---|---|---|
| External AI transfer | Always | Provider, destination, exact content, purpose |
| Model/engine download | Always | Source, size, license, digest, compatibility |
| Install/execute tool | Always | Executable, args, cwd, inputs/outputs, network, side effects |
| Overwrite/delete original | Always | Paths, recoverability |
| Workspace folder access | Per scope | Directory boundary, revocation |
| Local read/process in workspace | Policy-based | Capability, limitations, verification |
