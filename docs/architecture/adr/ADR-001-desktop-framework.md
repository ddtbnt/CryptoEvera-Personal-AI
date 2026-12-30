# ADR-001: Tauri 2 vs Electron vs Avalonia/Qt/Wails/native

**Status:** Proposed — not accepted; independent review and Phase 1 evidence required  
**Date:** 2026-12-30 · **Category:** B (A stable contract / B high-impact / C reversible)  
**Source:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md)

## Context / Problem
Tauri 2 vs Electron vs Avalonia/Qt/Wails/native must satisfy local-first, useful-without-AI, privacy, resource and (proposed) cross-platform constraints without premature lock-in. Evidence: [evidence register](../research/OSS_RESEARCH_INDEX.md), [comparison matrix](../research/TECHNOLOGY_COMPARISON_MATRIX.md), [deep analysis](../research/OSS_DEEP_ANALYSIS.md). Hard disqualifiers apply regardless of score.

## Options / Evaluation
Options are evaluated on functional fit, cross-platform parity, resources, security, privacy, reliability, maturity, maintenance, integration complexity, license, replaceability and operational cost (weights in comparison matrix). Popularity is not evidence; unmeasured performance is not claimed.

## Decision (proposed)
Benchmark both finalists on 8 GB: footprint, startup, accessibility, signing/update on Win/mac/Linux, ARM64. Proposed: decide by evidence; Tauri preference is not approval.

## Consequences / Risks
Positive: explicit contract, reversible where category C, evidence-gated where B. Negative: decision deferred until evidence exists; prototype cost. Security/resource/platform implications follow the linked architecture documents. Reversal cost: medium-high — contract boundary contains impact. Reconsider when benchmark/corpus/legal evidence contradicts assumptions, upstream license/maintenance changes, or support-tier signoff changes scope.
