# Module Dependency Map

**Status:** Proposed — Phase 0.2 design blueprint, pending review  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)
```text
Experience ──> Interaction Intelligence ──> Domain Services ──> Adapters
                      │                          │
                      └──── Control Plane (policy/jobs/audit) ────┘
```
Rules: no circular dependencies; adapters depend on domain contracts, never reverse; UI never calls native commands directly; every module declares owned data, events, security boundary, failure behavior, tests. Fitness checks: dependency graph lint, unauthorized native command scan, network allowlist, license-change diff, capability metadata completeness, traceability check.
