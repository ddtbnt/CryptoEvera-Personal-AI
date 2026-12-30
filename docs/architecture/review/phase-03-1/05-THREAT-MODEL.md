# CEPA-P031-MASTER-001 — Phase 0.3.1

Status: verification & owner-decision preparation. **No architecture approval. No Phase 1 authorization.** Baseline reviewed `0319d813`; current head at verification `4b1e7cfd` (Phase 0.3 package only added). Date 2026-12-30.

# 05 Threat Model

Assets: documents, metadata, index/embeddings, context packages, prompts, models, API keys (OS keychain), config, diagnostics, signing keys. Actors: malicious document/workspace/website, other local user, malicious local process, compromised dependency/package/update infra. Boundaries: WebView↔native IPC, app↔sidecar/parser/runtime, app↔external provider, app↔filesystem, app↔update source.
Abuse cases mandatory tests: Markdown/HTML XSS→IPC, parser exploit, archive bomb, ZIP traversal, XXE, symlink/junction, TOCTOU, SSRF URL import, DNS rebinding loopback, port squatting, unauthorized IPC, malicious model, compromised update, downgrade, context/metadata/diagnostic/clipboard leakage, permission revocation mid-job. LLM never authorizes.
