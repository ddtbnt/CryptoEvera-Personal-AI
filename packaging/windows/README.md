# Bộ cài Windows x64 — Phase 1 prototype

**Chưa ký số (unsigned), chưa phải production.** Windows SmartScreen có thể cảnh báo: **More info → Run anyway**.

## Tải và cài
1. Vào GitHub repo → **Actions → Windows installer (Phase 1 prototype)** → run mới nhất → artifact `CryptoEvera-Personal-AI-win-x64`, hoặc **Releases** (bản prerelease theo tag `v*-phase1`).
2. Chạy `CryptoEvera-Personal-AI-Setup-0.1.0-phase1-win-x64.exe`, cài theo wizard (không cần quyền admin).
3. Mở **CryptoEvera Personal AI** từ Start Menu/Desktop. App mở workspace mẫu; bấm **Chọn workspace…** để chọn thư mục của bạn. Dữ liệu chỉ ở máy bạn, không upload.

## Gỡ cài đặt
Settings → Apps → CryptoEvera Personal AI → Uninstall (hoặc Start Menu → Uninstall). Gỡ app không xóa workspace/tài liệu của bạn.

## Build
GitHub Actions `windows-latest`: test → PyInstaller (desktop shell Tkinter, lõi stdlib dùng chung `app.py`, không API Windows-only trong core) → smoke test exe → Inno Setup → artifact/release. Đây là shell đóng gói prototype để đo/cài thử, chưa phải quyết định Tauri/Electron cuối cùng (ADR-001 vẫn Proposed).
