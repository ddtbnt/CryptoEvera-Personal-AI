# Implementation Roadmap

**Document:** CEPA-DESKTOP-INTELLIGENCE-001 · **Version:** 0.4.0 trial · **Date:** 2026-12-31 · **Status:** Proposed/trial, not owner-approved architecture.

## Purpose & scope
A Spec (xong bản này) → B Catalog foundation (candidate có provenance; Approved chờ owner) → C Hardware compatibility (ước tính + test; hiệu chuẩn máy thật còn mở) → D First-run wizard (xong thử nghiệm) → E Model Center (xem/chọn xong; tải/cài chờ Approved+runtime) → F Workspace readiness/templates/context (xong thử nghiệm) → G External AI (chưa) → H Release readiness (signing/benchmark/device lab còn mở).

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
