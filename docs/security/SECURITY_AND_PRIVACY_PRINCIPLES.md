# Security and Privacy Principles

## Principles
Local-first by default · least privilege · explicit consent · transparent network behavior · safe installation/updates · verified downloads with checksums/signatures where available · no silent execution of untrusted code · no silent third-party installs · no unauthorized deletion · no silent document overwrites · clear permission boundaries.

Users must understand where data goes before authorizing external transfer. Local processing and external processing are always distinguishable in UI, logs and documentation.

## Supply chain
Evaluate source/binary/dependency/model/dataset/asset licenses, provenance, build scripts, installer behavior and update channels. Maintain third-party notices, license inventory, SBOM, provenance and checksums. See [License Audit](../../research/LICENSE_AND_DEPENDENCY_AUDIT.md).

## AI-specific rules
Model downloads show source, license, size and checksum. Local servers bind to loopback by default with authentication where exposed. MCP/tool servers are untrusted code: explicit install, scoped permissions, network disclosure. AI-generated content is reviewed before becoming authoritative documentation and never silently overwrites files.

## Reporting
Responsible disclosure via [SECURITY.md](../../SECURITY.md). Do not report vulnerabilities in public issues.
