# Cross-Platform Technology Decisions (0.2.4, Proposed)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Shared core in one codebase; platform adapters for filesystem, permissions, process/resource control, hardware fields, GPU probes, packaging/update, shell integration, accessibility. Framework choice (ADR-001) must prove: installer/update/signing on all three OSes, ARM64 builds, accessibility, idle footprint on 8 GB, capability-permission model. WebView-based shells accept rendering variance in exchange for footprint; Electron accepts footprint for uniformity — decision by benchmark, not preference. Linux support names distributions and package formats explicitly; macOS support names versions and signing/notarization; Windows support names versions and per-user install. No platform feature may leak into domain contracts except as capability flags.
