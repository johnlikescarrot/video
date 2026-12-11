# Video ôn tập Ngữ văn 10 — cuối học kì I, 2026–2027

Kho này dùng **GitHub Actions** để tạo video chất lượng cao phục vụ ôn tập và
chữa *Đề kiểm tra cuối học kì I môn Ngữ văn lớp 10 (Năm học 2026–2027)*, bám
sát **Ma trận & Bản đặc tả** đính kèm (`MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`).

> **Lưu ý về nguồn:** DOCX được cung cấp là **ma trận + bản đặc tả**, không chứa
> ngữ liệu thơ, câu hỏi nguyên văn hay hướng dẫn chấm. Vì vậy **11 câu hỏi và
> đáp án trong repo này được biên soạn mới, đúng cấu trúc ma trận** (6 câu Biết
> 3,0 điểm · 3 câu Hiểu 2,0 điểm · 1 câu Vận dụng 1,0 điểm phần Đọc hiểu; 1 câu
> Viết 4,0 điểm tích hợp ba mức độ). Đây **không phải đề chính thức** của Sở/
> trường nào. Chi tiết: [`docs/kiem-chung-nguon-video.md`](docs/kiem-chung-nguon-video.md)
> và [`docs/research/SOURCE_DOCUMENT_ANALYSIS.md`](docs/research/SOURCE_DOCUMENT_ANALYSIS.md).

[![Lint & test](https://github.com/johnlikescarrot/video/actions/workflows/test.yml/badge.svg)](https://github.com/johnlikescarrot/video/actions/workflows/test.yml)
[![Build final video](https://github.com/johnlikescarrot/video/actions/workflows/build-video.yml/badge.svg)](https://github.com/johnlikescarrot/video/actions/workflows/build-video.yml)

## Hai dòng video trong repo

| Dòng | Workflow | Đặc điểm |
|---|---|---|
| **Bài giảng chữa đề có thuyết minh (> 90 phút)** | [`.github/workflows/build-video.yml`](.github/workflows/build-video.yml) | TTS tiếng Việt, 10 layout slide, timeline chính xác từng giây, **fail nếu video < 90 phút** |
| Phòng thi mô phỏng 120 phút (không narration) | [`.github/workflows/render-exam-video.yml`](.github/workflows/render-exam-video.yml) | 5 phút mở đầu + 90 phút làm bài + 20 phút tự rà + 5 phút kết thúc; timer và manifest thời lượng |
| Bộ dựng cũ 100 phút · 720p/15fps | [`.github/workflows/render-exam.yml`](.github/workflows/render-exam.yml) | Giữ để đối chiếu |

## Dòng chính: bài giảng chữa đề > 90 phút

```
content/de-thi.md          đề 11 câu + hướng dẫn chấm (nguồn chân lý nội dung)
content/script/*.md        kịch bản thuyết minh dạng SCENE blocks
        │
        ├── renderer/audio.py     edge-tts (vi-VN) → WAV, có cache theo hash
        ├── renderer/timeline.py  thời lượng audio → thời gian từng cảnh
        ├── renderer/slides.py    Pillow → slide 1920×1080 (10 layout)
        ├── renderer/encode.py    rawvideo → ffmpeg H.264 + AAC
        └── renderer/build.py     điều phối → build/final_video.mp4
```

- **Design system** [`design-systems/ngu-van-10/`](design-systems/ngu-van-10/)
  theo hợp đồng OpenDesign v1 (`manifest.json`, `DESIGN.md`, `tokens.css`,
  `USAGE.md`). Renderer parse trực tiếp `tokens.css` — đổi token là đổi video.
  Ghi chép nghiên cứu: [`docs/OPEN-DESIGN-RESEARCH.md`](docs/OPEN-DESIGN-RESEARCH.md).
- **Mỗi câu hỏi 5 lớp:** Đề bài → Đáp án/hướng dẫn → Phân tích sâu → Lỗi thường
  gặp → Mẹo ghi nhớ. Đây là cách vừa dạy học vừa đạt thời lượng > 90 phút một
  cách có nội dung, không độn.
- **Giọng đọc:** Edge TTS `vi-VN-HoaiMyNeural`, tốc độ `-6%` (rõ ràng, không
  kéo dài vô nghĩa). Mỗi đoạn được cache theo hash; build lại chỉ sinh phần đổi.
- **Video không vào git:** MP4 là artifact + release asset.

### Chạy thử cục bộ

```bash
python -m pip install -r requirements-dev.txt
# ffmpeg: sudo apt-get install ffmpeg   (hoặc pip install imageio-ffmpeg)

python -m renderer estimate                                         # ước lượng thời lượng
python -m renderer build --mock --limit-seconds 60 --out build-smoke # không cần mạng
python -m renderer build                                            # build đầy đủ (cần mạng)
python -m renderer poster --count 12                                # xuất khung hình review
python -m pytest -q && python -m renderer.check_tokens              # test + audit tương phản
```

### Chạy trên GitHub Actions

**Actions → Build final video (> 90 minutes) → Run workflow.**

- `build_seconds = 0` (mặc định): build toàn bộ; workflow **fail nếu < 90 phút**.
- `build_seconds = 120`: build thử 2 phút.
- Kết quả: artifact `final-video` (MP4 + poster + `timeline.json` + thống kê) và
  GitHub Release khi chạy trên `main`.

## Cấu trúc

| Đường dẫn | Vai trò |
|---|---|
| `content/de-thi.md` | Đề 11 câu + đáp án + hướng dẫn chấm |
| `content/script/` | Kịch bản thuyết minh cho dòng bài giảng |
| `content/exam_vi.json` | Nội dung có cấu trúc cho dòng phòng thi mô phỏng |
| `renderer/` | Pipeline bài giảng (Python, không phụ thuộc dịch vụ trả phí) |
| `scripts/` | Pipeline phòng thi mô phỏng (bộ dựng cũ + bộ 120 phút) |
| `design-systems/ngu-van-10/` | Design system theo chuẩn OpenDesign |
| `assets/fonts/` | Be Vietnam Pro, Lora, Playfair Display (OFL) |
| `docs/`, `data/`, `tools/` | Nghiên cứu, kiểm chứng nguồn, inventory OpenDesign |
| `tests/` | Unit test cả hai dòng pipeline |

## Giấy phép & ghi công

- Mã nguồn dùng cho mục đích giáo dục.
- Phông chữ: SIL Open Font License (`assets/fonts/OFL-*.txt`).
- Bài thơ *Mùa xuân chín* (Hàn Mặc Tử, 1938) thuộc phạm vi công cộng.
- Đáp án là tài liệu tham khảo, không phải đáp án chính thức.
