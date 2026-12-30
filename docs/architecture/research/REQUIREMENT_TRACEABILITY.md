# Requirement Traceability (0.2.1)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Canonical mapping remains [governance traceability](../../governance/REQUIREMENT_TRACEABILITY.md); this file adds the CEPA-P02-MASTER-002 cross-platform requirements. Broken traceability is a fitness-check failure.

| Requirement | Architecture | Validation | ADR |
|---|---|---|---|
| Cross-platform-first (proposed) | Adapter architecture, support matrix | Platform matrix, scenarios 12–15, 24 | ADR-002/003 |
| Deterministic environment intelligence | Environment Intelligence (6 layers) | Hardware matrix, scenarios 4, 9–11, 25 | ADR-009/010 |
| Resource-aware model recommendation | AI runtime + resource governance | Resource budget, scenarios 4, 16, 19 | ADR-011/013 |
| Adaptive installation, integrity, rollback | Adaptive installation | Scenarios 13–17 | ADR-012/016/021 |
| Layered file recognition | Document intelligence | Scenarios 1–3, 6 | ADR-006 |
| Capability lifecycle without harming workspace | Capability architecture, jobs | Scenarios 6–8, 17–18, 20 | ADR-007/008 |
| Privacy field classification | Security architecture | Scenario 5, red-team | ADR-020 |
| Useful without AI / offline | Workspace domain | Scenarios 8–9 | ADR-001/004 |
| UX only after architecture approval | UX blueprint (gated) | Quality gate 9 | — |
