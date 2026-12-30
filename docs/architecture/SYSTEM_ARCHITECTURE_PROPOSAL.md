# System Architecture Proposal

Status: **proposal for Phase 0 review — no implementation lock-in.**

This is a boundary summary. The detailed architecture baseline is Part VIII–IX of the [V1.1 Master Specification](../product/PRD_V1.1.md) (design baseline — pending review); this document must not diverge from it.

## Principles
Reuse before rebuild; integrate before fork; compose before duplicating; mature maintained upstreams; product logic separate from third-party implementations; replaceable runtime/integration boundaries; minimal infrastructure and cost; security, portability, maintainability.

Do not rebuild LLM inference engines, vector databases, document/Markdown parsers, agent frameworks, image/video engines or database engines.

## Boundaries
| Boundary | Responsibility | Notes |
|---|---|---|
| Desktop Application | Shell, onboarding, navigation | Framework undecided; evaluate in Phase 1 |
| Markdown Project Workspace | Folders, editor/preview, search, links, templates, recovery | Markdown canonical; external editors supported |
| Tool Registry and Catalog | Records, status, capability discovery | Schema in `catalog/schemas/`; only Approved/Integrated recommended |
| Hardware Detection and Compatibility | OS/RAM/CPU/GPU/VRAM/disk assessment | Evidence-based; CPU/GPU assessed separately |
| Model Advisor and Manager | Compatibility, provenance, download/removal | Model licenses independent of engine |
| AI Runtime Abstraction | Replaceable local/external inference | Evaluate llama.cpp and alternatives comparatively |
| AI Context Manager | Selection, summaries, manifests, MD/ZIP export | Explicit consent for external handoff |
| Integration and Adapter Layer | CLI/sidecar/companion bridges | Classify every tool by integration mode |
| Privacy and Permission Center | Consent, network transparency, audit | Local vs external always distinguishable |
| Download/Update/Lifecycle | Verified installs, updates, removal | Checksums/signatures where available |

## Data flow rule
`Recognize → Understand → Evaluate → Recommend → Confirm → Execute → Verify`, with permission checks before any external transfer, install, deletion or overwrite.

## Independence
Core desktop work requires no CryptoEvera account, website connection or backend. The website is discovery/documentation/download only.

## Open decisions
Desktop framework; editor component; search/index approach; runtime shortlist after comparative tests; packaging/signing per OS; update channel. Record decisions as ADRs under `docs/architecture/adr/` when made — see [Technology Decisions](../../research/TECHNOLOGY_DECISIONS.md).
