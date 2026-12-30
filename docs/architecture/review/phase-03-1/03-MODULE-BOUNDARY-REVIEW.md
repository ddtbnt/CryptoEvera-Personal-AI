# CEPA-P031-MASTER-001 — Phase 0.3.1

Status: verification & owner-decision preparation. **No architecture approval. No Phase 1 authorization.** Baseline reviewed `0319d813`; current head at verification `4b1e7cfd` (Phase 0.3 package only added). Date 2026-12-30.

# 03 Module Boundary Review

7-module hypothesis tested: preserves requirements if Security is enforcing library (not advisory), Environment detection/evaluation/installation keep separate authorization, Context Export separate from retrieval, Jobs owns child-process kill/recovery. Risks: Workspace&Documents too large (search index leakage, parser isolation inside), Capability&Packages mixes planning with privileged install — split internal sub-boundaries with separate interfaces. Desktop Shell=presentation, Interaction Intelligence=UI feature over deterministic services: confirmed. Search/File Recognition remain named subcomponents with own tests, not vanished.
