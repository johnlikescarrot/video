# Video pipeline — Ngữ văn 10, cuối HKI 2026–2027

Phim ôn tập **hơn 90 phút**, bao gồm **toàn bộ 11 câu hỏi** của đề kiểm tra
cuối học kì I môn Ngữ văn lớp 10, dựng hoàn toàn bằng GitHub Actions.

- Workflow: [`.github/workflows/build-ngu-van-video.yml`](../../.github/workflows/build-ngu-van-video.yml)
- Artifact: `ngu-van-10-hki-video` (MP4 + SRT + chapters + build report)
- Release tự động: tag `ngu-van-10-hki-2026-2027-video` (khi chạy `workflow_dispatch`)

## 1. Kiến trúc

```
content/exam.yaml            đặc tả đề (11 câu, điểm, mức độ, nội dung bắt buộc)
content/narration/*.md       10 act, 177 trang, ~14.400 từ lời giảng
        │
        ├─ scripts/check_coverage.py   ← cổng chặn: đủ 11 câu + đủ thời lượng
        │
        ├─ scripts/build_narration.py  → output/audio/*.wav|mp3 + manifest.json
        │        provider chain: edge-tts (neural) → offline prosody renderer
        │
        ├─ scripts/videogen/           → render 1920×1080 mỗi trang (Pillow)
        │        palette.py   đọc tokens.css của design system
        │        render.py    9 archetype trang + auto-fit chống tràn chữ
        │
        ├─ scripts/build_video.py      → segment mỗi trang → concat → music bed
        │        gate: fail nếu ≤ 90 phút
        │
        └─ scripts/build_subtitles.py  → subtitles.srt + chapters-youtube.txt
```

### Vì sao tách từng segment

Một phim 90 phút ở 1080p25 là khoảng 135.000 khung hình, ~5 GB nếu giữ trong
RAM. Pipeline mã hoá từng trang thành một segment độc lập (chỉ giữ một segment
trong bộ nhớ), rồi nối bằng `concat` demuxer với `-c copy`. Nhờ vậy thời lượng
chính xác đến từng segment và bộ nhớ luôn ở mức thấp.

### Vì sao có offline renderer

Lần chạy đầu tiên trong repo này treo 11 phút ở bước `edge-tts` rồi thất bại,
vì phụ thuộc đúng một dịch vụ mạng. `build_narration.py` thử provider neural
trước (có probe + timeout), và nếu không dùng được thì render offline: mỗi âm
tiết được tổng hợp từ thanh điệu tiếng Việt (sắc, huyền, hỏi, ngã, nặng) nên
**timing và ngữ điệu vẫn bám lời giảng**, phụ đề luôn khớp. Provider được ghi
vào `output/audio/manifest.json` và in ra log.

## 2. Design system

`design/ngu-van-editorial/` là một package theo đúng contract
`od-design-system-project/v1` của [OpenDesign](../../docs/research-open-design.md):

| File | Vai trò |
|---|---|
| `manifest.json` | metadata + font binding |
| `DESIGN.md` | chủ đích, màu, type scale, motion |
| `tokens.css` | nguồn số duy nhất — `palette.py` parse file này lúc render |
| `USAGE.md` | thứ tự đọc cho agent/contributor |

Kế thừa system **Editorial** (giấy ấm, serif display) và ba craft rule của
OpenDesign: `typography-hierarchy-editorial` (nhảy bậc cỡ chữ lớn, khoảng trắng
gánh thứ bậc), `animation-discipline` (chỉ animate để định hướng, không trang
trí), `anti-ai-slop` (không indigo, không gradient hai điểm dừng, không emoji,
accent dùng tối đa 2 lần/trang).

## 3. Chạy cục bộ

```bash
python -m pip install -r requirements.txt   # Pillow, PyYAML, edge-tts
# ffmpeg + ffprobe phải có trong PATH

python -m unittest discover -s tests -v     # hợp đồng + coverage + render
python scripts/check_coverage.py            # 11 câu + dự phóng thời lượng
python scripts/build_narration.py           # NARRATION_MODE=offline để bỏ qua mạng
python scripts/build_video.py --min-minutes 95 --hold 6.5
python scripts/build_subtitles.py
```

Muốn dựng thử nhanh (4 trang đầu, không nhạc):

```bash
python scripts/build_video.py --limit-pages 4 --min-minutes 0 --hold 1 --no-music
```

## 4. Cổng kiểm tra trong CI

| Cổng | Điều kiện fail |
|---|---|
| `check_coverage.py` | thiếu trang đề/đáp án của bất kỳ câu nào; thiếu chuỗi nội dung bắt buộc; năm học/90 phút không xuất hiện; không thể đạt 90 phút |
| `build_video.py` | phim ≤ 90 phút |
| `Enforce >90 minute duration` | `ffprobe` báo ≤ 5400 giây |
| `tests/test_pipeline.py` | trang không có renderer, frame sai kích thước, narration quá ngắn |

## 5. Tham số workflow

| Input | Mặc định | Ý nghĩa |
|---|---|---|
| `min_minutes` | `95` | sàn thời lượng; nếu thiếu, `stretch_to_minimum` kéo giãn thời gian giữ trang (tối đa ×2) |
| `crf` | `32` | chất lượng x264; preset `ultrafast` + CRF 32 là điểm cân bằng đo được cho slide tĩnh 1080p (~0,35 MB/10 giây) |
| `narration_mode` | `auto` | `offline` để bỏ qua hoàn toàn mạng |
| `publish_release` | `true` | xuất MP4 thành release asset |

## 6. Ghi chú học thuật

- Bài thơ *Mùa xuân nho nhỏ* của Thanh Hải thuộc phạm vi đọc hiểu lớp 10 và
  đã hết thời hạn bảo hộ, nên được dùng làm ngữ liệu.
- Các câu hỏi bám đúng **ma trận và bản đặc tả** trong
  `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`: 6 câu Biết (3,0 điểm),
  2 câu Hiểu 0,5 điểm + 1 câu Hiểu 1,0 điểm (2,0 điểm), 1 câu Vận dụng
  (1,0 điểm), 1 bài Viết (4,0 điểm).
- Tài liệu DOCX **không kèm** đề chính thức, ngữ liệu thơ và nguyên văn câu hỏi;
  đề trong video là bản biên soạn bám đặc tả, và điều này được nói rõ trong
  phần mở đầu của phim cũng như trong README.
