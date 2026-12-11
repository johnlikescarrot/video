# Video ôn tập Ngữ văn 10 — Giải đề cuối học kì I (2026–2027)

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
| `pipeline/main.py` | CLI: `--check`, `--slides-only`, `--forecast`, `--silent`, `--limit`, `--min-minutes`, `--target-minutes` |
| `.github/workflows/build-lecture-video.yml` | CI: smoke test → build đầy đủ → artifact + release |

## Design contract (tham chiếu nexu-io/open-design)

Giao diện video tuân theo các quy tắc đã đọc trong kho **open-design** chứ không phải theo
cảm tính:

- **`craft/typography-hierarchy.md`** — mỗi slide chỉ có *một* điểm vào thị giác (tiêu đề
  serif); các cấp còn lại bị hạ xuống theo bậc ≥ 2× về cỡ chữ. Hierarchy được tạo bằng
  tương phản (cỡ + độ đậm + khoảng thở + tracking), không phải bằng danh sách cỡ chữ na ná nhau.
- **`craft/typography.md`** — line-height 1.42 cho khối đọc dài; tracking mở rộng khi chữ nhỏ
  (label mang tính "ceremonial").
- **`skills/video-hyperframes/SKILL.md`** — một ý tưởng trên một frame, khung 1920×1080, một hệ
  màu điện ảnh với *một* màu nhấn duy nhất.
- **`skills/review-animations/STANDARDS.md`** — chuyển động phải có mục đích: fade vào đầu
  video, fade ra ở cuối, không hiệu ứng thừa; nhịp cắt đặt sau khi câu nói kết thúc.
- **`design-systems/editorial/DESIGN.md`** — tinh thần "editorial paper": nền giấy ấm, mực đậm,
  đường kẻ mảnh, số thứ tự lớn làm điểm nhấn.

## Hai khối thi thử có đồng hồ

Video không chỉ giảng mà còn **mô phỏng phòng thi**: hai slide `!pause` giữ khung đồng hồ
**10:00** (tự trả lời 10 câu đọc hiểu) và **30:00** (viết bài nghị luận), không lời bình. Đây là
khoảng lặng có chủ đích — người học phải tự tạo ra đáp án trước khi so với đáp án mẫu. Cú pháp:
`## !pause <tiêu đề>` + `PAUSE 1800` (giây).

## Bảo đảm thời lượng

Độ dài video = lời thuyết minh + khoảng nghỉ sau mỗi slide (1,5 s; 2,4 s với slide thơ; 2,6–2,8 s
với slide chuyển phần) + hai khối thi thử (10 và 30 phút). Với **110 slide** và **44.355 ký tự**,
lời nói chiếm khoảng 70–115 phút tuỳ tốc độ đọc, cộng 40 phút đồng hồ thi thử.

Hai lớp bảo vệ:

1. `--target-minutes 105` — nếu lời nói chưa đủ, mỗi slide được giữ thêm tối đa 6 s (adaptive pacing).
2. Bước `Verify duration and coverage` đo lại bằng `ffprobe` và **làm đỏ CI** nếu ≤ 90 phút; bước
   này chạy *sau* khi upload artifact, nên vẫn luôn có tệp để kiểm tra.

Muốn dài thêm: thêm slide vào `content/script/` (mỗi slide ~35–60 giây), hoặc hạ tốc độ đọc
bằng biến môi trường `VIDEO_RATE=-15%`.
