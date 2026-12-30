# Phase 2 — CEPA-P02-MASTER-001 (trial scope)

**Entry conditions:** Phase 1 exit gates chưa đủ (chưa đo Tauri/Electron, GPU probe,
OCR corpus, llama.cpp, Windows sandbox trên máy thật). Thọ authorize **trial scope**
để có bản Windows dùng thử, đỡ mất công — không phải production approval,
không tuyên bố macOS/Linux đã kiểm chứng.

## P0 đã implement (`product/app/server.py`, lõi dùng chung `cepa_slice`)
- Desktop shell local (Light/Dark), bind 127.0.0.1, không upload.
- Workspace create/open/switch (recent) + import file/thư mục (copy, job).
- Recognition layered (extension→signature→container→probe, conflict rõ).
- Extraction/preview PDF (stdlib FlateDecode Tj/TJ, không OCR/mật khẩu),
  Markdown/TXT/CSV/JSON/HTML/DOCX/XLSX/PPTX.
- Search SQLite FTS5 tiếng Việt không dấu.
- Jobs: queued/running/done/failed/cancelled, cancel + retry, concurrency cap.
- Hardware probe + compatibility estimate (unknown ≠ compatible).
- Security: preview chỉ trong workspace, redaction + Context Package preview
  (pattern-based, không bảo đảm zero-leak, cần user confirmation).
- AI adapter tùy chọn: cấu hình endpoint llama.cpp, kiểm tra /health;
  app dùng đầy đủ khi không có AI.
- Installer Windows x64 unsigned (Go installer + Python embeddable).

## Cross-platform contracts
Core không dùng API Windows-only; platform adapter tách ở hardware probe +
packaging. macOS/Linux: kiến trúc sẵn sàng, **chưa test thật**.

## Readiness
`READY FOR OWNER TRIAL` — chưa community/production. Giới hạn: PDF phức tạp/OCR,
chưa ký số (SmartScreen cảnh báo), chưa auto-update, AI chỉ health-check adapter.
