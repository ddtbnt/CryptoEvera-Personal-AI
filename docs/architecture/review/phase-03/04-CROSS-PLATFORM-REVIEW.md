# 04 — Cross-Platform Review

**Question:** can a small team actually ship and support Windows + macOS + Linux, x86_64 + ARM64, as proposed? **Answer: not as scoped. Yes if capped.**

## Feasibility problems

- **Release trains:** MSIX + NSIS + DMG/notarization + AppImage + Flatpak (+deb/rpm "by demand") = ≥5 pipelines, each with signing, update, rollback and clean-machine testing. Capability packages and per-backend runtime assets multiply this again.
- **Unnamed commitments:** "named LTS distros" names none; "macOS current−2" floats yearly; Windows 10 needs an explicit security-lifecycle decision for 2026+. Experimental/best-effort tiers still generate real support and security-patch obligations — no SLA or owner is stated.
- **Semantic gaps:** filesystem case/locking/watcher/trash/atomic-rename differences, permission prompts, sandbox models (MSIX, Flatpak portals, macOS entitlements) vs sidecar processes and GPU device access (`/dev/dri`, `/dev/kfd`) are where cross-platform desktop apps actually break; capability flags alone don't contract these (F-10).
- **GPU reality:** CUDA/Vulkan/Metal/HIP/SYCL/OpenCL/CPU is seven validation surfaces needing real hardware; DirectML is not a llama.cpp backend (Windows AMD/Intel = Vulkan). Claims require hardware CI, not VMs.
- **Framework unknowns:** WebView2/WKWebView/WebKitGTK behavioural drift, accessibility and Vietnamese IME quality, IPC throughput for parse/search — none measured; footprint alone must not decide ADR-001.

## Recommended support posture (for owner signoff)

| Platform | Recommendation |
|---|---|
| Windows 11 x86_64 | **Official V1** (per PRD) |
| Windows 10 x86_64 | Decide explicitly with lifecycle date, or drop |
| macOS Apple Silicon | Limited, only if cross-platform signed; DMG + notarization |
| One named Linux LTS x86_64 | Limited, only if signed; **one** channel (AppImage xor Flatpak) |
| Windows ARM64 / Intel Mac / Linux ARM64 | **Defer** — no promise, data stays portable |

Core written portable-ready (adapters, no OS conditionals in domains) so widening later is expansion, not rewrite. One channel per OS; NSIS signed per-user instead of MSIX+NSIS; deb/rpm removed from commitments. No tier is published before its contract-test evidence exists ([11](11-PHASE-1-GATES.md)).
