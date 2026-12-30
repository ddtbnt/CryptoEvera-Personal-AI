# CEPA-P01-MASTER-001 — 08 Security & Sandbox

Kế thừa [threat model Phase 0.3.1](../review/phase-03-1/05-THREAT-MODEL.md), [security implementation gates](../review/phase-03-1/06-SECURITY-IMPLEMENTATION-GATES.md), [context package security](../review/phase-03-1/07-CONTEXT-PACKAGE-SECURITY.md). ADR: [ADR-020 security boundary](../adr/ADR-020-security-boundary.md), [ADR-022 context package](../adr/ADR-022-context-package.md) — cả hai đang **Revise-blocking** trước code ở khu vực của chúng.

## Tài sản & tác nhân

Tài sản: tài liệu, metadata, chỉ mục, context package, prompt, model, API key (OS keychain), cấu hình, diagnostics, khóa ký. Tác nhân: tài liệu/workspace/website độc hại, người dùng local khác, tiến trình local độc hại, dependency/package/update bị xâm phạm. Biên: WebView↔native IPC, app↔sidecar (parser/runtime), app↔nhà cung cấp ngoài, app↔filesystem, app↔nguồn cập nhật.

## Cổng cứng trước prototype chạm file không tin cậy

1. **IPC allowlist + capability scope:** UI chỉ gọi được lệnh đã khai báo, với quyền tối thiểu; nội dung tài liệu (Markdown/HTML) không bao giờ thành lệnh.
2. **Path containment:** chuẩn hoá + kiểm tra đường dẫn nằm trong workspace được phép; chặn symlink/junction thoát biên, ZIP traversal, TOCTOU ở mức thiết kế cho phép và kiểm thử được.
3. **Parser/runtime sandbox fail-closed:** mỗi OS một profile sandbox tối thiểu; **không có sandbox thì tính năng không khả dụng**, không chạy không giới hạn. Không hứa sandbox tương đương giữa các OS — công bố ma trận từng OS.
4. **Giới hạn tài nguyên + timeout + kill** cho mọi sidecar ([09](09-RESOURCE-GOVERNANCE.md)); archive bomb/XXE/file phình phải bị chặn bởi giới hạn, không bởi hy vọng.
5. **Mạng mặc định cấm** cho parser/runtime; loopback (web UI của harness) phải có token + kiểm tra origin, chống port squatting/DNS rebinding.
6. **Secret** chỉ ở OS keychain; không ghi vào workspace/log/diagnostics. Đồng ý của người dùng **không** thay thế containment — giao diện phải nói rõ điều này.
7. **LLM không cấp quyền:** mọi hành động ghi/gửi/cài đặt đều qua policy xác định + xác nhận người dùng; prompt injection trong tài liệu được gắn nhãn dữ liệu, không phải chỉ thị.

## Context package & redaction (P6)

- Liệt kê toàn bộ byte sẽ gửi; kiểm tra/loại EXIF, sheet/comment ẩn, tracked changes, metadata ZIP; trích dẫn không lộ đường dẫn tuyệt đối.
- Duyệt theo đích đến cụ thể; hash bản xem trước = hash bản xuất (chống TOCTOU); cảnh báo clipboard; retention/deletion rõ ràng; audit không chứa nội dung.
- Phát hiện secret đo trên corpus giả lập, công bố false-negative rate (mục tiêu ≤ 5% ở [03](03-BENCHMARK-PROTOCOL.md)); **không** tuyên bố zero-leak.

## Kiểm thử bắt buộc (security suite = cổng Phase 1)

Markdown/HTML XSS→IPC, parser exploit mẫu, archive bomb, ZIP traversal, XXE, symlink/junction escape, SSRF qua URL import, DNS rebinding loopback, IPC không ủy quyền, model độc hại, update bị sửa/hạ cấp, rò rỉ qua metadata/diagnostics/clipboard, thu hồi quyền giữa job. Mỗi ca: kỳ vọng chặn được hoặc suy giảm an toàn; ca nào chưa chạy ghi `NOT MEASURED` trong [13](13-EXIT-REVIEW.md).

## Trạng thái hiện tại

Harness Python stdlib kiểm chứng được một phần contract (containment, redaction, loopback UI) ở mức prototype; sandbox hệ điều hành thật cho từng OS và signing/update integrity ([ADR-016](../adr/ADR-016-update-package-integrity.md)) **chưa** có bằng chứng. Người giữ khóa ký/chịu trách nhiệm ứng phó sự cố chưa được nêu tên — rủi ro mở ở [14](14-OPEN-RISKS.md).
