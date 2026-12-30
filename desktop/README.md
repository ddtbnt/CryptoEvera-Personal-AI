# CryptoEvera Personal AI — Desktop (Phase 2 trial)

Ứng dụng desktop thật kiểu Claude Desktop/OpenCode: sidebar workspace/hội thoại/file,
khung chat trung tâm, inspector xem trước tài liệu, máy tính, công việc, Context
Package và cài đặt Light/Dark. Đây là bản thử nghiệm cho owner, **chưa phải
production/community release**, installer Windows chưa ký số.

## Chạy thử từ mã nguồn

```powershell
cd desktop
npm install
npm start
npm test
```

## Đóng gói Windows x64

```powershell
cd desktop
npm run dist:win
```

CI `.github/workflows/desktop-windows.yml` build NSIS installer trên Windows
runner và đăng prerelease để tải về.

## Tính năng thật trong bản này

- Mở/tạo workspace bằng hộp thoại native, nhập file (không ghi đè file cũ).
- Nhận diện file theo đuôi + chữ ký, cảnh báo khi không khớp; file lạ không bị chạy.
- Xem trước/trích xuất PDF text layer, Markdown, TXT, CSV, JSON, HTML, DOCX, XLSX, PPTX.
- Tìm kiếm tiếng Việt gõ không dấu, trích dẫn nguồn.
- Chat: chưa có model thì trả lời bằng tìm kiếm workspace và ghi rõ; có thể cấu
  hình endpoint Ollama local đã cài sẵn. App không tự tải model, không giả AI.
- Panel máy tính dễ hiểu, khuyến nghị model thận trọng, GPU/backend chưa kiểm
  chứng được ghi rõ.
- Công việc nền có trạng thái, hủy/thử lại; Context Package xem trước, che dữ
  liệu nhạy cảm, xuất Markdown qua hộp thoại lưu file.

## Giới hạn

PDF quét ảnh cần OCR (chưa có), PDF mật khẩu chưa hỗ trợ, installer chưa ký số
(SmartScreen có thể cảnh báo), chưa auto-update, macOS/Linux chưa kiểm chứng thật.
Kiến trúc lõi không phụ thuộc Windows; xem
`docs/architecture/phase-2/UIUX-IMPLEMENTATION-AUDIT.md`.
