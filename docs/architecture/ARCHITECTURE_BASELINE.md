# Architecture Baseline (Proposed)

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

Baseline for independent review: 13 domains (Desktop Shell, Interaction Intelligence, Workspace, Document Intelligence, Capability Catalog, Capability Planning, Job Management, Context Intelligence, Context Package, AI/Model Runtime, Adaptive Environment Intelligence, Installation/Capability Management, Resource Governance, Security Control Plane, Infrastructure/OS Adapters — catalog/planning and context/package may merge in implementation if contracts stay explicit), modular monolith, filesystem-canonical data + SQLite metadata/FTS5, structured document + provenance, layered recognition, six-layer environment intelligence, core+optional packages, resource profiles, deterministic compatibility, privacy field classification. Category A stable contracts vs B ADR decisions vs C reversible choices are classified in [ADR index](adr/README.md). **Nothing here is Accepted**; cross-platform-first additionally requires owner signoff against the Windows-first PRD.
