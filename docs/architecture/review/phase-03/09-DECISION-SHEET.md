# 09 — Decision Sheet (signable)

Owner: Thọ · Expert reviewer: ____________ · Date: ____________  
Mark one box per decision. Unsigned decisions default to the **bold** recommendation.

**D1. Platform strategy** — ☐ **Windows x64 official V1, portable-ready core (PRD unchanged)** · ☐ Cross-platform-first capped (Win x64 + macOS Apple Silicon + one named Linux LTS) and amend PRD · ☐ Full Phase 0.2 matrix (accept cost/support burden)

**D2. Support tiers & channels** — ☐ **1 channel/OS; defer Win ARM64/Intel Mac/Linux ARM64; no tier published before test evidence** · ☐ Other: ____________

**D3. Simplification** — ☐ **Adopt 7-module target + cuts in [07](07-SIMPLIFICATION.md)** · ☐ Keep 15 domains · ☐ Partial: ____________

**D4. ADR closure** — ☐ **Adopt recommendations in [08](08-ADR-CLOSURE.md) (1/15/6); no ADR Accepted as written** · ☐ Exceptions: ____________

**D5. Security gates** — ☐ **ADR-020/022 blocking: threat model, sandbox profile, trust root, context-package spec before related code** · ☐ Accept risk: ____________

**D6. Phase 1 scope** — ☐ **Measurement prototype only** (framework slice, detection accuracy, Vietnamese corpus, memory calibration) under [11 Gates](11-PHASE-1-GATES.md) · ☐ Broader: ____________

**D7. Ownership & budget** — Signing/notarization owner: ____________ · CI/device-lab budget: ____________ · Team size/skills (Rust? TS?): ____________

**D8. Legal reads commissioned** — ☐ MinerU · ☐ Jan · ☐ Qt · ☐ OCR/model weights · ☐ Filee upstream advisory

Signatures: Owner ____________ · Expert ____________

Effect of signing: Phase 0.3 closes; Revise ADRs are rewritten; Phase 1 entry gate ([11](11-PHASE-1-GATES.md)) starts. Architecture approval for production remains a separate, later decision after Phase 1 exit evidence.
