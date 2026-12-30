# Architecture Decision Records

**Status:** All Proposed — none Accepted. Phase 0.2 (CEPA-P02-MASTER-002) ADR-001–022 supersede the numbering sketch in PRD Part XIII for architecture review; PRD ADR topics map into these files (frontend→017, editor→018, storage/search→004/005, hardware→009/010, recognition→006, runtime→019, model compatibility→011, permissions→020, download/update→012/016/021, knowledge→004/005, context bridge→022, document engines→014/015, spreadsheet→015, Explorer/shell→003/021).

- [ADR-001: Tauri 2 vs Electron vs Avalonia/Qt/Wails/native](ADR-001-desktop-framework.md) — Proposed, category B
- [ADR-002: Cross-platform-first core vs Windows-first PRD](ADR-002-cross-platform-core.md) — Proposed, category A/B
- [ADR-003: OS adapter boundaries](ADR-003-os-adapters.md) — Proposed, category B
- [ADR-004: Filesystem-canonical + SQLite metadata](ADR-004-storage-architecture.md) — Proposed, category A/B
- [ADR-005: SQLite FTS5 default; Tantivy/LanceDB gated](ADR-005-search-engine.md) — Proposed, category B
- [ADR-006: Layered recognition](ADR-006-file-recognition.md) — Proposed, category A/B
- [ADR-007: Simple catalog + bounded planning vs registry/workflow engine](ADR-007-capability-architecture.md) — Proposed, category A/B
- [ADR-008: Single job model](ADR-008-job-management.md) — Proposed, category A/B
- [ADR-009: Six-layer Adaptive Environment Intelligence](ADR-009-environment-intelligence.md) — Proposed, category A/B
- [ADR-010: Six-level GPU verification ladder](ADR-010-gpu-compatibility.md) — Proposed, category A/B
- [ADR-011: Deterministic resource formula](ADR-011-model-compatibility.md) — Proposed, category A/B
- [ADR-012: Core + optional capability packages](ADR-012-adaptive-installation.md) — Proposed, category B
- [ADR-013: Profiles + dynamic resource manager](ADR-013-resource-governance.md) — Proposed, category A/B
- [ADR-014: Structured document + provenance; Markdown exchange](ADR-014-document-representation.md) — Proposed, category A/B
- [ADR-015: Tiered parser/OCR engines](ADR-015-document-engines.md) — Proposed, category B
- [ADR-016: Signing, hashes, SBOM, atomic update/rollback](ADR-016-update-package-integrity.md) — Proposed, category B
- [ADR-017: React/TypeScript baseline](ADR-017-frontend-architecture.md) — Proposed, category C
- [ADR-018: CodeMirror 6 vs Milkdown](ADR-018-markdown-editor.md) — Proposed, category C
- [ADR-019: Runtime adapter; llama.cpp first candidate](ADR-019-ai-runtime.md) — Proposed, category B
- [ADR-020: Security control plane + privacy field classification](ADR-020-security-boundary.md) — Proposed, category A/B
- [ADR-021: Per-OS packaging channels](ADR-021-packaging-channels.md) — Proposed, category B
- [ADR-022: Provider-neutral context package](ADR-022-context-package.md) — Proposed, category A/B

Each ADR: context, problem, options, evaluation, evidence, security/resource/platform impact, reversal cost, proposed decision, consequences, reconsideration conditions.
