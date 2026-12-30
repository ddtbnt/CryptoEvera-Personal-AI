# Hardware & Environment Intelligence Research (0.2.3)

**Status:** Proposed — Phase 0.2 cross-platform research, pending owner/expert signoff  
**Date:** 2026-12-30  
**Source task:** [CEPA-P02-MASTER-002](../../research/CEPA-P02-MASTER-002.md) (two owner submissions, second superseding/refining) · **Baseline spec:** [CEPA-V1-SPEC-001](../../product/PRD_V1.1.md)  
**Evidence rule:** verified fact / interpretation / hypothesis / unverified assumption are labelled; no benchmark is claimed unless reproduced by this project (none was).

Minimum-necessary collection, purpose-explained, deferred where possible, never transmitted by default. Every field: why, API, platforms, elevation, static/dynamic, accuracy, failure value, deferrable.

| Field | Why | Source class | Notes |
|---|---|---|---|
| OS/version/arch | Support tier, package selection | OS APIs | Static; high accuracy |
| CPU model/cores/threads/ISA | Runtime/backend, thread budget | CPUID/OS APIs | ISA decides CPU backend viability |
| RAM total/available/pressure | Model + job budgets | OS memory APIs | Dynamic; available+pressure, not total alone |
| GPU vendor/model/device ID/VRAM | Backend candidacy only | OS/driver enumeration | Detection ≠ compatibility |
| Driver + backend presence | Compatibility ladder | Driver/runtime probes | Verified only by init/inference probe |
| Storage free/filesystem | Install/model/package planning | Filesystem APIs | Per-volume, dynamic |
| Installed runtimes/versions | Reuse vs install decision | Registry/manifests | Verify integrity before trust |
| Permissions | Feasibility of actions | OS capability checks | Never elevate silently |
| Battery/power mode | Background policy | OS power APIs | Where available; absence = unknown |
Failure representation: `unknown` with reason, never a guessed pass. Privacy classification per field in [security architecture](../SECURITY_ARCHITECTURE.md).
