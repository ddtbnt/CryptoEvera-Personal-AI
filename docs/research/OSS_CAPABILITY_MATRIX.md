# OSS Capability Matrix

**Status:** Proposed mapping — nothing Approved  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

| Capability | Strongest reference | CryptoEvera position | Evidence gap |
|---|---|---|---|
| Markdown workspace, vault containment | Jade | Filesystem canonical, SQLite metadata, atomic revision-checked saves | Large-vault benchmark, concurrent-writer behavior |
| Contextual actions, conversion graph, job queue | Filee (upstream TBD) | Generalized Capability Graph, max-hop planner, per-file isolation | Upstream KnifeLemon audit |
| Structured parsing + provenance | Docling | Canonical structured document, page/bbox/charspan | Windows slim-bundle footprint measured |
| Complex layout/OCR tier | MinerU | Optional engine, legal review first | Model license terms, resource measurement |
| Lightweight Markdown extraction | MarkItDown | Light tier, no provenance claims | Windows support statement |
| Local inference | llama.cpp via adapter | Pin commit/asset/digest, loopback + API key, agent tools off | Hardware matrix benchmarks |
| Model lifecycle/distribution | Jan (reference) | Independent advisor/manager | License legal read |
| Desktop shell/security | Tauri vs Electron vs native | ADR-001 benchmark on 8 GB Windows | Installer/footprint/accessibility measurements |
| Lexical search | SQLite FTS5 default; Tantivy alternative | Search without model; embeddings optional | Reference-corpus latency |
| Spreadsheet analytics | DuckDB candidate | Profile without macros, preserve originals | Formula/cached-value fidelity tests |
