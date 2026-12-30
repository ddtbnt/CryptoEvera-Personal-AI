# GPU Backend Compatibility (0.2.3)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Six verification levels — only the last justify strong claims: 1 GPU detected → 2 driver detected → 3 backend installed → 4 backend supported by selected runtime build → 5 runtime initialized → 6 inference executed (probe). Backends evaluated per runtime build, not per GPU name: CUDA (NVIDIA, Windows/Linux), ROCm/HIP (AMD, Linux-first, Windows limited), Vulkan (broad, variable driver quality), Metal (Apple Silicon/Intel Mac), DirectML/DirectX (Windows), OpenCL (legacy breadth), oneAPI/SYCL (Intel), CPU-only (universal fallback, ISA-dependent). llama.cpp backend support is largely build-time: the shipped asset determines capability, so compatibility = model × quantization × runtime build × backend × driver × hardware × context × workload. Shared-memory GPUs and integrated graphics must budget against system RAM. Unknown driver/backend = not verified, with CPU fallback offered.

## Backend evidence correction (2026-12-30)
**DirectML is not a llama.cpp/Ollama/Jan backend** — do not promise DirectML for GGUF; Windows AMD/Intel/older-NVIDIA path is Vulkan. OpenCL is primarily Adreno/Snapdragon (Windows ARM64 relevance), not main x86 desktop strategy. SYCL/oneAPI is the Intel optimized path (NVIDIA/AMD SYCL removed upstream 2026). ROCm/HIP primary AMD path only where exact GPU/driver matrix tested; Vulkan broad fallback. Proposed shipped matrix: Windows x64 CUDA+Vulkan+CPU; macOS Metal+CPU; Linux CUDA/HIP/Vulkan/SYCL+CPU only where CI hardware exists; OpenCL only if Windows ARM64 is explicit target.
