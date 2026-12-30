# Model Compatibility Research (0.2.3)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Deterministic estimate, explained with uncertainty and confidence; never parameter-count-to-RAM alone.

```
required_memory ≈ weights(quantization) + KV_cache(context, layers, heads, kv_type)
                + runtime_overhead + compute_buffers(batch) + fragmentation_margin
available_budget = min(available_RAM, VRAM_if_offloaded + spill_policy) − OS/workspace reserve
states: Compatible-verified | Compatible-with-conditions | Possible-not-recommended
        | Unsupported | Unknown-not-verified
```
Inputs: architecture, quantization, context length, batch, KV type, offload layers, shared memory, current pressure, concurrent apps, storage for download. Recommendation shows the arithmetic, the limiting factor, a smaller-context/quantization alternative, and requires explicit approval before download; downloaded artifacts are hash-verified; a safe probe inference upgrades Compatible-with-conditions to verified. Model catalogue is replaceable data with per-model license records.
