# Owner Decisions Required

**Document:** CEPA-DESKTOP-INTELLIGENCE-001 · **Version:** 0.4.0 trial · **Date:** 2026-12-31 · **Status:** Proposed/trial, not owner-approved architecture.

## Purpose & scope
1) Runtime duy nhất llama.cpp CPU+Vulkan, bỏ Ollama companion? 2) Duyệt catalog Approved đầu tiên + tiêu chí tiếng Việt/license + ai ký catalog. 3) Ngưỡng reserve/margin/context mặc định sau hiệu chuẩn. 4) Host/mirror mô hình + chi phí. 5) Signing installer/catalog + key custody. 6) Gemma Terms có chấp nhận không. 7) Device lab chứng minh false-compatible=0. ADR-010/011/012/016/019/021 vẫn Proposed, không tự Accepted.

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
