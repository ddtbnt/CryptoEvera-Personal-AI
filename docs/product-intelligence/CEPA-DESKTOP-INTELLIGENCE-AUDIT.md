# CEPA-DESKTOP-INTELLIGENCE-001 — Audit & Traceability (2026-12-31)

Baseline: desktop 0.3.0 (`76e70045`/`8089aec6`), UIUX audit G1–G10, spec audit mô hình 2026-12-31.
Repo docs Phase 0.2/0.3.1/Phase 1: kiến trúc Proposed, Phase 1 gates chưa đủ — không tự phê duyệt.

| Requirement | Specification | Implementation 0.4.0 | Evidence | Gap | Action |
|---|---|---|---|---|---|
| Work profiles | §4 + supplement | 7 hồ sơ, chọn trong wizard/Model Center | intelligence.js + test | Chưa đo nhu cầu thật | Owner duyệt mặc định Document |
| Recommendation workload+hardware | §5–6 | Engine điểm minh bạch, reasons/warnings | test máy Thọ 23,69/2,38/6,22 GB | Hệ số KV chưa hiệu chuẩn | Đo máy thật |
| Model catalog provenance/license/checksum | §5.1, §11 | 4 candidate thật, Phi checksum công bố, Gemma blocked | MODEL_CATALOG_POLICY | 0 Approved, Qwen checksum chưa verify | Owner duyệt catalog |
| First-run wizard + skip AI | §7 | Wizard phần cứng→công việc→đề xuất→bỏ qua | Screenshot | Chưa consent tải (chưa Approved) | Bật sau Approved |
| Model Center + switching giữ data | §8 | Tab Mô hình AI, chọn mô hình, modelConfig tách | Test + UI | Chưa tải/cài/gỡ/update | Runtime + Approved |
| Project readiness/templates/context | §9 + supplement | Tab Dự án, 8 mẫu không ghi đè, readiness 8 mục, Context Package cũ | Test readiness | Chưa context adaptation theo token thật | Đo tokenizer |
| External AI consent | §10 | Chỉ Ollama local tự cấu hình, ghi rõ nguồn trả lời | UI Settings | Chưa adapter cloud | Quyết định owner |
| Benchmark/evidence | §9 | Protocol doc, nhãn estimated | Docs | Chưa đo inference/tiếng Việt | Device lab |
| ADR governance | §14 | Ghi Proposed, không đổi trạng thái | OWNER_DECISIONS | 010/011/012/016/019/021 Proposed | Owner/BA chốt |

Kết luận: controlled increment để owner trải nghiệm, chưa production/community, chưa tự tải mô hình.
