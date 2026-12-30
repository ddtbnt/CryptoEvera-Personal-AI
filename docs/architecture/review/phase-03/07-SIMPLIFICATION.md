# 07 — Simplification

Principle: keep contracts, cut subsystems. Target **15 domains → 7 modules** in one modular monolith; sidecars only where isolation pays (parsers, runtime).

## Target modules

1. **Workspace & Documents** — projects, recognition, document intelligence, search index (derived/rebuildable).
2. **Jobs** — single job model: lifecycle, progress, cancel, retry, timeout, atomic outputs, crash recovery.
3. **Capability & Packages** — catalog + bounded planning (a function with hop limit, not a domain) + install/update lifecycle.
4. **Environment & Runtime** — detection, compatibility, model/runtime management; resource budgets as shared policy library.
5. **Context Export** — selection, redaction, package. (Context Intelligence leaves the domain list; retrieval lives in module 1.)
6. **Security/Privacy Policy** — cross-cutting library + audit, not a business domain.
7. **Platform Adapters** — OS/filesystem/hardware/packaging; Desktop Shell returns to presentation; Interaction Intelligence is a UI feature.

## Cuts / deferrals

- Platforms: defer Windows ARM64, Intel Mac, Linux ARM64; one channel per OS; drop MSIX (NSIS only) and deb/rpm commitments.
- Environment Intelligence 6 layers → 3 functions (detect / evaluate / verify); GPU ladder stays a verification checklist.
- Profiles 3 → 2 + manual override.
- Runtime: llama.cpp only in V1 (drop Ollama companion); backends CPU + Vulkan (Win/Linux) + Metal (macOS); CUDA as later optional package with hardware CI; drop DirectML/OpenCL/SYCL/HIP from V1.
- Editor: prototype CodeMirror 6 only; Milkdown deferred until WYSIWYG need is evidenced.
- Capability packages: no general package manager; signed optional download + manifest for the first 1–2 engines.
- Deferred features: vector/hybrid search, shell integration, automatic external-AI connectors, advanced support tiers.

Each cut is reversible when evidence demands it; each kept abstraction must name its second consumer or be merged.
