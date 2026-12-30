# CEPA-P01-MASTER-001 — 07 Local AI Runtime

ADR liên quan: [ADR-019 AI runtime](../adr/ADR-019-ai-runtime.md) (runtime adapter; llama.cpp là ứng viên đầu), [ADR-011 model compatibility](../adr/ADR-011-model-compatibility.md), [ADR-010 GPU compatibility](../adr/ADR-010-gpu-compatibility.md).

## Vị trí của AI trong sản phẩm

AI local là **tùy chọn**: workspace, tài liệu và tìm kiếm phải hữu ích đầy đủ khi không có model, không GPU, không mạng (independent + resource-conscious). Không tài khoản cloud bắt buộc; xử lý ngoài máy chỉ khi người dùng đồng ý rõ ràng cho từng lần gửi (context package ở [08](08-SECURITY-SANDBOX.md)).

## Kiến trúc đo trong Phase 1

- **Runtime adapter:** lõi gọi runtime qua interface hẹp (load model, generate, cancel, đo tài nguyên); thay runtime không sửa lõi. llama.cpp là ứng viên đầu để hiệu chuẩn, **chưa** phải lựa chọn đã chốt.
- **Sidecar isolation:** runtime chạy tiến trình riêng, giới hạn tài nguyên + kill được ([09](09-RESOURCE-GOVERNANCE.md)); crash của runtime không kéo sập workspace.
- **Không auto-download** model/engine trong Phase 1; mọi artifact đo phải ghi nguồn, version, checksum và giấy phép. Model chưa qua kiểm tra giấy phép thì không đưa vào catalog khuyên dùng.

## Hiệu chuẩn bộ nhớ (P4) — câu hỏi trung tâm

Công thức dự đoán phải tính đủ: `weights + KV cache (theo context length) + overhead runtime + buffer backend + headroom hệ điều hành`. RAM và VRAM **không cộng dồn** khi shared memory hoặc partial offload. P4 đo:

| Hạng mục | Yêu cầu bằng chứng |
|---|---|
| Dự đoán vs đo thật (peak RAM/VRAM) | Sai số trong bound công bố **trước** khi đo; vượt bound = FAIL ([03](03-BENCHMARK-PROTOCOL.md)) |
| Thời gian load model | p50/p95 trên reference environment |
| Tốc độ sinh token theo backend | Chỉ báo số đo trên máy cụ thể; không lấy số nhà cung cấp |
| Hành vi khi thiếu bộ nhớ | Suy giảm có thông báo hoặc từ chối rõ ràng; không swap thrashing im lặng, không crash mất dữ liệu |
| Cancel giữa chừng | Dừng trong ngân sách cancel của [03](03-BENCHMARK-PROTOCOL.md), giải phóng bộ nhớ |

Backend đo theo máy thật có sẵn (CPU trước; CUDA/Vulkan/Metal/DirectML khi có phần cứng). Môi trường Linux VM hiện tại không có GPU thật và Windows còn `UNKNOWN` ([02](02-REFERENCE-ENVIRONMENT.md)) nên **chưa có số runtime nào** được tuyên bố trong Phase 1 tính đến 2026-12-30.

## Tương thích & khuyên dùng model

Khuyến nghị model chỉ xuất phát từ detection ([05](05-HARDWARE-DETECTION.md)) + công thức đã hiệu chuẩn + giấy phép đã kiểm tra. Ba mức `Compatible/Marginal/Unknown` kèm giải thích bằng số; false "Compatible" = 0. Chưa hiệu chuẩn xong thì giao diện phải nói "chưa đủ bằng chứng", không khuyên bừa theo dung lượng file.

## Ngoài scope Phase 1

Huấn luyện/fine-tune, agent tự hành có quyền ghi hệ thống, gọi tool không qua xác nhận, đồng bộ cloud. LLM không bao giờ là bên cấp quyền (xem [08](08-SECURITY-SANDBOX.md)).
