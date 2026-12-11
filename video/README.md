# Video ôn tập Ngữ văn 10 — Cuối học kì I (2026–2027)

Thư mục `video/` hiện chứa **hai pipeline song song** cùng dựng video bài giảng
> 90 phút cho đề kiểm tra cuối học kì I môn Ngữ văn 10, đều tham chiếu nguyên tắc
> thiết kế từ [nexu-io/open-design](https://github.com/nexu-io/open-design).

---

# Pipeline A — `pipeline/` + `content/script/` (91 slide)

Một **video bài giảng 1080p dài hơn 90 phút** giải toàn bộ 11 câu hỏi của *Đề kiểm tra cuối
học kì I môn Ngữ văn lớp 10, năm học 2026–2027*, dựng hoàn toàn tự động bằng GitHub Actions
từ nội dung trong [`content/`](content).

```
content/script/*.md  ──▶  edge-tts (giọng vi-VN)  ──▶  Pillow (slide 1920×1080)
                              │                        │
                              └──── ffmpeg ◀───────────┘
                                       │
                    output/ngu-van-10-cuoi-hki-1.mp4  (+ chapters, manifest)
```

## Vì sao dựng bằng CI

Một video hơn 90 phút gồm ~91 slide và ~36.500 ký tự lời thoại. Dựng trên laptop rất dễ
"chết" giữa đường: TTS bị ngắt, encode hết RAM, phiên làm việc hết thời gian. Toàn bộ quy
trình vì thế được đẩy vào GitHub Actions:

- **Tách bạch nội dung và kĩ thuật.** Muốn sửa lời giảng, chỉ cần sửa `content/script/*.md`.
- **Kết quả tái lập được.** Cache TTS theo fingerprint văn bản; chạy lại chỉ tổng hợp phần đã đổi.
- **Có cổng kiểm tra.** Build **thất bại** nếu video ngắn hơn 90 phút (`--min-minutes 90`),
  nếu thiếu slide, hoặc nếu nội dung vi phạm quy ước kịch bản.

## Chạy cục bộ

```bash
cd video
python -m venv .venv && . .venv/bin/activate
pip install -r pipeline/requirements.txt          # thêm: apt install ffmpeg fonts-noto-core

python -m pipeline.main --check                   # kiểm tra nội dung, không dựng hình
python -m pipeline.main --silent --limit 6        # thử toàn bộ dây chuyền, không cần mạng
python -m pipeline.main --min-minutes 90          # dựng bản đầy đủ
```

`--silent` tạo âm thanh câm cùng độ dài ước lượng: dùng để kiểm tra bố cục slide, thời lượng
và lệnh ffmpeg mà không phải chờ tổng hợp giọng nói.

## Cấu trúc

| Đường dẫn | Vai trò |
|---|---|
| `content/exam.md` | Đề thi + đáp án + thang điểm (bản đọc) |
| `content/script/*.md` | Kịch bản: 91 slide, mỗi slide một ý, kèm lời thuyết minh |
| `pipeline/theme.py` | Design token: bảng màu giấy – mực – terracotta, thang chữ, layout |
| `pipeline/design.py` | Renderer slide (cover, divider, nội dung, thơ, outro) |
| `pipeline/content.py` | Parser kịch bản + kiểm tra nội dung |
| `pipeline/speech.py` | TTS ba tầng: edge-tts → gTTS → espeak-ng, có cache |
| `pipeline/build.py` | Dựng clip theo slide, ghép timeline, chương, mux, kiểm tra độ dài |
| `pipeline/main.py` | CLI: `--check`, `--silent`, `--limit`, `--min-minutes` |

## Design contract (tham chiếu nexu-io/open-design)

Giao diện video tuân theo các quy tắc đã đọc trong kho **open-design** chứ không phải theo
cảm tính:

- **`craft/typography-hierarchy.md`** — mỗi slide chỉ có *một* điểm vào thị giác (tiêu đề
  serif); các cấp còn lại bị hạ xuống theo bậc ≥ 2× về cỡ chữ.
- **`craft/typography.md`** — line-height 1.42 cho khối đọc dài; tracking mở rộng khi chữ nhỏ.
- **`skills/video-hyperframes/SKILL.md`** — một ý tưởng trên một frame, khung 1920×1080, một hệ
  màu điện ảnh với *một* màu nhấn duy nhất.
- **`skills/review-animations/STANDARDS.md`** — chuyển động phải có mục đích: fade vào đầu
  video, fade ra ở cuối, không hiệu ứng thừa; nhịp cắt đặt sau khi câu nói kết thúc.
- **`design-systems/editorial/DESIGN.md`** — tinh thần "editorial paper": nền giấy ấm, mực đậm,
  đường kẻ mảnh, số thứ tự lớn làm điểm nhấn.

## Bảo đảm thời lượng

Độ dài video = tổng độ dài lời thuyết minh + khoảng nghỉ sau mỗi slide (1,15 s; 1,9 s với slide
thơ; 2,2–2,6 s với slide chuyển phần). Với 91 slide và ~36.500 ký tự, thời lượng thực tế nằm
quanh 100–130 phút tuỳ tốc độ đọc. Bước kiểm tra trong CI **chặn build** nếu ≤ 90 phút.

Muốn dài thêm: thêm slide vào `content/script/` (mỗi slide ~35–60 giây), hoặc hạ tốc độ đọc
bằng biến môi trường `VIDEO_RATE=-15%`.

---

# Pipeline B — `video/*.py` + `video/content/seg*.txt` (13/13 câu hỏi)

Pipeline của nhánh `arena/e4e4834f-video`: video bài giảng phủ **đủ 13/13 câu hỏi**
(10 câu Đọc hiểu + 3 câu Viết theo kí hiệu 1\*), bám sát ma trận 40% Biết – 30% Hiểu –
30% Vận dụng, ước lượng **~92–112 phút**, 1920×1080 @ 25 fps.

```
content/seg1…seg6.txt ──▶ build.py (TTS vi-VN edge-tts→espeak→tone, timeline theo audio thật)
                               │
scenes.py + theme.py (11 kiểu cảnh PIL, HyperFrames house-style) ──▶ render.py (rawvideo→H.264)
                               │
                    assemble.py (concat 6 phân đoạn · gate > 90 phút · GitHub Release)
```

| Đường dẫn | Vai trò |
|---|---|
| `content/seg1_mo-dau.txt … seg6_tong-ket.txt` | Kịch bản block-based (~14.500 từ lời giảng) |
| `content_parser.py` | Parse block script → blocks |
| `tts.py` | TTS 3 tầng: edge-tts `vi-VN` (rate −12%) → espeak-ng `vi` → tone |
| `build.py` | TTS + timeline (block = audio + pause) → `blocks.json`, `narration.wav` |
| `theme.py` / `scenes.py` | Palette warm-editorial + 11 scene types (cover/question/answer/…) |
| `render.py` | Đồng hồ composition `t` → ffmpeg H.264 CRF 22 (`tune stillimage`) |
| `assemble.py` | Concat + `build-report.json` + **gate thời lượng > 90 phút** |
| `fonts/` | Playfair Display · Be Vietnam Pro · JetBrains Mono (OFL) |
| `.github/workflows/build-lecture-video.yml` | CI: plan → 6 segment song song → assemble → Release |

Nguyên tắc áp dụng từ open-design: **HyperFrames** (đồng hồ là nguồn sự thật về timing),
**house-style** (3 lớp/scene, một accent hue), **motion-principles** (Build–Breathe–Resolve,
varied eases), **Language Rule** (không dùng mô hình `.en` cho tiếng Việt).

Chạy cục bộ:

```bash
pip install -r video/requirements.txt
python3 video/build.py --estimate                 # ước lượng thời lượng (gate > 90 phút)
python3 video/build.py --seg 1 --engine edge      # TTS + timeline phân đoạn 1
python3 video/render.py --seg 1                   # render mp4 phân đoạn
python3 video/assemble.py --parts dist/seg*.mp4 --out dist/full.mp4
```
