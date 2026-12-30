# Adaptive Installation Architecture

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

Core + optional capability packages; app/AI-runtime/model lifecycles independent. Package manifest: ID, version, platform/arch, dependencies, size, license, permissions, network endpoints, SHA-256, signature, provenance/SBOM reference, compatibility range. Install: consent → verified download (resumable) → integrity check → atomic install → health check → capability enable. Update/rollback/uninstall preserve user data and core function. Per-user install by default; elevation only with explicit explanation. See [analysis](research/ADAPTIVE_INSTALLATION_ANALYSIS.md).
