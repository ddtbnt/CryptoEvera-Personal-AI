# CEPA-P01-MASTER-001 — 03 Benchmark Protocol & Thresholds

**Nguyên tắc:** threshold trong tài liệu này được **chốt trước khi đo** (kế thừa [Phase 0.3.1 acceptance criteria](../review/phase-03-1/13-PHASE-1-ACCEPTANCE-CRITERIA.md) và [performance/resource gates](../review/phase-03-1/09-PERFORMANCE-AND-RESOURCE-GATES.md)). Không nới threshold sau khi thấy kết quả; muốn đổi phải tăng phiên bản protocol, ghi lý do và đo lại từ đầu. Threshold là **mục tiêu phải đạt**, không phải kết quả đã đạt.

## Phương pháp chung

- Mỗi phép đo ghi: máy/OS/build/phiên bản phần mềm (theo [02](02-REFERENCE-ENVIRONMENT.md)), corpus + version, số lần lặp, **p50 / p95 / max**, điều kiện nguồn điện và tải nền.
- Tối thiểu 20 lần lặp cho latency tương tác, 5 lần cho tác vụ dài (scan/index/model load); bỏ lần warm-up đầu tiên và ghi rõ đã bỏ.
- Cold = tiến trình mới + cache OS lạnh ở mức khả thi; warm = lần chạy tiếp theo. Báo cáo riêng cold/warm.
- Kết quả thô lưu kèm báo cáo (file trong repo hoặc đính kèm PR); chỉ báo cáo số tổng hợp mà không có dữ liệu thô = chưa đạt yêu cầu bằng chứng.
- Đo trên VM Linux dùng chung phải ghi nhãn `VM-SHARED` và không dùng để kết luận cho Windows/máy thật.

## Threshold đã chốt

### Tương tác & khởi động (giữ nguyên mục tiêu PRD/Phase 0.3.1)

| Chỉ số | Threshold | Ghi chú |
|---|---|---|
| Cold startup (tới tương tác được) | p95 ≤ 5 s | Trên reference low-resource 8 GB |
| Navigation giữa màn hình chính | p95 ≤ 200 ms | Corpus workspace cố định |
| Editor input latency | p95 ≤ 100 ms | Tài liệu Markdown cố định |
| Search (FTS5, corpus cố định) | p95 ≤ 1 s | Gồm truy vấn tiếng Việt có/không dấu |

### Workspace slice (harness Python stdlib + bản framework sau này)

| Chỉ số | Threshold | Ghi chú |
|---|---|---|
| Scan + recognition 1.000 file | p95 ≤ 10 s | Corpus cố định, gồm file lạ/hỏng |
| Scan + recognition 10.000 file | p95 ≤ 60 s | Không khóa UI; có tiến độ + cancel |
| Extraction tài liệu văn bản thường | ≥ 95% file trong corpus trích đúng nội dung kỳ vọng | Lỗi phải phân loại, không im lặng |
| FTS5 tiếng Việt: truy vấn không dấu tìm được tài liệu có dấu | ≥ 95% cặp truy vấn–tài liệu kỳ vọng trong corpus | Corpus ở [06](06-DOCUMENT-VIETNAMESE.md) |
| Job cancel: từ lệnh hủy tới khi dừng hẳn | p95 ≤ 2 s | Không để tiến trình con mồ côi |
| Idle RAM của slice (sau khi mở workspace, không job) | ≤ 300 MB | Không gồm model AI |
| Peak RAM khi scan/index 10.000 file | ≤ 1 GB | Trên máy 8 GB, không swap thrashing |

### Độ đúng (không thương lượng)

| Chỉ số | Threshold |
|---|---|
| False "Compatible" (báo chạy được nhưng thực tế không) | **= 0** trên ma trận [05](05-HARDWARE-DETECTION.md) |
| Mất dữ liệu khi kill/crash giữa job | **= 0** — output nguyên tử hoặc không có output |
| Sandbox không khả dụng → tính năng vẫn chạy không sandbox | **= 0** — phải fail-closed ([08](08-SECURITY-SANDBOX.md)) |
| Redaction false-negative trên corpus bí mật giả lập | Công bố tỷ lệ đo được; mục tiêu ≤ 5% và **không** tuyên bố zero-leak |
| Dự đoán bộ nhớ model so với đo thật | Trong bound công bố trước khi đo P4; vượt bound = chưa đạt, không sửa bound hậu nghiệm |

### Framework (P1, đo khi build được trên Windows — xem [04](04-FRAMEWORK-FEASIBILITY.md))

| Chỉ số | Threshold |
|---|---|
| Installer size (bản lõi, không model) | ≤ 150 MB mỗi OS |
| Idle RAM shell trống | ≤ 250 MB |
| Cold startup | Như bảng tương tác ở trên |

## Cách phán quyết

Mỗi chỉ số: `PASS` (đạt threshold trên đúng reference environment) / `FAIL` (đo được nhưng không đạt) / `NOT MEASURED` (chưa đo — không tính là pass). Exit review ([13](13-EXIT-REVIEW.md)) chỉ dựa trên `PASS`/`FAIL` có dữ liệu thô; `NOT MEASURED` phải liệt kê kèm lý do và kế hoạch đo.
