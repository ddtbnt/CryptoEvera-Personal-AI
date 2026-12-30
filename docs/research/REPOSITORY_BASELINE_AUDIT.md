# Repository Baseline Audit

**Status:** Audit of main fccccc2, 2026-12-30  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

## Baseline inspected
Remote `main` HEAD `fccccc2168f8d1f60b05bf0d0ed2a8ffd917952d` (2026-12-30) matches the local package: 49 files, Phase 0 foundation `55f0d8f` + V1.1 PRD. Contents: charter/vision/design philosophy, PRD V1.1 (2,404 lines), architecture proposal (33 lines), ADR index (no ADR accepted), OSS registry (18 candidates, none Approved), license/security/hardware notes, catalog JSON Schemas + one llama.cpp example (not approved), community templates, docs-validation CI (`scripts/validate_repo.py`: JSON + internal links only). No desktop code, no runtime dependencies, no binaries, no tests beyond link/JSON validation, no packaging.

## Decision classification
| Decision | Class | Evidence |
|---|---|---|
| Local-first, workspace useful without AI, explicit consent, Markdown canonical/portable | Approved (charter + PRD) | PROJECT_CHARTER, PRD Parts I/XVI |
| Apache-2.0 project license; catalog as versioned data + schema; no bundled binaries Phase 0 | Accepted | research/TECHNOLOGY_DECISIONS TD-001/007/008 |
| Windows-first, modular monolith, replaceable runtime/adapters | Proposed | PRD Parts IX/XIII; ADR pending |
| Tauri preference, React/TypeScript, CodeMirror/Milkdown, SQLite, llama.cpp first-among-equals | Proposed / Under Review | PRD §15; TD-003/005/006 |
| Any OSS tool/model Approved or Integrated | None | Registry: 0 Approved |
| Desktop framework, editor, search, storage, runtime, packaging/signing, update channel | Unknown (undecided) | ADR-001–015 required, none accepted |

## Contradictions / gaps found
1. **Filee provenance:** registry cites `KnifeLemon/Filee`; CEPA-MASTER-ARCH-001 supplied two forks (`FleetOptimus/filee`, `icryblade/filee`, both stale Oct 2026, 0 releases). Adoption evidence must be re-based on upstream KnifeLemon/Filee before any approval.
2. PRD §15.1 "initial evaluation preference: Tauri" vs architecture proposal "framework undecided" — preference is not approval; ADR-001 must decide with benchmark evidence.
3. Registry maintenance signals are summary-level; several lack commit/release/license-file evidence at Phase 0.2 depth (see OSS_ARCHITECTURE_DEEP_REVIEW).
4. No requirement traceability, UX screen specs, capability/job contracts, or architecture risk register existed before Phase 0.2 — created in this phase.
5. Validation CI checks links/JSON only; no fitness checks (dependency direction, license change, traceability) exist yet.

## Missing decisions
ADR-001–015 (PRD Part XIII), each requiring evidence in Phase 1 prototype; model catalog approval process; signing/update; Explorer integration scope. None is silently approved by Phase 0.2.
