# Platform Validation Matrix (0.2.6)

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

Per platform tier: install (per-user/non-admin where claimed), signing/notarization, update + rollback, uninstall preserving data, filesystem semantics, permissions prompts, accessibility, shell integration, offline core, crash recovery. Tier promotion requires the full row executed on real hardware/VM images named in the test record.
