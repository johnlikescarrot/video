# Video luyện tập Ngữ văn 10 — cuối học kì I, 2026–2027

Kho này dùng GitHub Actions để tạo video mô phỏng bài kiểm tra cuối học kì I môn Ngữ văn lớp 10, kèm phụ đề và manifest thời lượng.

> **Quan trọng — đây không phải đề thi chính thức.** DOCX được cung cấp là ma trận và bản đặc tả, không có bài thơ, câu hỏi Đọc hiểu nguyên văn, đề Viết hay hướng dẫn chấm. Bài thơ và câu hỏi trong video này được biên soạn mới theo ma trận; không gán cho trường hoặc cơ quan ra đề.

## Video chất lượng cao

- **Tổng thời lượng 120 phút:** 5 phút hướng dẫn + đúng 90 phút làm bài + 20 phút tự rà sau bài + 5 phút kết thúc. Đồng hồ thi không bị kéo dài giả.
- **Đọc hiểu:** 10 câu / 6 điểm trên một văn bản thơ trữ tình hiện đại — 6 câu Biết (3 điểm), 3 câu Hiểu (2 điểm), 1 câu Vận dụng (1 điểm).
- **Viết:** 1 đề nghị luận thuyết phục / 4 điểm, chia 5 phút lập dàn ý, 26 phút viết và 5 phút chỉnh sửa.
- **Phân bổ thi thử:** 54 phút Đọc hiểu + 36 phút Viết, tương ứng tỉ lệ điểm 60/40 trong ma trận.
- **Đầu ra:** MP4 H.264 1920×1080, 30 fps, phụ đề SRT và manifest JSON. Video chủ ý không có nhạc/narration để phục vụ làm bài yên tĩnh.

Các mốc thời gian từng câu là phân bổ luyện tập, không phải yêu cầu chính thức trong ma trận. Ma trận chỉ xác định tổng thời gian 90 phút, kỹ năng, mức độ nhận thức và điểm.

## GitHub Actions

Workflow khuyến nghị: [`.github/workflows/render-exam-video.yml`](.github/workflows/render-exam-video.yml).

- Khi PR này được hợp nhất vào `main`, workflow chạy kiểm thử nội dung, render smoke test 30 giây, sau đó dựng toàn bộ video 120 phút.
- Có thể chạy lại thủ công tại **Actions → Render Ngữ văn 10 mock-exam video → Run workflow**.
- Tải artifact `ngu-van-10-hki-2026-2027-120min-<run>` từ trang run. Artifact gồm MP4, SRT và manifest, thời gian lưu cấu hình 90 ngày (tùy giới hạn của repository).
- Job dành tối đa 6 giờ trên GitHub-hosted runner. Video không được commit vào Git.

Repository vẫn giữ bộ dựng 100 phút 720p/15fps cũ (`.github/workflows/render-exam.yml`, `scripts/render_exam.py`) từ các thay đổi đã hợp nhất trước đó. Workflow mới này là bản được khuyến nghị khi cần video dài hơn và độ phân giải cao hơn.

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

## Nghiên cứu OpenDesign

Đã đối chiếu phần video và CI của [nexu-io/open-design](https://github.com/nexu-io/open-design): README, phân tách `skills/` và `design-templates/`, `docs/skills-protocol.md`, hướng dẫn đóng góp template, `design-templates/hyperframes/SKILL.md`, ví dụ video và workflow artifact liên quan. Các nguyên tắc được áp dụng: xác định trải nghiệm và nhịp thời gian trước khi dựng, bố cục tĩnh trước hiệu ứng, typography dễ đọc ở 1080p, timeline xác định, kiểm tra tràn chữ/tương phản/metadata. OpenDesign mô tả HTML/CSS/GSAP làm nguồn composition và FFmpeg/headless Chrome làm đầu ra MP4; bài thi dài này dùng khung hình Pillow + FFmpeg để giữ timer và thời lượng có thể kiểm thử, không phụ thuộc tài khoản API, stock media hay CDN.

Nghiên cứu tập trung vào các thành phần liên quan đến video/CI, không sao chép hay tải xuống từng asset của toàn bộ repository OpenDesign. Chi tiết nguồn và lựa chọn biên soạn ở [`docs/research-and-sources.md`](docs/research-and-sources.md).
