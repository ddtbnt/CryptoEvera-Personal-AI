# 08 — ADR Closure Table

Recommendations only — owner/expert decides. **Accept** = principle sound, implementable after listed condition · **Revise** = rewrite ADR with real options/evidence, then re-review · **Defer** = do not decide until named evidence/decision exists. No ADR is acceptable as written (F-01); every Revise/Defer ADR must be rewritten to: context, problem, options, scored evaluation, evidence links, security/resource/platform impact, consequences, reversal cost with reasoning, kill/reconsider conditions, owner + date.

| ADR | Topic | Recommendation | Reason / condition |
|---|---|---|---|
| 001 | Desktop framework | **Revise** | Benchmark protocol + pass/fail + kill criteria first ([06](06-PERFORMANCE-REVIEW.md)); include accessibility/IME/signing |
| 002 | Cross-platform-first core | **Defer** | Owner strategy decision vs Windows-first PRD (D1); default recommendation Windows V1, portable-ready core |
| 003 | OS adapters | **Revise** | Add semantic contract list + contract tests (F-10) |
| 004 | Storage | **Revise** | Resolve canonical contradiction with 014; migration/corruption/concurrency/backup/encryption |
| 005 | Search FTS5 | **Revise** (nearest Accept) | FTS5 default sound; measurable gate for Tantivy/LanceDB, Vietnamese corpus, index deletion |
| 006 | Layered recognition | **Revise** | Add archive limits, sandbox-only parser confirmation, unknown handling |
| 007 | Capability catalog/planning | **Revise** | Define "bounded" numerically; catalog trust; anti-creep rule |
| 008 | Single job model | **Revise** | State machine, idempotency, atomic output, native-child kill, crash recovery |
| 009 | Environment Intelligence | **Revise** | 6→3 functions; confidence scale/expiry; per-OS providers; privacy field list |
| 010 | GPU probe ladder | **Accept (principle)** | Strongest ADR; add probe isolation/timeout/OOM safety before implementing |
| 011 | Model compatibility formula | **Revise** | Fix RAM/VRAM/shared-memory model; numeric reserves; calibration error bound |
| 012 | Adaptive installation | **Defer** | Phase 1: manifest prototype with 1–2 packages only |
| 013 | Resource governance | **Revise** | Numeric caps per profile; real per-OS enforcement incl. macOS limits |
| 014 | Document representation | **Revise** | Schema/versioning/provenance trust; where canonical form lives |
| 015 | Document engines | **Defer** | Pilot on Vietnamese corpus + per-engine license/security first |
| 016 | Update/package integrity | **Defer** | Needs trust root/key ops/channel decision (F-07) |
| 017 | Frontend React/TS | **Revise** | Recategorise B; decide with 001; state core language/team skills |
| 018 | Markdown editor | **Defer** | Prototype CodeMirror 6; decide after large-doc + IME evidence |
| 019 | AI runtime adapter | **Revise** | Cut backend/asset matrix; drop Ollama V1; ISA/update/API lifecycle |
| 020 | Security boundary | **Revise — blocking** | Threat model + sandbox profile + IPC + unified privacy taxonomy before code |
| 021 | Packaging channels | **Defer** | After tier decision; 1 channel/OS; key custody + cert/CI cost owner |
| 022 | Context package | **Revise — blocking** (external AI) | Redaction/metadata/destination-binding/TOCTOU spec (F-08) |

**Totals: 1 Accept-in-principle · 15 Revise · 6 Defer.**
