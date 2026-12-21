# Siêu Video Ôn Thi Cuối HKI Lớp 10 (2026–2027) — 108 Phút Full HD 1080p

Hệ thống sản xuất video giáo dục **100% bằng TypeScript + `@napi-rs/canvas` + FFmpeg + GitHub Actions**, thiết kế theo kiến trúc **OpenDesign (`https://github.com/nexu-io/open-design`)** (`motion-design`, `video-hyperframes`, `design-tokens.json`).

## Thông số kỹ thuật

- **Thời lượng tổng**: **108 phút 00 giây** (`6,480 s` > 90 phút) — **18 shard**, **134 Hyperframes**, **95 câu hỏi / dàn ý tự luận**.
- **Độ phân giải & khung hình**: `1920×1080` Full HD @ `24 fps` (`libx264` + `aac` 192 kbps, 48 kHz Stereo).
- **Chuyển động mỗi giây**: Nền chuyển động liên tục, hạt ánh sáng nổi, biểu đồ vector/lượng giác/quỹ đạo ném/đồ thị `d–t`/`v–t`/boxplot hoạt hình theo nhịp, thanh EQ phản ứng trực tiếp theo năng lượng âm thanh (RMS envelope).
- **Âm nhạc gốc (`src/audio/composer.ts`)**: Tổng hợp DSP 48 kHz Stereo PCM 100% bằng TypeScript — 6 bản phối theo từng môn (`D / G / C / F / Bb` Major, pad Maj9/Min9, sub-bass, Rhodes/marimba arpeggio, lead motif, trống nhẹ, SFX chuyển cảnh/đếm ngược/đáp án, ping-pong delay, limiter `tanh`).

## Cấu trúc 18 Shard (song song trên GitHub Actions)

| Shard | Nội dung | Thời lượng |
|---|---|---|
| `00` | Khai mạc & Bản đồ 4 Ma trận 2026–2027 | 4 phút (240 s) |
| `01`–`04` | **Ngữ văn 10** (Thơ trữ tình, *Trưa hè*, *Xing Nhã* & Nghị luận, 3 dàn ý thuyết phục) | 24 phút (1,440 s) |
| `05`–`09` | **Toán 10 KNTT** (Ch.1–2 Ven & BPT tối ưu, Ch.3 Lượng giác, Ch.4 Vectơ & Oxy, Ch.5 Thống kê) | 30 phút (1,800 s) |
| `10`–`13` | **Vật lý 10** (Động học, Rơi tự do & Ném, 3 ĐL Newton, Ma sát/Archimedes & Tự luận) | 24 phút (1,440 s) |
| `14`–`16` | **Tiếng Anh 10 Global Success** (5 kĩ năng × 20%: Listening, Language, Reading, Writing, Speaking) | 21 phút (1,260 s) |
| `17` | Về đích 10/10 — Boss Rush 4 môn, 7 quy tắc phòng thi & Credits | 5 phút (300 s) |

## Nguồn dữ liệu đối chiếu

- **4 Ma trận gốc trong repository**:
  - `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`
  - `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx`
  - `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf`
  - `_K10_MA TRẬN CK1.docx`
- **Ngân hàng đề & đáp án**: `vietjack.com` (bộ đề Cuối kì 1 năm học 2026–2027) và `loigiaihay.com` (bộ đề Kết nối tri thức & Global Success).
- Toàn bộ bài toán Toán 10 & Vật lý 10 đã được kiểm chứng số học tự động bằng Python trước khi đưa vào dữ liệu TypeScript.

## Lệnh phát triển

```bash
npm install
npm run typecheck          # Kiểm tra TypeScript strict
npm run verify             # Xác thực đủ 18 shard, 108 phút (> 90 phút), không trùng ID
npm run build:hyperframes  # Sinh bản xem trước OpenDesign Hyperframes (open-design/index.html)
npx tsx src/renderer/render-shard.ts --shard 00 --stills --out out/stills
npx tsx src/renderer/render-shard.ts --shard 00 --out out
```

## GitHub Actions & Release

Workflow `.github/workflows/build-mega-video.yml` chạy song song **18 job render**, sau đó ghép không suy giảm chất lượng (`ffmpeg -f concat -c copy`) thành **1 video tổng 108 phút** + **4 video từng môn** + bản xem trước HTML OpenDesign Hyperframes và tải tất cả lên **duy nhất 1 GitHub Release** (`v1.0.0-mega-lop10-hki-2026-2027`).
