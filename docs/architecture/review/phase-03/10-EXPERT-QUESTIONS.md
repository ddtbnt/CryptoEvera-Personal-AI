# 10 — Questions for the Independent Expert

Please answer with evidence or mark **UNKNOWN — REQUIRES VALIDATION**. Disagreement with this package is welcome; cite the finding/ADR number.

1. Is a modular monolith with parser/runtime sidecars right, or does isolation demand more processes? Where exactly?
2. Tauri 2 vs Electron for this product: what would make you choose each, and what benchmark result would change your mind?
3. Is Windows-first V1 with portable-ready core prudent, or does deferring macOS/Linux create a rewrite later? Which contracts prevent that?
4. Which OS semantic differences (filesystem, sandbox, permissions, GPU access) are most likely to break this design first?
5. Is the GPU six-level probe ladder sufficient? How should the inference probe be isolated so it cannot OOM/heat/drain?
6. How accurate can model memory estimation realistically be across partial offload and shared-memory iGPU? What error bound is honest?
7. Sandbox minimum profile per OS for parsers/capability packages — and what should happen where it cannot be enforced (AppImage, deb/rpm)?
8. Trust root design for app + capability packages + models: signing, rotation, revocation, anti-downgrade vs rollback — what is proportionate for a small team?
9. Context Package: what secret-detection false-negative rate is acceptable, and how would you test metadata/hidden-content leakage?
10. Structured document representation: schema, versioning, provenance trust, storage location — what would you simplify?
11. FTS5 vs Tantivy for Vietnamese text at 10k–100k documents: where is the measurable crossover?
12. Which of the 15 domains would you merge or delete first? Which abstraction is most likely to be regretted?
13. Resource governance on macOS without hard limits: what promises can honestly be made?
14. Update/rollback that cannot brick an install or resurrect a vulnerable version: minimum viable design?
15. What are the three most expensive future mistakes this architecture could make, and what cheap experiment today de-risks each?
