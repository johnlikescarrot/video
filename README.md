# 🎬 Video Ôn Tập Cuối Học Kì I Lớp 10 (2026–2027) — 4 MÔN >90 PHÚT + MEGA 6,5 GIỜ

Pipeline **TypeScript/Remotion** dựng video ôn tập cuối kì I lớp 10 gồm **4 môn** — **mỗi video môn đều dài hơn 90 phút**, tổng **230 cảnh ≈ 390 phút nội dung**, bản MEGA gộp 4 môn **≈ 6 giờ 31 phút**. Render 100% bằng GitHub Actions; thiết kế theo design-system của [nexu-io/open-design](https://github.com/nexu-io/open-design).

| Môn | Số cảnh | Thời lượng | Cấu trúc bám theo ma trận |
|---|---|---|---|
| Toán 10 (KNTT) | 69 | **91′40″** | 12 TNKQ + 4 Đ-S + 6 TLN + 3 tự luận (27 lệnh hỏi) · Chương 1–5 · 40% Biết – 30% Hiểu – 30% Vận dụng |
| Vật lí 10 | 66 | **95′15″** | Động học 1.1–1.9 + Động lực học 2.1–2.8 · 70% TN + 30% tự luận |
| Ngữ văn 10 | 36 | **95′05″** | Đọc hiểu thơ trữ tình hiện đại 6-3-1 (60%) + Viết thuyết phục từ bỏ thói quen (40%) |
| Tiếng Anh 10 | 59 | **108′10″** | Nghe 20% · Ngôn ngữ 20% · Đọc 20% · Viết 20% · Nói 20% (Unit 1–5 Global Success) |
| **MEGA (4 môn + intro/outro/bumper)** | **230** | **≈ 6 giờ 31 phút** | Gộp trọn bộ, có chuyển màn hình từng môn |

Cổng kiểm tra tự động: `npm run manifest` **thoát mã lỗi** nếu bất kỳ môn nào ≤ 90 phút hoặc có ID câu trùng lặp.

## Căn cứ nội dung & nghiên cứu nguồn

- **Bốn ma trận đề trong kho** được trích văn bản (`research/*.txt`) và đối chiếu từng ô với cảnh video — xem `docs/nghien-cuu-nguon.md`.
- **Khảo sát vietjack.com & loigiaihay.com**: cấu trúc đề mới Toán/Vật lí/Tiếng Anh 2026–2027, dạng câu tiêu biểu (Galilei Pisa, bơi 50 m, ném ngang 4,9 m, trì hoãn…), từ vựng & ngữ pháp Unit 1–5. Câu hỏi video là **nội dung tự soạn theo ma trận + dạng tiêu biểu đã khảo sát**, không sao chép nguyên văn đề có bản quyền.
- Bài thơ ngữ liệu Ngữ văn là **sáng tác riêng** của dự án (tránh bản quyền). Nhạc nền **tổng hợp số gốc** `scripts/gen-music.mjs` (pad + bass + arpeggio, C–G–Am–F) — royalty-free.
- OpenDesign (`nexu-io/open-design`) được checkout sparse (design-systems, design-templates) trong job `prepare` làm nguồn token/thiết kế; render vẫn là Remotion/TypeScript.

## Hiệu ứng hoạt hình MỖI GIÂY

Mỗi cảnh biến thiên theo **từng frame** (30 fps): blob gradient trôi, 42 hạt di chuyển, thanh tiến trình, đồng hồ tổng, chữ đánh máy, vòng đếm ngược suy nghĩ, thẻ đáp án bật lò xo + pháo giấy, badge xoay. Bổ sung mới: **dải ánh sáng quét qua màn hình đúng mỗi giây** + **chấm nháy kim đồng hồ mỗi giây** — mọi giây đều có chuyển động thấy được. Thuyết minh: edge-tts giọng Việt `vi-VN-HoaiMyNeural`, tiếng Anh `en-US-AriaNeural` (dự phòng `espeak-ng`).

## Cách chạy (GitHub Actions)

1. **Mọi thay đổi đi qua Pull Request** — job `validate` chạy `tsc`, cổng manifest >90 phút và smoke render 10 giây trước khi cho merge (run cũ luôn bị thay mới khi có push, không bao giờ rơi vào trạng thái “kẹt/đến giới hạn”).
2. Sau khi merge vào `main` (hoặc **Actions → “Render video ôn tập >90 phút” → Run workflow**): job `prepare` sinh thuyết minh + nhạc → **8 job render song song** (4 môn × 2 đoạn, 720p30 H.264, x264 ultrafast) → job `mux-release` ghép đoạn, mix tiếng + nhạc, nối **bản MEGA**.
3. **Tất cả MP4 đăng lên MỘT GitHub Release duy nhất** `on-tap-cuoi-hki-lop10-2026-2027`, ghi chú **sắp xếp theo dung lượng MP4 giảm dần**; chạy lại sẽ `--clobber` để luôn đúng một bản phát hành.

Chạy cục bộ: `npm install && npm run typecheck && npm run manifest`; xem thử `npm run render:preview`.

## Cấu trúc

```
src/data/         Ngân hàng câu hỏi (toan/vatli/van/anh + bản mở rộng *-x.ts) — 230 cảnh
src/components/   Scene.tsx — cảnh hoạt hình, hiệu ứng mỗi giây
src/design/       tokens.ts — design tokens (theo triết lý OpenDesign)
src/Main.tsx      Intro/Outro/Bumper + 4 composition + MegaAll
scripts/          manifest.ts (cổng >90 phút), frames.ts (chia đoạn render), gen-music.mjs (nhạc gốc)
research/         Trích văn bản 4 ma trận đề
docs/             Nghiên cứu nguồn, phân tích ma trận
.github/workflows/render-video.yml   PR-validate → render 8 job → 1 Release duy nhất
```

Video là tài liệu luyện tập, không thay thế đề cương/giáo viên. Hãy tự giải trước khi xem lời giải, rồi đối chiếu tài liệu học chính thức — video đã trang bị checklist tự chấm để aiming điểm 10/10.
