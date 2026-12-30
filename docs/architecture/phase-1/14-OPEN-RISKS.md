# CEPA-P01-MASTER-001 — 14 Open Risks & Decisions

Mỗi rủi ro ghi điều kiện chặn và hành động tiếp theo. Rủi ro không biến mất vì đã được viết ra; nó chỉ đóng khi bằng chứng/quyết định tương ứng tồn tại.

## Rủi ro chặn đo lường (blocking)

| # | Rủi ro / thiếu hụt | Hệ quả | Điều kiện mở khóa |
|---|---|---|---|
| R1 | Máy Windows của owner chưa có số (`UNKNOWN` toàn bộ ở [02](02-REFERENCE-ENVIRONMENT.md)) | P1/P2/P4 và exit gate Windows-first không phán quyết được | Owner cung cấp cấu hình + chạy protocol trên máy thật |
| R2 | Không cargo/rustc trong môi trường hiện tại | Tauri chưa build được; P1 `BLOCKED` ([04](04-FRAMEWORK-FEASIBILITY.md)) | Cài Rust toolchain ở máy Windows/CI được phép |
| R3 | Chưa có macOS/Linux desktop thật + CI tương ứng | Contract test đa OS chưa chạy; không công bố tier ngoài Windows | Máy/CI + người phụ trách từng OS |
| R4 | Signing/notarization/key custody chưa có người chịu trách nhiệm (`UNASSIGNED`) | Không installer/update chính thức; ADR-016/021 chưa disposition | Owner nêu tên người giữ khóa + quy trình xoay/thu hồi |
| R5 | Decision sheet Phase 0.3.1 (D1–D9) chưa ký trong repo | Định hướng Phase 1 đã ghi ở [README](README.md) nhưng PRD/ADR chưa được sửa chính thức | Owner ký hoặc ghi quyết định tương đương vào repo |

## Rủi ro kỹ thuật

| # | Rủi ro | Giảm thiểu trong Phase 1 |
|---|---|---|
| R6 | Framework chọn sai vì đo trên VM thay máy thật | Chỉ quyết P1 bằng số Windows thật; số VM ghi nhãn `VM-SHARED` ([03](03-BENCHMARK-PROTOCOL.md)) |
| R7 | FTS5/tokenizer xử lý tiếng Việt không đạt threshold | Đo trên corpus cố định; phương án thay thế đo cùng corpus trước khi đổi ([06](06-DOCUMENT-VIETNAMESE.md)) |
| R8 | Dự đoán bộ nhớ model sai → false "Compatible" | Bound công bố trước, false-Compatible = 0, mức `Marginal/Unknown` trung thực ([05](05-HARDWARE-DETECTION.md), [07](07-LOCAL-AI-RUNTIME.md)) |
| R9 | Sandbox từng OS không tương đương, parser exploit | Fail-closed, ma trận sandbox từng OS, security suite là cổng ([08](08-SECURITY-SANDBOX.md)) |
| R10 | Redaction sót secret (false-negative) | Công bố tỷ lệ đo, duyệt theo đích, không tuyên bố zero-leak ([08](08-SECURITY-SANDBOX.md)) |
| R11 | Scope phình: nhiều OS × packaging × GPU backend vượt nguồn lực đội nhỏ/cộng đồng | Windows-first execution, tier theo bằng chứng, hoãn ARM64/Intel Mac ([10](10-CROSS-PLATFORM-CONTRACTS.md)) |
| R12 | Giấy phép engine/model/OCR chặn phân phối | Kiểm tra giấy phép trước catalog; chưa rõ thì không khuyên dùng ([07](07-LOCAL-AI-RUNTIME.md), [11](11-COMMUNITY-STRATEGY.md)) |
| R13 | WebView2/engine hệ thống thiếu hoặc cũ trên máy người dùng Windows | Đo trong P1 trên máy thật; phương án dự phòng phải có trước cam kết hỗ trợ |
| R14 | Ngân sách/thời gian đo không đủ cho P1–P6 đầy đủ | Partial exit có chủ đích: owner chọn WP ưu tiên, phần còn lại ghi `NOT MEASURED` ([13](13-EXIT-REVIEW.md)) |

## Câu hỏi mở cần owner quyết

1. Ký decision sheet / sửa văn bản PRD từ Windows-first sang cross-platform by design + Windows-first execution? (R5)
2. Tier chính thức đầu tiên gồm OS nào, distro Linux LTS nào được nêu tên? ([10](10-CROSS-PLATFORM-CONTRACTS.md))
3. Ai giữ khóa ký, CI và device lab; ngân sách cho việc đó? (R3/R4)
4. Runtime/model đầu tiên được phép đo là gì, giấy phép đã kiểm tra chưa? ([07](07-LOCAL-AI-RUNTIME.md))
5. Mức rủi ro chấp nhận cho partial exit nếu Windows/macOS chưa đo đủ? (R14)

Chưa có câu trả lời thì trạng thái giữ nguyên `OPEN`; không mặc định coi im lặng là đồng ý.
