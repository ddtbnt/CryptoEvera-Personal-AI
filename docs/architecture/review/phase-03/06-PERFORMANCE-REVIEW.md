# 06 — Performance Review

**Verdict:** no budget, no benchmark, no reference machine — performance currently cannot decide anything, including ADR-001. Fix the protocol before writing prototype code.

## Protocol requirements

- **Reference hardware named exactly** (CPU, iGPU/dGPU, RAM, SSD, OS build) for the 8 GB low-resource profile and one mainstream profile; corpus fixed and versioned (workspace 1k/10k files, Markdown 1 MB/5 MB, Vietnamese documents for parser/OCR/FTS5, PDF set).
- **Thresholds fixed before measuring**, inheriting PRD §26: cold startup p95 ≤5s, navigation p95 ≤200ms, editor input p95 ≤100ms (with Vietnamese IME), search p95 ≤1s; plus owner-set caps for idle RSS, RAM at 10k files, installer size, cancellation ack ≤1s / process exit ≤3s. Report p50/p95 + repetitions, never single averages.
- **Identical vertical slice** in Tauri and Electron: open workspace, edit large Markdown, search, import PDF, cancel job, offline start, non-admin install, update+rollback. Accessibility and IME are pass/fail, not tie-breakers.
- **Compatibility calibration:** field-by-field detection vs ground truth; **false "Compatible" = 0** in the test matrix; unknown fields must yield Unknown; peak-memory prediction error within owner-set bound (propose ±15% or conservative-biased); inference probe isolated so it cannot OOM/crash the app; backend claimed only on real hardware.
- **Resource pressure test:** inference + indexing concurrently on 8 GB; foreground editor latency stays within threshold; shedding is announced, never silent; kill/crash mid-job loses no user data.
- **Profiles:** cut 3 → 2 (Lightweight/Balanced) + manual override; each profile gets numeric CPU/RAM/concurrency caps and the real enforcement mechanism per OS, including macOS limits stated honestly.

Weights in the comparison matrix (sum 115, no scores) must be replaced by scored, evidence-linked evaluation inside each rewritten ADR.
