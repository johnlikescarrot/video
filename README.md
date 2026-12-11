# Ngữ văn 10 — Video ôn tập & chữa đề cuối học kì I (2026–2027)

> **Mục tiêu:** một video chất lượng cao, **dài hơn 90 phút**, chữa **toàn bộ 11 câu**
> của *Đề kiểm tra cuối học kì I môn Ngữ văn lớp 10 (Năm học 2026–2027)*, được
> dựng hoàn toàn tự động bằng **GitHub Actions** từ kịch bản trong repo này.

[![Build final video](https://github.com/johnlikescarrot/video/actions/workflows/build-video.yml/badge.svg)](https://github.com/johnlikescarrot/video/actions/workflows/build-video.yml)
[![Lint & test](https://github.com/johnlikescarrot/video/actions/workflows/test.yml/badge.svg)](https://github.com/johnlikescarrot/video/actions/workflows/test.yml)

---

## Video có gì

| Phần | Nội dung | Điểm |
|---|---|---|
| Mở đầu | Chào mừng, phương pháp ôn thi, phân tích ma trận & bản đặc tả | — |
| Phần I — Đọc hiểu | **10 câu** về bài thơ *Mùa xuân chín* (Hàn Mặc Tử): 6 câu Biết, 3 câu Hiểu, 1 câu Vận dụng | 6,0 |
| Phần II — Viết | **1 câu** nghị luận thuyết phục từ bỏ một thói quen/quan niệm, kèm dàn ý, bài mẫu, hướng dẫn chấm | 4,0 |
| Tổng kết | Sổ tay ghi nhớ, lỗi thường gặp, lịch ôn thi | — |

Mỗi câu hỏi được xử lý theo cấu trúc 5 lớp: **Đề bài → Hướng dẫn/Đáp án → Phân
tích sâu → Lỗi thường gặp → Mẹo ghi nhớ**, mỗi lớp được thiết kế như một "cảnh"
(scene) riêng nên vừa dễ học, vừa đủ thời lượng để vượt 90 phút.

## Cách hoạt động

```
content/de-thi.md         đề thi + hướng dẫn chấm (nguồn chân lý về nội dung)
content/script/*.md       kịch bản thuyết minh (SCENE blocks)
        │
        ├── renderer/audio.py     edge-tts → WAV (giọng vi-VN, có cache)
        ├── renderer/timeline.py  thời lượng audio → thời gian chính xác từng cảnh
        ├── renderer/slides.py    Pillow → slide 1920×1080 (component theo design system)
        ├── renderer/encode.py    rawvideo → ffmpeg H.264 + AAC
        └── renderer/build.py     điều phối → build/final_video.mp4
```

- **Design system** `design-systems/ngu-van-10/` theo hợp đồng OpenDesign v1
  (`manifest.json`, `DESIGN.md`, `tokens.css`, `USAGE.md`); renderer đọc thẳng
  `tokens.css`, nên đổi token là đổi video. Xem `docs/OPEN-DESIGN-RESEARCH.md`.
- **TTS** dùng Edge TTS (giọng Việt): `vi-VN-HoaiMyNeural`, tốc độ `-6%` để
  nghe rõ và kéo dài thời lượng một cách tự nhiên (không tua chậm vô nghĩa).
- **Caching:** mỗi đoạn thuyết minh được cache theo hash; build lại chỉ sinh
  phần thay đổi.
- **Không commit video vào git:** MP4 là artifact/release asset.

## Chạy thử trên máy

```bash
python -m pip install -r requirements-dev.txt
# cần ffmpeg: sudo apt-get install ffmpeg  (hoặc pip install imageio-ffmpeg)

python -m renderer estimate            # ước lượng trước khi build (không tốn công)
python -m renderer build --mock --limit-seconds 60 --out build-smoke   # không cần mạng
python -m renderer build               # build đầy đủ (cần mạng cho TTS)
python -m renderer poster --count 12   # xuất vài khung hình để review
python -m pytest -q                    # test
python -m renderer.check_tokens        # audit tương phản của design tokens
```

## Chạy trên GitHub Actions

1. **Actions → Build final video (> 90 minutes) → Run workflow**
2. Mặc định `build_seconds = 0` → build **toàn bộ**; workflow sẽ **fail** nếu
   video ngắn hơn 90 phút (đảm bảo đúng yêu cầu).
3. Kết quả: artifact `final-video` (MP4 + poster + thống kê) và một GitHub
   Release khi chạy trên `main`.

Chạy nhanh để kiểm tra pipeline: đặt `build_seconds = 120`.

## Cấu trúc repo

| Đường dẫn | Vai trò |
|---|---|
| `content/de-thi.md` | Đề + đáp án + hướng dẫn chấm 11 câu |
| `content/script/` | Kịch bản thuyết minh, chia theo chương/câu |
| `renderer/` | Toàn bộ pipeline Python (không phụ thuộc dịch vụ trả phí) |
| `design-systems/ngu-van-10/` | Design system theo chuẩn OpenDesign |
| `assets/fonts/` | Be Vietnam Pro, Lora, Playfair Display (OFL) |
| `tests/` | Unit test + smoke render |
| `.github/workflows/` | `test.yml` (nhanh) và `build-video.yml` (build dài) |

## Giấy phép

- Mã nguồn: MIT-style, dùng tự do cho mục đích giáo dục.
- Phông chữ: SIL Open Font License (xem `assets/fonts/OFL-*.txt`).
- Bài thơ *Mùa xuân chín* (Hàn Mặc Tử, 1938) thuộc phạm vi công cộng.
- Đề kiểm tra được biên soạn theo Ma trận & Bản đặc tả đính kèm; phần đáp án
  là tài liệu tham khảo cho học sinh, không phải đáp án chính thức của Sở GD.
