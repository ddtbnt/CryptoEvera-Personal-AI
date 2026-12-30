# CEPA-P01-MASTER-001 — 10 Cross-Platform Contracts

Định hướng: **cross-platform by design, Windows-first execution** ([README](README.md)). ADR: [ADR-002 cross-platform core](../adr/ADR-002-cross-platform-core.md), [ADR-003 OS adapters](../adr/ADR-003-os-adapters.md), [ADR-021 packaging](../adr/ADR-021-packaging-channels.md).

## Tách hai cam kết (kế thừa Phase 0.3.1)

- **A. Kiến trúc portable:** core + contract dùng chung Windows/macOS/Linux ngay từ đầu; khác biệt OS nằm sau adapter.
- **B. Cam kết phát hành chính thức:** support/signing/patch cho từng OS chỉ khi OS đó qua cổng bằng chứng riêng. Thiết kế cho ba OS **không** đồng nghĩa hứa hỗ trợ ba OS cùng lúc.

Windows là nơi validate đầu tiên; macOS/Linux vào diện chính thức theo bằng chứng, không theo lịch hứa trước.

## Cấu trúc module (8 module, Phase 0.3.1)

1. Workspace & Documents · 2. Jobs · 3. Capability Catalog & Planning · 4. Package Lifecycle (đặc quyền cài đặt tách riêng) · 5. Environment & Runtime · 6. Context Export · 7. Security/Privacy Policy + Audit (thực thi, không tư vấn suông) · 8. Platform Adapters. Shell trình bày tách khỏi core. Mỗi module: dữ liệu sở hữu, interface công khai, biên lỗi/bảo mật, test độc lập; không phụ thuộc vòng; sidecar chỉ cho parser/runtime.

## Contract phải định nghĩa và kiểm thử

| Contract | Nội dung tối thiểu |
|---|---|
| Đường dẫn | Chuẩn hoá, phân biệt hoa/thường theo OS, độ dài, ký tự cấm, Unicode NFC/NFD, đường dẫn tương đối trong workspace |
| Liên kết & khóa file | Symlink/junction/hardlink, khóa khi đang ghi, hành vi khi file bị đổi tên/xóa giữa job |
| Ghi nguyên tử | Ghi tạm + rename nguyên tử trên cùng volume; khôi phục sau crash |
| Theo dõi thay đổi | Watcher semantics, tràn sự kiện, quét lại dự phòng |
| Thùng rác/xóa | Trash của từng OS vs xóa vĩnh viễn có xác nhận |
| Quyền | Quyền file/thư mục, chạy không cần admin, thu hồi quyền giữa job |
| Offline & cập nhật | Làm việc không mạng; update/rollback có kiểm tra chữ ký, chống hạ cấp |
| Gỡ cài đặt | Gỡ app giữ nguyên dữ liệu người dùng |
| UX contract | Cùng workflow/từ vựng mọi OS; menu/shortcut/dialog/accessibility theo quy ước từng nền tảng; khác biệt khả năng hiển thị thành trạng thái, không giấu/giả |

## Contract test là cổng, không phải tài liệu

Cùng một bộ contract test chạy trên mỗi OS tuyên bố hỗ trợ; đạt 100% trên tier cam kết mới được công bố tier đó (kế thừa [Phase 0.3 gates](../review/phase-03/11-PHASE-1-GATES.md)). OS chưa chạy được bộ test (thiếu máy/CI) ghi `NOT MEASURED`; kết quả Linux VM không suy ra Windows/macOS và ngược lại.

## Thứ tự validate

1. Windows x64 máy thật của owner (hiện `UNKNOWN`, [02](02-REFERENCE-ENVIRONMENT.md)).
2. Linux x86_64 một distro LTS được nêu tên cụ thể — chưa nêu tên thì chưa cam kết.
3. macOS Apple Silicon khi có máy/CI + signing/notarization rõ người phụ trách.
4. Windows ARM64 / Intel Mac / Linux ARM64: hoãn, chỉ mở khi có bằng chứng nhu cầu + máy đo.

Đổi thứ tự hoặc thêm tier là quyết định của owner ghi vào [14](14-OPEN-RISKS.md), không tự mở rộng scope trong lúc đo.
