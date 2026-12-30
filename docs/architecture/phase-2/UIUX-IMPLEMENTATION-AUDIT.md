# CEPA-P02-UIUX-001 — Desktop UI/UX Implementation Audit

**Date:** 2026-12-30 · **Baseline:** `48a70b05` · **Status:** audit before desktop-shell code; owner trial, not production/community approval.

## 1. Sources audited

- Phase 0.2: `docs/design/*` (S01–S13, journeys, states, permission matrix, design system), domain boundaries, UX blueprint, cross-platform UX contracts, final report.
- Phase 0.3.1: verification, platform strategy, 8-module recommendation, threat/security/context/supply-chain, performance gates, ADR closure, owner decisions, final report (`READY_FOR_OWNER_DECISION`, architecture not approved).
- Phase 1: execution plan, benchmark protocol, framework/hardware/document/runtime/security/resource, cross-platform contracts, ADR evidence, exit review, open risks. Exit gates were not met; Windows/Tauri/Electron/GPU/OCR/llama.cpp measurements remain incomplete.
- Phase 2 trial README: owner authorized a Windows trial despite incomplete Phase 1 gates; existing shell was a localhost web UI, not a native-feeling desktop application. That is the UX gap this slice closes.
- PRD V1.1 remains the product baseline; later owner direction is cross-platform by design, Windows-first execution, phased releases.

## 2. Gaps and conflicts found

| # | Finding | Resolution in this slice |
|---|---|---|
| G1 | Design docs are one-paragraph Proposed blueprints; no component/control contract, tokens, or acceptance test per control. | This audit defines them; every visible control below must work or be absent. |
| G2 | PRD Windows-first vs later cross-platform direction; ADR-001/002 not Accepted. | Electron is a trial shell decision, not an Accepted ADR; core services stay platform-neutral, OS calls isolated in main-process adapters. macOS/Linux not claimed tested. |
| G3 | Phase 1 framework comparison not measured. | Do not claim Electron won. Record installer/startup evidence only; Tauri comparison remains open. |
| G4 | S03/S04 model download and S12 AI-response import have no safe backend yet. | No download/import buttons. AI panel shows adapter status and configuration only; no fake model. |
| G5 | Chat was not in S01–S13, but owner expects Claude Desktop/OpenCode-style interaction. | Add conversation surface as Interaction Intelligence; without a model it is explicitly labelled workspace search/guidance, never presented as LLM output. |
| G6 | Hardware UI exposed raw JSON and estimates without plain-language consequence. | Friendly cards, evidence/confidence labels, unknown GPU/backend stated, recommendation with next action. |
| G7 | Permission matrix requires confirmation for external transfer/download/install/overwrite. | Context export uses preview + native save dialog; no external transfer, download, install, overwrite, or delete-original control exists. |
| G8 | Search/index in trial was server-side FTS5; desktop shell must not regress Vietnamese diacritic-insensitive search. | Core search normalizes Vietnamese; snippets cite source files. FTS5 parity is a later measured slice, not claimed. |
| G9 | Jobs existed but were not a first-class visible surface. | Activity/Jobs panel with queued/running/completed/failed/cancelled, cancel/retry where safe. |
| G10 | No design tokens/states were specified. | Tokens and state rules in §6 are the contract for this slice. |

## 3. Screen → component → service → domain map

| Screen | Desktop component | Service (main process) | Domain |
|---|---|---|---|
| S01 First launch/workspace | Sidebar workspace switcher, welcome state | WorkspaceService, native dialogs | Workspace & Documents; Platform Adapters |
| S02 Hardware | Inspector → Máy tính | EnvironmentService | Environment & Runtime |
| S03/S04 Model | Inspector → AI adapter status/config (no download) | RuntimeAdapterService | Environment & Runtime |
| S05 Project creation | Create workspace flow (name + parent folder) | WorkspaceService | Workspace & Documents |
| S06 Workspace/editor/search | Sidebar files, search box, preview pane | DocumentService, SearchService | Workspace & Documents |
| S07 Recognition/actions | File rows + preview header/actions | RecognitionService | Capability Registry & Planning |
| S08 PDF/Excel inspection | Preview pane with extraction limits | DocumentService | Workspace & Documents |
| S09 Activity | Inspector → Công việc | JobService | Jobs & Execution |
| S10 Context Package | Inspector → Context Package | ContextExportService + redaction | Context Export; Security & Privacy |
| S11 Export | Native save dialog after preview | ContextExportService | Context Export |
| S12 Import AI response | Not shipped (no dead button) | — | Deferred |
| S13 Privacy/permissions | Settings + privacy notes, workspace boundary | PolicyService | Security & Privacy |
| Chat (owner expectation) | Main conversation column + composer | ConversationService, SearchService, optional RuntimeAdapter | Interaction Intelligence |

