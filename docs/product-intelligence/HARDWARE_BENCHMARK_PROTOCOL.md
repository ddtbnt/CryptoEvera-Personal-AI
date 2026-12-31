# Hardware Benchmark Protocol

**Document:** CEPA-DESKTOP-INTELLIGENCE-001 · **Version:** 0.4.0 trial · **Date:** 2026-12-31 · **Status:** Proposed/trial, not owner-approved architecture.

## Purpose & scope
Đo load time, cold start, TTFT, tok/s, RAM peak, context behavior, ổn định; p50/p95/max; ghi device/OS/driver/runtime/model revision/quant/context/backend. Ma trận 8/16/24–32 GB, CPU-only, iGPU, GPU rời, VRAM nhỏ, driver cũ, disk thấp. Chưa đo = NOT MEASURED, không bịa. Tiếng Việt: hiểu, viết, kỹ thuật, tóm tắt, hỏi đáp tài liệu dài, reasoning, trích xuất cấu trúc, trộn Anh–Việt, giải thích code.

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
