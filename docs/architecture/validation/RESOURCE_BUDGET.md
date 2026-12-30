# Resource Budget & Performance Validation Design (0.2.6)

**Status:** Proposed — Phase 0.2 cross-platform architecture, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)

> **Proposed change, not yet approved:** CEPA-V1-SPEC-001 is Windows-first. CEPA-P02-MASTER-002 proposes cross-platform-first (Windows/macOS/Linux, x86_64/ARM64 by evidence). This document follows the proposal for design purposes only; the PRD is **not** amended until owner signoff records the change.

Targets to measure in Phase 1 on reference hardware — **not current claims**. Reference profiles: low-resource x86_64 (8 GB), mainstream laptop, high-memory desktop, NVIDIA, AMD, Intel iGPU, Apple Silicon, macOS Intel (if supported), Linux x86_64, Linux ARM64 (if supported). Measure: installer size, cold/warm startup, idle CPU/RAM, workspace open (1k/10k files), search latency, parse throughput per tier, OCR page time, model load, tokens/sec class per backend, memory high-water vs formula prediction, cancellation latency, battery impact class. Budgets are set from measurements + owner acceptance, then become regression gates. Vendor figures are never substituted for these measurements.
