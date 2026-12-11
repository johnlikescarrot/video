# Video ôn tập Ngữ văn 10 · Cuối học kì I · 2026–2027

Pipeline tạo **video bài giảng dài hơn 90 phút** cho đề kiểm tra cuối học kì I môn Ngữ văn
lớp 10, bám sát ma trận trong `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`.

## Video có gì

| Phần | Nội dung |
|---|---|
| Chương 1 | Cách học với video dài, ba quy tắc, lộ trình thời gian |
| Chương 2 | Đọc ma trận – bản đặc tả, hai bảng điểm, phân bổ 90 phút |
| Chương 3 | Sáu kỹ năng đọc hiểu thơ trữ tình hiện đại |
| Chương 4 | Ngữ liệu thơ và **toàn bộ 11 câu hỏi** của đề |
| Chương 5–15 | Mỗi câu: đề bài → 4 bước làm → phân tích sâu → phòng luyện tập có đồng hồ → đáp án – lỗi thường gặp |
| Chương 16 | Tự rà soát, đối chiếu thang điểm, lời kết |

Mọi câu hỏi đều xuất hiện **nguyên văn** trên màn hình và trong lời đọc.

## Cấu trúc repo

```
content/exam.json          đề, ngữ liệu, đáp án, rubric (một nguồn sự thật)
content/teaching.json      kịch bản giảng cho từng câu (mở bài, 4 bước, phân tích sâu)
content/chapters/*.md      DSL chương → sinh slide + lời đọc
scripts/theme.py           palette, font, layout primitives (paper + ink)
scripts/slides.py          12 layout slide 1920×1080 (Pillow, tất định)
scripts/plan.py            DSL → dist/deck.json (slide + narration song song)
scripts/tts.py             edge-tts vi-VN → dist/audio/*.mp3 + manifest
scripts/render.py          slide → segment MP4 → concat → mix audio → mux
tests/                     hợp đồng nội dung + render mọi layout
```

## Chạy cục bộ

```bash
python3 -m pip install -r requirements.txt
python3 -m unittest discover -s tests -v
python3 scripts/plan.py
python3 scripts/tts.py --jobs 4
python3 scripts/render.py all --preset medium
```

Trên GitHub Actions, `.github/workflows/build-video.yml` chạy song song: dựng slide → encode
segment theo shard → ghép và mux, rồi upload artifact và GitHub Release.

## Đồng bộ nội dung – lời đọc

Slide thứ N luôn được đọc bởi clip thứ N, nên không thể lệch tiếng và hình. Test
`tests/test_content.py` chặn mọi thay đổi phá vỡ hợp đồng này hoặc làm lệch ma trận
(6 câu Biết = 3,0 · 3 câu Hiểu = 2,0 · 1 câu Vận dụng = 1,0 · Viết = 4,0).

## Ghi chú học thuật

Tài liệu nguồn là **ma trận và bản đặc tả**, không kèm đề chính thức. Đề và ngữ liệu thơ
trong video là bản biên soạn mới, tuân thủ đúng các con số của ma trận. Ngữ liệu thơ là văn
bản hư cấu phục vụ luyện tập. Xem `docs/open-design-research.md` để biết các nguyên tắc
thiết kế lấy từ OpenDesign.

---

## Pipeline song song: `video/` + `build-lecture-video.yml`

Bổ sung bởi nhánh `arena/e4e4834f-video`: một pipeline dựng video bài giảng **thứ hai**
(tên file workflow riêng để không xung đột pipeline trên), phủ **đủ 13/13 câu hỏi**
(10 câu Đọc hiểu + 3 câu Viết theo kí hiệu 1\*) của ma trận, ước lượng **~92–112 phút**.

- Kịch bản block-based: `video/content/seg1…seg6.txt` (~14.500 từ lời giảng tiếng Việt)
- Renderer PIL/ffmpeg theo nguyên tắc HyperFrames của open-design: `video/README.md`
- Tài liệu: `docs/ngu-van-10/` (đề minh hoạ, ma trận) · `docs/research-open-design.md`
- Chạy: `.github/workflows/build-lecture-video.yml` → 6 segment song song → assemble
  (gate > 90 phút) → GitHub Release `video-hki-ngu-van-10-2026`

## Pipeline videoExam dài — workflow `Build Ngữ văn 10 HKI exam video (long)`

Bên cạnh các pipeline ở trên, repo còn một bộ dựng riêng (nhánh `arena/92d0d5d6-video`) tạo **video bài giảng toàn bộ 11 câu hỏi** của đề kiểm tra cuối HKI với thời lượng **sàn 5 giờ** (khẳng định ≥ 90 phút ở cả local lẫn CI):

- **Nội dung**: `content/part1_intro.json` · `content/part2_reading.json` · `content/part3_writing.json` — ma trận + bản đặc tả từ DOCX, Câu 1–10 Đọc hiểu (đề bài → hướng dẫn → đáp án mẫu → lưu ý mỗi câu), Câu 11 Viết kèm dàn ý và bài văn mẫu, bảng tổng kết 11 câu.
- **Pipeline**: `scripts/build_deck.py` → 71 slide specs → `scripts/render_exam_slides.py` (PNG 1920×1080, Be Vietnam Pro) → `scripts/tts_exam_slides.py` (edge-tts `vi-VN-NamMinhNeural` → espeak-ng → silence) → `scripts/build_exam_video.py` (sàn `MIN_TOTAL_SECONDS`, encode 5 fps CRF 21, concat, assert ≥ 5400 s).
- **Dựng trên Actions**: `gh workflow run build-ngu-van-10-hki-video.yml --ref main -f min_total_seconds=18000`, artifact `de-kiem-tra-cuoi-hki-ngu-van-10-2026-2027` (MP4 + `stats.json`, giữ 30 ngày).

## Pipeline timed: đề thi thử 99 phút (`src/` + `build-video.yml`)

Bổ sung bởi nhánh `arena/18bf5ec0-video`: một pipeline dựng video **mô phỏng đúng
thời lượng làm bài** (chế độ *timed*) cho đề luyện tập theo ma trận — 6 câu đọc
hiểu (3,0 điểm) trên một bài thơ trữ tình biên soạn và 1 bài văn nghị luận
4,0 điểm, tổng cộng **99,2 phút** (90 phút làm bài + phần hướng dẫn, chia đề
và rà soát).

- **Nội dung**: `content/00-timed-front.json` … `content/03-timed-review.json`
  → 14 slide, mỗi slide mang trường `duration` (giây).
- **Pipeline**: `src/build.py` → PNG 1920×1080 bằng Playwright/Chromium
  (`src/render.py`, layout trong `src/layouts.py`, thiết kế trong `src/styles.css`)
  → một segment FFmpeg cho mỗi slide (`src/assemble.py`: libx264 CRF 18, 24 fps,
  AAC 160 kb/s, thanh tiến độ `drawbox`) → ghép + `manifest.json` /
  `chapters.ffmetadata`.
- **Cổng kiểm thử**: `scripts/render_check.py` render toàn bộ slide với
  `strict=True` (tràn box làm CI đỏ); `scripts/validate_content.py` kiểm tra
  tổng thời lượng và cảnh báo nếu dưới 90 phút.
- **Chạy**: workflow **Build exam lecture video** (`.github/workflows/build-video.yml`),
  nhánh làm việc, với `max_slides=0` để dựng toàn bộ; artifact
  `ngu-van-10-de-thi-thu`.
- Chế độ `narrated` (Piper TTS, `--mode narrated`) vẫn khả dụng cho các video
  có lời đọc; chế độ `timed` là chế độ dùng cho video đề thi này.
