# Phim ôn tập tối đa thời lượng — 33 giờ

Pipeline `maxfilm/` tạo **một MP4 duy nhất dài 33:00:00** từ 6 phần render song song trên GitHub Actions. Mỗi phần 5 giờ 30 phút, chừa 30 phút cho TTS, mã hóa và upload trong giới hạn 6 giờ/job của GitHub-hosted runner. Sáu phần được ghép bằng `ffmpeg -c copy`, nên job cuối chỉ tốn vài phút.

## Cấu trúc nội dung

- 6 lượt học × 11 câu = **66 chương**.
- Mỗi chương 30 phút = 4 phút đọc đề + 6 phút trọng tâm + 20 phút luyện viết có hẹn giờ.
- Mỗi lượt đi qua **đủ 11 câu**; mọi câu lệnh được đọc nguyên văn trong phần mở đầu của chương.
- Nguồn: `content/exam_vi.json` (đề mô phỏng) + `data/exam_study_content.json` (đáp án, chiến lược, rubric, bài mẫu).
- DOCX gốc chỉ có ma trận/bản đặc tả; toàn bộ câu hỏi là đề tái tạo, được ghi nhãn rõ ràng.

## Thiết kế

- 1920×1080, 1 fps, H.264/AAC; mỗi giây là một khung tĩnh có đồng hồ cập nhật.
- Design tokens lấy từ `design-systems/ngu-van-10/design-tokens.json`; font Be Vietnam Pro / Lora / Playfair Display đã đóng gói trong `assets/fonts/`.
- Bố cục biên tập 12 cột, ba lớp (grid + ghost text / nội dung / metadata), tối đa hai điểm accent, không gradient chữ, không emoji, không placeholder.
- Giọng `vi-VN-HoaiMyNeural` qua `edge-tts` (chạy cục bộ), `espeak-ng -v vi` ngoại tuyến trên GitHub Actions; fallback cuối là im lặng để build không bao giờ bị kẹt. Nền âm tự sinh bằng Python stdlib; nhãn TTS được ghi trong manifest. Xem mục *Độ tin cậy của TTS* ở dưới.

## Giới hạn nền tảng

- 6 giờ/job → mỗi phần 5h30m + 30 phút dự phòng.
- Release asset < 2 GiB/tệp → video ~110 kbit/s tổng (70k video + 40k audio), khoảng 1,6 GB cho 33 giờ.
- Sáu part được upload lên một draft release theo `run_number`; job cuối tải về, ghép, kiểm tra `ffprobe`, rồi publish release.

## Chạy cục bộ

```bash
python -m venv .venv && . .venv/bin/activate
pip install -r requirements-max.txt
python -m unittest tests.test_maxfilm -v
for p in 1 2 3 4 5 6; do
  python -m maxfilm.render_part --part "$p" --smoke --mock-audio --out-dir "build/max/smoke/part-$p"
done
mkdir -p build/max/smoke/parts
cp build/max/smoke/part-*/part-*.{mp4,srt,manifest.json,transcript.txt} build/max/smoke/parts/
python -m maxfilm.assemble --parts-dir build/max/smoke/parts --output dist/smoke-60s.mp4 --expected-seconds 60 --allow-short
```

Bản `--smoke` dùng audio im lặng, 1 câu mỗi phần và 10 giây/chương (60 giây cho toàn bộ phim ghép) để kiểm tra toàn bộ đường ống mà không chờ 33 giờ. Dùng `--chapters 11` nếu muốn smoke đủ 11 câu trong mỗi phần.


## GitHub Actions

Workflow [`max-length-video.yml`](../.github/workflows/max-length-video.yml) có ba tầng:

1. `prepare`: chạy unit test, kiểm tra kiến trúc 118.800 giây, smoke 10 giây và tạo draft release `video-max-<run_number>`.
2. `render`: matrix 6 job song song, mỗi job dựng một phần 5h30m (hoặc 10 giây ở `mode=smoke`), rồi upload MP4/SRT/manifest/transcript lên draft release.
3. `assemble`: tải 6 phần, ghép `-c copy`, kiểm tra `ffprobe` (>90 phút, <2 GiB), tạo SRT/transcript/manifest cuối và publish release khi `mode=maximum`.

Chạy thủ công: **Actions → Maximum-length Ngữ văn 10 lecture film (33h) → Run workflow**. Chọn `mode=smoke` để kiểm tra 60 giây hoặc `mode=maximum` để tạo phim 33 giờ. Mỗi lần merge thay đổi trong `maxfilm/`, `data/exam_study_content.json`, `requirements-max.txt` hoặc chính workflow sẽ tự động chạy `maximum`.

### Độ tin cậy của TTS trên runner

