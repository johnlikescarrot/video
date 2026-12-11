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
