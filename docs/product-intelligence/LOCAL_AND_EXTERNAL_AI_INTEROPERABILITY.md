# Local And External Ai Interoperability

**Document:** CEPA-DESKTOP-INTELLIGENCE-001 · **Version:** 0.4.0 trial · **Date:** 2026-12-31 · **Status:** Proposed/trial, not owner-approved architecture.

## Purpose & scope
Local và external độc lập, không tự chuyển local→cloud khi lỗi. Trước chuyển dữ liệu ra ngoài phải hiện dữ liệu gì, gửi cho ai, có đính kèm không, và chờ đồng ý. Bản 0.4.0 chỉ có Ollama local tùy chọn do người dùng tự cấu hình; chưa adapter cloud.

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
