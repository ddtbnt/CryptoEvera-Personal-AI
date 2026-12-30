# Cross-Platform Adapter Architecture

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

```mermaid
flowchart TD
  UI[Experience shell] --> INT[Interaction intelligence]
  INT --> DOM[Domain services: 13 domains]
  DOM --> CP[Control plane: policy/jobs/audit/resources]
  CP --> AD[Adapters]
  AD --> WIN[Windows: Job Objects, MSIX/NSIS, Explorer]
  AD --> MAC[macOS: sandbox/entitlements, DMG/notarize, Finder]
  AD --> LIN[Linux: cgroups/portals, AppImage/Flatpak/deb/rpm]
  AD --> ENG[Engines: parsers/OCR/runtime/search/hardware]
```
Adapter contracts expose capability flags; platform-specific strength is preserved, not flattened. Domain code contains no OS conditionals; UI calls authorized operations only; policy enforced in application layer even if UI is bypassed.
