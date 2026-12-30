# Platform Readiness Audit (0.2.1)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Readiness = evidence today, not aspiration. All platforms: **no implementation**, so readiness is documentation/research only.

| Platform | Design coverage | Evidence | Readiness |
|---|---|---|---|
| Windows 10/11 x86_64 | PRD baseline, Phase 1 prototype target | PRD; candidate Windows support stated upstream | Proposed official (pending signoff) |
| Windows ARM64 | Candidate assets exist (e.g. llama.cpp) | Upstream-stated | Experimental |
| macOS Apple Silicon | Adapter/signing/notarization design | Upstream-stated candidate support | Proposed limited |
| macOS Intel | Shrinking upstream support (e.g. LanceDB constraints reported) | Secondary reports | Best-effort at most |
| Linux x86_64 | Packaging matrix (AppImage/Flatpak/deb/rpm) | Upstream-stated | Proposed limited (named distros only) |
| Linux ARM64 | Sparse candidate evidence | Mostly unverified | Experimental |
No platform claim may be published until the [platform support matrix](PLATFORM_SUPPORT_MATRIX.md) tier is backed by the [platform validation matrix](../validation/PLATFORM_VALIDATION_MATRIX.md) executed on real hardware.