## 4. Interaction contract — every visible control

Rule: no dead buttons, no fake AI, no placeholder links. A control not listed here must not render.

| Control | Action | Service/IPC | States/feedback |
|---|---|---|---|
| New conversation | Create + select empty conversation | conversation:new | Appears in sidebar; composer focused |
| Conversation row | Load messages | conversation:select | Active highlight |
| Delete conversation | Confirm, delete local record only | conversation:delete | Row removed; workspace files untouched |
| Open workspace | Native folder dialog, scan/index as job | workspace:choose | Progress in Jobs; files/search refresh |
| Create workspace | Name input + native parent dialog, create folder | workspace:create | New workspace selected; error shown if exists |
| Import files | Native multi-file dialog, copy into workspace | workspace:importFiles | Job progress; duplicates renamed, never overwrite |
| Search input/button | Diacritic-insensitive search with snippets | search:query | Empty state explains no match; result opens preview |
| File row | Preview extracted text + recognition evidence | file:preview | Unsupported/corrupt states explained |
| File checkbox | Include/exclude from Context Package | renderer state → context:preview | Count updates |
| Ask about file | Seeds composer with file context question | renderer | User still confirms by sending |
| Composer send | Workspace-grounded answer or configured local runtime | chat:send | Source citations; no-model label; failure falls back with notice |
| Suggestion chips | Fill/send real supported prompts | chat:send | Only prompts the app can answer |
| Hardware refresh | Re-probe OS/CPU/RAM/disk/GPU evidence | hardware:get | Friendly cards; unknown labelled |
| AI status/configure | Save endpoint/model, test reachability | ai:configure, ai:status | Connected/unreachable/not configured; no download |
| Jobs cancel/retry | Cancel running job; retry failed indexing/import | jobs:cancel, jobs:retry | Status transitions visible |
| Context preview | Build redacted Markdown preview + counts | context:preview | Redaction count; zero-leak not claimed |
| Context export | Native save dialog, write Markdown | context:export | Success path shown; cancel is silent no-op |
| Theme toggle | Light/Dark, persisted | settings:update | Immediate, survives restart |
| Settings | Resource profile, AI endpoint/model, privacy notes | settings:update | Saved confirmation |
| Inspector tabs | Preview / Máy tính / Công việc / Context / Cài đặt | renderer | Keyboard reachable, aria-selected |

## 5. Capability honesty

- Supported extraction: PDF text layer (no OCR/password), Markdown, TXT, CSV, JSON, HTML, DOCX, XLSX, PPTX. Limits shown in preview.
- Unknown files: metadata + honest unsupported message; never executed.
- No model: chat answers only from workspace search + deterministic guidance and says so.
- Optional runtime: user-configured local endpoint (Ollama/OpenAI-compatible). App sends only the question plus cited snippets, shows when runtime is used, and falls back visibly on failure.
- GPU detected ≠ backend verified; compatibility unknown ≠ compatible.

## 6. Design tokens and states

- Layout: sidebar 300px, chat flexible (min 520px), inspector 380px collapsible; 8px spacing scale; radius 10/14px; system font stack with Vietnamese support.
- Light: bg #f7f8fa, surface #ffffff, text #17202b, muted #5c6b7a, accent #2563eb, border #dde3ea.
- Dark: bg #0d1420, surface #141e2e, text #e8eef6, muted #9fb0c3, accent #5b9dff, border #263449. No pure-black-heavy theme.
- States for every async surface: loading (progress + cancel if long), empty (explain + next action), success (verified result + location), partial (per-file), failure (cause + recovery + originals intact), permission (why/scope/path), insufficient evidence (missing info named), offline (local continues, network labelled).
- Accessibility: visible focus ring, aria labels on icon buttons, keyboard send (Enter) / newline (Shift+Enter), contrast ≥ 4.5:1 for body text, reduced-motion respect.

## 7. Slices and quality gates

1. **Slice A — shell:** window, sidebar, chat, inspector, theme, native dialogs. Gate: app launches, no dead control in §4.
2. **Slice B — workspace:** open/create/import, recognition, preview, search. Gate: Vietnamese search + preview tests pass.
3. **Slice C — trust surfaces:** hardware, jobs, context package, settings, AI adapter status. Gate: redaction/context tests, unknown≠compatible.
4. **Slice D — packaging:** Windows x64 NSIS installer via CI, screenshot, smoke test. Gate: installer artifact exists; unsigned limitation stated; no production/community claim.

Deferred with reasons: model download/catalog (supply-chain + compatibility evidence), OCR (corpus benchmark), AI-response import (provenance design), Tauri comparison (Windows measurement), macOS/Linux release (platform testing), code signing/auto-update (key custody decision).
