# Video pipeline — Tổng ôn Ngữ văn 10 · Kiểm tra cuối HK I (2026–2027)

Pipeline dựng video bài giảng > 90 phút bằng **GitHub Actions**, bám sát ma trận/bản
đặc tả trong `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` và áp dụng nguyên tắc
thiết kế từ [nexu-io/open-design](https://github.com/nexu-io/open-design)
(thư mục `design-templates/hyperframes/` + `docs/motion-templates/`).

## Cấu trúc

```
video/
├── content/            # kịch bản block-based (nội dung = nguồn sự thật)
│   ├── seg1_mo-dau.txt … seg6_tong-ket.txt
├── fonts/              # Playfair Display · Be Vietnam Pro · JetBrains Mono (OFL)
├── content_parser.py   # content/*.txt → blocks
├── tts.py              # edge-tts vi-VN → espeak-ng vi → tone (dự phòng)
├── build.py            # TTS + timeline theo thời lượng audio thật → blocks.json + narration.wav
├── scenes.py           # 11 kiểu cảnh PIL (cover/section/bullets/question/answer/…)
├── theme.py            # DESIGN.md sống: palette warm-editorial, typography, motion layers
├── render.py           # frame clock t → rawvideo pipe → ffmpeg H.264 (CRF 22, tune stillimage)
├── assemble.py         # concat 6 phân đoạn + gate thời lượng > 90 phút
└── ffutil.py           # ffmpeg/ffprobe resolver (imageio-ffmpeg fallback)
```

## Chạy

```bash
pip install -r video/requirements.txt
python3 video/build.py --estimate            # ước lượng thời lượng toàn video
python3 video/build.py --seg 1 --engine edge # sinh audio + timeline phân đoạn 1
python3 video/render.py --seg 1              # render mp4 phân đoạn
python3 video/assemble.py --parts dist/seg*.mp4 --out dist/full.mp4
```

Toàn bộ do `.github/workflows/build-lecture-video.yml` đảm nhiệm:
`plan` (ước lượng) → `build-segment` (6 job song song) → `assemble` (> 90 phút) → **GitHub Release**.

## Áp dụng từ open-design

- **HyperFrames**: HTML/đồng hồ là nguồn sự thật về timing — frame là hàm thuần của `t`.
- **house-style**: 3 lớp/scene (nền glow + ghost type, nội dung, accent rule/chip), một accent hue.
- **motion-principles**: Build 0–30% (stagger), Breathe (ambient), varied eases (`.out` vào).
- **captions/tts Language Rule**: không dùng mô hình `.en` cho tiếng Việt; rate −12% cho tốc độ giảng.
- **Warm/Editorial palette** (`palettes/warm-editorial.md`) + serif/sans tương phản (`typography.md`).
