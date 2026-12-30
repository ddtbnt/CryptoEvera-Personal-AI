# CEPA-P01-MASTER-001 — Phase 1: Technical Prototype Evaluation

**Trạng thái:** kế hoạch thực thi + giao thức đo của Phase 1. **Không** phải phê duyệt kiến trúc production, **không** công bố support tier, **không** tuyên bố framework/model nào đã được chọn.
**Baseline:** `c2055dfd` (Phase 0.3.1) · **Ngày:** 2026-12-30
**Đầu vào:** [Phase 0.3.1 prototype plan](../review/phase-03-1/12-PHASE-1-PROTOTYPE-PLAN.md) · [acceptance criteria](../review/phase-03-1/13-PHASE-1-ACCEPTANCE-CRITERIA.md) · [authorization gates](../review/phase-03-1/16-PHASE-1-AUTHORIZATION-GATES.md) · [PRD V1.1](../../product/PRD_V1.1.md) · [ADR-001–022](../adr/README.md)

## Định hướng của owner (áp dụng cho toàn bộ Phase 1)

1. **Cross-platform by design** — core, contract và dữ liệu thiết kế cho Windows/macOS/Linux ngay từ đầu; không viết logic lõi phụ thuộc một OS rồi "port sau".
2. **Windows-first execution** — thứ tự thực thi/đo/validate đầu tiên là Windows trên phần cứng thật (exit condition của PRD: *"Core product assumptions are validated on actual Windows hardware"*). Đây là thứ tự thực thi, không phải Windows-only architecture.
3. **Independent** — không phụ thuộc bắt buộc vào cloud account, nhà cung cấp AI hay dịch vụ đóng; sản phẩm phải hữu ích khi không có AI.
4. **Community** — bằng chứng, benchmark và quyết định mở để cộng đồng kiểm chứng/đóng góp (xem [11](11-COMMUNITY-STRATEGY.md)).
5. **Resource-conscious** — máy 8 GB RAM là baseline; mọi ngân sách tài nguyên phải đo được, không suy từ thông số nhà cung cấp.

Định hướng trên **chưa** sửa PRD và **chưa** biến ADR nào thành Accepted: việc sửa văn bản PRD (Windows-first) và ký decision sheet vẫn là quyết định riêng của owner, ghi ở [14](14-OPEN-RISKS.md).

## Phase 1 là đo lường, không phải build sản phẩm

Prototype song song tại `experiments/phase-1/workspace-slice/` (Python stdlib: workspace scan, file recognition, extraction, FTS5 search tiếng Việt, hardware detection, compatibility, job cancel, redaction/context package, web UI localhost) là **harness đo**, không phải shell production và không phải ứng viên framework. Không final hoá UI, không package manager, không auto-download model, không telemetry, không migration dữ liệu người dùng trong Phase 1.

## Mục lục

| # | Tài liệu | Nội dung |
|---|---|---|
| 01 | [Execution Plan](01-EXECUTION-PLAN.md) | Work package P1–P6, thứ tự, entry/exit gate |
| 02 | [Reference Environment](02-REFERENCE-ENVIRONMENT.md) | Linux đã đo được; Windows của owner: chưa có số |
| 03 | [Benchmark Protocol](03-BENCHMARK-PROTOCOL.md) | Phương pháp đo + threshold chốt **trước** khi đo |
| 04 | [Framework Feasibility](04-FRAMEWORK-FEASIBILITY.md) | Tauri/Electron: chưa build, lý do và tiêu chí quyết |
| 05 | [Hardware Detection](05-HARDWARE-DETECTION.md) | Nhận diện phần cứng, ground truth, false-Compatible = 0 |
| 06 | [Document & Vietnamese](06-DOCUMENT-VIETNAMESE.md) | Extraction, FTS5 tiếng Việt, corpus cố định |
| 07 | [Local AI Runtime](07-LOCAL-AI-RUNTIME.md) | Runtime adapter, hiệu chuẩn bộ nhớ, tương thích model |
| 08 | [Security & Sandbox](08-SECURITY-SANDBOX.md) | Threat model áp dụng, sandbox fail-closed, redaction |
| 09 | [Resource Governance](09-RESOURCE-GOVERNANCE.md) | Ngân sách CPU/RAM/disk, cancel/kill, suy giảm có thông báo |
| 10 | [Cross-Platform Contracts](10-CROSS-PLATFORM-CONTRACTS.md) | Contract lõi + adapter OS, contract test |
| 11 | [Community Strategy](11-COMMUNITY-STRATEGY.md) | Đóng góp benchmark/bằng chứng, governance |
| 12 | [ADR Evidence](12-ADR-EVIDENCE.md) | Ánh xạ ADR-001–022 ↔ bằng chứng Phase 1 phải tạo |
| 13 | [Exit Review](13-EXIT-REVIEW.md) | Điều kiện đóng Phase 1, mẫu báo cáo bằng chứng |
| 14 | [Open Risks](14-OPEN-RISKS.md) | Rủi ro mở, quyết định còn thiếu, điều kiện chặn |

## Quy tắc bằng chứng (áp dụng mọi tài liệu con)

- Threshold chốt trước khi đo ([03](03-BENCHMARK-PROTOCOL.md)); không nới threshold sau khi thấy kết quả. Đổi threshold = phiên bản protocol mới + đo lại.
- Số chưa đo ghi `UNKNOWN` / `NOT MEASURED`, không ước lượng thay số đo, không lấy số của nhà cung cấp thay số đo.
- Kết quả Linux trên VM dùng chung **không** thay kết quả Windows phần cứng thật; hai môi trường báo cáo riêng.
- Mọi tuyên bố "đạt" phải kèm: máy/OS/phiên bản, corpus, số lần lặp, p50/p95/max và đường dẫn kết quả thô.
