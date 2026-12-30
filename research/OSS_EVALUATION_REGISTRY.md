# OSS Evaluation Registry

**Evidence date:** 2026-12-30. Official repositories/websites/license files are primary evidence. **No candidate is Approved.** Statuses: Proposed · Under Review · Approved · Integrated · Deprecated · Rejected. Only Approved/Integrated may be officially recommended.

Integration modes: built-in lightweight · managed optional module · external application integration · reference-only. Full record fields are defined by `catalog/schemas/tool-record.schema.json`.

| Candidate | Official source | License summary | Platforms | Offline/network | Maintenance signal | Mode candidate | Key risk | Status |
|---|---|---|---|---|---|---|---|---|
| Filee | https://github.com/KnifeLemon/Filee | MIT core; engines retain own licenses | Win/Linux/macOS preview | Core offline; updates/AI may network | Created 2026, very active, young | Managed module / reference | Audit every optional engine; macOS notarization | Under Review |
| DevToys | https://github.com/DevToys-app/DevToys | MIT | Win/macOS/Linux | Offline by design | Active; 2.x maturity to verify | Companion / selective reuse | Release stability, dependencies | Proposed |
| PowerToys | https://github.com/microsoft/PowerToys | MIT | Windows only | Mostly local | Very active | Windows companion / reference | OS-specific, trademarks | Proposed |
| Stirling-PDF | https://github.com/Stirling-Tools/Stirling-PDF | Open-core: MIT outside proprietary dirs | Self-hosted/desktop | Local possible; SaaS networks | Very active | Sidecar (MIT core only) / companion | Never call simply MIT; exclude proprietary dirs | Under Review |
| OCRmyPDF | https://github.com/ocrmypdf/OCRmyPDF | MPL-2.0 core | Win/macOS/Linux CLI | Offline | Active | CLI sidecar | Ghostscript/Tesseract/qpdf licenses | Under Review |
| Pandoc | https://github.com/jgm/pandoc | GPL-2.0-or-later | Win/macOS/Linux | Offline; remote fetch optional | Active | Separate CLI subprocess | GPL obligations if redistributed/linked | Under Review |
| FFmpeg | https://ffmpeg.org/legal.html | LGPL/GPL depends on build | Cross-platform | Offline; streaming optional | Active | CLI subprocess preferred | Build config, codec patents, non-redistributable combos | Under Review |
| llama.cpp | https://github.com/ggml-org/llama.cpp | MIT engine | Cross-platform CPU/GPU | Offline after model download | Extremely active | Library/CLI/local server | Model licenses separate; pin versions; secure server | Proposed |
| GPT4All | https://github.com/nomic-ai/gpt4all | MIT app; models vary | Win/macOS/Linux | Offline after download | Stalled after Feb 2025 | Reference/companion | Maintenance/security; model licenses | Under Review |
| AnythingLLM | https://github.com/Mintplex-Labs/anything-llm | MIT core; check desktop terms | Desktop/Docker | Local-first; cloud optional | Active | Sidecar / selective reuse | Provider/agent attack surface, telemetry | Proposed |
| Open WebUI | https://github.com/open-webui/open-webui | BSD-3-based + branding clause (v0.6.6+) | Self-hosted web | Offline-capable locally | Very active | Sidecar with branding | Not plain BSD; branding permission limits | Under Review |
| Jan | https://github.com/janhq/jan | Apache-2.0 + attribution request | Win/macOS/Linux | Offline local; cloud optional | Active | Companion / API bridge / fork | Model/MCP licenses; local API security | Proposed |
| LM Studio | https://lmstudio.ai/app-terms | Proprietary app | Win/macOS/Linux | Local inference; downloads network | Active commercial | User-installed companion only | No redistribution/derivatives; not OSS | Under Review |
| Obsidian | https://obsidian.md/license.html | Proprietary app | Cross-platform | Local vault; sync/plugins network | Active | Companion via Markdown files | Cannot fork/redistribute; plugin risk | Under Review |
| Logseq | https://github.com/logseq/logseq | AGPL-3.0 | Cross-platform | Local-first; sync optional | File→DB transition | Companion / file interop | AGPL; migration stability | Under Review |
| Joplin | https://github.com/laurent22/joplin | Apps AGPL; Server separate license | Cross-platform | Offline-first; sync optional | Active | Companion / import-export | Server terms differ | Under Review |
| MarkText | https://github.com/marktext/marktext | MIT | Win/macOS/Linux | Offline editor | Renewed activity 2026 | Companion / selective reuse | Maintainer continuity, Electron updates | Under Review |
| VS Code / Code-OSS | https://github.com/microsoft/vscode | Code-OSS MIT; branded VS Code proprietary | Win/macOS/Linux/web | Local; marketplace/telemetry network | Very active | Companion / Code-OSS fork | Branding, marketplace, telemetry | Under Review |

## Phase 0 conclusions
Cleanest initial technical candidates for deeper evaluation: llama.cpp, Jan, AnythingLLM, DevToys/PowerToys as utility references. Highest license-review priority: Stirling-PDF, Open WebUI, FFmpeg builds, Pandoc, OCRmyPDF dependencies, Joplin Server, AGPL projects, VS Code/Code-OSS distinction. LM Studio and Obsidian are closed-source companions only. Model licensing is independent of every engine/app.

Release dates and maintenance signals must be re-verified directly against official releases before any approval.
