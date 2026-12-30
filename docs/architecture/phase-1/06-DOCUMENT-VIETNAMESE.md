# CEPA-P01-MASTER-001 — 06 Document Handling & Vietnamese Search

ADR liên quan: [ADR-004 storage](../adr/ADR-004-storage-architecture.md), [ADR-005 search engine](../adr/ADR-005-search-engine.md), [ADR-006 file recognition](../adr/ADR-006-file-recognition.md), [ADR-014 document representation](../adr/ADR-014-document-representation.md), [ADR-015 document engines](../adr/ADR-015-document-engines.md).

## Phạm vi Phase 1

Chứng minh đường ống tối thiểu trên corpus cố định: **scan workspace → nhận diện loại file → trích xuất văn bản → lập chỉ mục FTS5 → tìm kiếm tiếng Việt có dấu/không dấu**. Chưa cam kết parser/OCR production; engine nặng (OCR, Office phức tạp, PDF scan) là ứng viên đo riêng, không mặc định đưa vào lõi resource-conscious.

## Nhận diện file (layered recognition)

Thứ tự: phần mở rộng → magic bytes → cấu trúc nội dung. Khi các lớp mâu thuẫn, kết quả là `CONFLICT/UNKNOWN` kèm lý do, không đoán bừa. File hỏng, file rỗng, file rất lớn, symlink/junction, tên file tiếng Việt có dấu và Unicode normalization khác nhau (NFC/NFD) đều là ca kiểm thử bắt buộc. Parser chạy trong biên isolation của [08](08-SECURITY-SANDBOX.md); file không tin cậy không được parse trong tiến trình chính.

## Trích xuất & biểu diễn

- Markdown/văn bản thuần là canonical, đọc được không cần ứng dụng; chỉ mục tìm kiếm là dữ liệu suy ra, **xóa đi dựng lại được**.
- Mỗi đoạn trích giữ provenance: file nguồn, vị trí (dòng/trang/mục), thời điểm trích, engine + version. Trích xuất thất bại phải báo lỗi phân loại, không im lặng bỏ qua (threshold ở [03](03-BENCHMARK-PROTOCOL.md)).
- Metadata nhạy cảm (EXIF, comment ẩn, tracked changes) không tự động đưa vào chỉ mục/context — xem [08](08-SECURITY-SANDBOX.md).

## Tìm kiếm tiếng Việt với FTS5 (P3)

SQLite 3.45.1 trong môi trường Linux hiện có hỗ trợ FTS5 (đã kiểm chứng, [02](02-REFERENCE-ENVIRONMENT.md)). Điều phải đo trên corpus, không giả định:

| Câu hỏi | Cách đo |
|---|---|
| Truy vấn không dấu có tìm được tài liệu có dấu? | Cặp truy vấn–tài liệu kỳ vọng; threshold ≥ 95% ([03](03-BENCHMARK-PROTOCOL.md)) |
| Truy vấn có dấu có xếp hạng đúng hơn không dấu? | So sánh thứ hạng kỳ vọng trên cùng corpus |
| Chuẩn hoá dấu/Unicode (NFC/NFD, dấu thanh tổ hợp) | Tài liệu cùng nội dung ở các dạng chuẩn hoá khác nhau |
| Tokenizer FTS5 mặc định có cắt sai từ tiếng Việt? | Truy vấn từ ghép, tên riêng, số + đơn vị |
| Hiệu năng | Search p95 ≤ 1 s; thời gian index 1k/10k file theo [03](03-BENCHMARK-PROTOCOL.md) |

Nếu FTS5 mặc định không đạt, phương án (cột văn bản đã bỏ dấu song song, tokenizer tùy chỉnh, hoặc engine khác theo ADR-005) phải được đo trên **cùng corpus** rồi mới quyết — không đổi engine theo cảm tính.

## Corpus cố định

Corpus versioned trong repo (dữ liệu giả lập, không chứa tài liệu cá nhân): Markdown/văn bản tiếng Việt có dấu, không dấu, trộn Anh–Việt; file Office/PDF mẫu nếu engine cho phép; file hỏng/lạ/trùng tên khác chuẩn hoá. Mỗi lần sửa corpus tăng version và đo lại; kết quả cũ không so trực tiếp với corpus mới.

## Ngoài scope

OCR tiếng Việt chất lượng production, dịch máy, embedding/vector search bắt buộc. Các mục này chỉ vào khi có bằng chứng nhu cầu + ngân sách tài nguyên; Phase 1 ghi chúng là câu hỏi mở ở [14](14-OPEN-RISKS.md) nếu chưa đo.
