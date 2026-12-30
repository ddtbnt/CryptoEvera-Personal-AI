# CEPA-P01-MASTER-001 — 04 Framework Feasibility (Tauri / Electron)

**Trạng thái: CHƯA BUILD — chưa có kết luận.** ADR liên quan: [ADR-001 desktop framework](../adr/ADR-001-desktop-framework.md) (Proposed), [ADR-017 frontend](../adr/ADR-017-frontend-architecture.md), [ADR-018 editor](../adr/ADR-018-markdown-editor.md).

## Sự thật hiện tại (2026-12-30)

- Môi trường Linux hiện có **không có cargo/rustc** (đã kiểm chứng, xem [02](02-REFERENCE-ENVIRONMENT.md)) → không build được Tauri tại đây.
- **Chưa có máy Windows đo được** (bảng Windows còn `UNKNOWN`) → chưa build/đo được bản Windows của bất kỳ framework nào, chưa kiểm chứng WebView2, signing hay installer Windows.
- Node v24.22.1 có trên Linux, nhưng Electron **chưa được build** trong Phase 1; build thử trên Linux VM dùng chung cũng không trả lời được câu hỏi Windows-first (startup/RAM/installer/signing trên Windows thật).
- Prototype Python stdlib (`experiments/phase-1/workspace-slice/`, web UI localhost) là harness đo contract/workflow, **không** phải ứng viên framework và không dùng để suy ra hiệu năng Tauri/Electron.

Vì vậy mọi so sánh Tauri vs Electron trong repo hiện nay là phân tích tài liệu, **không phải bằng chứng đo**. Không chọn framework trước P1.

## P1 phải làm gì để quyết được

Cùng một vertical slice (mở workspace → scan → search tiếng Việt → mở tài liệu → job cancel) build bằng cả Tauri và Electron, đo theo [03](03-BENCHMARK-PROTOCOL.md) trên:

1. Windows phần cứng thật của owner (quyết định chính — Windows-first execution).
2. Linux desktop/VM (tham chiếu, ghi nhãn môi trường).
3. macOS Apple Silicon khi có máy/CI — chưa có thì ghi `NOT MEASURED`, không suy diễn.

Tiêu chí chấm (trọng số chốt trước khi đo, ghi vào báo cáo P1): cold startup, idle/peak RAM, installer size, độ khó sandbox/IPC allowlist ([08](08-SECURITY-SANDBOX.md)), accessibility/keyboard, IME tiếng Việt trong editor, signing/notarization/packaging mỗi OS, tốc độ phát triển của đội nhỏ/cộng đồng, giấy phép và sức khỏe upstream.

## Ràng buộc resource-conscious & independent

- Shell lõi phải chạy tốt trên máy 8 GB **không có model AI**; ngân sách ở [03](03-BENCHMARK-PROTOCOL.md) (installer ≤ 150 MB, idle ≤ 250 MB) là cổng cứng, không phải mục tiêu trang trí.
- Không framework nào được kéo theo phụ thuộc cloud/account bắt buộc; WebView/engine hệ thống phải có phương án khi máy người dùng thiếu/cũ (đặc biệt WebView2 trên Windows cũ — cần đo, chưa có số).
- Logic lõi nằm sau contract ([10](10-CROSS-PLATFORM-CONTRACTS.md)) để đổi shell không viết lại core; chi phí đảo ngược ghi trong ADR-001 khi disposition.

## Điều kiện mở khóa P1

- [ ] Cài Rust toolchain ở môi trường build được phép (máy Windows của owner hoặc CI) — hiện `NOT AVAILABLE`.
- [ ] Bảng Windows ở [02](02-REFERENCE-ENVIRONMENT.md) có số thật.
- [ ] Người chịu trách nhiệm signing/packaging được nêu tên hoặc ghi `UNASSIGNED` ở [14](14-OPEN-RISKS.md).

Chưa đủ ba điều kiện trên, P1 ở trạng thái `BLOCKED — NOT MEASURED`; các WP khác (P2/P3/P5/P6 qua harness) vẫn tiến hành được nhưng không thay kết luận framework.
