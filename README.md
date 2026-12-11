# Video ôn tập Ngữ văn 10 — Cuối học kì I (2026–2027)

Video ôn tập & giải đề **kiểm tra cuối học kì I môn Ngữ văn lớp 10 (năm học
2026–2027)**, được xây dựng theo *Ma trận & Bản đặc tả đề kiểm tra* và bao quát
**toàn bộ 11 câu hỏi** của đề thi.

## Nội dung đề thi

| Phần | Nội dung | Câu hỏi | Điểm |
|------|----------|---------|------|
| I. Đọc hiểu | Thơ trữ tình hiện đại — *Mùa xuân nho nhỏ* (Thanh Hải) | 10 câu (6 Biết · 3 Hiểu · 1 Vận dụng) | 6,0 |
| II. Viết | Nghị luận thuyết phục từ bỏ thói quen/quan niệm | 1 câu (tích hợp 3 mức) | 4,0 |

## Cách video được tạo (GitHub Actions)

Pipeline tự động trong [`.github/workflows/build-video.yml`](.github/workflows/build-video.yml):

1. **TTS tiếng Việt** (`scripts/generate_audio.py`) — đọc kịch bản bằng giọng
   neural `vi-VN` (edge-tts), tốc độ −15% để rõ ràng & kéo dài thời lượng.
2. **Slides** (`scripts/generate_slides.py`) — tạo slide 1920×1080 bằng Pillow.
3. **Dựng video** (`scripts/build_video.py`) — ghép slide + tiếng với ffmpeg,
   nối tất cả thành một video hoàn chỉnh `output/final_video.mp4`.

Video được đăng tải dưới dạng **GitHub Release** và **Artifact** sau mỗi lần chạy.

## Chạy thủ công

```bash
pip install -r scripts/requirements.txt   # cần ffmpeg trong PATH
python scripts/main.py
```

## Cấu trúc

```
content/
  de-thi.md            Đề thi đầy đủ (11 câu)
  script/*.md          Kịch bản thuyết minh từng phần
scripts/               Pipeline tạo video (TTS → Slides → ffmpeg)
.github/workflows/     GitHub Actions build video
```
