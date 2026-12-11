# Video ôn tập Ngữ văn 10 — cuối học kì I (2026–2027)

Kho này dùng GitHub Actions để dựng video luyện tập dựa trên **ma trận và bản đặc tả** trong `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`.

> **Giới hạn nguồn:** DOCX chỉ có ma trận/bản đặc tả; không có bài thơ đọc hiểu, nguyên văn đề thi hay hướng dẫn chấm chi tiết. Video chính vì vậy dùng một đề luyện tập mô phỏng do dự án biên soạn — **không phải đề chính thức**. Nội dung có 10 câu đọc hiểu và một bài viết tích hợp ba mức độ; xem `content/exam.json` và [`docs/ngu-van-10/ma-tran-va-ban-dac-ta.md`](docs/ngu-van-10/ma-tran-va-ban-dac-ta.md) để biết cách đối chiếu.

## Video chính: bài luyện tập dài 2 giờ 30 phút

Workflow **Build Vietnamese Literature Study Video** dùng `scripts/build_video.py` để tạo MP4 1920×1080, 24 fps, theo bố cục editorial ấm. Video có 70 cảnh: giới thiệu, toàn bộ yêu cầu đề, **đúng 90 phút làm bài**, rồi phần tự thử, gợi ý trả lời và phòng luyện viết. Không có nhạc nền; trong phần làm bài khung hình giữ tĩnh và bộ đếm cập nhật để người học làm trên giấy.

- **Mục tiêu storyboard:** 150 phút 45 giây (2 giờ 30 phút 45 giây). Đây là thời lượng dự kiến theo lịch cảnh, không phải số đo MP4.
- Khi render, `ffprobe` đo thời lượng tệp thật; bước dựng sẽ dừng nếu thời lượng lệch khỏi storyboard hoặc video đầy đủ không vượt 90 phút. Số đo và SHA-256 được ghi trong `manifest.json`.
- Câu hỏi, bài thơ và gợi ý là nội dung mô phỏng vì DOCX không cung cấp đề gốc.

### Dựng qua Actions

1. Mở **Actions → Build Vietnamese Literature Study Video → Run workflow**.
2. Để `preview=false` để dựng bản đầy đủ; đặt `preview=true` để tạo smoke preview khoảng 72 giây.
3. Tải artifact `ngu-van-10-study-video` (hoặc `ngu-van-10-study-preview`). Artifact gồm MP4, manifest, bản đề, gợi ý đáp án và mốc chương; lưu tối đa 90 ngày.

Workflow đầy đủ cũng tự chạy khi thay đổi nội dung hoặc mã dựng được đưa vào `main`. MP4 và tệp build nằm ngoài Git.

## Các pipeline khác trong kho

Một bộ dựng có thuyết minh (`renderer/`, edge-TTS) và một bộ dựng mô phỏng 120 phút (`scripts/render_video.py`) đã được giữ lại từ các PR trước. Chúng là pipeline riêng, không được dùng để thay thế số đo hoặc artifact của video chính ở trên. Để tránh nhiều bản dựng dài chạy cùng lúc, hai workflow này chỉ chạy khi được gọi thủ công; workflow kiểm tra nhanh vẫn chạy trên PR.

Nghiên cứu OpenDesign được ghi tại [`docs/open-design-research.md`](docs/open-design-research.md), cùng phần tổng hợp ngắn tại [`docs/research-open-design.md`](docs/research-open-design.md).

## Chạy cục bộ

Cần Python 3.12+, Pillow, FFmpeg/ffprobe và font Noto Sans hoặc DejaVu có hỗ trợ tiếng Việt.

```bash
python -m pip install -r scripts/requirements.txt
python scripts/validate_content.py
python -m unittest discover -s tests -v
python scripts/build_video.py --scale 0.001 --preview  # smoke MP4
python scripts/build_video.py                         # bản đầy đủ
```

Đầu ra mặc định nằm trong `output/`:

- `final_video.mp4` — H.264, 1920×1080, 24 fps.
- `manifest.json` — thời lượng MP4 thực đo, nguồn, thông số video và SHA-256.
- `de-thi.md`, `goi-y-dap-an.md` — tài liệu để in hoặc tự đối chiếu.
- `chapters.txt` — mốc thời gian theo từng phần.

## Mã nguồn chính

| Đường dẫn | Vai trò |
|---|---|
| `content/exam.json` | Đề mô phỏng, ma trận, gợi ý và lịch video |
| `scripts/build_video.py` | Dựng cảnh 1080p, MP4, manifest, bản đề và đáp án |
| `scripts/validate_content.py` | Kiểm tra nguồn, số câu, điểm và lịch 90 phút |
| `scripts/render_exam.py` | Entry point tương thích, chuyển tiếp đến bộ dựng hiện tại |
| `.github/workflows/` | Render video chính và kiểm tra nhanh |
| `design-systems/ngu-van-10/` | Design tokens từ pipeline đã có trong repo |

---

## Pipeline videoExam dài — dựng bởi workflow `Build Ngữ văn 10 HKI exam video (long)`

Bên cạnh các pipeline ở trên, repo còn một bộ dựng riêng (nhánh `arena/92d0d5d6-video`) tạo **video bài giảng toàn bộ 11 câu hỏi** của đề kiểm tra cuối HKI với thời lượng **sàn 5 giờ** (khẳng định ≥ 90 phút ở cả local lẫn CI):

- **Nội dung**: `content/part1_intro.json` · `content/part2_reading.json` · `content/part3_writing.json` — ma trận + bản đặc tả từ DOCX, Câu 1–10 Đọc hiểu (đề bài → hướng dẫn → đáp án mẫu → lưu ý mỗi câu), Câu 11 Viết kèm dàn ý và bài văn mẫu, bảng tổng kết 11 câu.
- **Pipeline**: `scripts/build_deck.py` → 71 slide specs → `scripts/render_exam_slides.py` (PNG 1920×1080, Be Vietnam Pro) → `scripts/tts_exam_slides.py` (edge-tts `vi-VN-NamMinhNeural` → espeak-ng → silence) → `scripts/build_exam_video.py` (sàn `MIN_TOTAL_SECONDS`, encode 5 fps CRF 21, concat, assert ≥ 5400 s).
- **Dựng trên Actions**: `gh workflow run build-ngu-van-10-hki-video.yml --ref main -f min_total_seconds=18000`, artifact `de-kiem-tra-cuoi-hki-ngu-van-10-2026-2027` (MP4 + `stats.json`, giữ 30 ngày).
