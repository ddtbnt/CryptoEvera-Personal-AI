# CEPA-P01-MASTER-001 — 02 Reference Environment

**Baseline:** `c2055dfd` (Phase 0.3.1) · **Ngày đo Linux:** 2026-12-30 · Quy tắc: chỉ ghi số đo được; chưa đo ghi `UNKNOWN`.

## A. Linux hiện có — đã đo trực tiếp

Môi trường phát triển/đo harness hiện tại là VM Linux dùng chung. Số dưới đây đo bằng lệnh hệ thống ngày 2026-12-30, không phải thông số quảng cáo:

| Hạng mục | Giá trị đo được |
|---|---|
| OS | Ubuntu 24.04.5 LTS (Noble Numbat) |
| Kernel | Linux 7.0.0-58-generic x86_64 |
| CPU cấp cho VM | 4 vCPU (model host lộ ra: AMD EPYC 9D25) |
| RAM tổng của VM | 7.8 GiB (tại thời điểm đo: available ≈ 1.5 GiB, swap 1.0 GiB) |
| Disk | 150 GB tổng, 143 GB trống tại thời điểm đo |
| Python | 3.12.3 |
| SQLite | 3.45.1 — FTS5 tạo được bảng ảo (đã kiểm chứng trực tiếp) |
| Node / npm | v24.22.1 / 10.9.4 |
| gcc | 13.3.0 |
| cargo / rustc | **NOT FOUND** — không có Rust toolchain trong môi trường này |
| GPU | `UNKNOWN` — không có GPU thật gắn cho VM để đo |

**Giới hạn diễn giải:** đây là VM dùng chung, CPU/RAM bị chia sẻ và biến động theo tải nền. Kết quả trên VM này chỉ chứng minh harness/contract chạy được và cho số tham chiếu tương đối; **không** thay máy 8 GB của người dùng thật, **không** thay Windows, **không** dùng để kết luận hiệu năng framework hay runtime GPU.

## B. Windows của owner — chưa có số

Windows-first execution yêu cầu đo trên máy Windows thật của owner, nhưng hiện **chưa có bất kỳ số đo nào** được ghi nhận trong repo. Không bịa, không mượn cấu hình máy khác:

| Hạng mục | Giá trị |
|---|---|
| Máy (hãng/model) | `UNKNOWN` |
| CPU / số nhân | `UNKNOWN` |
| RAM | `UNKNOWN` |
| GPU / VRAM | `UNKNOWN` |
| Windows edition + build | `UNKNOWN` |
| Disk loại/dung lượng trống | `UNKNOWN` |
| Nguồn điện khi đo (cắm sạc/pin) | `UNKNOWN` |
| WebView2 runtime version | `UNKNOWN` |
| Rust/cargo, Node trên máy Windows | `UNKNOWN` |

Cách lấp bảng: owner chạy script thu thập cấu hình (chỉ đọc, không gửi dữ liệu đi) hoặc điền tay từ Settings/`dxdiag`, rồi ghi kèm ngày đo. Trước khi bảng này có số, mọi kết luận P1/P2/P4 cho Windows đều ở trạng thái `NOT MEASURED`.

## C. macOS / Linux desktop thật

| Môi trường | Trạng thái |
|---|---|
| macOS Apple Silicon | `UNKNOWN` — chưa có máy/CI được ghi nhận |
| macOS Intel | `UNKNOWN` — chưa quyết có hỗ trợ hay không |
| Linux desktop (distro LTS cụ thể) | `UNKNOWN` — VM Ubuntu ở mục A không phải desktop reference |

## D. Reference profile mục tiêu (để chọn máy đo, chưa phải máy đã có)

- **Low-resource:** x86_64, 8 GB RAM — baseline bắt buộc theo PRD.
- **Mainstream laptop:** cấu hình phổ thông của owner (mục B) — số quyết định chính.
- **GPU rời / iGPU / Apple Silicon:** chỉ khi có máy thật; không suy từ thông số hãng.

Mỗi báo cáo benchmark phải nêu rõ thuộc profile nào, máy nào, ngày nào — theo mẫu ở [03](03-BENCHMARK-PROTOCOL.md).
