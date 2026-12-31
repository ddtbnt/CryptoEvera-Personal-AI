# Desktop Ui Ux Specification

**Document:** CEPA-DESKTOP-INTELLIGENCE-001 · **Version:** 0.4.0 trial · **Date:** 2026-12-31 · **Status:** Proposed/trial, not owner-approved architecture.

## Purpose & scope
Giữ shell 0.3.0 (sidebar/chat/inspector, Light/Dark) + wizard first-run, tab Mô hình AI, tab Dự án. Hiện rõ workspace, hồ sơ công việc, mô hình đã chọn, runtime, local vs external, trạng thái tương thích. Mọi nút bấm được đều có hành vi thật; tính năng chưa có ghi lý do chặn.

## Requirements & architecture implications
- Recognize → Understand → Evaluate → Recommend → Confirm → Execute → Verify.
- Dữ liệu dự án của người dùng độc lập với mô hình; Markdown/file thường là nguồn sự thật.
- Không nút chết, không AI giả, không số liệu bịa; trạng thái chưa kiểm chứng phải ghi rõ.

## Security considerations
Local-first, không telemetry/tải lên; mọi tải/cài/chuyển dữ liệu ra ngoài cần đồng ý tường minh; checksum bắt buộc trước tải tự động.

## Acceptance criteria
Hành vi tương ứng có test tự động hoặc ghi rõ là chưa triển khai kèm lý do chặn và quyết định owner cần thiết.

## Dependencies & open questions
Xem OWNER_DECISIONS_REQUIRED.md; ADR liên quan vẫn Proposed.

## References
CEPA-DESKTOP-INTELLIGENCE-001, CEPA-P02-UIUX-001, docs/architecture/phase-2/UIUX-IMPLEMENTATION-AUDIT.md.
