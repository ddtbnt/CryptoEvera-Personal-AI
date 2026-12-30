# CEPA-P01-MASTER-001 — 01 Execution Plan

**Baseline:** `c2055dfd` (Phase 0.3.1) · **Ngày:** 2026-12-30 · Định hướng: cross-platform by design, Windows-first execution, independent/community/resource-conscious (xem [README](README.md)).

## Mục tiêu

Trả lời bằng **bằng chứng đo được** các giả định lõi trước khi cam kết kiến trúc production: framework desktop, nhận diện phần cứng, tài liệu/tiếng Việt, runtime AI local, sandbox/job, redaction/context package. Phase 1 kết thúc bằng báo cáo bằng chứng + ADR được disposition lại ([12](12-ADR-EVIDENCE.md), [13](13-EXIT-REVIEW.md)), không kết thúc bằng "tính năng đã xong".

## Work package (kế thừa P1–P6 của Phase 0.3.1)

| WP | Nội dung | Tài liệu | Bằng chứng phải nộp |
|---|---|---|---|
| P1 | Framework slice Tauri vs Electron, cùng một workflow | [04](04-FRAMEWORK-FEASIBILITY.md) | Build thật trên Windows; startup/idle RAM/installer size theo [03](03-BENCHMARK-PROTOCOL.md) |
| P2 | Hardware detection so với ground truth | [05](05-HARDWARE-DETECTION.md) | Ma trận detection; false "Compatible" = 0 |
| P3 | Corpus cố định: parser/extraction/FTS5 tiếng Việt | [06](06-DOCUMENT-VIETNAMESE.md) | Accuracy, footprint, failure mode trên corpus versioned |
| P4 | Hiệu chuẩn bộ nhớ runtime local (llama.cpp là ứng viên đầu) | [07](07-LOCAL-AI-RUNTIME.md) | Sai số dự đoán bộ nhớ so với đo thật, có bound |
| P5 | Isolation/sandbox + job cancel/crash recovery | [08](08-SECURITY-SANDBOX.md), [09](09-RESOURCE-GOVERNANCE.md) | Sandbox fail-closed; cancel latency; zero data loss khi kill |
| P6 | Redaction/context package trên corpus bí mật giả lập | [08](08-SECURITY-SANDBOX.md) | False-negative rate công bố; không tuyên bố zero-leak |

Prototype `experiments/phase-1/workspace-slice/` (Python stdlib) phục vụ P2/P3/P5/P6 ở mức harness đo và kiểm chứng contract; nó không thay P1 (framework) và không thay đo trên Windows.

## Thứ tự thực thi (Windows-first)

1. **Chốt trước khi đo:** reference environment ([02](02-REFERENCE-ENVIRONMENT.md)) + threshold ([03](03-BENCHMARK-PROTOCOL.md)). Thiếu số Windows thì ghi `UNKNOWN`, không đo thay bằng Linux rồi kết luận cho Windows.
2. **Slice đo trên Linux hiện có** để ổn định harness/corpus/contract (rẻ, lặp nhanh) — kết quả chỉ có giá trị cho Linux VM đó.
3. **Chạy lại cùng protocol trên Windows phần cứng thật của owner** — đây mới là số quyết định cho P1/P2/P4 và exit gate.
4. **macOS/Linux desktop thật** theo contract test ([10](10-CROSS-PLATFORM-CONTRACTS.md)) khi có máy/CI; chưa có thì ghi rõ chưa validate, không suy diễn từ VM.
5. **Exit review** ([13](13-EXIT-REVIEW.md)): đạt → đề xuất disposition ADR; không đạt → lặp prototype hoặc cắt scope. Không tự động chuyển thành production.

## Entry gate (trước khi đo chính thức)

- [ ] Owner xác nhận định hướng ở [README](README.md) và scope đo lường (tương ứng D1/D2/D9 của [decision sheet Phase 0.3.1](../review/phase-03-1/15-OWNER-DECISION-SHEET.md) — chưa ký thì ghi rõ chưa ký).
- [ ] Security gate tối thiểu của [08](08-SECURITY-SANDBOX.md) áp dụng cho mọi prototype chạm file không tin cậy.
- [ ] Corpus + reference hardware được đặt tên/version; threshold đã chốt trong [03](03-BENCHMARK-PROTOCOL.md).
- [ ] Người chịu trách nhiệm signing/CI/device lab được nêu tên, hoặc ghi `UNASSIGNED` trong [14](14-OPEN-RISKS.md).

Thiếu entry gate → chỉ được làm harness đo nội bộ trên dữ liệu giả lập; không tuyên bố kết quả chính thức, không công bố support tier.

## Ngoài scope Phase 1

UI final, visual design, package manager/auto-download, telemetry, migration dữ liệu thật, tuyên bố model "khuyên dùng", installer phát hành công khai, cam kết hỗ trợ OS. Dữ liệu đo là dữ liệu giả lập/cố định, tách khỏi dữ liệu cá nhân của owner.