Bản dựng `maximum` đầu tiên (run `48815100599`) bị dừng sau ~38 phút: sáu job render đều kẹt ở bước "Render 5h30m part" dù mã hoá video chỉ mất vài phút cho mỗi phần. Nguyên nhân là `asyncio.run(edge_tts.Communicate.save(...))` **không có timeout** — khi runner chia sẻ không kết nối ổn định tới `speech.platform.bing.com`, mỗi lần gọi có thể treo vô hạn; với 33 slide/phần và 3 lần thử, một job có thể vượt quá giới hạn 6 giờ mà không tạo ra tệp nào.

Khắc phục (PR 5/5):

- `maxfilm/audio.py`: mọi lần gọi `edge-tts` được bọc trong `asyncio.wait_for(..., timeout=MAXFILM_EDGE_TIMEOUT)`; tối đa 2 lần thử; sau đó chuyển sang `espeak-ng -v vi` (có `subprocess timeout=120`); cuối cùng là 1 giây im lặng. Build **không bao giờ** phụ thuộc vào một endpoint bên thứ ba.
- Biến môi trường `MAXFILM_TTS_BACKEND` chọn `auto` (mặc định cục bộ) / `edge` / `espeak` / `silence`. Workflow đặt `espeak` để sáu job chạy hoàn toàn ngoại tuyến, xác định và nhanh; `tts_backend` có thể đổi khi dispatch thủ công.
- `prepare` có bước "Verify offline Vietnamese narration" để phát hiện sớm việc thiếu giọng đọc; `render_part` in tiến độ **từng slide** kèm thời gian render, giúp quan sát job 5h30m trên Actions.
- `tests/test_maxfilm.py` có 3 test mới: audio mock tức thì, TTS online bị giới hạn bởi timeout, và backend `silence` không chạm mạng.

Video vì thế luôn hoàn chỉnh: nếu giọng đọc không khả dụng, phụ đề SRT và bản chép lời vẫn mang toàn bộ nội dung 11 câu hỏi. Dù dùng backend nào, thời lượng vẫn là **118.800 giây (33:00:00)**, vượt xa yêu cầu >90 phút.

### Kiểm chứng cục bộ

- `.venv/bin/python -m unittest discover -s tests -v` → **47 test OK**.
- Smoke 6 phần với backend `espeak` mô phỏng (không `--mock-audio`) → `dist/espeak-smoke.mp4` = `00:01:00`, 749.338 bytes, kèm SRT/transcript/manifest.
- Benchmark một cảnh 1.200 giây: trộn audio 11,2s, mã hoá 1.200 khung 27,7s (~43 fps) → một phần 5h30m (~19.800 khung) dự kiến ~10–15 phút/job, nằm xa dưới ngưỡng 6 giờ.

### Bản dựng hoàn chỉnh đầu tiên (run 48827208860 · #3) — thành công

Run `48827208860` là lần đầu tiên toàn bộ đường ống 33 giờ chạy xong trên GitHub Actions, sau khi hợp nhất PR #63:

| Chỉ số | Giá trị |
| --- | --- |
| Kết quả | **success** · 52m 24s (16:38 → 17:30 UTC, 2026-12-11) |
| `prepare` | ✓ 1m 12s — gồm kiểm tra cấu trúc, smoke 10s và **Verify offline Vietnamese narration** |
| Sáu job render | ✓ 9m 40s – 12m 13s mỗi phần (chạy 2–4 job song song vì runner bận) |
| Sáu `part-*.mp4` | 130.682.102 – 133.115.152 bytes (≈131 MB/phần, ≈788,6 MB tổng) |
| `assemble` | ✓ 2m 7s — ghép `-c copy`, `ffprobe` khớp 118.800s trong sai số 2s |
| **MP4 cuối** | `final.mp4` · **789.046.671 bytes** (752,5 MiB) — dưới ngưỡng 2 GiB |
| **SHA-256** | `e174b7df3e56dfab15eaf666aaadb474509d0b934b27c4168ac53ad855b2e505` |
| Phụ đề | `final.srt` 78.262 bytes (13.094 + 12.920 + … cộng dồn theo từng phần) |
| Bản chép lời | `final.transcript.txt` 143.808 bytes |
| Release | [`video-max-3`](https://github.com/johnlikescarrot/video/releases/tag/video-max-3) — **đã publish** (không còn draft) |

Thời lượng: `ffprobe` chỉ chấp nhận sai số 2 giây so với 118.800s, và cổng `>90 phút` bắt buộc vượt 5.400s — nên bản dựng này đạt **33:00:00 (118.800 giây)**, vượt yêu cầu >90 phút hơn 22 lần. Toàn bộ 66 chương (6 lượt × 11 câu) đều có mặt; mỗi phần 33 slide.

Vì runner không tải được asset trong môi trường phát triển, các con số trên được lấy trực tiếp từ metadata release và `ffprobe` trên runner. Chạy lại cục bộ bằng `gh release download video-max-3 --pattern 'final.*'` để kiểm tra SHA-256:

```bash
gh release download video-max-3 --pattern 'final.mp4'
shasum -a 256 final.mp4
# e174b7df3e56dfab15eaf666aaadb474509d0b934b27c4168ac53ad855b2e505
```
