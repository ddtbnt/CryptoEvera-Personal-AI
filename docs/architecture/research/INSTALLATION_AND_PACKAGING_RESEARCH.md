# Installation & Packaging Research (0.2.3)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

| Channel | Signing | Update | Rollback | Notes |
|---|---|---|---|---|
| Windows MSIX | Required | Store/sideload update | Versioned | Sandbox constraints; non-admin friendly |
| Windows MSI/NSIS | Authenticode expected | Custom/Sparkle-pattern (WinSparkle) | Installer-dependent | Per-user install preferred; no silent elevation |
| macOS DMG/app | Developer ID + notarization | Sparkle pattern | Keep prior app | Gatekeeper; entitlements minimal |
| Linux AppImage | Optional signatures | zsync/AppImageUpdate | Keep prior file | Portable; integration manual |
| Linux Flatpak | Flathub/repo signing | Flatpak update | Flatpak rollback | Portals for filesystem; sandbox by design |
| Linux deb/rpm | Repo signing | Package manager | Package manager | Distro matrix cost; named distros only |
Capability packages (engines/models) are separate from app packaging: signed manifest, SHA-256, provenance, SBOM, atomic install, version compatibility, uninstall without touching user data, per-user by default. Delta updates only where integrity/rollback are proven.

## Channel rules (evidence 2026-12-30)
One updater per installation source, never competing updaters. Windows direct: signed NSIS per-user + Tauri updater or WinSparkle; enterprise MSI (verify WiX version/fee terms Tauri bundler invokes); Store MSIX (test sidecar/model storage inside package identity). macOS direct: Developer ID + hardened runtime + notarization + stapling, DMG is only container; Sparkle 2.11.1 pin current (advisory fixes), EdDSA key custody critical. Linux: AppImage (no sandbox by format, FUSE variance), Flatpak (audit finish-args; GPU `/dev/kfd`/`dri` widening), deb/rpm via signed repos (maintainer scripts/scriptlets privileged). Tauri updater: mandatory signature verification, enable requireSignedVersion where available, private-key loss blocks updates — key custody is an operational requirement.
