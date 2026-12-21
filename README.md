# Ôn Thi Cuối HKI Lớp 10 (2026–2027) · Siêu Video 4 Môn

Video ôn thi cuối học kì I lớp 10 **4 môn: Toán 10 · Vật lí 10 · Ngữ văn 10 · Tiếng Anh 10**, dựng hoàn toàn bằng **TypeScript** (canvas 2D + ffmpeg), thuyết minh tiếng Việt (edge-tts), nhạc nền & hiệu ứng âm thanh tổng hợp bằng code, render song song trên **GitHub Actions**, phát hành trên **một GitHub Release duy nhất**.

> Mục tiêu: xem hết video → nắm 100% đơn vị kiến thức trong ma trận → **10/10**.
> Mọi câu hỏi & lời giải trong video là **nội dung tự biên soạn bám sát ma trận** (không sao chép đề có bản quyền); danh sách trang đề tham khảo từ VietJack/Loigiaihay được lưu trong `research/crawl/`.

## Xem video ở đâu?

- GitHub Release: `on-tap-cuoi-hki-lop10-2026-2027` — chứa **tất cả video**: file lớn nhất là **MEGA tổng hợp 4 môn** (> 2 giờ), kèm bản riêng từng môn.

## Hệ thống mã nguồn

```
src/design/tokens.ts        # token thiết kế (màu theo môn, font, nhịp, easing)
src/design/widgets.ts       # thư viện hiệu ứng canvas (nền động, sao, pháo giấy, icon môn…)
src/engine/types.ts         # kiểu dữ liệu cảnh (Scene) + timing
src/engine/text.ts          # engine chữ: markup **bold** ^{sup} _{sub} ~~accent~~ [[mark]], wrap, typewriter
src/engine/sceneRenderer.ts # renderer 1920×1080@30 cho mọi loại cảnh (TNKQ, Đ/S, đọc hiểu, lý thuyết…)
src/content/helpers.ts      # hàm dựng cảnh: mcq, tfScene, shortQ, theory, essay, reading
src/content/toan.ts         # 75 cảnh Toán 10 HKI
src/content/vatli.ts        # 56 cảnh Vật lí 10 HKI (theo ma trận PDF 70% TN + 30% TL)
src/content/nguvan.ts       # 31 cảnh Ngữ văn 10 HKI (đọc hiểu thơ tự sáng tác + nghị luận thuyết phục)
src/content/tienganh.ts     # 26 cảnh Tiếng Anh 10 HKI (nghe, từ vựng, ngữ pháp, điền từ, đọc hiểu, viết, nói)
src/content/tongquan.ts     # 12 cảnh tổng quan: ma trận 4 môn, phương pháp học, lộ trình

scripts/verify.ts           # kiểm tra tính toàn vẹn ngân hàng cảnh
scripts/build-narration.ts  # sinh lời thuyết minh (ask + answer) cho từng cảnh
scripts/tts.py              # edge-tts (vi-VN-HoaiMyNeural / en-US-AriaNeural), có cache
scripts/build-music.ts      # nhạc nền synthwave 100 BPM tổng hợp bằng code
scripts/build-sfx.ts        # SFX: ding / whoosh / pop / tick
scripts/build-timeline.ts   # ghép audio thật → timeline (mốc đáp án, mốc giải, chia đoạn)
scripts/render-segment.ts   # vẽ canvas → libx264 → trộn audio (voice+nền+SFX) → MP4
scripts/assemble.ts         # concat các đoạn → MEGA + từng môn (không mã hoá lại)
scripts/preview-frames.ts   # xuất ảnh tĩnh ra out-frames/ để kiểm tra thiết kế
scripts/harvest.ts          # crawler trang đề VietJack/Loigiaihay (chỉ để tham chiếu cấu trúc đề)
.github/workflows/build.yml # CI: prep → render shard → assemble → 1 Release
```

## Quy trình build (GitHub Actions)

1. `prep`: `verify` → `build-narration` → `tts.py` (cache theo hash nội dung) → `build-music` → `build-sfx` → `build-timeline`.
2. `render`: **4 shard song song** (ubuntu-latest, 4 vCPU), mỗi shard render các đoạn `i % 4 === k`, upload artifact.
3. `assemble`: tải các shard → `concat -c copy` → `out/final/mega-on-thi-cuoi-hki-lop10-2026-2027.mp4` + `on-thi-<mon>-lop10-hki-2026-2027.mp4` → upload tất cả vào **một** Release (`on-tap-cuoi-hki-lop10-2026-2027`).

- `push` lên `main`/nhánh làm việc → tự chạy **preview** 45 giây (kiểm tra nhanh).
- `workflow_dispatch` với `mode=full` → build toàn bộ (~2,5 giờ video, ~46 đoạn).

## Chạy cục bộ

```bash
npm install
npx tsx scripts/verify.ts
npx tsx scripts/build-narration.ts
pip install edge-tts && python3 scripts/tts.py      # cần Internet
npx tsx scripts/build-music.ts && npx tsx scripts/build-sfx.ts
npx tsx scripts/build-timeline.ts --segment-seconds 200
FFMPEG_BIN=/duong/dan/ffmpeg npx tsx scripts/render-segment.ts --preview 30
FFMPEG_BIN=/duong/dan/ffmpeg npx tsx scripts/render-segment.ts --all && npx tsx scripts/assemble.ts
```
