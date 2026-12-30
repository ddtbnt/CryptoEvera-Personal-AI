# Architecture Overview

**Status:** Proposed — Phase 0.2 design blueprint, pending review  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)
## Layers
1. **Experience** — shell, workspace, contextual actions, advisor, activity, permission center. No domain logic in UI.
2. **Interaction Intelligence** — intent, context recognition, capability discovery, feasibility, recommendation, confirmation. Deterministic core; AI may rank/interpret, never authorize.
3. **Domain Services** — Workspace/Projects, File Recognition, Document Intelligence, Capability Registry/Planning, Job Orchestration, Search/Knowledge, Context Package, Hardware Assessment, Model/Runtime Management, Privacy/Permissions.
4. **Control Plane** — policy enforcement, task lifecycle, audit, diagnostics, resource budgets, cancellation, error normalization.
5. **Adapters** — filesystem, SQLite/search, parsers/OCR, conversion engines, hardware, runtime, downloads, network, OS integration.
Modular monolith first; explicit interfaces; no circular dependencies; UI calls authorized operations only; policy enforced in application layer even if UI confirmation is bypassed.
