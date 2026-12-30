# Phase 0.2 Final Report — CEPA-P02-MASTER-002

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

## 19.1 Executive summary
Repository audited at `193ebf6`; OSS evidence register extended (LiteParse, OCRmyPDF, RapidOCR, MuPDF, office_oxide, mimetype, LanceDB, FTS5, Tantivy, frameworks, hardware libs, packaging); cross-platform architecture synthesized as 13 domains in a modular monolith; 25 scenarios/failure/performance validation designed; ADR-001–022 prepared Proposed; UX blueprint gated behind architecture approval. No implementation, dependency, binary or benchmark claim.
## 19.2 Repository reality
Documentation and validation only; 0 candidates Approved; no desktop/hardware/runtime/packaging implementation. PRD remains Windows-first pending signoff on the proposed cross-platform-first change.
## 19.3 OSS findings
Pilot: LiteParse (Tesseract mode), RapidOCR, office_oxide, mimetype signatures, SQLite FTS5, llama.cpp adapter. Optional/gated: Docling, LanceDB, Tantivy, Ollama. Legal-gated: MinerU, Jan, Qt, OCRia weights, model licenses. Sidecar: OCRmyPDF. Reject: MuPDF embedding (AGPL), filetype. Reference: Jade, Filee, GlintIndex. Blocked: UniversalSearch.
## 19.4 Cross-platform architecture
Shared core, capability-flag OS adapters, support tiers by evidence (Windows official proposed; macOS Apple Silicon + named Linux limited; ARM64/Intel Mac experimental/best-effort).
## 19.5 Hardware & environment intelligence
Six layers; per-field confidence/privacy; GPU six-level probe ladder; unknown never passes.
## 19.6 Adaptive installation
Core + optional signed capability packages; app/runtime/model lifecycles independent; consent, atomic install, rollback.
## 19.7 Resource governance
Three logical profiles; measurable budgets; shed optional work under pressure; workspace integrity first.
## 19.8 Recommended architecture
13 domains, capability catalog + bounded planning, single job model, structured document + provenance, layered recognition, security control plane. Diagrams in architecture documents.
## 19.9 Technology recommendations
See [recommendations](research/TECHNOLOGY_RECOMMENDATIONS.md); all Proposed, evidence-gated.
## 19.10 Critical risks
Framework lock-in, AGPL/custom-license contamination, false compatibility, signing/update operations, platform-matrix breadth for a small team, Vietnamese corpus quality, package hosting.
## 19.11 ADR status
ADR-001–022: all Proposed; 0 Accepted, 0 Rejected; open questions listed.
## 19.12 Expert review readiness
Ready for independent review: evidence register, baseline, ADRs, validation designs, red-team findings. Not ready for implementation.
## 19.13 Next steps
1. Owner signoff: cross-platform-first + support tiers (+ PRD amendment if accepted). 2. Independent expert review disposition. 3. Phase 1 prototypes: framework benchmark, detection accuracy, parser/OCR Vietnamese corpus, runtime memory calibration. 4. Legal reads. 5. Signing/packaging operations plan.
## Quality gates (honest status)
Gate 1 baseline: pass (documentation). Gate 2 OSS research: pass for listed candidates, identity gaps recorded. Gate 3 cross-platform/hardware: design pass, evidence pending. Gate 4 capability matrix: pass with hard disqualifiers. Gate 5 synthesis: proposed, pending review. Gate 6 validation: designed, not executed. Gate 7 ADR baseline: prepared Proposed. Gate 8 expert readiness: ready. Gate 9 UX blueprint: contracts only, gated. **Phase 0.2 is not signed off.**
