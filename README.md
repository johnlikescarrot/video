# Bài giảng video — Ngữ văn 10, kiểm tra cuối học kì I (2026–2027)

Một bộ phim bài giảng được dựng hoàn toàn bằng mã nguồn trong kho này: lời
giảng tiếng Việt do TTS neural đọc, hình là slide dựng bằng Pillow theo một hệ
thống thiết kế biên tập, ghép bằng ffmpeg. Mỗi lần chạy GitHub Actions tạo ra
một tệp MP4 dài **hơn 90 phút** và phát hành nó thành Release asset.

## Nội dung phim

| Chặng | Nội dung | Số slide |
|---|---|---|
| Mở đầu | Cách học với video, lộ trình bảy chặng, một nguyên tắc | 4 |
| 1 | Ma trận & bản đặc tả: cấu trúc 2 phần · 11 câu · 10 điểm | 6 |
| 2 | Thanh Hải, hoàn cảnh sáng tác, thể thơ, bố cục, nghệ thuật | 10 |
| 3 | Đọc chậm sáu khổ thơ, mỗi khổ một slide thơ + một slide phân tích | 13 |
| 4 | Mười câu đọc hiểu: đề · dàn ý · câu trả lời mẫu · trang đào sâu | 43 |
| 5 | Câu 11 (4,0 điểm): chọn đề tài, luận điểm, dẫn chứng, giọng điệu, bài mẫu, dàn ý bốn đề tài | 20 |
| 6 | Mười lỗi mất điểm oan và cách sửa | 3 |
| 7 | Quy trình rà soát 10 phút, lời kết | 4 |

Phần đọc hiểu phủ đủ **11 câu** của đề, đúng nguyên văn câu hỏi.

## Kiến trúc

```
content/                     dữ liệu đề thi + toàn bộ lời dẫn (Python)
  exam.py                    đề, ngữ liệu, ma trận (nguồn sự thật duy nhất)
  narration_*.py             lời giảng theo từng chặng
scripts/
  videokit/design.py         token thiết kế + typography + hàm vẽ
  videokit/slides.py         14 kiểu khung hình (cover, poem, question, …)
  videokit/timeline.py       dàn slide + chia lời dẫn theo slide
  videokit/tts.py            edge-tts, cache theo hash, có timeout từng clip
  videokit/media.py          ffmpeg: probe, loudnorm, still-video, concat
  build.py                   điều phối 4 chặng: audio → slides → render → assemble
assets/fonts/                Lora + Be Vietnam Pro, đã subset tiếng Việt
```

### Vì sao thời lượng luôn đúng

Mỗi slide có **đúng một đoạn lời dẫn**, và độ dài của slide được lấy từ độ dài
tệp WAV của chính đoạn ấy (`ffprobe`), cộng 0,45 s im lặng đầu và 1,15 s cuối.
Không có bảng thời gian viết tay, nên hình không bao giờ lệch tiếng. Ảnh được
render ở 1920×1080, mã hoá H.264 High / CRF 21 / 30 fps, tiếng AAC 160 kbps.

## Chạy cục bộ

```bash
python -m pip install edge-tts Pillow
sudo apt-get install ffmpeg            # hoặc đặt ffmpeg/ffprobe trong PATH

python scripts/build.py --stage plan   # xem dàn slide
python scripts/build.py --stage audio  # tổng hợp lời giảng (có cache)
python scripts/build.py --stage slides # render PNG
python scripts/build.py --stage render # mã hoá từng đoạn
python scripts/build.py --stage assemble --out dist/film.mp4
```

Biến môi trường hữu ích: `LIMIT_SLIDES`, `VIDEO_CRF`, `VIDEO_PRESET`,
`TTS_VOICE`, `TTS_RATE`, `TTS_CONCURRENCY`.

## Thiết kế

Hệ thống thiết kế “Ink on Warm Paper” được chuyển thể từ
[nexu-io/open-design](https://github.com/nexu-io/open-design) — cụ thể là
`design-systems/warm-editorial`, `craft/anti-ai-slop.md`,
`craft/typography-hierarchy-editorial.md` và `craft/typography.md`. Chi tiết
truy vết từng quy tắc nằm trong [`docs/design-system.md`](docs/design-system.md).

## Nguồn đề

* `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` — ma trận và bản đặc tả:
  thời gian 90 phút, tự luận 100%, Đọc hiểu 6,0 điểm (10 câu) / Viết 4,0 điểm
  (1 câu), tỉ lệ 40% Biết – 30% Hiểu – 30% Vận dụng.
* Ngữ liệu đọc hiểu: bài thơ *Mùa xuân nho nhỏ* — Thanh Hải (1980).


## Các đường ống khác trong kho

`main` còn có hai đường ống độc lập cho cùng đề bài — `scripts/render_exam.py`
(Canva-style deck) và `scripts/render_video.py` (khung hình tối giản). Chúng
giữ nguyên trong `docs/ngu-van-10/` và các workflow `render-exam*.yml`; đường
ống trong README này là bản dựng đầy đủ, có narration tiếng Việt và xuất bản
MP4 > 90 phút qua GitHub Releases.
