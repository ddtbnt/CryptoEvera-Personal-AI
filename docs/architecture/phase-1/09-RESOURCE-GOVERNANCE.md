# CEPA-P01-MASTER-001 — 09 Resource Governance

ADR liên quan: [ADR-013 resource governance](../adr/ADR-013-resource-governance.md), [ADR-008 job management](../adr/ADR-008-job-management.md). Ngân sách số ở [03](03-BENCHMARK-PROTOCOL.md); tài liệu này định nghĩa cơ chế và hành vi.

## Nguyên tắc resource-conscious

- Máy 8 GB RAM là baseline: tính năng lõi chạy tốt ở đó; tính năng nặng là tùy chọn, cài/chạy khi người dùng chọn.
- Mọi việc nền đều **hủy được, giới hạn được, quan sát được**: người dùng thấy job nào đang ăn CPU/RAM/disk và dừng được nó.
- Suy giảm phải **có thông báo**: giảm việc tùy chọn trước, không bao giờ âm thầm giết việc người dùng đang làm, không đánh đổi toàn vẹn workspace lấy tốc độ.

## Mô hình job duy nhất

Mọi tác vụ dài (scan, index, extraction, OCR, inference, tải/cài gói) đi qua một job model: trạng thái rõ ràng (queued/running/cancelling/done/failed), tiến độ, cancel/kill tiến trình con, output nguyên tử (ghi tạm → đổi tên nguyên tử), khôi phục sau crash không để dữ liệu nửa vời. Threshold: cancel dừng hẳn p95 ≤ 2 s, mất dữ liệu khi kill = 0 ([03](03-BENCHMARK-PROTOCOL.md)).

## Ngân sách & cơ chế theo OS

| Tài nguyên | Cơ chế | Lưu ý trung thực |
|---|---|---|
| CPU | Ưu tiên nền thấp hơn tương tác; giới hạn luồng theo profile | Windows priority class/Job Objects, macOS QoS, Linux nice/cgroups khi được phép |
| RAM | Trần mềm theo lớp job + theo dõi peak; vượt trần → dừng/suy giảm có thông báo | Không hứa trần cứng giống nhau mọi OS (đặc biệt macOS) — công bố ma trận |
| GPU/VRAM | Một inference nặng tại một thời điểm mặc định; nhường khi người dùng cần | Chỉ đo trên máy có GPU thật |
| Disk tạm | Hạn mức + dọn dẹp xác định; chỉ mục dựng lại được | Không phình âm thầm trong workspace người dùng |
| Pin/nhiệt | Hoãn việc nền khi pin yếu nếu API tin cậy tồn tại | Không có API tin cậy thì ghi `UNKNOWN`, không giả vờ biết |

Profile tài nguyên (tiết kiệm/cân bằng/hiệu năng) là lựa chọn của người dùng với hệ quả giải thích bằng số, không phải nhãn trang trí. Áp lực bộ nhớ: shed việc tùy chọn theo thứ tự công bố trước (index nền → extraction hàng loạt → inference), giữ tương tác và dữ liệu.

## Kiểm chứng (P5 + một phần P3/P4)

- Resource-pressure test trên máy 8 GB thật: chạy scan/index + inference (nếu có) đồng thời với tương tác; đạt khi suy giảm có thông báo, không mất dữ liệu, UI vẫn đáp ứng trong threshold tương tác của [03](03-BENCHMARK-PROTOCOL.md).
- Kill/crash giữa job ở nhiều điểm: output hoặc nguyên vẹn hoặc không tồn tại; khởi động lại khôi phục trạng thái nhất quán.
- Đo idle/peak RAM, CPU nền, disk tạm cho từng WP; số VM Linux ghi nhãn `VM-SHARED`, không thay máy thật ([02](02-REFERENCE-ENVIRONMENT.md)).

## Trạng thái hiện tại

Harness prototype thực hiện job cancel ở mức tiến trình Python; cơ chế OS-level (Job Objects/QoS/cgroups), trần bộ nhớ thật và pressure test 8 GB **chưa đo**. Đây là điều kiện exit, không phải việc "làm sau khi phát hành".
