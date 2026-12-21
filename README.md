# Video ôn thi cuối HK1 lớp 10 — 2026-2027 (90+ phút, MP4)

Video ôn thi **dài nhất, đầy đủ nhất** cho kỳ thi cuối học kỳ 1 lớp 10 năm học **2026-2027**, xây dựng bằng **TypeScript + GitHub Actions**, lấy cảm hứng từ [nexu-io/open-design](https://github.com/nexu-io/open-design) (workspace TypeScript, motion-first, tạo video/prototype/presentation bằng AI + team).

## 📺 Xem video

- **Release duy nhất (tất cả video):** [`hk1-2026-2027-lop10`](https://github.com/johnlikescarrot/video/releases/tag/hk1-2026-2027-lop10)
  - `on-thi-cuoi-hk1-lop10-2026-2027-95phut.mp4` — **Full 107 phút**, 1920×1080, H.264+AAC (build trên GitHub Actions khi merge vào `main`)
  - `on-thi-cuoi-hk1-lop10-2026-2027-preview-3phut.mp4` — Preview 9 phút (4 đoạn đầu, build local + trên PR)
- **PR:** xem tab Pull Requests — preview MP4 được build tự động cho mỗi PR và comment kích thước.

> ⚠️ **Lưu ý về giọng đọc:** Sandbox local bị chặn `speech.platform.bing.com` nên bản preview local dùng nhạc nền + phụ đề (không có giọng). **Bản full trên GitHub Actions có giọng đọc tiếng Việt thật** (`vi-VN-HoaiMyNeural` qua `edge-tts`), vì runner có internet đầy đủ.

## 🎯 Nội dung — TẤT CẢ câu hỏi theo ma trận

Nghiên cứu kỹ lưỡng 4 tài liệu ma trận + đối chiếu dạng đề trên [vietjack.com](https://vietjack.com/de-kiem-tra-lop-10) và [loigiaihay.com/lop-10](https://loigiaihay.com/lop-10):

| Môn | Ma trận | Tổng |
|---|---|---|
| **Ngữ Văn 10** | `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` — Tự luận 100%, 90p, 10đ. Đọc hiểu thơ trữ tình hiện đại 6đ (10 câu: 6 Biết + 3 Hiểu + 1 Vận dụng) + Viết thuyết phục 4đ (1 bài tích hợp Biết 1 + Hiểu 1 + Vận dụng 2). Biết 40% — Hiểu 30% — Vận dụng 30%. | 11 đoạn |
| **Toán 10 KNTT** | `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx` — 90p, 34 câu: 12 TNKQ + 16 Đ-S + 6 TLN. Mệnh đề–Tập hợp, BPT bậc nhất 2 ẩn, GTLG 0°–180° & Hệ thức lượng, Vectơ, Số gần đúng & Số đặc trưng. | 10 đoạn |
| **Tiếng Anh 10** | `_K10_MA TRẬN CK1.docx` — 5 chủ đề: Family life, Humans and Environment, Music, For a better community, Inventions. Nghe hiểu, Kiến thức ngôn ngữ (Từ vựng + Ngữ pháp: Tenses, Passive, Compound, To-infinitive/Gerund), Đọc hiểu, Viết (150–180 từ), Nói. | 9 đoạn |
| **Vật Lý 10** | `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf` — 50p, 70% TNKQ (18 câu) + 30% tự luận (2×4 Đ-S + 2 TL). Động học 1.1–1.9 + Động lực học 2.1–2.8. | 13 đoạn |
| **Tổng quan + Luyện tập + Ôn nhanh** | Chiến lược đạt 10, luyện tập 4 môn, checklist 30 phút trước giờ thi. | 7 đoạn |

**Tổng 50 đoạn, ước lượng 107,5 phút** (`npm run check` để kiểm tra). Pipeline tự pad thêm đoạn ôn tập mở rộng nếu thiếu, đảm bảo **luôn >90 phút**.

Mục tiêu: **100% người xem có lộ trình đạt điểm tuyệt đối 10** — mỗi đoạn gồm: câu hỏi → giải thích chi tiết → ví dụ → mẹo đạt điểm/bẫy thường gặp → bullet ghi nhớ.

## ✨ Đặc điểm video (giống 10 kênh giáo dục top)

- **Hoạt hình MỖI GIÂY:** Ken Burns (zoompan), fade in/out, thanh tiến trình nhảy mỗi giây (`drawbox` theo `t`), đồng hồ `mm:ss` cập nhật mỗi giây, khung highlight, watermark. Slide PNG tĩnh + ffmpeg thêm chuyển động liên tục.
- **Nhạc hay nhất, không vi phạm bản quyền:** nhạc nền royalty-free tạo bằng ffmpeg (tiến trình Am–F–C–G, piano-like, pad + bass, fade in/out), **ducking dưới giọng đọc** (`sidechaincompress`). Muốn dùng nhạc khác: đặt file vào `assets/music.mp3` (tự chịu trách nhiệm bản quyền).
- **Giọng đọc tiếng Việt:** `edge-tts` (`vi-VN-HoaiMyNeural`, rate +5%). Fallback silent + phụ đề SRT burn-in khi không có internet.
- **Phụ đề:** SRT burn-in (`subtitles` filter) + file `output/subs.srt`.
- **Định dạng MP4:** H.264 + AAC, 1920×1080, 30fps, yuv420p, `+faststart`, CRF 20, preset veryfast.

## 🏗️ Kiến trúc (TypeScript, giống open-design)

```
src/
  config.ts          # 1920x1080, 95 phút, palette, Release tag duy nhất
  content/           # types + 5 file nội dung (50 đoạn, bám ma trận)
  narration.ts       # lời đọc + ước lượng duration + pad >90 phút
  slides.ts          # ghi JSON → Python Pillow render PNG
  audio.ts           # edge-tts + silent fallback + SRT
  music.ts           # nhạc Am-F-C-G bằng ffmpeg
  video.ts           # ffmpeg: zoompan/fade/progress/timecode + concat + ducking
  index.ts           # CLI: --full / --preview / --slides-only / --check
scripts/
  render-slides.py   # Pillow 1920x1080, gradient tím-xanh, tiếng Việt
  merge-prs-by-size.sh  # merge tất cả PR theo kích thước MP4 lớn nhất
  sync-pr.sh         # đồng bộ branch với main + push + tạo/cập nhật PR
.github/workflows/
  build-video.yml    # push main → build FULL 107p → upload Release duy nhất (--clobber)
  build-preview.yml  # PR → build preview → comment kích thước MP4
  merge-all-prs.yml  # chạy tay: merge tất cả PR theo kích thước MP4
```

## 🚀 Cách build

### Trên GitHub Actions (khuyên dùng — có giọng đọc thật)

1. Push branch → mở PR → workflow `build-preview` build preview 9 phút, comment kích thước.
2. Merge PR vào `main` → workflow `build-video` build **full 107 phút** (50 đoạn TTS + render + encode, timeout 6h) → upload lên **Release duy nhất** `hk1-2026-2027-lop10`.
3. Tải MP4 từ [Release](https://github.com/johnlikescarrot/video/releases/tag/hk1-2026-2027-lop10).

Chạy tay: tab **Actions → Build video 90+ phút → Run workflow**.

### Local (không có giọng đọc nếu bị chặn bing.com)

```bash
npm install
pip install Pillow edge-tts   # edge-tts cần internet tới speech.platform.bing.com
npm run build
npm run check                 # kiểm tra >90 phút (hiện 107,5 phút)
npm run build:preview         # preview 9 phút (4 đoạn đầu)
npm run build:video           # full 107 phút (rất lâu, cần ffmpeg)
```

Yêu cầu: Node ≥20, Python 3.11, ffmpeg (`apt install ffmpeg` hoặc `pip install imageio-ffmpeg`).

## 🔄 Đồng bộ PR & Release (theo yêu cầu)

- **LUÔN ĐỒNG BỘ HÓA MỌI THỨ VỚI PR:** `bash scripts/sync-pr.sh` — fetch, merge `origin/main`, push, tạo/cập nhật PR. Tránh lỗi giới hạn cuộc gọi vòng.
- **LUÔN TẢI TẤT CẢ VIDEO LÊN MỘT BẢN PHÁT HÀNH GITHUB DUY NHẤT:** workflow `build-video.yml` dùng tag cố định `hk1-2026-2027-lop10` + `gh release upload --clobber`. Không tạo release mới mỗi lần.
- **LUÔN HỢP NHẤT TẤT CẢ CÁC PR, SẮP XẾP THEO KÍCH THƯỚC MP4 LỚN NHẤT:** `bash scripts/merge-prs-by-size.sh` hoặc workflow `merge-all-prs.yml` (chạy tay). Script đo artifact MP4 của mỗi PR, sort giảm dần, merge từ lớn nhất.

## 📁 File ma trận gốc

- `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`
- `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx`
- `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf` (Vật Lý 10)
- `_K10_MA TRẬN CK1.docx` (Tiếng Anh 10)

## ⚖️ Lưu ý

- Không có video nào đảm bảo 100% đạt 10 điểm — điểm số còn phụ thuộc vào việc luyện tập, làm bài và chấm thi. Video cung cấp lộ trình, công thức, mẹo và luyện tập đầy đủ nhất có thể.
- Nhạc mặc định là nhạc tạo bằng ffmpeg (royalty-free). Nếu dùng nhạc có bản quyền, bạn tự chịu trách nhiệm.
- File MP4 full ~400–600 MB (tùy preset/CRF), dưới giới hạn 2 GB của GitHub Release asset.

---

*Build bằng TypeScript + GitHub Actions. Lấy cảm hứng từ [nexu-io/open-design](https://github.com/nexu-io/open-design) — Collaborative AI Design Agent Workspace (motion, prototypes, videos).*
