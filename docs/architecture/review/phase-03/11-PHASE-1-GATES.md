# 11 — Phase 1 Gates (Prototype Evaluation)

Phase 1 is **measurement**, not product build. No visual UI finalisation, no support-tier publication, no production code path until exit.

## Entry gate (all required)

- [ ] [09 Decision Sheet](09-DECISION-SHEET.md) signed (D1–D7 minimum).
- [ ] Revise ADRs rewritten to template; ADR-020/022 specs drafted (threat model, sandbox profile, context-package).
- [ ] Benchmark protocol with thresholds fixed *before* measuring ([06](06-PERFORMANCE-REVIEW.md)); reference hardware + corpus versioned.
- [ ] Signing/CI/device ownership and budget named.
- [ ] Security test suite list adopted ([05](05-SECURITY-PRIVACY-REVIEW.md)).

Missing any item → Phase 1 defaults to Windows-only measurement slice.

## Prototype work packages

P1 Framework vertical slice (Tauri vs Electron, identical) · P2 Hardware detection accuracy vs ground truth · P3 Vietnamese parser/OCR/FTS5 corpus (LiteParse/RapidOCR/office_oxide pilots) · P4 Runtime memory calibration (llama.cpp, CPU/Vulkan/Metal) · P5 Sandbox + job crash/cancel proof · P6 Context-package redaction corpus.

## Exit gate (evidence, not documents)

- [ ] Benchmark report p50/p95 vs pre-set thresholds; ADR-001/017/018 decided from it.
- [ ] Detection matrix: false "Compatible" = 0; memory prediction within signed error bound.
- [ ] Corpus results published in repo (accuracy, footprint, failure modes) for ADR-005/015.
- [ ] Contract tests 100% on committed tiers: path/case/symlink/lock/watcher/atomic rename/trash/permissions/offline/update+rollback/uninstall-keeps-data; non-admin clean-VM install; signature/notarization verified.
- [ ] Security suite passing; sandbox fail-closed demonstrated; update tamper/downgrade rejected.
- [ ] Resource-pressure test on 8 GB passed with announced shedding, zero data loss on kill/crash.
- [ ] ADR-001…022 re-dispositioned with evidence; owner signs architecture approval — or scope is cut further.

Failing exit = iterate prototype or cut scope; it never silently becomes production.
