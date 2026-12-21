# 🎬 Remotion 4 MÔN >90 PHÚT + MEGA 6,5 GIỜ (pipeline trong kho lưu `proposals/`)

Pipeline **TypeScript/Remotion** dựng video ôn tập cuối HKI lớp 10 — **mỗi video môn đều >90 phút**:
**230 cảnh ≈ 390 phút nội dung**, MEGA gộp 4 môn **≈ 6 giờ 31 phút**. Thiết kế theo design-system của
[nexu-io/open-design](https://github.com/nexu-io/open-design); render bằng GitHub Actions
(`.github/workflows/render-remotion-video.yml`).

| Môn | Cảnh | Thời lượng | Bám theo |
|---|---|---|---|
| Toán 10 (KNTT) | 69 | **91′40″** | 27 lệnh hỏi · Chương 1–5 · 40/30/30 |
| Vật lí 10 | 66 | **95′15″** | Động học 1.1–1.9 + Động lực 2.1–2.8 · 70% TN + 30% TL |
| Ngữ văn 10 | 36 | **95′05″** | Đọc hiểu 6-3-1 (60%) + Viết thuyết phục (40%) |
| Tiếng Anh 10 | 59 | **108′10″** | Nghe·Ngôn ngữ·Đọc·Viết·Nói 20% × 5 (Unit 1–5) |
| **MEGA** | **230** | **≈ 6 h 31′** | Gộp trọn bộ + intro/outro/bumper |

Cổng tự động: `npm run manifest` fail nếu môn nào ≤ 90 phút hoặc ID trùng.

- Nghiên cứu nguồn (vietjack.com, loigiaihay.com, 4 ma trận): `../../docs/nghien-cuu-nguon.md` + `../../research/*.txt`
- Câu hỏi tự soạn theo ma trận + dạng tiêu biểu đã khảo sát; bài thơ ngữ liệu **sáng tác riêng**; nhạc **tổng hợp gốc** (`scripts/gen-music.mjs`).
- Hiệu ứng **MỖI GIÂY**: blob trôi, 42 hạt, chữ đánh máy, đếm ngược, pháo giấy đáp án + **ánh sáng quét 1s** + **chấm nháy 1s**.

## Chạy

```bash
npm ci
npm run typecheck     # tsc --noEmit
npm run manifest      # kiểm tra >90 phút từng môn + ID
npm run music         # sinh public/music.wav
npm run render:preview
```

GitHub Actions: PR → job `validate` (tsc + manifest + smoke 10s); merge vào `main`/dispatch →
8 job render (4 môn × 2 đoạn, 720p30, x264 ultrafast) → mix nhạc + thuyết minh → MEGA →
**TẤT CẢ MP4 lên MỘT Release** `on-tap-cuoi-hki-lop10-2026-2027` sắp theo **dung lượng giảm dần**.
