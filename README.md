# Video ôn tập Ngữ văn 10 — Cuối học kì I, năm học 2026–2027

Phim ôn tập **hơn 90 phút**, giải trọn vẹn **11/11 câu hỏi** của đề kiểm tra
cuối học kì I môn Ngữ văn lớp 10, dựng hoàn toàn tự động bằng GitHub Actions.

[![Build Ngữ văn 10 final video](https://github.com/johnlikescarrot/video/actions/workflows/build-ngu-van-video.yml/badge.svg)](https://github.com/johnlikescarrot/video/actions/workflows/build-ngu-van-video.yml)

## Lấy video

- **Actions → Build Ngữ văn 10 final video → Run workflow**, rồi tải artifact
  `ngu-van-10-hki-video`.
- Hoặc tải từ **Releases** (tag `ngu-van-10-hki-2026-2027-video`) sau khi
  workflow chạy xong.
- Artifact gồm: MP4 1080p, phụ đề `subtitles.srt`, `chapters-youtube.txt`,
  `build_report.json` (thời lượng từng trang), `audio/manifest.json`
  (provider giọng đọc), và một ảnh thumbnail.

## Trong video có gì

| Phần | Nội dung | Câu |
|---|---|---|
| Mở đầu | Cấu trúc đề, thơ trữ tình là gì, bốn bước đọc thơ, ba lỗi câu chữ | — |
| Đọc hiểu — Biết | Thể thơ & bố cục; từ ngữ – hình ảnh; vần & nhịp; nhân vật trữ tình; biểu hiện cảm xúc; biện pháp tu từ | 1–6 |
| Đọc hiểu — Hiểu | Giá trị thẩm mĩ của *mùa xuân nho nhỏ*; lí giải cảm xúc; cảm hứng – chủ đề – tư tưởng – thông điệp | 7–9 |
| Đọc hiểu — Vận dụng | Bài học và liên hệ với Bài 2 *Vẻ đẹp của thơ ca* | 10 |
| Viết (4 điểm) | Nghị luận thuyết phục từ bỏ một thói quen/quan niệm | 11 |
| Thực hành | Bài thi hoàn chỉnh, viết liền mạch từ câu 1 đến câu 11 | 1–11 |
| Ôn tập | Lỗi thường gặp phân theo mức điểm; tự rà soát; tổng kết | — |

Mỗi câu hỏi có ba nhịp: **đề hỏi gì → dàn ý bắt buộc → cách trình bày và cách
chấm**, kèm thang điểm chi tiết và lỗi mất điểm thường gặp. Riêng câu 11 có
thêm một bài văn mẫu ~600 chữ được phân tích từng đoạn.

## Ngữ liệu và tính học thuật

- Ngữ liệu đọc hiểu: bài thơ **“Mùa xuân nho nhỏ” — Thanh Hải**, thuộc phạm vi
  đọc hiểu lớp 10 và đã hết thời hạn bảo hộ.
- Cấu trúc bám đúng **ma trận và bản đặc tả** trong
  `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`: 6 câu Biết (3,0 điểm),
  2 câu Hiểu × 0,5 + 1 câu Hiểu × 1,0 (2,0 điểm), 1 câu Vận dụng (1,0 điểm),
  1 bài Viết (4,0 điểm) — tổng 10,0 điểm, 90 phút, tự luận 100%.
- Tài liệu DOCX **không kèm** nguyên văn đề, ngữ liệu thơ hay đáp án. Vì vậy
  các câu hỏi trong phim là bản biên soạn bám đặc tả, và điều này được nói rõ
  ngay trong phần mở đầu của phim.

## Cấu trúc repo

```
content/exam.yaml            đặc tả đề — nguồn chân lý để kiểm tra độ phủ
content/narration/*.md       10 act, 177 trang, ~14.400 từ lời giảng
design/ngu-van-editorial/    design system package (od-design-system-project/v1)
scripts/videogen/            engine render (Pillow): palette, text, canvas, render
scripts/build_narration.py   TTS: edge-tts neural → offline prosody (không cần mạng)
scripts/build_video.py       encode segment → concat → music bed → gate >90 phút
scripts/build_subtitles.py   SRT + chapters từ timeline thật
scripts/check_coverage.py    cổng chặn: đủ 11 câu + đủ thời lượng
assets/fonts/                Lora (display) + Be Vietnam Pro (body), OFL 1.1
docs/ngu-van-10/             hướng dẫn pipeline, đề minh hoạ, ma trận
```

## Thiết kế

Video dùng design system **Ngữ văn Editorial**, kế thừa system *Editorial* của
[OpenDesign](https://github.com/nexu-io/open-design) (Apache-2.0) và ba craft
rule của họ: nhảy bậc cỡ chữ kiểu tạp chí, kỉ luật chuyển động, và chống
“AI-slop”. Giấy ấm, serif Lora cho tiêu đề, Be Vietnam Pro cho thân bài (đủ
dấu tiếng Việt), một màu nhấn duy nhất. Xem `design/ngu-van-editorial/DESIGN.md`
và `docs/ngu-van-10/VIDEO-PIPELINE.md`.

## Chạy cục bộ

```bash
python -m pip install -r requirements.txt      # Pillow, PyYAML, edge-tts
python -m unittest discover -s tests -v         # hợp đồng nội dung + render
python scripts/check_coverage.py                # 11 câu + dự phóng thời lượng
NARRATION_MODE=offline python scripts/build_narration.py
python scripts/build_video.py --min-minutes 95 --hold 6.5
python scripts/build_subtitles.py
```

Cần `ffmpeg` và `ffprobe` trong `PATH`.
