# OSS Security Review (0.2.2)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Threat model: untrusted documents/archives, spoofed formats, malicious model/engine packages, prompt injection via content, local API exposure, supply-chain compromise, parser memory-safety bugs. Controls are architectural, not per-library trust: parser/engine process isolation with resource limits, layered recognition + parser confirmation, no macro/script execution, signed+hashed capability packages, loopback-only runtime API with authentication, least-privilege filesystem scopes, secret detection before export, secure logging (no content), update verification and rollback.

Candidate-specific: Tauri capability/command defaults must be enumerated/restricted; Electron Node integration off, context isolation on; Jan/Ollama local APIs must never bind beyond loopback by default; Filee global hooks/Explorer integration and reported 2026-12-17 advisory require verification before any reuse; Docling/MinerU model downloads are untrusted artifacts until hash-verified; LiteParse OCRia weights excluded on licence, not security; archive extraction requires path-traversal/zip-bomb limits; every native parser is treated as exploitable and sandboxed accordingly.

## Sandbox primitives (evidence 2026-12-30)
Windows Job Objects: containment/resource limits, **not** filesystem/network sandbox — combine with restricted token/AppContainer, ACLs, firewall policy; create suspended → assign non-breakaway job → resume. Linux: bubblewrap/Flatpak namespaces + cgroups v2 + seccomp/no-new-privileges/Landlock; namespaces alone cap nothing. macOS: App Sandbox entitlements + Hardened Runtime (exception entitlements near zero), XPC helpers, security-scoped bookmarks. No single primitive is a complete agent/tool sandbox.
