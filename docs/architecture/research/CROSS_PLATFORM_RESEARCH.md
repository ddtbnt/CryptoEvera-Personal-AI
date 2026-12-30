# Cross-Platform Research (0.2.3)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Design for Windows/macOS/Linux architecturally; ship support tiers by evidence. Differences that must be adapter-isolated: filesystem semantics (case sensitivity, path length, symlinks/junctions, locked files), permission models (UAC, TCC/entitlements, polkit/Flatpak portals), process management (Job Objects, launchd, systemd/cgroups), hardware APIs, GPU drivers, packaging/signing/update, accessibility APIs, desktop integration (Explorer/Finder/file managers, shell extensions are per-OS optional capabilities, never core). Shared core: domains, capability contracts, job model, document representation, compatibility logic, privacy policy. No lowest-common-denominator interface that deletes platform capability; adapters expose capability flags upward.
