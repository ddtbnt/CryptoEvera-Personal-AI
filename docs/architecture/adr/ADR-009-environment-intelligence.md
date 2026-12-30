# ADR-009: Six-layer Adaptive Environment Intelligence

**Status:** Proposed — not accepted; independent review and Phase 1 evidence required  
**Date:** 2026-12-30 · **Category:** A/B (A stable contract / B high-impact / C reversible)  
**Source:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md)

## Context / Problem
Six-layer Adaptive Environment Intelligence must satisfy local-first, useful-without-AI, privacy, resource and (proposed) cross-platform constraints without premature lock-in. Evidence: [evidence register](../research/OSS_RESEARCH_INDEX.md), [comparison matrix](../research/TECHNOLOGY_COMPARISON_MATRIX.md), [deep analysis](../research/OSS_DEEP_ANALYSIS.md). Hard disqualifiers apply regardless of score.

## Options / Evaluation
Options are evaluated on functional fit, cross-platform parity, resources, security, privacy, reliability, maturity, maintenance, integration complexity, license, replaceability and operational cost (weights in comparison matrix). Popularity is not evidence; unmeasured performance is not claimed.

## Decision (proposed)
Proposed: detection/normalization/compatibility/recommendation/installation-planning/verification separated; per-field confidence.

## Consequences / Risks
Positive: explicit contract, reversible where category C, evidence-gated where B. Negative: decision deferred until evidence exists; prototype cost. Security/resource/platform implications follow the linked architecture documents. Reversal cost: medium-high — contract boundary contains impact. Reconsider when benchmark/corpus/legal evidence contradicts assumptions, upstream license/maintenance changes, or support-tier signoff changes scope.
