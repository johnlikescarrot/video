# Video ôn thi cuối kỳ I – Lớp 10, Năm học 2026-2027

Video MP4 **93 phút – 1080p** xây hoàn toàn bằng **TypeScript**, render bằng
`@napi-rs/canvas` + `ffmpeg`, chạy tự động qua **GitHub Actions**.

> **Bản phát hành duy nhất (single release):**
> https://github.com/johnlikescarrot/video/releases/tag/on-thi-cuoi-ky-I-lop-10-2026-2027
> — tất cả các bản MP4 (bản dựng local + bản dựng CI) đều được tải lên đúng release này.

## Nội dung video

| Môn | Ma trận nguồn | Cấu trúc trong video |
|---|---|---|
| **Ngữ Văn 10** | `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` | Đọc hiểu thơ trữ tình hiện đại (Mẹ và quả, Dặn con, Tự tình II, Cha thân yêu nhất) + Nghị luận thuyết phục |
| **Toán 10** | `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx` | 12 TNKQ + 4 câu Đúng/Sai (16 ý) + 6 trả lời ngắn + 3 tự luận |
| **Vật Lí 10** | `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf` | 18 câu TN (Động học + Động lực học) + Phần II 2 câu × 4 ý + Phần III 2 bài |
| **Tiếng Anh 10** | `_K10_MA TRẬN CK1.docx` | Nghe hiểu · Từ vựng & Ngữ pháp · Đọc hiểu · Viết (150–180 từ) · Nói |

- **93+ câu hỏi** có đáp án & lời giải chi tiết, mỗi câu là một cảnh riêng.
- Nguồn tham khảo đề & đáp án: **[vietjack.com](https://vietjack.com)**,
  **[loigiaihay.com](https://loigiaihay.com)** (đề thi HK1 2026-2027 các môn lớp 10).

## Hiệu ứng & âm thanh

- **Hoạt hình mọi giây**: nền aurora chuyển màu, 110 particle lấp lánh, lưới trôi,
  card bay nhẹ, shine sweep, chuyển cảnh wipe, reveal stagger từng dòng, chip nảy
  (spring `cubic-bezier(0.34,1.56,0.64,1)` – đúng `--ease-standard` của hệ thống
  design **[nexu-io/open-design](https://github.com/nexu-io/open-design)**).
- **Design tokens** đọc trực tiếp từ `assets/open-design/duolingo/tokens.css`
  (open-design → `design-systems/duolingo`).
- **Nhạc nền tự synth**: hợp âm C–G–Am–F @92BPM (pad + bass + arp + chuông + kick,
  reverb, loop crossfade liền mạch) – `src/music.ts`.
- Phông **Be Vietnam Pro** (npm) + fallback DejaVu cho ký hiệu toán.

## Chạy local

```bash
npm ci
npm run typecheck
npm run render            # → dist/On-thi-cuoi-ky-I-lop-10-2026-2027.mp4 (~93 phút)
npm run render:quick      # test 45 giây
npx tsx src/probe.ts 70 1200 3000   # xuất PNG khung hình tại các mốc giây
```

Cờ: `--fps 15` (mặc định) · `--crf 27` (chất lượng/kích thước) · `--quick <giây>` · `--out <đường-dẫn>`.

## GitHub Actions

Workflow `.github/workflows/build-video.yml`:

1. `npm ci` → `typecheck` → kiểm tra timeline ≥ 90 phút;
2. synth nhạc + render MP4 1080p (timeout 180 phút);
3. `ffprobe` xác nhận độ dài > 90 phút;
4. upload artifact `exam-video-mp4`;
5. **gắn MP4 vào release duy nhất** `on-thi-cuoi-ky-I-lop-10-2026-2027`.

## Cấu trúc mã nguồn

```
src/
├── index.ts        # CLI: nhạc → timeline → render
├── timeline.ts     # ghép cảnh, tính thời lượng theo độ dài chữ, đảm bảo >90'
├── scenes.ts       # 14 loại cảnh + hoạt hình
├── background.ts   # nền aurora/particle/lưới
├── music.ts        # synth nhạc nền WAV loop
├── render.ts       # canvas → rawvideo pipe → ffmpeg (libx264 + AAC)
├── fonts.ts        # Be Vietnam Pro + fallback DejaVu + bọc LaTeX \vec{}
├── theme.ts        # đọc tokens.css của open-design
└── content/        # 93 câu hỏi 4 môn (van, toan, vatly, anh)
```
