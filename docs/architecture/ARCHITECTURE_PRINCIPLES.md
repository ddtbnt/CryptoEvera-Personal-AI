# Architecture Principles

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

1. Context-aware, intent-driven, resource-aware: `Recognize → Understand → Evaluate → Recommend → Confirm → Execute → Verify`. 2. Local-first; useful without AI/cloud/account/network. 3. Deterministic authority for compatibility, permissions, installation, verification; AI advises, never authorizes. 4. User files canonical and portable; indexes/caches rebuildable. 5. Modular monolith first; explicit contracts; no circular dependencies. 6. Optional capabilities independent of core; failure degrades capability, never workspace. 7. Least privilege, explicit consent, no silent anything. 8. Evidence over popularity; unknowns stated as unknown. 9. Replaceable adapters; no vendor lock-in in domain logic. 10. Cross-platform by design (proposed), support tiers by evidence. 11. Resource budgets measurable; graceful degradation. 12. No abstraction without a second real use.
