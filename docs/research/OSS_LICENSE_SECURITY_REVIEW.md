# OSS License & Security Review

**Status:** Legal review still required before distribution  
**Date:** 2026-12-30  
**Source task:** [CEPA-MASTER-ARCH-001](../research/CEPA-MASTER-ARCH-001.md) · **Target spec:** [CEPA-V1-SPEC-001](../product/PRD_V1.1.md)

## License findings (2026-12-30)
- Clean permissive: Jade MIT, Docling code MIT, MarkItDown MIT, llama.cpp MIT, Ollama/Tantivy/DuckDB MIT, Tauri MIT OR Apache-2.0, SQLite public domain. Bundled notices still ship (llama.cpp `licenses/`, MarkItDown ThirdPartyNotices Apache-2.0 code).
- **Model weights are never covered by engine licenses** (Docling presets, MinerU downloads, GGUF models): per-model terms, provenance and redistribution rights required before catalog approval.
- MinerU: Apache-2.0 plus commercial thresholds (100M MAU / USD 20M monthly revenue), online-service attribution, auto-termination — not plain Apache-2.0; legal review mandatory.
- Jan: Apache-2.0 intent with attribution request, GitHub NOASSERTION — legal read before redistribution.
- Filee MIT covers Filee only; optional engines (FFmpeg/LibreOffice/Pandoc/Ghostscript/calibre) retain own licenses; GPL/strong-copyleft stays behind CLI/sidecar boundary (TD-004, Proposed).

## Security findings
Parser attack surface (hundreds of formats), global input hooks, local API servers without default keys (llama.cpp, Jan), MCP/agent/shell tools, prompt injection via documents, unsigned installers (Jade/Filee forks), auto-update channels, model/engine download provenance. Controls are specified in [Security Architecture](../architecture/SECURITY_ARCHITECTURE.md): least privilege, enumerated Tauri capabilities + restricted commands if Tauri chosen, loopback + API key, agent tools off, checksum/attestation verification, parser isolation, no silent install/execute/upload.

No candidate is Approved by this review. Approval requires completed registry record, dependency license inventory, security review and reproducible evidence per GOVERNANCE.
