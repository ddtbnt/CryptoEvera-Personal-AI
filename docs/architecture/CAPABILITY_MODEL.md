# Capability Model

**Status:** Proposed — Phase 0.2 design blueprint, pending review  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)
Each capability declares ID, name, inputs, outputs, preconditions, dependencies, resource/permission requirements, security class, cost, limitations, availability (Available / With limitations / Dependency missing / Permission required / Unsupported / Insufficient evidence), version, verification rules.
Planner: directed capability graph with constraint evaluation and plan preview; weighted route selection only where evidence supports weights; atomic operations stay atomic. Examples: `XLSX → Inspect → Structured Data → Profile → Markdown Report`; `Scanned PDF → OCR → Structured Document → Provenance Chunks → Index`. No generic workflow engine unless complexity is justified by measured routes.
