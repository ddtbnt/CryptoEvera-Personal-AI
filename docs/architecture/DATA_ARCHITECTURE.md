# Data Architecture

**Status:** Proposed — Phase 0.2 design blueprint, pending review  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)
| Data | Canonical storage | Derived/rebuildable |
|---|---|---|
| Markdown, originals, processed docs, context packages, model assets | Filesystem (user-chosen) | — |
| Project metadata, settings, catalogs, audit | SQLite/local config | Exportable manifests |
| Search index, extracted text, embeddings, caches | — | Rebuildable; deletion never harms originals |
External edits detected by revision/hash; conflict-safe saves; no silent overwrite; classification Public/Internal/Sensitive/Secret guides sharing but is not guaranteed correct. Indexes/caches must rebuild from canonical files.

## CEPA-P02-MASTER-002 update (Proposed)
Cross-platform filesystem semantics (case, locking, symlinks/junctions, path length) are adapter concerns; canonical data remains portable files/Markdown so unsupported platforms never trap user data. Structured document + provenance per [document intelligence architecture](DOCUMENT_INTELLIGENCE_ARCHITECTURE.md).
