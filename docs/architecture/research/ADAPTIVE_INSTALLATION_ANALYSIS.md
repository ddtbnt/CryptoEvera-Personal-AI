# Adaptive Installation Analysis (0.2.3)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Core (always): desktop app, workspace, basic recognition, basic document support, essential search, configuration/permissions. Optional capability packages: advanced OCR, advanced document processing, local AI runtime, model packages, GPU acceleration builds, advanced search/vector, external AI connectors, shell integration. App runtime, AI runtime and model weights are versioned and updated independently. Planner flow: detect environment → evaluate compatibility → propose package set with sizes/licenses/permissions → explicit consent → verified download → atomic install → health check → enable capability. Failure leaves core workspace fully usable; uninstall/rollback never deletes user files. No automatic download/install, ever.
