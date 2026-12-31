# Model Compatibility Specification

**Document:** CEPA-DESKTOP-INTELLIGENCE-001 · **Version:** 0.4.0 trial · **Date:** 2026-12-31 · **Status:** Proposed/trial, not owner-approved architecture.

## Purpose & scope
Bộ nhớ ước tính = weights + KV (params×0,045 GB mỗi 8k context, hệ số kế hoạch chưa hiệu chuẩn) + overhead 0,6 GB, cộng margin 20%. Ổ đĩa an toàn = size×2 + dự phòng 2 GB. Dùng RAM trống hiện tại cho estimated, RAM tổng cho limited; kiểm tra lại trước tải và trước inference. GPU chỉ tính sau probe ladder Detected→Driver→Backend→Runtime→Init→Inference; hiện GPU/backend = chưa kiểm chứng, mặc định CPU. Không cộng RAM+VRAM khi shared/partial offload.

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
