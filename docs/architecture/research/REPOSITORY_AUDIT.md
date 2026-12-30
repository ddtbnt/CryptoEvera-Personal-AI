# Repository Audit (0.2.1)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Audited remote `main` HEAD `193ebf61` (2026-12-30, Phase 0.2 CEPA-MASTER-ARCH-001) against the local package; they match. 80 files: charter/vision/philosophy, PRD V1.1, Phase 0.2 (001) research/architecture/design/governance, OSS registry, catalog schemas, validation script + CI (JSON + internal links only). No desktop code, runtime dependencies, binaries, installers, hardware detection, or tests beyond link/JSON validation exist. Prior audit: [REPOSITORY_BASELINE_AUDIT](../../research/REPOSITORY_BASELINE_AUDIT.md) at `fccccc2`; this audit supersedes its counts, not its decision classification.

## Capability classification
| Capability | Class | Evidence |
|---|---|---|
| Charter, vision, design philosophy, PRD V1.1 | Documented only (baseline pending review) | docs/vision, docs/product |
| Phase 0.2 (001) architecture/UX blueprint | Documented only, Proposed | docs/architecture, docs/design |
| OSS registry / catalog schemas | Documented only; 0 candidates Approved | research/, catalog/ |
| Link/JSON validation | Implemented and verified (CI) | scripts/validate_repo.py |
| Desktop app, workspace, editor, search | Not evaluated as implementation; Proposed design | — |
| Hardware detection, model advisor, runtime | Proposed; no code | PRD Parts V/IX |
| Document processing, conversion, OCR | Proposed; candidates Under Review | OSS deep review |
| Packaging, signing, update | Not evaluated before this package | — |
| Cross-platform support | **Proposed change** vs Windows-first PRD; no implementation | CEPA-P02-MASTER-002 |

## Decision classification (unchanged unless noted)
Approved: local-first, useful without AI, explicit consent, Markdown canonical/portable. Accepted: Apache-2.0, catalog-as-data, no bundled binaries in Phase 0. Proposed: modular monolith, replaceable adapters/runtime, Tauri preference, React/TypeScript, SQLite. **New Proposed (this package): cross-platform-first, support tiers, adaptive installation, resource profiles/governance, 13-domain synthesis, ADR-001–022.** Unknown: every technology selection requiring Phase 1 evidence. Contradictions carried forward: Filee provenance (forks vs KnifeLemon upstream; upstream v2.8.0 2026-12-23, HEAD `671d5198`, reported security advisory 2026-12-17 to verify), Tauri preference vs undecided framework, Windows-first PRD vs cross-platform-first proposal.
