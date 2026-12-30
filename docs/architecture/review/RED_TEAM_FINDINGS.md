# Red-Team Findings

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

| # | Attack/failure | Severity | Mitigation in design | Residual |
|---|---|---|---|---|
| RT-1 | Spoofed/polyglot file reaches parser | High | Layered recognition, parser isolation | Parser 0-days remain |
| RT-2 | Malicious capability/model package | High | Signed manifest, hash, consent, health check | Signing-key compromise process needed |
| RT-3 | Prompt injection in documents | High | Untrusted-content rule, no LLM authorization | UX must never imply AI verified safety |
| RT-4 | Local runtime API exposed | High | Loopback + auth, tools off | Other local processes threat model |
| RT-5 | False GPU/model compatibility | Medium | Probe ladder, unknown state | Driver variance |
| RT-6 | Resource exhaustion by batch/OCR | Medium | Budgets, backpressure, cancellation | Measurement pending |
| RT-7 | License contamination via weights/engines | High | Hard disqualifiers, per-artifact records | Legal reads pending |
| RT-8 | Update/rollback bricks install | High | Atomic install, retained prior version | Operations unproven |
| RT-9 | Hardware inventory privacy leak | Medium | Purpose-bound, local, classified fields | Diagnostics export review |
| RT-10 | Over-engineering / platform breadth | Medium | Tiers, gated capabilities, ADR reversal costs | Owner signoff discipline |
