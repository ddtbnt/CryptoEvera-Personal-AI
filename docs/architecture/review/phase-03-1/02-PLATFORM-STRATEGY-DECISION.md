# CEPA-P031-MASTER-001 — Phase 0.3.1

Status: verification & owner-decision preparation. **No architecture approval. No Phase 1 authorization.** Baseline reviewed `0319d813`; current head at verification `4b1e7cfd` (Phase 0.3 package only added). Date 2026-12-30.

# 02 Platform Strategy

Separate **A Architecture portability** (shared core/contracts, native adapters) from **B Official V1 release commitment** (support/signing/patch obligations).

|Option|Dev cost|Maintenance|Rework risk|Testing/release|Coverage|Reversibility|
|---|---|---|---|---|---|---|
|A Cross-platform architecture, staged releases|Medium|Medium|Low|Progressive per-OS gates|Long-term full|High|
|B Cross-platform V1 release Win+macOS+Linux|High|High|Low|All signing/notarization/device labs day one|Immediate full|Medium|
|C Windows-only architecture+release|Low now|Low now, high later|High|Simplest|Windows only|Low; conflicts long-term direction|

Recommendation (owner decides): **Option A** — architecture target Win/macOS/Linux from inception; development validation all three progressively (CI compile + smoke), official release only tiers passing gates. Suggested initial official: Windows x64 + macOS Apple Silicon, Linux x86_64 one named LTS best-effort→official after packaging evidence; defer Win ARM64/Intel Mac/Linux ARM64. PRD Windows-first wording must be amended by owner if A/B chosen — not silently.
