# CEPA-P01-MASTER-001 — 11 Community Strategy

Định hướng independent/community: dự án không phụ thuộc một nhà cung cấp, và bằng chứng kỹ thuật mở để cộng đồng kiểm chứng. Nền hiện có: [GOVERNANCE.md](../../../GOVERNANCE.md), [CONTRIBUTING.md](../../../CONTRIBUTING.md), giấy phép Apache-2.0 cho phần dự án tự viết.

## Cộng đồng đóng góp gì trong Phase 1

| Đóng góp | Giá trị | Yêu cầu bằng chứng |
|---|---|---|
| Benchmark trên máy thật đa dạng (Windows/macOS/Linux, iGPU/GPU rời, 8 GB) | Lấp ma trận [05](05-HARDWARE-DETECTION.md) mà một máy của owner không phủ được | Mẫu báo cáo ở [03](03-BENCHMARK-PROTOCOL.md): máy/OS/version/corpus/p50/p95/max + dữ liệu thô |
| Corpus tiếng Việt giả lập | Kiểm chứng [06](06-DOCUMENT-VIETNAMESE.md) ngoài dữ liệu của đội lõi | Dữ liệu tự tạo/được phép chia sẻ; không dữ liệu cá nhân |
| Rà soát bảo mật/giấy phép | Kiểm chứng [08](08-SECURITY-SANDBOX.md), catalog ứng viên | Báo cáo qua kênh riêng cho lỗ hổng; nguồn chính thức cho giấy phép |
| Dịch thuật, accessibility, tài liệu | Mở rộng người dùng thật | Thuật ngữ nhất quán; kiểm thử IME/keyboard/screen reader khi có bản build |
| Code prototype/test | Tăng tốc P1–P6 | PR nhỏ, test kèm theo, không binary/model weights khi chưa duyệt giấy phép |

## Quy tắc giữ chất lượng bằng chứng

- Tuyên bố phần cứng/hiệu năng không kèm máy/OS/phương pháp = ý kiến, không vào bảng kết quả.
- Không xếp hạng/khuyên dùng công cụ hay model theo độ phổ biến; chỉ theo bằng chứng + giấy phép + bảo mật. Chưa có ứng viên nào được "Approved" chỉ vì cộng đồng thích.
- Không tài trợ/đặt chỗ trả phí không công bố trong catalog; xung đột lợi ích phải khai báo.
- Số đo cộng đồng ghi nguồn máy đóng góp; kết quả không tái lập được thì đánh dấu, không xóa âm thầm.

## Governance & quyết định

Owner (CryptoEvera) giữ quyết định sản phẩm/phát hành; maintainer rà soát đóng góp, cổng giấy phép/bảo mật; quyết định kiến trúc lớn ghi thành ADR với bằng chứng và phương án bị loại ([12](12-ADR-EVIDENCE.md)). Tham gia không bảo đảm được chấp nhận — nhưng lý do từ chối phải nêu được bằng tiêu chí công bố trước.

## Bảo vệ người đóng góp và người dùng

- Không yêu cầu dữ liệu cá nhân/tài liệu thật để benchmark; corpus và script đo chạy local, kết quả gửi đi là do người đóng góp chủ động chọn.
- Kênh báo lỗ hổng riêng, không issue công khai (theo [SECURITY.md](../../../SECURITY.md)).
- Tôn trọng resource-conscious: script đo cộng đồng phải nhẹ, hủy được, nói rõ sẽ đo gì trước khi chạy.

## Trạng thái hiện tại

Chưa có bản build phát hành để cộng đồng đo; chiến lược này chuẩn bị mẫu bằng chứng và cổng chất lượng trước, để khi P1/P2 có bản chạy trên Windows thì đóng góp dùng được ngay thay vì thu thập số không so sánh được.
