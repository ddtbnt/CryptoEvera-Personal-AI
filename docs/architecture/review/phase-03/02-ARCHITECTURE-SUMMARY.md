# 02 — Architecture Summary (as proposed in Phase 0.2)

Source: [PHASE_02_FINAL_REPORT](../../PHASE_02_FINAL_REPORT.md), [ARCHITECTURE_BASELINE](../../ARCHITECTURE_BASELINE.md), [DOMAIN_BOUNDARIES](../../DOMAIN_BOUNDARIES.md) at `0319d813`. Everything below is **Proposed**; PRD CEPA-V1-SPEC-001 remains Windows-first pending signoff.

## Principles

Local-first, no mandatory account/cloud/model; workspace useful without AI; Recognize → Understand → Evaluate → Recommend → Confirm → Execute → Verify; deterministic compatibility (unknown never passes); explicit consent for install/download/export; replaceable adapters; modular monolith.

## Proposed structure

```mermaid
flowchart TB
  UI[Experience: shell, workspace, contextual actions, permission center]
  II[Interaction Intelligence: intent, discovery, recommendation]
  DOM[Domain services: Workspace, Document, Capability, Jobs, Context, Runtime, Environment]
  CP[Control plane: policy, audit, resource budgets, cancellation]
  AD[Adapters: filesystem, SQLite/FTS5, parsers/OCR, hardware, runtime, OS]
  UI --> II --> DOM --> CP --> AD
```

15 named domains (documents say "13" — finding F-05): Desktop Shell, Interaction Intelligence, Workspace, Document Intelligence, Capability Catalog, Capability Planning, Job Management, Context Intelligence, Context Package, AI/Model Runtime, Adaptive Environment Intelligence, Installation/Capability Management, Resource Governance, Security Control Plane, Infrastructure/OS Adapters.

## Key mechanisms proposed

- **Data:** user files/Markdown canonical on filesystem; SQLite metadata/state; FTS5 search; structured document + provenance internally, Markdown as exchange format.
- **Recognition:** extension hint → magic bytes → container structure → parser confirmation; uncertainty stated.
- **Environment Intelligence:** 6 layers (detect → normalize → compatibility → recommendation → installation planning → verification), per-field confidence, privacy-classified fields.
- **GPU/model:** six-level probe ladder (detected → driver → backend → runtime support → init → inference probe); memory formula weights + KV cache + overhead + buffers + margin vs available budget; 3 resource profiles.
- **Installation:** core + optional signed capability packages; app/runtime/model lifecycles independent; consent, atomic install, rollback.
- **Security:** least privilege, enumerated native capabilities, path containment, parser isolation, loopback+key local API, no LLM authorization, secret redaction before export.
- **Platforms:** Windows x64 official (proposed); macOS Apple Silicon + named Linux LTS limited; Windows ARM64/Linux ARM64 experimental; Intel Mac best-effort. Channels: MSIX/NSIS, DMG+notarization, AppImage/Flatpak, deb/rpm by demand.
- **Candidates (none Approved):** Tauri 2 vs Electron; LiteParse/RapidOCR/office_oxide pilots; Docling optional; MinerU/Jan/Qt legal-gated; llama.cpp adapter; MuPDF rejected (AGPL).

## What does not exist yet

No code, no benchmark, no corpus result, no signing pipeline, no sandbox profile, no threat model, no named Linux distro, no team/budget statement. Phase 0.2 is a research-and-design package; this review tests whether it is decision-ready. It is not — yet.
