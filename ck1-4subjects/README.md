# Grade 10 CK1 (2026–2027) Educational Video Studio

Hệ thống sinh **4 video Masterclass ôn thi Cuối Học kỳ I lớp 10 (>94 phút mỗi môn, tổng 385,6 phút / 6,4+ giờ, Full HD 1920×1080 @ 24fps H.264 + 48kHz stereo AAC)** hoàn toàn bằng **TypeScript**, lấy cảm hứng thiết kế và tương thích chuẩn **OpenDesign / HyperFrames** ([`nexu-io/open-design`](https://github.com/nexu-io/open-design)), dựng và phát hành tự động qua **GitHub Actions** lên **một GitHub Release duy nhất** (`ck1-2026-2027-videos`).

## 4 Khóa học Masterclass đã kiểm chứng (`audit:content`)

| Môn học | Tệp MP4 | Số cảnh | Thời lượng | Bảng màu & Nhạc nền |
|---|---|---:|---:|---|
| **Tiếng Anh 10 Global Success** | `tieng-anh-10-ck1-2026-2027-masterclass.mp4` | 105 | **99,4 phút** (5.966s) | Indigo & Amber · `english-lofi` (84 BPM) |
| **Ngữ văn 10** | `ngu-van-10-ck1-2026-2027-masterclass.mp4` | 80 | **96,3 phút** (5.780s) | Sơn Mài Hổ Phách · `editorial-piano` (72 BPM) |
| **Toán 10 KNTT** | `toan-10-ck1-2026-2027-masterclass.mp4` | 83 | **95,2 phút** (5.714s) | Đêm Toán Học (3B1B style) · `math-ambient` (88 BPM) |
| **Vật lí 10** | `vat-li-10-ck1-2026-2027-masterclass.mp4` | 88 | **94,7 phút** (5.679s) | Quỹ Đạo Vũ Trụ (Kurzgesagt style) · `physics-pulse` (108 BPM) |

- **Tổng cộng**: **356 cảnh** · **385,6 phút (6 giờ 25 phút)** · **0 lỗi schema / 0 ID trùng**.
- **Hoạt ảnh mỗi giây**: Nền động có hạt, đồ thị cực trị LP, vòng tròn lượng giác, vectơ Oxy, biểu đồ hộp Tukey, quỹ đạo parabol ném ngang/xiên, rơi tự do ảnh hoạt nghiệm, sơ đồ lực mặt phẳng nghiêng, dòng khí airfoil, trục thời gian thì tiếng Anh, sóng âm hội thoại và equalizer phản ứng.
- **Tương thích OpenDesign / HyperFrames**: Mỗi môn xuất kèm gói `out/hyperframes/<subject>/index.html` (`window.__timelines["main"]` với GSAP + `hyperframes.json` + `meta.json`).

## Chạy nhanh cục bộ

```bash
npm install
npm run typecheck       # Kiểm tra TypeScript strict
npm run audit:content   # Kiểm chứng Zod schema & đảm bảo >92 phút/môn
npm run hyperframes     # Xuất 4 gói HyperFrames HTML/GSAP tương tác
npm run preview:frames  # Xuất 15 khung hình PNG 1920x1080 để QA trực quan
npm run build           # Biên dịch TypeScript -> dist/

# Dựng video (cần cài system ffmpeg & ffprobe):
npm run render -- --subject toan-10 --preview-sec 45     # Smoke test 45s
npm run render -- --subject toan-10 --tts --workers 4    # Dựng full 95,2 phút
```

## GitHub Actions & Single Release
Workflow `.github/workflows/build-videos.yml`:
1. **`validate`**: Chạy `typecheck`, `audit:content`, `build`, `hyperframes`, `preview:frames`.
2. **`render-videos` (4 jobs song song)**: Cài `ffmpeg` + `edge-tts`, dựng đồng thời cả 4 MP4 1080p@24fps + `.srt` + `.probe.json` (FFprobe & SHA-256) + HyperFrames HTML.
3. **`publish-release`**: Tổng hợp 4 artifact, chạy `scripts/generate-manifest.ts` (**sắp xếp theo dung lượng MP4 lớn nhất → nhỏ nhất**), và tải tất cả lên **duy nhất 1 GitHub Release** (`ck1-2026-2027-videos`).

## Tài liệu
- [`docs/phan-tich-ma-tran.md`](docs/phan-tich-ma-tran.md) — Giải mã chi tiết cả 4 tệp ma trận gốc (`.docx`/`.pdf`).
- [`docs/nghien-cuu-nguon.md`](docs/nghien-cuu-nguon.md) — Nguồn tham khảo `open-design`, `vietjack.com`, `loigiaihay.com` & bản quyền.
