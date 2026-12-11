# Video luyện tập Ngữ văn 10 — cuối học kì I, 2026–2027

Kho này dùng GitHub Actions để tạo video mô phỏng bài kiểm tra cuối học kì I môn Ngữ văn lớp 10, kèm phụ đề và manifest thời lượng.

> **Quan trọng — đây không phải đề thi chính thức.** DOCX được cung cấp là ma trận và bản đặc tả, không có bài thơ, câu hỏi Đọc hiểu nguyên văn, đề Viết hay hướng dẫn chấm. Bài thơ và 11 câu hỏi trong video này được biên soạn mới theo ma trận; không gán cho trường hoặc cơ quan ra đề. Xem [`docs/research/SOURCE_DOCUMENT_ANALYSIS.md`](docs/research/SOURCE_DOCUMENT_ANALYSIS.md).

## Các pipeline video

| Pipeline | Workflow | Mục tiêu |
|---|---|---|
| **120 phút · 1080p/30fps (chính)** | [`.github/workflows/render-exam-video.yml`](.github/workflows/render-exam-video.yml) | 5 phút mở đầu + đúng 90 phút làm bài + 20 phút tự rà + 5 phút kết thúc; SRT + manifest; không narration để phục vụ làm bài yên tĩnh |
| Phim bài giảng > 90 phút · có giọng đọc | [`.github/workflows/build-ngu-van-10.yml`](.github/workflows/build-ngu-van-10.yml) | Dựng từ `video/content/script/` (10 chương, ~94 KB lời giảng bao trọn 11 câu) bằng edge-tts; có ngưỡng `min_minutes=90` cứng |
| Renderer > 90 phút · có giọng đọc | [`.github/workflows/build-video.yml`](.github/workflows/build-video.yml) | `renderer/` + `content/script/`; ước lượng thời lượng trước, fail nếu < 90 phút; SRT, poster, release |
| Deck 122 phút dự toán · 1920×1080 | [`.github/workflows/build.yml`](.github/workflows/build.yml) (nhánh `arena/**`) | Chương DSL `content/chapters/` + `content/teaching.json`; 259 segments, mọi câu 1–11 đều có slide |
| 100 phút · 720p/15fps (cũ) | [`.github/workflows/render-exam.yml`](.github/workflows/render-exam.yml) | Bộ dựng ban đầu, vẫn được giữ để đối chiếu |

Cấu trúc đề hiện tại: **11 câu / 10 điểm / 90 phút** — 10 câu Đọc hiểu (6 Biết · 3 Hiểu · 1 Vận dụng = 6 điểm) và 1 bài Viết nghị luận thuyết phục (4 điểm, tích hợp 3 mức độ). Phân bổ 54 phút Đọc hiểu + 36 phút Viết tương ứng 60/40. Các mốc từng câu là phân bổ luyện tập, không phải yêu cầu chính thức trong ma trận.

## Nghiên cứu OpenDesign

- [`docs/research/OPEN_DESIGN_RESEARCH.md`](docs/research/OPEN_DESIGN_RESEARCH.md): khảo sát **16.821 mục** cây `nexu-io/open-design` @ `5898d2f`, README/AGENTS/craft, HyperFrames, Swiss Grid, OpenMotion, TTS, captions, accessibility; quyết định phong cách video.
- [`data/open_design_inventory.json`](data/open_design_inventory.json): thống kê máy đọc được; script tái lập [`tools/open_design_inventory.py`](tools/open_design_inventory.py).
- [`docs/research-and-sources.md`](docs/research-and-sources.md) và [`docs/research-open-design.md`](docs/research-open-design.md): biên bản nghiên cứu từ các PR trước, tập trung video/CI.
- [`tools/extract_docx.py`](tools/extract_docx.py): trích xuất toàn bộ paragraph/bảng DOCX bằng Python stdlib; kết quả [`data/source_matrix.json`](data/source_matrix.json).

Nguyên tắc được áp dụng: xác định trải nghiệm và nhịp thời gian trước khi dựng, bố cục tĩnh trước hiệu ứng, typography dễ đọc ở 1080p, timeline xác định, kiểm tra tràn chữ/tương phản/metadata, một accent, không AI-slop. Bài thi dài dùng khung hình Pillow + FFmpeg để giữ timer và thời lượng có thể kiểm thử, không phụ thuộc tài khoản API hay CDN.

## GitHub Actions

- Khi PR được hợp nhất vào `main`, workflow chạy kiểm thử nội dung, render smoke test 30 giây, sau đó dựng video.
- Có thể chạy thủ công tại **Actions → Render Ngữ văn 10 mock-exam video → Run workflow**.
- Tải artifact `ngu-van-10-hki-2026-2027-120min-<run>` từ trang run (MP4, SRT, manifest); video không được commit vào Git.
- GitHub-hosted runner tối đa 6 giờ/job; release asset phải dưới 2 GiB/tệp.

## Chạy cục bộ

Cần Python 3.11+, FFmpeg/ffprobe và font DejaVu. Trên Ubuntu/Debian, cài `ffmpeg` và `fonts-dejavu-core`.

```bash
python -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest discover -s tests -v
python scripts/render_video.py --validate-only
python scripts/render_video.py --output dist/ngu-van-10-hki-2026-2027-120min.mp4
```

Render smoke test 30 giây (không phải video cuối):

```bash
python scripts/render_video.py --smoke-test --output /tmp/ngu-van-10-smoke-test.mp4
```

Nội dung có cấu trúc nằm trong [`content/exam_vi.json`](content/exam_vi.json). Khi có đề gốc đầy đủ, thay ngữ liệu/câu hỏi bằng nội dung được cung cấp và cập nhật kiểm thử. Hãy giữ nhãn “đề mô phỏng” đến khi nguồn đề chính thức được xác minh.

Mọi thay đổi trong phiên này được đưa vào `main` qua các PR riêng biệt và merge tuần tự.
