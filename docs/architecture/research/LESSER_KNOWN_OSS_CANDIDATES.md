# Lesser-Known OSS Candidates (0.2.2)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Judged by engineering quality, not stars. **Production-candidate:** RapidOCR, mimetype, office_oxide (pilot). **Useful reference:** Jade (filesystem-canonical), Filee (capability graph), GlintIndex (desktop search UX, identity unverified — reference only), Device-Viewer/hardware-query/cpuzeez (field coverage ideas), heim/hwinfo/tauri-plugin-hwinfo (focused providers, audit at pin). **Experimental:** LiteParse (young, churn — pilot pinned), LanceDB (pre-1.0). **Abandoned/unsuitable:** filetype (dormant releases), UniversalSearch (unidentifiable — blocked), MuPDF embedding (AGPL). Small focused libraries with clean APIs and permissive licenses beat popular frameworks where the contract is narrow (recognition, OCR, Office extraction); none is adopted without contract tests on this project's corpus, including Vietnamese documents.

## Hardware lesser-known verdicts (2026-12-30)
Adopt-candidate (pinned, fork-ready): tauri-plugin-hwinfo. Reference: OSHI (breadth), cpuzeez (depth/UX). Adapt/monitor: psutil (sidecar), hwinfo C++ (FFI cost). Reject: heim (abandoned), hardware-query (unproven claims). Blocked: Device-Viewer (unidentifiable).
