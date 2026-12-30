# Documentation Index

## Authoritative design baseline

- [V1.1 Master Product, Architecture & User Experience Specification](product/PRD_V1.1.md) — CEPA-V1-SPEC-001, version 1.1.0, **design baseline pending review**. This is the single master specification for product scope, experience areas, hardware/model journey, project and knowledge intelligence, AI Context Bridge, file tools, architecture, privacy/security, prototype acceptance criteria, non-functional requirements, required ADRs, development phases and product boundaries. Detailed documents below supplement it; they do not create competing versions of the same principle. Where a summary and the specification differ, the specification governs once accepted, and the summary should be corrected.

## Vision and principles

- [Project Charter](vision/PROJECT_CHARTER.md)
- [Product Vision](vision/PRODUCT_VISION.md)
- [Software Design Philosophy](design-principles/SOFTWARE_DESIGN_PHILOSOPHY.md) — Context-Aware, Intent-Driven Software Design
- [Design Principles](design-principles/DESIGN_PRINCIPLES.md)

## Architecture and decisions

- [System Architecture Proposal](architecture/SYSTEM_ARCHITECTURE_PROPOSAL.md) — Phase 0 boundary summary; detailed architecture in Part IX of the V1.1 specification
- [Architecture Decision Records](architecture/adr/README.md) — required ADR-001 to ADR-015 are listed in Part XIII of the V1.1 specification; none is accepted yet
- [Technology Decisions](../research/TECHNOLOGY_DECISIONS.md)

## Security, privacy and hardware

- [Security and Privacy Principles](security/SECURITY_AND_PRIVACY_PRINCIPLES.md)
- [Hardware Compatibility Strategy](hardware/HARDWARE_COMPATIBILITY_STRATEGY.md)
- [Security Policy](../SECURITY.md)

## Research and catalog

- [OSS Evaluation Registry](../research/OSS_EVALUATION_REGISTRY.md) — no candidate is Approved yet
- [OSS Landscape 2025–2026](../research/OSS_LANDSCAPE_2025_2026.md)
- [License and Dependency Audit](../research/LICENSE_AND_DEPENDENCY_AUDIT.md)
- [Security Review](../research/SECURITY_REVIEW.md)
- [Hardware Compatibility Research](../research/HARDWARE_COMPATIBILITY.md)
- [Catalog](../catalog/README.md)

## Governance and community

- [Repository Governance](community/REPOSITORY_GOVERNANCE.md)
- [Contribution Guidelines](community/CONTRIBUTION_GUIDELINES.md)
- [Phase 0 Recommendation](community/PHASE_0_RECOMMENDATION.md)
- [Roadmap](../ROADMAP.md)
- [Changelog](../CHANGELOG.md)
- [Governance](../GOVERNANCE.md)
- [Contributing](../CONTRIBUTING.md)
- [Code of Conduct](../CODE_OF_CONDUCT.md)
- [Support](../SUPPORT.md)

## Phase 0.2 — UX & Technical Design Blueprint (pending review)

- [CEPA-MASTER-ARCH-001 source task](research/CEPA-MASTER-ARCH-001.md)
- Research: [Baseline Audit](research/REPOSITORY_BASELINE_AUDIT.md) · [OSS Deep Review](research/OSS_ARCHITECTURE_DEEP_REVIEW.md) · [Capability Matrix](research/OSS_CAPABILITY_MATRIX.md) · [License & Security Review](research/OSS_LICENSE_SECURITY_REVIEW.md) · [Technology Evaluation](research/TECHNOLOGY_EVALUATION.md)
- Architecture: [Vision](architecture/ARCHITECTURE_VISION.md) · [Overview](architecture/ARCHITECTURE_OVERVIEW.md) · [Decision Map](architecture/ARCHITECTURE_DECISION_MAP.md) · [Domain Boundaries](architecture/DOMAIN_BOUNDARIES.md) · [Module Dependency Map](architecture/MODULE_DEPENDENCY_MAP.md) · [Data](architecture/DATA_ARCHITECTURE.md) · [Capability Model](architecture/CAPABILITY_MODEL.md) · [Job Orchestration](architecture/JOB_ORCHESTRATION.md) · [Document Intelligence](architecture/DOCUMENT_INTELLIGENCE.md) · [Security](architecture/SECURITY_ARCHITECTURE.md) · [Risk Register](architecture/ARCHITECTURE_RISK_REGISTER.md)
- Design: [Information Architecture](design/INFORMATION_ARCHITECTURE.md) · [Screen Map](design/SCREEN_MAP.md) · [User Journeys](design/USER_JOURNEYS.md) · [Screen Specifications](design/SCREEN_SPECIFICATIONS.md) · [Interaction](design/INTERACTION_SPECIFICATION.md) · [UI States](design/UI_STATE_MATRIX.md) · [Permissions](design/PERMISSION_CONFIRMATION_MATRIX.md) · [Design System](design/DESIGN_SYSTEM.md) · [Figma Handoff](design/FIGMA_HANDOFF.md)
- Governance: [Traceability](governance/REQUIREMENT_TRACEABILITY.md) · [Phase 0.2 Acceptance](governance/PHASE_02_ACCEPTANCE.md) · [Signoff (pending)](governance/PHASE_02_SIGNOFF.md)

