# License and Dependency Audit

## Project license
Apache License 2.0 for project-authored code/docs: permissive reuse, explicit patent grant, notice preservation, suitable for community and commercial adoption. It does **not** relicense third-party tools, models, datasets, fonts, icons or binaries.

## Audit rules
For every candidate record: source license, binary redistribution permission, dependency licenses, model/dataset/asset licenses, build scripts, installer behavior, update channel, trademark/branding terms, patent-sensitive components and provenance. An open-source repo does not imply unrestricted redistribution of bundled assets/binaries.

## Known high-risk areas
Open-core proprietary directories (Stirling-PDF); branding clauses (Open WebUI); build-dependent licensing and codec patents (FFmpeg); GPL subprocess vs linking boundaries (Pandoc); MPL file-level copyleft and external tools (OCRmyPDF/Ghostscript); AGPL network copyleft (Logseq/Joplin apps) and separate server terms (Joplin Server); proprietary app vs MIT source distinction (VS Code/Code-OSS, LM Studio, Obsidian).

## Required artifacts before any distribution
`compliance/THIRD_PARTY_NOTICES.md`, `compliance/LICENSE_INVENTORY.md`, SBOM, provenance records, checksums/signatures and a security reporting route. Phase 0 creates the initial compliance files; they must be regenerated from the real dependency graph before release.
