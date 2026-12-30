# Platform Support Matrix (0.2.3, Proposed)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

| Platform | Proposed tier | Conditions |
|---|---|---|
| Windows 11/10 x86_64 | Officially supported | Phase 1 prototype + validation matrix pass |
| macOS Apple Silicon (current−2) | Supported with limitations | Signing/notarization pipeline; Metal probe |
| Linux x86_64 (named LTS distros) | Supported with limitations | AppImage + Flatpak first; deb/rpm by demand |
| Windows ARM64 | Experimental | Runtime asset availability per capability |
| macOS Intel | Best-effort | Shrinking upstream support; no new promises |
| Linux ARM64 | Experimental | Candidate evidence sparse |
| Other OS/distro/arch | Unsupported | Workspace data remains portable (Markdown/files) |
Tiers are proposals pending signoff and executed validation; publishing a tier requires its test evidence.
