# 05 — Security & Privacy Review

**Verdict:** intentions are right (deny-by-default, no LLM authorization, untrusted documents, hard license disqualifiers); mechanisms are not designed. ADR-020 and ADR-022 are **Revise-blocking** before Phase 1 code in their areas.

## Must exist before implementation

1. **Threat model:** assets, actors (malicious document/workspace, other local user/process, web origin attacking loopback API, compromised catalog/update server, lost machine), trust boundaries, data flows, abuse cases: Markdown/HTML XSS→IPC, archive bomb/XXE, SSRF/redirect on URL import, DNS rebinding/CSRF, path TOCTOU, model-file parser surface, clipboard history, crash dumps/logs with paths, cloud-synced workspace.
2. **Sandbox profile per OS:** deny-by-default filesystem/network/env/child-process for parsers/OCR/capability code, IPC protocol, resource limits, **fail-closed** when sandbox unavailable; health checks and parser-confirmation inside the sandbox. Consent to install native code is not containment — say so in UX.
3. **Trust root:** who signs app/catalog/manifests; key custody, rotation, revocation, compromise drill; freshness/expiry; anti-downgrade policy reconciled with rollback; attestation (SLSA/Sigstore-class) and SBOM generation; catalog gate "Approved ⇒ checksum verified" (remove `null`); pin CI actions by SHA.
4. **Local API/IPC spec:** per-session key generation/storage/rotation, Origin/Host checks, port-squatting resistance, other-user/process threat, WebView CSP/navigation/remote-content policy, per-window command allowlist with argument validation.
5. **Context Package spec:** secret-detection method + false-negative budget + test corpus incl. metadata/EXIF/hidden sheets/comments/tracked changes; path/filename redaction in citations/manifest; ZIP metadata; clipboard warning; approval bound to destination; preview/export snapshot (TOCTOU); injection warning travelling with package.
6. **One privacy taxonomy + data inventory:** document content, index/embeddings retention & deletion, audit/diagnostics content, telemetry stance stated plainly (recommend: none; opt-in diagnostics bundle with preview), encryption at rest decision, secrets in OS keychain, hardware-fingerprint minimisation, multi-user behaviour.

## Security test suite = Phase 1 gate

Path traversal/symlink/junction/ADS/TOCTOU · archive bomb · polyglot/spoof corpus · Markdown XSS→IPC · local-API Origin/rebinding · secret-detection corpus incl. hidden content · update tamper/downgrade · sandbox escape attempts · permission revocation mid-job. See [11](11-PHASE-1-GATES.md).
