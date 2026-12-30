# CEPA-P031-MASTER-001 — Phase 0.3.1

Status: verification & owner-decision preparation. **No architecture approval. No Phase 1 authorization.** Baseline reviewed `0319d813`; current head at verification `4b1e7cfd` (Phase 0.3 package only added). Date 2026-12-30.

# 04 Recommended Module Structure

1 Workspace & Documents (projects, recognition, structured doc, FTS index rebuildable) 2 Jobs (state machine, cancel/kill, atomic output, recovery) 3 Capability Catalog & Planning (bounded, deterministic) 4 Package Lifecycle (signed optional engines, separate privilege) 5 Environment & Runtime (detect/evaluate/verify; runtime adapter; resource policy) 6 Context Export (selection/redaction/manifest) 7 Security/Privacy Policy + Audit (cross-cutting enforcement) 8 Platform Adapters (OS semantics contract-tested). Presentation shell separate. 8 modules, not 7: install privilege boundary justified. Each: owned data, public interface, failure/security boundary, independent tests; no circular deps; sidecars only parsers/runtime.
