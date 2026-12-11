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
- Giọng `vi-VN-HoaiMyNeural` qua `edge-tts`; fallback `espeak-ng -v vi`; nền âm tự sinh bằng Python stdlib; nhãn AI voice được ghi trong manifest.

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
