# CEPA-P01-MASTER-001 — 13 Exit Review

Phase 1 đóng bằng **bằng chứng**, không bằng số tài liệu. Kế thừa [authorization gates Phase 0.3.1](../review/phase-03-1/16-PHASE-1-AUTHORIZATION-GATES.md) và [Phase 0.3 gates](../review/phase-03/11-PHASE-1-GATES.md). Không cổng nào đạt chỉ vì tài liệu tồn tại.

## Điều kiện exit (tất cả phải có phán quyết PASS/FAIL/NOT MEASURED)

- [ ] **P1 Framework:** báo cáo Tauri vs Electron trên Windows thật theo [03](03-BENCHMARK-PROTOCOL.md); ADR-001/017/018 disposition từ số đo. Chưa build được (thiếu cargo/Windows) thì ghi `BLOCKED`, không đóng Phase 1 như đã quyết framework.
- [ ] **P2 Hardware:** ma trận detection vs ground truth; false "Compatible" = 0 ([05](05-HARDWARE-DETECTION.md)).
- [ ] **P3 Document/Vietnamese:** kết quả corpus cố định (accuracy, footprint, failure mode) cho ADR-005/015 ([06](06-DOCUMENT-VIETNAMESE.md)).
- [ ] **P4 Runtime:** sai số dự đoán bộ nhớ trong bound công bố trước; hành vi thiếu bộ nhớ an toàn ([07](07-LOCAL-AI-RUNTIME.md)).
- [ ] **P5 Sandbox/jobs:** security suite chạy, sandbox fail-closed chứng minh được, cancel/kill/crash không mất dữ liệu, pressure test 8 GB ([08](08-SECURITY-SANDBOX.md), [09](09-RESOURCE-GOVERNANCE.md)).
- [ ] **P6 Context/redaction:** false-negative rate công bố trên corpus giả lập; không tuyên bố zero-leak ([08](08-SECURITY-SANDBOX.md)).
- [ ] **Contract test** 100% trên tier OS cam kết; tier chưa đo ghi `NOT MEASURED` và không công bố hỗ trợ ([10](10-CROSS-PLATFORM-CONTRACTS.md)).
- [ ] **ADR-001–022** disposition lại theo [12](12-ADR-EVIDENCE.md); owner ký phê duyệt kiến trúc — hoặc cắt scope tiếp.

## Mẫu báo cáo bằng chứng mỗi WP

Giả thuyết · phương án thay thế · máy/OS/corpus (version) · phương pháp · threshold chốt trước ([03](03-BENCHMARK-PROTOCOL.md)) · kết quả p50/p95/max + đường dẫn dữ liệu thô · giới hạn · ảnh hưởng tới quyết định. Báo cáo thiếu một mục = chưa đủ bằng chứng.

## Phán quyết khi không đạt

- `FAIL` đo được: lặp prototype với thay đổi nêu rõ, hoặc cắt scope/tính năng tương ứng. Không nới threshold hậu nghiệm để biến FAIL thành PASS.
- `NOT MEASURED` vì thiếu máy/toolchain/người phụ trách: ghi vào [14](14-OPEN-RISKS.md) kèm điều kiện mở khóa; Phase 1 có thể đóng một phần (partial exit) chỉ khi owner chấp nhận rõ phần chưa đo và hệ quả của nó.
- Không kết quả nào tự động biến prototype thành production; chuyển Phase 2 cần quyết định riêng của owner sau exit review.

## Trạng thái tại 2026-12-30

Chưa WP nào đạt exit: harness Python stdlib đang được xây song song, Windows chưa có số, Tauri/Electron chưa build. Tài liệu này là tiêu chí phán quyết cho tương lai, không phải biên bản đã đạt.
