# Context Intelligence Architecture

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

Context layers: workspace, project, document, conversation, environment, capability availability. Retrieval is source-aware (every excerpt links to file + location), freshness-aware (external file changes reconciled), limit-aware (context budgets shown before export/inference). Context Package: user-selected minimal content, structure, citations, manifest, secret detection, redaction preview, destination shown, explicit approval; Markdown/ZIP/clipboard; external transmission is a separate explicit operation. Prompt injection in documents is treated as untrusted content, never instruction.
