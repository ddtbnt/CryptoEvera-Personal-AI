# 03 — Critical Findings

Severity: **Critical** = blocks approval · **High** = blocks Phase 1 code in that area · **Medium** = must fix before the affected decision. Evidence = files at `0319d813`.

## Critical

**F-01. ADRs are empty templates — approval would approve slogans.** All 22 ADRs are 17 lines; Context is a tautology, "Options/Evaluation" lists no options or scores, Consequences/reversal cost ("medium-high") are copy-pasted identically. `adr/README.md` claims each ADR contains options/evaluation/evidence/impact — it does not. The comparison matrix says "ADR files carry the full evaluation"; ADRs point back to the matrix: circular. *Fix: rewrite ADRs to the template in [08](08-ADR-CLOSURE.md) before any Accept.*

**F-02. Cross-platform scope multiplies beyond an unstated team/budget.** 6 platform tiers × ≥5 packaging channels × 7 GPU backends × 3 lifecycles, plus signing/notarization/key custody and real-GPU CI — with no team size, budget, device lab or security-patch SLA anywhere, while the PRD still says Windows-first and Phase 1 exit is "validated on actual Windows hardware". "Named LTS distros" and "macOS current−2" are unnamed; Windows 10 in 2026 needs lifecycle justification. *Fix: owner decision D1/D2 in [09](09-DECISION-SHEET.md); cap tiers/channels as in [07](07-SIMPLIFICATION.md).*

## High

**F-03. Performance budgets contain no numbers.** `validation/RESOURCE_BUDGET.md` lists metrics only; "budgets are set from measurements" makes any framework pass. PRD §26 targets (cold startup ≤5s, navigation ≤200ms, editor ≤100ms, search ≤1s, 8 GB baseline) are not inherited. Matrix weights sum to 115 "normalized" with no actual scores; Tauri pre-labelled leader = anchoring. See [06](06-PERFORMANCE-REVIEW.md).

**F-04. Threat model is a list, not a model.** `SECURITY_ARCHITECTURE.md` is one paragraph of controls; red-team residuals are vague ("operations unproven"), no assets/actors/trust boundaries/data flows, no abuse cases (Markdown XSS→IPC, archive bomb/XXE, SSRF, DNS rebinding to loopback API, TOCTOU, malicious workspace, compromised update server, shared machine). See [05](05-SECURITY-PRIVACY-REVIEW.md).

**F-05. Domain structure contradicts itself.** "13 domains" lists 15 names; `DOMAIN_BOUNDARIES.md` keeps a 9-domain table then appends 15, with no interfaces for Installation/Resource/Environment/Security; Search and File Recognition vanish from the new list; dependency direction differs between documents. "Modular monolith" yet sidecars + packages + loopback API = multi-process system with no IPC/version-skew/crash model.

**F-06. Sandbox and capability packages are not enforceable.** "Parser isolation" has no per-OS minimum profile, no fail-closed rule (AppImage has no sandbox; deb/rpm scriptlets run privileged); a native capability package, once consented, runs with full user rights — consent ≠ containment; "health check" executes untrusted code; parser-confirmation recognition is circular unless confirmation runs inside the sandbox.

**F-07. Supply chain has no trust root.** "Signed/SBOM" without signer identity, key custody/rotation/revocation, compromise process, freshness, anti-downgrade vs rollback conflict (retained prior version = retained known-vulnerable version), attestation format. Catalog schema allows `checksum_sha256: null` and free-text provenance with no "Approved ⇒ verified" gate; CI pins actions by tag, not SHA.

**F-08. Context Package — the main leak surface — is the thinnest spec.** One ADR line. No secret-detection method/false-negative budget/corpus; metadata/EXIF, hidden sheets/comments/tracked changes, filename/path leakage via citations (paths are classified Highly Sensitive), ZIP metadata, clipboard history/sync, destination binding of approval, preview→export TOCTOU, prompt injection travelling with the package. Two incompatible privacy taxonomies coexist (`DATA_ARCHITECTURE` vs `SECURITY_ARCHITECTURE`).

**F-09. Environment/GPU/model estimation: right principles, false precision.** Six layers for an advisor is over-built; per-field confidence has no scale/calibration/expiry; the budget formula mishandles partial offload and shared-memory iGPU (RAM/VRAM are not additive); probe inference can itself OOM/heat/drain — no isolation/timeout/kill specified; hardware inventory is a fingerprint needing tighter collection limits.

## Medium

**F-10. OS semantic differences uncontracted.** Capability-flag adapters don't specify case-sensitivity, path length, symlink/junction, locking, watcher limits, trash, atomic rename across volumes, permission prompts; resource enforcement has no macOS hard equivalent; MSIX/Flatpak sandbox vs sidecar/GPU device access are known break points the ADRs ignore.

**F-11. Canonical-data contradiction.** ADR-004 "Markdown canonical" vs ADR-014 "structured representation canonical" — where the structured form lives, and migration/sync/conflict/rebuild semantics, are undecided. SQLite migration/corruption/concurrency/backup unspecified; FTS5 index leakage/deletion and Vietnamese tokenizer corpus undefined.

**F-12. Runtime matrix explosion.** llama.cpp + Ollama companion + external AI = three lifecycles in V1; CPU ISA dispatch, upstream update cadence, catalog/license governance, streaming/cancel/backpressure, loopback token lifecycle unspecified; GGUF/catalog coupling makes reversal cost higher than stated.

**F-13. Frontend/editor misclassified as reversible (Category C).** React/TS and CodeMirror-vs-Milkdown lock framework/webview, accessibility and Vietnamese IME behaviour; source-editor vs WYSIWYG is a product decision, not a component swap; "large document" undefined.

**F-14. Privacy classification covers hardware only.** No data inventory for document content, search index/embeddings (derived data as sensitive as source), audit logs with paths, diagnostics/crash dumps, telemetry stance, encryption at rest, API-key storage (OS keychain?), multi-user machines, cloud-synced workspace folders, retention/deletion.
