# Baseline Gap Analysis (0.2.1)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

| Gap | Impact | Closed by (this package) | Still open |
|---|---|---|---|
| No cross-platform position | Architecture could hard-code Windows assumptions | Support matrix, adapter architecture, ADR-002/003 | Owner signoff; PRD amendment if accepted |
| Hardware detection unspecified per platform | False compatibility claims | Hardware intelligence research, field table, ADR-009 | Phase 1 detection prototype + accuracy tests |
| GPU backend = vendor name risk | Wrong model recommendations | 6-level verification ladder, ADR-010 | Runtime probe implementation |
| Model sizing by parameter count | OOM on 8 GB baseline | Resource formula + uncertainty, ADR-011 | Measured KV/runtime overhead per runtime |
| No installation/capability lifecycle | Unsafe downloads, no rollback | Adaptive installation analysis/architecture, ADR-012/016 | Signing keys, update channel operation |
| No resource governance | Workspace degraded by optional AI | Profiles, budgets, ADR-013 | Measured budgets on reference hardware |
| File recognition = extension risk | Spoofed/polyglot files mishandled | Layered recognition design, ADR-006 | Parser-confirmation test corpus |
| Search choice unexamined cross-platform | Lock-in or duplicate indexes | FTS5 default, Tantivy/LanceDB gated, ADR-005 | Vietnamese tokenizer/OCR quality tests |
| License traps (AGPL/MPL/custom) | Distribution blocked late | License review + hard disqualifiers | Legal reads: MinerU, Jan, OCRia weights, Qt |
| No failure/performance validation design | Untestable quality claims | 25 scenarios, failure modes, budgets | Execution in Phase 1+ |
| UX ahead of architecture | Screens promising unsafe capability | UX gated behind architecture approval | Owner/expert architecture signoff |
