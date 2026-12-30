# CryptoEvera Personal AI

**Your AI. Your Device. Your Data.**

**Understand · Verify · Protect**

[English](README.md) · [Tiếng Việt](README.vi.md)

A privacy-conscious, local-first personal AI workspace integrating proven open-source tools, Markdown project management and optional local AI.

> **Status: Phase 1 — architecture feasibility & measurement prototypes (CEPA-P01-MASTER-001).** Owner direction recorded 2026-12-30: **cross-platform by design (Windows/macOS/Linux), Windows-first implementation and validation, phased releases; independent, community-supported, resource-conscious.** First runnable slice: [`experiments/phase-1/workspace-slice/`](experiments/phase-1/workspace-slice/README.md) (stdlib-only prototype, not production). Phase 1 plan/evidence: [`docs/architecture/phase-1/`](docs/architecture/phase-1/README.md). This repository currently contains the charter, the [V1.1 master product, architecture & user experience specification](docs/product/PRD_V1.1.md) (CEPA-V1-SPEC-001, design baseline — pending review), architecture proposals, Phase 0.2 research/architecture/UX blueprint ([CEPA-MASTER-ARCH-001](docs/research/CEPA-MASTER-ARCH-001.md)) and cross-platform architecture research ([CEPA-P02-MASTER-002](docs/research/CEPA-P02-MASTER-002.md), proposed cross-platform-first change pending signoff; PRD remains Windows-first until accepted), governance, research registry and catalog schemas. It does **not** yet contain a desktop application, bundled third-party binaries or verified model recommendations.

## Why this project exists

Ordinary users should be able to organize projects, work with Markdown documents, discover practical desktop utilities and understand what AI their existing computer can realistically run — without surrendering ownership of their files or being forced into a cloud account.

The product must remain useful when local AI is unavailable. An 8 GB RAM computer is the baseline target for the core workspace, subject to supported operating-system requirements.

## Foundational principle

**Context-Aware, Intent-Driven Software Design:** software should understand the user's context, recognize intent, anticipate useful next actions and guide the simplest appropriate workflow.

Default interaction model:

`Recognize → Understand → Evaluate → Recommend → Confirm → Execute → Verify`

See [Software Design Philosophy](docs/design-principles/SOFTWARE_DESIGN_PHILOSOPHY.md).

## Start here

- [Project Charter](docs/vision/PROJECT_CHARTER.md)
- [V1.1 Master Specification (PRD)](docs/product/PRD_V1.1.md) — product, architecture, UX, acceptance criteria and phase boundaries; design baseline pending review
- [Documentation Index](docs/README.md)
- [Product Vision](docs/vision/PRODUCT_VISION.md)
- [Design Principles](docs/design-principles/DESIGN_PRINCIPLES.md)
- [System Architecture Proposal](docs/architecture/SYSTEM_ARCHITECTURE_PROPOSAL.md)
- [Phase 0.2 Cross-Platform Final Report](docs/architecture/PHASE_02_FINAL_REPORT.md) · [ADR-001–022 (Proposed)](docs/architecture/adr/README.md) · [Evidence Register](docs/architecture/research/OSS_RESEARCH_INDEX.md)
- [Phase 0.2 Architecture Overview](docs/architecture/ARCHITECTURE_OVERVIEW.md) · [OSS Deep Review](docs/research/OSS_ARCHITECTURE_DEEP_REVIEW.md) · [Requirement Traceability](docs/governance/REQUIREMENT_TRACEABILITY.md)
- [Roadmap](ROADMAP.md)
- [Phase 0 Recommendation](docs/community/PHASE_0_RECOMMENDATION.md)
- [OSS Evaluation Registry](research/OSS_EVALUATION_REGISTRY.md)
- [Contributing](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)

## Principles

- Local-first by default; external processing only with explicit consent.
- Markdown remains canonical, human-readable and portable.
- Reuse before rebuild; integrate before fork.
- No mandatory CryptoEvera account, website connection or hardware upgrade.
- Hardware and model advice must be evidence-based, never based on file size alone.
- Only tools marked **Approved** or **Integrated** in the registry may be presented as officially recommended. No candidate is approved yet.

## License

Project-authored code and documentation in this repository are licensed under the [Apache License 2.0](LICENSE), chosen for its permissive reuse terms, explicit patent grant and compatibility with community and commercial adoption. Third-party tools, models, datasets and assets retain their own licenses; see [License and Dependency Audit](research/LICENSE_AND_DEPENDENCY_AUDIT.md).

## Community

Ideas, architecture proposals, OSS recommendations, hardware benchmarks, security research, testing, documentation, accessibility, translations and code are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).
