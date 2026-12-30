# CEPA-P031-MASTER-001 — Phase 0.3.1

Status: verification & owner-decision preparation. **No architecture approval. No Phase 1 authorization.** Baseline reviewed `0319d813`; current head at verification `4b1e7cfd` (Phase 0.3 package only added). Date 2026-12-30.

# 09 Performance & Resource Gates

Reference: low 8GB RAM consumer + mainstream; record exact HW/OS. PRD targets retained until owner revises: cold startup p95≤5s, navigation p95≤200ms, editor input p95≤100ms, search p95≤1s; define corpus/repetitions p50/p95/max. Add idle/peak RAM, CPU, disk, indexing, large-doc, cancel/kill latency, crash recovery. Hard vs soft limits per OS; macOS no identical hard cap. Model memory: weights+KV+overhead+buffers+OS headroom, RAM/VRAM not additive under shared/partial offload; conservative estimate + confidence + calibration error bound from P4.
