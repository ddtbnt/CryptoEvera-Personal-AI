# CEPA-P01-MASTER-001 — 12 ADR Evidence Map

Toàn bộ [ADR-001–022](../adr/README.md) đang **Proposed — none Accepted**. Disposition khuyến nghị của [Phase 0.3.1](../review/phase-03-1/10-ADR-VERIFICATION-AND-CLOSURE.md): ADR-010 accept-in-principle; 001/005/015/017/018/019 requires-experiment; 002/012/016/021 requires-owner-decision; còn lại revise (020/022 blocking). Phase 1 tạo bằng chứng để disposition lại — tài liệu này **không** tự chấp nhận ADR nào.

## Ánh xạ ADR ↔ bằng chứng Phase 1

| ADR | Chủ đề | WP / tài liệu | Bằng chứng cần để disposition |
|---|---|---|---|
| 001 | Desktop framework | P1 · [04](04-FRAMEWORK-FEASIBILITY.md) | Build Tauri+Electron trên Windows thật, đo theo [03](03-BENCHMARK-PROTOCOL.md) |
| 002 | Cross-platform core | [10](10-CROSS-PLATFORM-CONTRACTS.md) | Quyết định owner + contract test trên tier cam kết |
| 003 | OS adapters | [10](10-CROSS-PLATFORM-CONTRACTS.md) | Adapter thật ít nhất Windows + một OS nữa, hoặc ghi rõ chưa có |
| 004 | Storage | P3 · [06](06-DOCUMENT-VIETNAMESE.md) | Chỉ mục xóa/dựng lại được; khôi phục sau crash |
| 005 | Search engine | P3 · [06](06-DOCUMENT-VIETNAMESE.md) | FTS5 tiếng Việt trên corpus cố định vs threshold |
| 006 | File recognition | P3 · [06](06-DOCUMENT-VIETNAMESE.md) | Ma trận nhận diện gồm file xung đột/hỏng |
| 007 | Capability catalog | [01](01-EXECUTION-PLAN.md) | Catalog tối thiểu + planning xác định, không workflow engine |
| 008 | Job management | P5 · [09](09-RESOURCE-GOVERNANCE.md) | Cancel/kill/crash recovery đo được |
| 009 | Environment intelligence | P2 · [05](05-HARDWARE-DETECTION.md) | Detection vs ground truth |
| 010 | GPU verification ladder | P2/P4 · [05](05-HARDWARE-DETECTION.md) | Probe ladder chạy trên GPU thật; false-Compatible = 0 |
| 011 | Model compatibility formula | P4 · [07](07-LOCAL-AI-RUNTIME.md) | Sai số dự đoán bộ nhớ trong bound công bố trước |
| 012 | Adaptive installation | — | Quyết định owner; Phase 1 chỉ manifest prototype 1–2 gói nếu được phép |
| 013 | Resource governance | P5 · [09](09-RESOURCE-GOVERNANCE.md) | Pressure test 8 GB, suy giảm có thông báo |
| 014 | Document representation | P3 · [06](06-DOCUMENT-VIETNAMESE.md) | Provenance trích xuất kiểm chứng được |
| 015 | Document engines | P3 · [06](06-DOCUMENT-VIETNAMESE.md) | Engine ứng viên đo trên cùng corpus + giấy phép |
| 016 | Update/package integrity | [08](08-SECURITY-SANDBOX.md) | Quyết định signing/key custody trước code update |
| 017 | Frontend | P1 · [04](04-FRAMEWORK-FEASIBILITY.md) | Slice thật đo startup/input latency/IME |
| 018 | Markdown editor | P1 · [04](04-FRAMEWORK-FEASIBILITY.md) | Editor latency + IME tiếng Việt trên Windows |
| 019 | AI runtime | P4 · [07](07-LOCAL-AI-RUNTIME.md) | Adapter + hiệu chuẩn llama.cpp (ứng viên đầu) |
| 020 | Security boundary | P5/P6 · [08](08-SECURITY-SANDBOX.md) | Threat model + sandbox fail-closed + security suite |
| 021 | Packaging channels | [10](10-CROSS-PLATFORM-CONTRACTS.md) | Quyết định owner + installer ký thật từng OS cam kết |
| 022 | Context package | P6 · [08](08-SECURITY-SANDBOX.md) | Redaction corpus, false-negative công bố |

## Quy tắc viết lại ADR khi có bằng chứng

Mẫu bắt buộc: context/problem/requirements/options/criteria/evidence/decision/consequences/security/platform/resource/operational/rejected alternatives/reversal cost/kill criteria/reconsideration conditions/owner/date. Không boilerplate, không tham chiếu vòng. ADR chỉ chuyển Accepted khi bằng chứng trong bảng trên tồn tại và owner ký; thiếu bằng chứng thì giữ Proposed/Revise và ghi rõ thiếu gì trong [13](13-EXIT-REVIEW.md).
