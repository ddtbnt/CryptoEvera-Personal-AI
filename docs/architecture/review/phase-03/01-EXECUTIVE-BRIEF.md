# 01 — Executive Brief

**Reviewed:** Phase 0.2 cross-platform architecture at `0319d813` (158 files, ADR-001–022 all Proposed, PRD CEPA-V1-SPEC-001 still Windows-first).  
**Reviewers:** AI-assisted principal / cross-platform / security / performance / simplification passes. This is preparation for independent review, **not** approval.

## Verdict

**Do not approve the architecture as written. Do approve opening a narrow Phase 1 prototype** once the owner decisions below are signed. The product principles are sound; the decision records and enforcement mechanisms are not yet real.

## Numbers

- ADR closure: **1 Accept-in-principle** (ADR-010 GPU probe ladder), **15 Revise**, **6 Defer**, **0 Accept as written**.
- Findings: **2 Critical, 7 High, 5 Medium** (see [03](03-CRITICAL-FINDINGS.md)).
- Scope as proposed: 15 named domains (labelled "13"), 6 platform tiers, ≥5 packaging channels, 3 independent lifecycles (app/runtime/model), 7 GPU backends — for a team whose size/budget is nowhere stated.
- Measured evidence behind the architecture: **zero benchmarks, zero prototypes, zero corpus results.** Every performance/compatibility claim is a design intention.

## The 5 decisions that matter

1. **Platform strategy (owner, blocking).** PRD says Windows-first; Phase 0.2 assumes cross-platform-first. Recommendation: **Windows x64 official for V1, portable-ready core**; if cross-platform is signed, cap at Windows x64 + macOS Apple Silicon + one named Linux LTS. Defer Windows ARM64, Intel Mac, Linux ARM64.
2. **Desktop framework (evidence, not preference).** Tauri 2 is pre-labelled "leading candidate" before any benchmark — anchoring. Decide only after the identical vertical-slice benchmark in [06](06-PERFORMANCE-REVIEW.md) with pass/fail thresholds fixed *before* measuring.
3. **Security enforcement (blocking for code).** "Parser isolation", "signed packages", "secret detection" are slogans until threat model, per-OS sandbox profile (fail-closed), trust root/key custody and context-package redaction spec exist (ADR-020/022 Revise-blocking).
4. **Simplification.** Cut 15 domains → **7 modules**, 1 packaging channel per OS, 1 AI runtime (llama.cpp; drop Ollama companion in V1), backends CPU+Vulkan/Metal only, no general package manager yet. See [07](07-SIMPLIFICATION.md).
5. **ADR quality bar.** All 22 ADRs are 17-line templates with circular references. No ADR may be Accepted until rewritten with real options, evidence, consequences and reversal cost.

## What is genuinely good (keep)

Local-first + useful-without-AI as invariant; unknown ≠ compatible; GPU six-level probe ladder; layered file recognition (never extension alone); filesystem-canonical user data; single job model, no workflow engine; hard license disqualifiers (MuPDF AGPL rejected); honest Proposed status everywhere.

## Recommended Phase 0.3 outcome

Owner signs [09 Decision Sheet](09-DECISION-SHEET.md) → ADRs marked Revise are rewritten → Phase 1 opens as **measurement prototype** (framework slice, detection accuracy, Vietnamese parser/OCR/FTS5 corpus, runtime memory calibration) under [11 Gates](11-PHASE-1-GATES.md). No support tier is published, no visual UI, no production code until Phase 1 exit evidence exists.
