# Roadmap

This roadmap follows the phase boundaries in the [V1.1 Master Specification](docs/product/PRD_V1.1.md) (CEPA-V1-SPEC-001, design baseline — pending review). The specification is the authoritative source for scope, acceptance criteria and phase exit conditions; this file is a summary index, not a competing plan.

## Phase 0 — Foundation & Design (current)
Charter, vision, design philosophy, V1.1 master specification, architecture proposal, governance, OSS registry, license/security/hardware strategy, catalog schemas, community templates. No desktop build, no bundled binaries, no production website change.

### Phase 0.2 — UX & Technical Design Blueprint (pending review)
Repository baseline audit, OSS architecture deep review (Jade/Filee/Docling/MinerU/MarkItDown/llama.cpp/Jan/Tauri, evidence dated 2026-12-30, no candidate Approved), architecture synthesis, UX blueprint, requirement traceability and risk register per [CEPA-MASTER-ARCH-001](docs/research/CEPA-MASTER-ARCH-001.md). Signoff pending owner review; ADRs remain Proposed until Phase 1 evidence.

### Phase 0.2 (continued) — Cross-Platform Architecture Research (CEPA-P02-MASTER-002, pending signoff)
Evidence register, candidate classification, layered file recognition, six-layer Adaptive Environment Intelligence, resource profiles/formula, privacy field classification, hard disqualifiers, 13-domain synthesis with Mermaid diagrams, scenario/failure/performance validation designs, ADR-001–022 (Proposed), expert/red-team review package, UX blueprint gated behind architecture approval, final report with honest quality gates. **Cross-platform-first is a proposed change against the Windows-first PRD; not accepted until owner signoff.**

Exit condition: the design baseline is reviewed and accepted.

### Phase 0.3 — Independent Architecture Review, Decision Closure & Approval (package prepared)
AI-assisted principal/cross-platform/security/performance/simplification critique of Phase 0.2 at `0319d813`, packaged for owner/expert decision in [docs/architecture/review/phase-03/](docs/architecture/review/phase-03/README.md): 2 Critical / 7 High / 5 Medium findings, ADR closure 1 Accept-in-principle / 15 Revise / 6 Defer, signable decision sheet, Phase 1 measurement gates. **Not approval** — Phase 1 opens only after the decision sheet is signed.

## Phase 1 — Architecture Feasibility & Measurement Prototypes (CEPA-P01-MASTER-001, in progress)
Owner direction 2026-12-30: **cross-platform by design, Windows-first execution, phased implementation**; independent developer, community-supported, resource-conscious. Six objectives P1-01…P1-06 (framework, hardware intelligence, Vietnamese document intelligence, llama.cpp runtime, security/sandbox, resource governance) with benchmark protocol and thresholds fixed before measuring — see [docs/architecture/phase-1/](docs/architecture/phase-1/README.md). First runnable slice delivered in `experiments/phase-1/workspace-slice/` (recognition/extraction/FTS5 Vietnamese search/hardware probe/jobs/redaction, stdlib-only, test-covered); Tauri/Electron, PDF/OCR, llama.cpp and Windows measurements remain open experiments, not claimed results.

Exit condition: Phase 1 exit gates evidenced, ADRs reconciled, owner authorizes next phase. Phase 1 completion does not authorize public distribution.

## Phase 2 — Private Alpha
Desktop workspace; guided project creation; context intelligence; hardware advisor and model recommendation; basic file tools; AI Context Bridge; permission center.

Exit condition: a useful end-to-end local workflow works without mandatory cloud AI.

## Phase 3 — Public Beta
Tool registry governance; additional document formats; spreadsheet analysis; optional engine manager; Windows Explorer integration; runtime adapter; security hardening; localization.

Exit condition: core workflows are stable and independently verifiable.

## Phase 4 — V1.0 Release Candidate
Regression, performance and security tests; installer verification; update lifecycle; documentation; SBOM and license notices; user acceptance testing.

Exit condition: all release criteria pass.

## Later
Mobile companions only if they preserve local-first/portability principles; hosted services only as optional, never required for core local work. Items explicitly excluded from initial implementation are listed in Part XV of the V1.1 specification.

Dates are intentionally not promised in Phase 0.
