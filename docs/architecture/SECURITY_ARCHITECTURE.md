# Security Architecture

**Status:** Proposed — Phase 0.2 design blueprint, pending review  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)
Least privilege; enumerated native capabilities + restricted custom commands (Tauri defaults overridden if chosen); filesystem path containment (traversal/ADS/symlink/junction); parser/process isolation; network allowlist with local-vs-external labelling; model/engine source + checksum/attestation verification; secret detection/redaction before export; prompt-injection: documents/code/web/AI responses are untrusted data, never policy; local API loopback + key, agent/shell tools off by default; secure logging without secrets; verified updates; audit sensitive actions; permission revocation blocks future operations.

## Privacy field classification (CEPA-P02-MASTER-002, Proposed)
| Class | Fields | Rule |
|---|---|---|
| Public-ish | OS family, arch | May appear in diagnostics with consent |
| Sensitive | CPU/GPU model, RAM, storage, installed runtimes | Local only; export only with explicit preview |
| Highly sensitive | File paths/names, document content, secrets, hardware serials/IDs | Never collected/transmitted by default; redaction before export |
Hardware inventory is purpose-bound, local, deletable; diagnostics export is a separate explicit operation with preview.
