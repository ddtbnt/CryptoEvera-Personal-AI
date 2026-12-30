# Recommended Review Questions

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

Where does this architecture over-engineer? Which adapter boundary will leak first? Which compatibility claim could still be false? Which license could block distribution? What breaks on 8 GB, ARM64, Intel Mac, named Linux distros? How is the security plane bypassed if UI is compromised? What must be measured before Phase 1 exit? Which ADR should be rejected outright?
