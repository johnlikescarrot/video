# Video luyện tập Ngữ văn 10 — Cuối học kì I (2026–2027)

Dự án tạo video học tập 1080p bằng GitHub Actions, dựa trên **ma trận và bản đặc tả** trong `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`.

> **Lưu ý về nguồn đề:** DOCX chỉ cung cấp ma trận/bản đặc tả; không có ngữ liệu đọc hiểu, nguyên văn câu hỏi hay hướng dẫn chấm chi tiết của một đề chính thức. Vì vậy video dùng một đề luyện tập mô phỏng do dự án biên soạn theo số câu, dạng năng lực và điểm số trong ma trận — **không phải đề chính thức**. Bài thơ cũng là ngữ liệu tự biên soạn. Khi có đề gốc do nhà trường cung cấp, có thể thay nội dung trong `content/exam.json`.

## Nội dung và thời lượng

- **Phần I — Đọc hiểu:** 10 câu trên một bài thơ trữ tình hiện đại tự biên soạn, gồm 6 câu Biết (3 điểm), 3 câu Hiểu (2 điểm) và 1 câu Vận dụng (1 điểm).
- **Phần II — Viết:** 1 bài nghị luận thuyết phục (4 điểm), tích hợp đủ các tiêu chí Biết 1 điểm, Hiểu 1 điểm và Vận dụng 2 điểm theo ma trận.
- Video trình bày nguyên văn từng yêu cầu của đề mô phỏng, giữ đúng **90 phút làm bài**, sau đó có phần tự thử, gợi ý trả lời và phòng luyện viết.
- **Mục tiêu storyboard:** 150 phút 45 giây (2 giờ 30 phút 45 giây). Đây là thời lượng dự kiến từ lịch cảnh; workflow đo MP4 hoàn tất bằng `ffprobe` và ghi số đo vào `manifest.json`.

## Tạo video qua GitHub Actions

1. Mở tab **Actions** của repository.
2. Chọn **Build Vietnamese Literature Study Video** rồi chọn **Run workflow**.
3. Để `preview=false` để dựng video đầy đủ; đặt `preview=true` để dựng bản smoke ngắn.
4. Sau khi job hoàn tất, tải artifact `ngu-van-10-study-video` (hoặc `ngu-van-10-study-preview`). Artifact gồm MP4, manifest thời lượng đã đo, bản đề, gợi ý đáp án và mốc chương.

Workflow cũng tự chạy sau khi nội dung hoặc mã dựng được cập nhật trên `main`. Video đầu ra không được commit vào Git; artifact lưu tối đa 90 ngày.

## Chạy cục bộ

Cần Python 3.12+, Pillow, FFmpeg/ffprobe và font Noto Sans hoặc DejaVu hỗ trợ tiếng Việt.

```bash
python -m pip install -r scripts/requirements.txt
python scripts/validate_content.py
python -m unittest discover -s tests -v
python scripts/build_video.py --scale 0.001 --preview  # smoke test ngắn
python scripts/build_video.py                         # bản đầy đủ
```

Đầu ra mặc định nằm trong `output/`:

- `final_video.mp4` — H.264, 1920×1080, 24 fps.
- `manifest.json` — thời lượng MP4 thực đo, thông tin video, nguồn và SHA-256.
- `de-thi.md`, `goi-y-dap-an.md` — bản văn bản để in hoặc tự đối chiếu.
- `chapters.txt` — mốc thời gian theo từng phần.

Video không dùng nhạc nền; trong thời gian làm bài, khung hình giữ tĩnh và chỉ bộ đếm cập nhật để người học có thể làm bài trên giấy.

## Thiết kế và cấu trúc

Thiết kế editorial ấm dùng nền giấy ngà, serif cho tiêu đề, sans cho nội dung, nhãn mono và màu đất nung tiết chế. Câu hỏi, gợi ý, lịch dựng và tài liệu đầu ra đều được quản lý trong kho để có thể kiểm tra tự động.

```text
content/exam.json            Nội dung mô phỏng, câu hỏi, gợi ý và lịch video
scripts/build_video.py       Vẽ cảnh, dựng MP4 và xuất manifest/tài liệu
scripts/validate_content.py  Kiểm tra ma trận, điểm số, nguồn và thời lượng
scripts/requirements.txt     Thư viện Python tối thiểu
.github/workflows/           Workflow kiểm tra và dựng video
```

Nghiên cứu OpenDesign và cách áp dụng các nguyên tắc typography, bố cục, chuyển động và khả năng đọc được ghi tại [`docs/open-design-research.md`](docs/open-design-research.md).
