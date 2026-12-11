# Ngữ văn 10 — Đề thi thử cuối học kỳ I (2026–2027)

Video bài giảng dài tập, dựng tự động bằng GitHub Actions, bám sát ma trận
đề thi cuối học kỳ I môn Ngữ văn lớp 10 năm học 2026–2027.

Video gồm toàn bộ 6 câu hỏi đọc hiểu thơ trữ tình hiện đại và bài văn
nghị luận thuyết phục, kèm phân tích đáp án, gợi ý cách triển khai và bài
văn mẫu. Độ dài mục tiêu vượt 90 phút.

## Cấu trúc

```
content/          # JSON nội dung: slide + lời đọc (script)
src/              # pipeline dựng video (Python)
  build.py        # điều phối toàn bộ
  render.py       # HTML -> PNG 1920x1080 bằng Playwright/Chromium
  layouts.py      # bộ layout slide
  styles.css      # thiết kế hình ảnh
  tts.py          # Piper TTS tiếng Việt
  assemble.py     # FFmpeg: segment + ghép + SRT
.github/workflows/build-video.yml
docs/BUILD.md
```

## Cách dựng

Xem `docs/BUILD.md`. Bản đầy đủ chạy trên GitHub Actions:

1. Đẩy nội dung lên nhánh làm việc.
2. Chạy workflow **Build exam lecture video** (hoặc để workflow `push` trên
   `main` kích hoạt).
3. Tải `ngu-van-10-video` từ mục Artifacts của lần chạy.

## Ghi chú về đề thi

Tệp `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` là bản đặc tả đề thi
(ma trận kỹ năng và mức độ nhận thức), không chứa nguyên văn các câu hỏi.
Để video có đủ câu hỏi, nội dung dựng một đề thi thử hoàn chỉnh đúng
ma trận: 6 câu đọc hiểu (3 mức Biết – 2 mức Hiểu – 1 mức Vận dụng) trên một
bài thơ trữ tình hiện đại, và 1 bài văn nghị luận 4 điểm. Mọi phân tích trong
video gắn với cấu trúc và tiêu chí của ma trận.
