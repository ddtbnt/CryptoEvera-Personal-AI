# CEPA-P031-MASTER-001 — Phase 0.3.1

Status: verification & owner-decision preparation. **No architecture approval. No Phase 1 authorization.** Baseline reviewed `0319d813`; current head at verification `4b1e7cfd` (Phase 0.3 package only added). Date 2026-12-30.

# 08 Supply Chain Decisions

Owner must name signing authority, key custody/rotation/revocation/compromise response before update code. Manifest+artifact signatures, SBOM, provenance, freshness, anti-downgrade distinct from recovery rollback (never reinstall known-vulnerable), CI actions pinned by SHA, catalog Approved⇒checksum+provenance non-null gate.
