# CEPA-P031-MASTER-001 — Phase 0.3.1

Status: verification & owner-decision preparation. **No architecture approval. No Phase 1 authorization.** Baseline reviewed `0319d813`; current head at verification `4b1e7cfd` (Phase 0.3 package only added). Date 2026-12-30.

# 06 Security Implementation Gates

Before executable prototype touching untrusted files: IPC allowlist + capability scopes, path containment canonicalization, parser sandbox minimum per OS with **fail-closed** (no sandbox ⇒ feature unavailable, never unrestricted), resource/timeout/kill, network default-deny, loopback token+origin checks, secret storage keychain. Consent ≠ containment stated in UX. Sandbox equivalence across OS not promised; matrix per OS required.
