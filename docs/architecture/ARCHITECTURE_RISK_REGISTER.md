# Architecture Risk Register

**Status:** Proposed — Phase 0.2 design blueprint, pending review  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)
| Risk | Impact | Mitigation / evidence needed |
|---|---|---|
| Framework lock-in before benchmark | Rewrite cost | ADR-001 on 8 GB Windows hardware |
| Parser/engine supply chain + licenses | Legal/security | Registry approval, SBOM, pinned digests, isolation |
| Model license/provenance gaps | Distribution block | Per-model record before recommendation |
| Hardware estimation error | Failed downloads, distrust | Deterministic states, unknown ≠ pass, local test |
| Capability graph over-engineering | Complexity | Start atomic + bounded routes, measure |
| Index/metadata divergence | Wrong search/context | Rebuildable derived data, reconciliation |
| Local API/agent surface | Data exfiltration | Loopback, key, tools off, Trusted Hosts deny |
| Filee/Jade immaturity/fork staleness | False foundation | Reference-only until upstream/maturity evidence |
| Performance on 8 GB baseline | Unusable workspace | Reference-environment measurements, budgets |
