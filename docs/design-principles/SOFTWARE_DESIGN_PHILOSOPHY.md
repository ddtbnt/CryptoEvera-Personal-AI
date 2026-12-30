# Software Design Philosophy

## Context-Aware, Intent-Driven Software Design

**Software should understand the user's context, recognize their intent, anticipate useful next actions and guide them through the simplest appropriate workflow.** Users should not need to understand internal architecture, formats, dependencies or configuration before becoming productive. Reveal capabilities progressively, at the right moment.

## Six mandatory principles
1. **Understand the User** — objective, not clicks.
2. **Recognize Context** — files/formats, project structure, hardware/OS, resources, installed capabilities, app state, permissions, environment.
3. **Discover Capabilities** — supported operations, available dependencies, feasible workflows.
4. **Guide the Next Action** — most relevant action, clearly explained; no unrelated option overload.
5. **Reduce Cognitive Load** — fewer decisions, terms, configuration steps and manual discovery.
6. **Preserve User Control** — recommendations never become unauthorized actions; users control sensitive operations, transfers, installs, deletion and document changes.

## Reference: Filee
[Filee](https://filee.sh/) demonstrates context-aware drag-and-drop, input-format recognition, supported-output discovery, relevant recommendations, progressive disclosure, minimal flow and local-processing orientation. Learn the philosophy; do not copy the interface.

## Required interaction pattern
`Recognize → Understand → Evaluate → Recommend → Confirm → Execute → Verify`
Not every operation needs every step, but every design must consider the sequence. Never advertise a capability the installed environment cannot reliably provide.

## Application by component
- **Onboarding:** detect OS/hardware/workspace first; ask only what cannot be inferred; offer a useful first document action.
- **Hardware/model advice:** evaluate RAM/VRAM/CPU/disk/runtime before recommending; explain limits in plain language; separate CPU and GPU assessments.
- **Files/documents:** identify actual format, list feasible operations and limitations, recommend one, confirm before overwrite/external transfer.
- **Markdown workspace:** recognize project structure, suggest navigation/search/template/context actions, detect external edits and conflicts.
- **Tool registry:** show only relevant, approved/integrated tools with install size, network behavior and license; modular installs.
- **Downloads/installs:** verify source/checksum/signature, state size and permissions, confirm, verify result, provide removal path.
- **Permissions/errors:** say where data goes before consent; errors state cause, impact, safe next action and recovery — never raw stack traces alone.
- **Help/docs:** contextual help tied to current state and intent, not a feature catalog dump.

## UX acceptance criteria
A new user can complete a first useful action without reading architecture docs; every recommendation shows why it fits the detected context; unavailable capabilities are absent or clearly explained; sensitive actions require explicit confirmation; destructive/overwrite actions are recoverable; local vs external processing is unambiguous; keyboard/accessibility paths exist for core flows.

## Anti-patterns
Feature-catalog home screens; settings-first onboarding; model lists sorted by file size; silent uploads/installs/overwrites; generic error codes; recommending uninstalled or unapproved tools as official; copying a reference product's interface; hiding network behavior behind "AI features".
