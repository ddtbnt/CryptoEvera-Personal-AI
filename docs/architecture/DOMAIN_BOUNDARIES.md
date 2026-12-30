# Domain Boundaries

**Status:** Proposed — Phase 0.2 design blueprint, pending review  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)
| Domain | Owns | Public interface | Failure behavior |
|---|---|---|---|
| Workspace/Projects | Project identity, structure, manifests | Open/create/project health | Originals preserved; conflicts surfaced |
| File Recognition | Format/context classification | Recognize(file/folder) | Unknown stated, never guessed as supported |
| Document Intelligence | Structured document, provenance | Parse/extract with limitations | Partial success + warnings |
| Capability Registry/Planning | Capability metadata, route plans | Discover/plan with constraints | Unavailable explained + alternative |
| Job Orchestration | Task lifecycle | Submit/cancel/retry/verify | Per-file isolation, no misleading outputs |
| Search/Knowledge | Index, retrieval | Query with source links | Rebuildable index, originals intact |
| Context Package | Selection, redaction, export | Preview/copy/export | No automatic upload |
| Hardware/Model | Inventory, compatibility, manifests | Assess/recommend/configure proposal | Unknown ≠ pass; no silent download |
| Privacy/Permissions | Policy, consent, audit | Authorize/revoke | Deny by default for sensitive ops |
Dependencies flow Experience → Interaction → Domain → Control Plane → Adapters. No domain calls a vendor implementation directly.

## CEPA-P02-MASTER-002 domains (Proposed)
Desktop Shell, Interaction Intelligence, Workspace, Document Intelligence, Capability Catalog, Capability Planning, Job Management, Context Intelligence, Context Package, AI/Model Runtime, Adaptive Environment Intelligence, Installation/Capability Management, Resource Governance, Security Control Plane, Infrastructure/OS Adapters. Catalog/planning and context/package contracts stay explicit even if merged in implementation. See [baseline](ARCHITECTURE_BASELINE.md).
