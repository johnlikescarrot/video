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

---

# Phụ lục — đường ống song song trên `main`

Kho còn một đường ống thứ hai cho cùng đề bài (thư mục `renderer/`,
`content/lessons/`, `scripts/render.py`, `content/exam_obj.json`). Nó dựng một
phim dài tương đương nhưng theo kiến trúc khác. Tài liệu gốc của nó giữ nguyên
dưới đây để không mất thông tin.

## Video ôn tập Ngữ văn 10 · Cuối học kì I · 2026–2027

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
