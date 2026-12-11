# Video luyện tập Ngữ văn 10 — cuối học kì I, 2026–2027

Kho này dùng GitHub Actions để tạo một video mô phỏng bài kiểm tra cuối học kì I môn Ngữ văn lớp 10, kèm phụ đề và manifest thời lượng.

> **Quan trọng — đây không phải đề thi chính thức.** Tệp được cung cấp trong kho là *ma trận và bản đặc tả đề kiểm tra*, không có bài thơ hay danh sách câu hỏi gốc. Vì vậy, video ghi rõ đây là **đề luyện tập tham khảo**: bài thơ và câu hỏi được biên soạn mới để bám ma trận, không được gán cho trường hoặc cơ quan ra đề.

## Video được cấu trúc thế nào?

- **Tổng thời lượng: 120 phút.** Trong đó, phần thi có đồng hồ đếm ngược đúng **90 phút**; 30 phút còn lại là hướng dẫn đầu video, tự rà sau bài và phần kết. Không kéo dài giả thời gian làm bài.
- **Đọc hiểu: 10 câu, 6 điểm** trên một văn bản thơ trữ tình hiện đại. Sáu câu Biết (3 điểm), ba câu Hiểu (2 điểm), một câu Vận dụng (1 điểm).
- **Viết: 1 đề nghị luận, 4 điểm**, yêu cầu thuyết phục người khác từ bỏ một thói quen chưa phù hợp. Video giữ đề bài trên màn hình xuyên suốt 36 phút viết và chia thời gian cho lập dàn ý, viết, chỉnh sửa.
- Tỉ lệ thời gian làm bài gợi ý theo ma trận: **54 phút Đọc hiểu + 36 phút Viết**.
- **1080p, 30 fps, H.264, 16:9.** Video cố ý không có nhạc/narration để phù hợp với một phiên làm bài yên tĩnh; tệp SRT đi kèm là bản chữ theo mốc thời gian.

Ma trận quy định số câu, nội dung đánh giá, mức độ nhận thức và điểm; nó **không** quy định câu chữ của đề hay thời gian riêng cho từng câu. Các mốc 6/18/16/10/4 và 5/26/5 phút là lịch luyện tập được dự án phân bổ, không phải thời lượng chính thức của từng phần.

## Tạo video bằng GitHub Actions

Workflow: [`.github/workflows/render-exam-video.yml`](.github/workflows/render-exam-video.yml)

1. Sau khi thay đổi được hợp nhất vào `main`, workflow tự chạy theo các đường dẫn đã khai báo. Có thể chạy lại thủ công tại **Actions → Render Ngữ văn 10 mock-exam video → Run workflow**.
2. Job cài FFmpeg và font DejaVu, kiểm tra ánh xạ ma trận, chạy smoke test 30 giây, sau đó render toàn bộ video 120 phút.
3. Tải artifact `ngu-van-10-hki-2026-2027-120min-<run>` tại trang run. Artifact gồm MP4, SRT và manifest JSON; thời gian lưu cấu hình 90 ngày (tuỳ giới hạn của repository).

Workflow dành tối đa 6 giờ chạy trên GitHub-hosted runner. Bản MP4 là artifact của Actions, không được commit vào Git.

## Chạy tại máy cá nhân

Cần Python 3.11+ và FFmpeg/ffprobe. Trên Ubuntu/Debian, cài thêm `ffmpeg` và `fonts-dejavu-core`.

```bash
python -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest discover -s tests -v
python scripts/render_video.py --validate-only
python scripts/render_video.py --output dist/ngu-van-10-hki-2026-2027-120min.mp4
```

Render nhanh pipeline (30 giây, **không** phải video cuối):

```bash
python scripts/render_video.py --smoke-test --output /tmp/ngu-van-10-smoke-test.mp4
```

Nội dung có cấu trúc nằm trong [`content/exam_vi.json`](content/exam_vi.json). Khi có đề gốc đầy đủ, hãy thay bài thơ/câu hỏi bằng nội dung được cung cấp và cập nhật kiểm thử; giữ nhãn “đề mô phỏng” cho đến khi nguồn đề chính thức được xác minh. Không tự suy diễn rằng ma trận là bản đề.

## Nghiên cứu OpenDesign

Đã đối chiếu phần video của [nexu-io/open-design](https://github.com/nexu-io/open-design): README, phân tách `skills/` và `design-templates/`, `docs/skills-protocol.md`, hướng dẫn đóng góp template, `design-templates/hyperframes/SKILL.md`, ví dụ video và workflow CI/artifact liên quan. Các ý tưởng được áp dụng là: xác định trải nghiệm và nhịp thời gian trước khi dựng, bố cục tĩnh trước hiệu ứng, thiết kế typography dễ đọc ở 1080p, timeline xác định, và kiểm tra đầu ra/metadata. OpenDesign mô tả HTML/CSS/GSAP làm nguồn composition và FFmpeg/headless Chrome làm đầu ra MP4; video dài có countdown ở đây dùng các khung hình Pillow + FFmpeg để render thời lượng dài một cách tái lập, không phụ thuộc vào tài khoản API, stock media, CDN hay OpenDesign runtime.

Đây là nghiên cứu theo các thành phần liên quan đến video và CI, **không phải bản sao hay tải xuống toàn bộ các asset của repository OpenDesign**. Phần lớn nội dung của repo đó không liên quan đến bài kiểm tra này.

Chi tiết tài liệu đầu vào và các lựa chọn biên soạn: [`docs/research-and-sources.md`](docs/research-and-sources.md).
