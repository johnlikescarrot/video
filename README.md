# Video luyện tập Ngữ văn 10 · HKI 2026–2027

Video ôn tập **toàn bộ câu hỏi** của "Đề kiểm tra cuối học kỳ I môn Ngữ văn lớp 10 (Năm học 2026–2027)" — dựng hoàn toàn bằng **GitHub Actions**, thời lượng **> 90 phút** (mục tiêu ≥ 95 phút), có **lời đọc tiếng Việt** (edge-tts) và slide 1920×1080.

## Nguồn đề

Tài liệu `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` là **ma trận + bản đặc tả** (không có đề chính thức nguyên văn). Video được biên soạn bám sát số câu, mức độ và điểm số của ma trận:

- **Đọc hiểu** (6,0 điểm / 60%): 10 câu trên một bài thơ trữ tình hiện đại (6 câu nhận biết × 0,5 + 3 câu thông hiểu 0,5/0,5/1 + 1 câu vận dụng 1,0) — `content/exam.json`.
- **Viết** (4,0 điểm / 40%): 1 bài nghị luận thuyết phục từ bỏ thói quen trì hoãn (~500–600 chữ), tích hợp ba mức.
- Bài thơ ngữ liệu **"Bậc thềm sau mưa"** là ngữ liệu nguyên tác biên soạn cho bản luyện tập.

Bộ test `tests/test_content_coverage.py` **buộc** kịch bản phải chứa nguyên văn cả 10 câu đọc hiểu lẫn đề bài viết — build sẽ fail nếu thiếu bất kỳ câu nào.

## Cấu trúc video (~191 scene)

1. Giới thiệu · ma trận · bản đặc tả · cách dùng video
2. Đọc và phân tích bài thơ ngữ liệu + lý thuyết nền (thể thơ, gieo vần, tu từ, nhân vật trữ tình)
3. **Đủ 10 câu Đọc hiểu**: đề bài → hướng dẫn → lời giải mẫu → phân tích sâu → lỗi thường gặp → luyện thêm
4. **Bài viết 4 điểm**: phân tích yêu cầu, dàn ý chi tiết, **3 bài văn mẫu** kèm nhận xét
5. Tổng kết · checklist · luyện tập mở rộng · phụ lục nâng cao

## Kỹ thuật (tham khảo HyperFrames của open-design)

Đúng triết lý *HTML là nguồn truth* của [open-design](https://github.com/nexu-io/open-design) (HyperFrames: HTML+CSS → headless Chrome → FFmpeg):

1. **Parser** (`scripts/video/script_parser.py`) — đọc `content/script/*.md`, chia scene ≤ 720 ký tự lời đọc.
2. **TTS** (`tts_engine.py`) — edge-tts `vi-VN-HoaiMyNeural` (dự phòng `NamMinh`, `espeak-ng`), rate −18% cho giọng đọc chậm, rõ.
3. **Tự đảm bảo ≥ 95 phút** — nếu audio đo được < 95 phút, pipeline tự tính rate chậm hơn và TTS lại (tối đa 3 lần).
4. **Slide** (`slide_renderer.py`) — HTML/CSS dark-gold 1920×1080, chụp bằng headless Chrome.
5. **Encode** (`build_video.py`) — nối audio có đệm nghỉ 1,6 giây/scene, ghép ảnh theo duration (làm tròn frame 30 fps), mã hoá h264 CRF 18 + AAC 160k.
6. **Kiểm tra cuối** — `ffprobe` bắt buộc duration ≥ 95 phút, nếu không build fail; report ghi `dist/report.json`.

## Tạo video

- **Push vào nhánh `arena/3c0e9e42-video`** với thay đổi ở `content/**`, `scripts/video/**` hoặc workflow → run "Build Ngữ văn 10 Final Video" tự chạy. (Sau khi merge vào `main` có thể dùng **Actions → Run workflow**.)
- Commit có tag **`[preview]`** → build nhanh 12 scene đầu để kiểm tra.
- Kết quả: artifact **`ngu-van-10-hki-video`** (MP4 + `report.json`), giữ 30 ngày.

Chạy cục bộ (cần ffmpeg, Chrome, `pip install edge-tts==7.4.2`):

```bash
python -m unittest discover -s tests -v
python scripts/video/build_video.py --min-minutes 95
```
