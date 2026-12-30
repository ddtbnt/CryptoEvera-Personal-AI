# CryptoEvera Personal AI

**AI của bạn. Thiết bị của bạn. Dữ liệu của bạn.**

**Hiểu · Kiểm chứng · Bảo vệ**

[English](README.md) · [Tiếng Việt](README.vi.md)

Không gian làm việc AI cá nhân ưu tiên quyền riêng tư và chạy cục bộ, tích hợp các công cụ mã nguồn mở đã được chứng minh, quản lý dự án bằng Markdown và AI cục bộ tùy chọn.

> **Trạng thái: Giai đoạn 0 — nền tảng & thiết kế.** Repo hiện chứa hiến chương, [đặc tả tổng thể sản phẩm, kiến trúc & trải nghiệm người dùng V1.1](docs/product/PRD_V1.1.md) (CEPA-V1-SPEC-001, bản nền thiết kế — đang chờ duyệt, tiếng Anh), đề xuất kiến trúc, bản thiết kế Phase 0.2 ([CEPA-MASTER-ARCH-001](docs/research/CEPA-MASTER-ARCH-001.md)) và nghiên cứu kiến trúc đa nền tảng ([CEPA-P02-MASTER-002](docs/research/CEPA-P02-MASTER-002.md), đề xuất cross-platform-first đang chờ duyệt; PRD vẫn Windows-first tới khi được chấp thuận), quản trị, sổ đăng ký nghiên cứu và lược đồ danh mục. Repo **chưa** chứa ứng dụng desktop, binary bên thứ ba đóng gói sẵn hay khuyến nghị mô hình đã kiểm chứng.

## Vì sao dự án tồn tại

Người dùng phổ thông cần tổ chức dự án, làm việc với tài liệu Markdown, khám phá tiện ích desktop thực tế và hiểu máy hiện tại chạy được AI tới đâu — mà không mất quyền sở hữu tệp hay bị ép dùng tài khoản đám mây.

Sản phẩm phải hữu ích ngay cả khi không có AI cục bộ. Máy 8 GB RAM là mốc nền cho workspace cốt lõi, tùy yêu cầu hệ điều hành được hỗ trợ.

## Nguyên tắc nền tảng

**Thiết kế phần mềm nhận biết ngữ cảnh, dẫn dắt theo ý định:** phần mềm hiểu ngữ cảnh, nhận ra ý định, dự đoán bước hữu ích tiếp theo và dẫn người dùng theo quy trình đơn giản phù hợp nhất.

Mô hình tương tác mặc định:

`Nhận diện → Hiểu → Đánh giá → Khuyến nghị → Xác nhận → Thực thi → Kiểm chứng`

Xem [Triết lý thiết kế phần mềm](docs/design-principles/SOFTWARE_DESIGN_PHILOSOPHY.md) (tiếng Anh).

## Bắt đầu tại đây

- [Hiến chương dự án](docs/vision/PROJECT_CHARTER.md)
- [Đặc tả tổng thể V1.1 (PRD)](docs/product/PRD_V1.1.md) — sản phẩm, kiến trúc, UX, tiêu chí nghiệm thu và ranh giới giai đoạn; bản nền thiết kế đang chờ duyệt (tiếng Anh)
- [Mục lục tài liệu](docs/README.md)
- [Tầm nhìn sản phẩm](docs/vision/PRODUCT_VISION.md)
- [Kiến trúc Phase 0.2](docs/architecture/ARCHITECTURE_OVERVIEW.md) · [Đánh giá OSS](docs/research/OSS_ARCHITECTURE_DEEP_REVIEW.md)
- [Lộ trình](ROADMAP.md)
- [Sổ đăng ký đánh giá OSS](research/OSS_EVALUATION_REGISTRY.md)
- [Đóng góp](CONTRIBUTING.md)
- [Chính sách bảo mật](SECURITY.md)

## Nguyên tắc

- Cục bộ trước; xử lý bên ngoài chỉ khi người dùng đồng ý rõ ràng.
- Markdown là định dạng chuẩn, đọc được và mang đi được.
- Tái sử dụng trước khi xây lại; tích hợp trước khi fork.
- Không bắt buộc tài khoản CryptoEvera, kết nối website hay nâng cấp phần cứng.
- Tư vấn phần cứng/mô hình phải dựa trên bằng chứng.
- Chỉ công cụ **Approved** hoặc **Integrated** mới được giới thiệu chính thức. Hiện chưa ứng viên nào được phê duyệt.

## Giấy phép

Mã và tài liệu do dự án viết được cấp phép [Apache License 2.0](LICENSE). Công cụ, mô hình, dữ liệu và tài sản bên thứ ba giữ giấy phép riêng; xem [Kiểm toán giấy phép](research/LICENSE_AND_DEPENDENCY_AUDIT.md).
