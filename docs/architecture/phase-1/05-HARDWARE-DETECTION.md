# CEPA-P01-MASTER-001 — 05 Hardware Detection & Compatibility

ADR liên quan: [ADR-009 environment intelligence](../adr/ADR-009-environment-intelligence.md), [ADR-010 GPU compatibility](../adr/ADR-010-gpu-compatibility.md) (accept-in-principle ở Phase 0.3.1: probe ladder + isolation), [ADR-011 model compatibility](../adr/ADR-011-model-compatibility.md).

## Nguyên tắc

- **Probe, đừng đoán:** chỉ báo điều đã kiểm chứng được trên máy đó; không suy từ tên model GPU/dung lượng file.
- **Unknown ≠ Compatible:** không đo được thì trạng thái là `UNKNOWN`, không mặc định "chạy được".
- **False "Compatible" = 0** là threshold cứng ([03](03-BENCHMARK-PROTOCOL.md)): báo sai "chạy được" nguy hiểm hơn báo thừa "chưa chắc".
- Detection (đọc cấu hình) tách khỏi evaluation (kết luận tương thích) và tách khỏi installation (cài đặt — cần ủy quyền riêng).

## Trường dữ liệu tối thiểu phải nhận diện

| Nhóm | Trường | Nguồn kiểm chứng |
|---|---|---|
| CPU | model, nhân/luồng, kiến trúc (x86_64/ARM64), tập lệnh liên quan (AVX2/AVX-512/NEON) | API hệ điều hành, không parse chuỗi đoán |
| RAM | tổng, khả dụng tại thời điểm đo | API hệ điều hành |
| GPU | hãng/model, VRAM riêng hay shared, driver version | API đồ họa/driver; shared memory ghi rõ là shared |
| Backend tính toán | CPU / CUDA / Vulkan / Metal / DirectML…: có mặt **và** chạy thử được | Probe ladder của ADR-010: hiện diện → khởi tạo → chạy kernel nhỏ → đo |
| Disk | trống, loại (SSD/HDD nếu biết) | API hệ điều hành |
| OS | edition, build/version, kiến trúc | API hệ điều hành |

Mỗi trường kèm mức tin cậy: `MEASURED` (đo/probe trực tiếp) / `REPORTED` (OS/driver khai) / `UNKNOWN`. Giao diện phải hiển thị mức này, không trình bày số `REPORTED` như số đo.

## Ground truth & ma trận kiểm chứng (P2)

- Mỗi máy đo có bản ground truth độc lập (thông số nhà sản xuất + kiểm tra tay bằng công cụ hệ thống) để đối chiếu detection.
- Ma trận tối thiểu: máy Windows của owner (hiện `UNKNOWN` — xem [02](02-REFERENCE-ENVIRONMENT.md)), Linux VM hiện có (chỉ kiểm chứng đường code Linux, không đại diện desktop), cộng thêm máy cộng đồng đóng góp theo mẫu ở [11](11-COMMUNITY-STRATEGY.md) khi có.
- Ca biên bắt buộc: iGPU shared memory, GPU rời VRAM nhỏ, driver cũ/thiếu, máy ảo không GPU, RAM 8 GB, disk gần đầy. Chưa có máy cho ca nào thì ghi `NOT MEASURED`, không kết luận thay.

## Từ detection tới compatibility

Kết luận tương thích model dùng công thức tài nguyên ở [07](07-LOCAL-AI-RUNTIME.md) (weights + KV cache + overhead + buffer + headroom hệ điều hành; RAM/VRAM không cộng dồn khi shared/partial offload). Kết luận có ba mức: `Compatible` (đủ bằng chứng + biên an toàn) / `Marginal` (sát giới hạn, nêu rõ rủi ro) / `Unknown/Incompatible`. Mọi kết luận phải giải thích được bằng số đầu vào — người dùng xem được "vì sao".

## Trạng thái hiện tại

Harness trong `experiments/phase-1/workspace-slice/` thực hiện hardware detection + compatibility ở mức prototype. Trên Linux VM, số đo được chỉ gồm CPU cấp phát/RAM/disk của VM ([02](02-REFERENCE-ENVIRONMENT.md)); GPU và toàn bộ Windows còn `UNKNOWN`. P2 chưa đạt exit cho tới khi có ma trận trên máy thật với false-Compatible = 0.