## Phase 0.2 — Cross-Platform Architecture Research (CEPA-P02-MASTER-002, pending signoff)

- [Source task + provenance](research/CEPA-P02-MASTER-002.md) · [Final report + quality gates](architecture/PHASE_02_FINAL_REPORT.md) · [Architecture baseline](architecture/ARCHITECTURE_BASELINE.md) · [Open questions](architecture/ARCHITECTURE_OPEN_QUESTIONS.md)
- Research: [Repository audit](architecture/research/REPOSITORY_AUDIT.md) · [Evidence register](architecture/research/OSS_RESEARCH_INDEX.md) · [OSS deep analysis](architecture/research/OSS_DEEP_ANALYSIS.md) · [License review](architecture/research/OSS_LICENSE_REVIEW.md) · [Support matrix](architecture/research/PLATFORM_SUPPORT_MATRIX.md) · [Technology recommendations](architecture/research/TECHNOLOGY_RECOMMENDATIONS.md)
- Architecture: [Principles](architecture/ARCHITECTURE_PRINCIPLES.md) · [Capability](architecture/CAPABILITY_ARCHITECTURE.md) · [Document intelligence](architecture/DOCUMENT_INTELLIGENCE_ARCHITECTURE.md) · [Environment intelligence](architecture/ENVIRONMENT_INTELLIGENCE_ARCHITECTURE.md) · [Adaptive installation](architecture/ADAPTIVE_INSTALLATION_ARCHITECTURE.md) · [Resource governance](architecture/RESOURCE_GOVERNANCE_ARCHITECTURE.md) · [Cross-platform adapters](architecture/CROSS_PLATFORM_ADAPTER_ARCHITECTURE.md) · [AI runtime](architecture/AI_RUNTIME_ARCHITECTURE.md)
- Validation/review/UX: [Scenarios](architecture/validation/ARCHITECTURE_SCENARIO_ANALYSIS.md) · [Failure modes](architecture/validation/FAILURE_MODE_ANALYSIS.md) · [Resource budget](architecture/validation/RESOURCE_BUDGET.md) · [Critical review](architecture/review/ARCHITECTURE_CRITICAL_REVIEW.md) · [Red team](architecture/review/RED_TEAM_FINDINGS.md) · [UX blueprint (gated)](architecture/UX_TECHNICAL_BLUEPRINT.md)
- Decisions: [ADR-001–022, all Proposed](architecture/adr/README.md)

## Phase 0.3 — Independent Architecture Review (package prepared, awaiting owner/expert decision)

- [Phase 0.3 review package](architecture/review/phase-03/README.md) — executive brief, critical findings F-01…F-14, cross-platform/security/performance reviews, simplification (15 domains → 7 modules), ADR closure recommendations (1 Accept-in-principle / 15 Revise / 6 Defer), signable decision sheet, expert questions, Phase 1 gates, verbatim expert prompt. Nothing approved; owner/expert decides.

## Status

Phase 0 — Foundation & Design. No desktop application, bundled third-party binaries or verified model recommendations exist yet. Phase 1 begins only after the V1.1 design baseline is reviewed and accepted.
