# CEPA-MASTER-ARCH-001 — Architecture Research, OSS Synthesis & Phase 0.2 UX Blueprint

**Document ID:** CEPA-MASTER-ARCH-001  
**Target Specification:** CEPA-V1-SPEC-001 — Product Requirements V1.1  
**Target Phase:** PHASE 0.2 — UX & Technical Design Blueprint  
**Platform:** Windows-first Desktop  
**Product Strategy:** Local-first, Context-aware, Intent-driven  
**Execution Mode:** Deep Repository Audit → OSS Research → Architecture Synthesis → UX Blueprint  
**Status:** Mandatory Engineering Research & Design Task  
**Received from project owner:** 2026-12-30

> Source-task record for Phase 0.2. The deliverables produced from this task live in `docs/research/`, `docs/architecture/`, `docs/design/` and `docs/governance/` and are indexed in [Documentation Index](../README.md). Where this record summarizes owner directives, the [V1.1 Master Specification](../product/PRD_V1.1.md) remains the product baseline pending review.

## Mission
Design the long-term technical and UX foundation: intuitive for ordinary users, reliable maintainable desktop, local-first workspace independent of AI, accurate document recognition/processing, evidence-based hardware/model recommendations, context-aware productivity, safe OSS integration, strong privacy/permission boundaries, high-quality AI context interoperability, expansion without unnecessary rewrites. Maximize useful outcomes, reliability, trust and coherence — not features.

Fundamental principle: **Context-Aware, Intent-Driven Software Design** — `Recognize → Understand → Evaluate → Recommend → Confirm → Execute → Verify`, supported by deterministic logic and explicit contracts, never a single AI prompt or UI-only feature.

## Non-negotiable constraints
Windows-first; existing hardware; no mandatory upgrade/cloud/account/external provider/local model; value without AI (projects, files, Markdown, recognition, processing, search, metadata, context packages, export, conversion, activity); priorities: useful on existing computers, simple predictable UX, privacy/local control, accuracy/verifiability, reliability, low resources, low install/maintenance complexity, extensibility, maintainability. Modular monolith first, clear domains, explicit interfaces, local-first ownership, no premature microservices/Kubernetes/cloud DB/proprietary lock-in/unrestricted plugins/hidden network/silent install or modification/whole-disk scan.

## Required work
1. **Repository audit first** — inspect README, charter, PRD, architecture, ADRs, UX, governance, OSS registry, schemas, implementation, tests/CI, packaging; classify decisions Approved/Proposed/Under Review/Experimental/Deprecated/Unknown; produce `REPOSITORY_BASELINE_AUDIT.md` and requirement traceability `Requirement → Component → Screen → Interaction → Acceptance Test`. Do not silently approve proposals or weaken approved requirements.
2. **OSS reverse engineering** — Jade, Filee (both supplied forks, provenance checked), Docling, MinerU, MarkItDown, llama.cpp, Jan, Tauri capabilities; additional projects only for identified capability. Record URL, branch/release, commit, date, license + dependency licenses, source files, findings, weaknesses, risks, integration requirements, recommendation; distinguish verified/stated/tested/benchmarked/assumed/unverified. No star-count decisions, no invented benchmarks. Produce deep review, capability matrix, license/security review.
3. **Architecture synthesis** — one coherent architecture, not concatenated repos: Experience, Interaction Intelligence, Domain Services (Workspace, Recognition, Document Intelligence, Capability Registry/Planning, Jobs, Search/Knowledge, Context Package, Hardware, Model/Runtime, Privacy/Permissions), Control Plane, Adapters. Capability graph generalized from conversion routing; one job model with cancellation/retry/timeout/verification; canonical structured document with provenance (Markdown is exchange, not only representation); filesystem-canonical data with rebuildable indexes; search without model, embeddings optional; deterministic hardware/model compatibility `Model × Quantization × Runtime × Backend × Driver × CPU × GPU × RAM × VRAM × Context × Workload`; provider-neutral context packages with privacy review; security from the beginning.
4. **Technology selection without lock-in** — Tauri/Electron/native, React/TypeScript/CodeMirror, SQLite/FTS5/Tantivy, tiered document engines, runtime adapter; every choice with options, criteria, evidence, trade-offs, security, maintenance, reversal cost, confidence, reconsideration conditions; ADRs for high-impact choices.
5. **UX derived from architecture** — 20 journeys (first launch → offline), screen specs with all states, contextual actions only when relevant/supported/available/permitted, no false intelligence.
6. **Validation scenarios** — large folder import, scanned PDF/OCR, Excel (no macros), local AI request, external-AI context, multi-engine conversion, missing/failed dependency; quality attributes evaluated without claiming future-proof.
7. **Deliverables (Part IX)** — research (5), architecture (11), design (9), governance (3) documents listed in the documentation index; update/cross-link instead of duplicating.
8. **Stability/change control** — Category A stable contracts, B ADR/evidence decisions, C reversible choices; ADR contents; fitness checks; change impact analysis.
9. **Execution order** — audit → OSS review → capability analysis → synthesis → scenario validation → ADRs → UX blueprint → traceability/risk → final review.
10. **Strict rules** — no desktop implementation, production-code change, new runtime dependency, bundled binary, unapproved OSS candidate, copied architecture, popularity-based selection, Markdown-only document model, mandatory AI/cloud, feature without permission/failure states, unnecessary abstraction, hidden assumptions, unperformed test/benchmark/security claims, or overwrite without review. Conflicts with approved decisions stop and are documented first.

## Definition of done
Repository audited; reference projects technically reviewed with strengths/weaknesses; license/dependency risks identified; coherent architecture with explicit domains, data ownership, capability planning, provenance-aware document intelligence, job orchestration, deterministic hardware/model assessment, security boundaries; complete journeys and UI/failure states; high-impact ADRs prepared; traceability complete; risks/open decisions documented; Phase 0.2 acceptance testable — understandable without undocumented assumptions.

**Understand · Verify · Protect**
