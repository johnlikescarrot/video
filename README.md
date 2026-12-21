# 🎬 Video Ôn Tập Cuối Học Kì I Lớp 10 (2026–2027) — MEGA >90 phút

Pipeline để tạo video MP4 ôn tập cuối kì I lớp 10 gồm **4 môn**, dựng bằng **TypeScript (Remotion) trên GitHub Actions** — **82 cảnh, khoảng 140 phút** khi render thành công. Repository hiện chứa mã nguồn; MP4 chỉ được tạo sau khi chạy workflow.

| Môn | Số cảnh | Thời lượng | Cấu trúc đề bám theo |
|---|---|---|---|
| Toán 10 (KNTT) | 35 | 43′10″ | 12 TNKQ + 4 Đ-S + 6 TLN (34 đầu mục ma trận) + luyện tập biến thể |
| Vật lí 10 | 22 | 30′00″ | Phần I 18 câu · Phần II Đ-S · Phần III tự luận (đơn vị 1.1–2.8) |
| Ngữ văn 10 | 10 | 43′00″ | Đọc hiểu thơ trữ tình hiện đại 6-3-1 (60%) + Viết thuyết phục (40%) |
| Tiếng Anh 10 | 15 | 23′05″ | Nghe 20% · Ngôn ngữ 20% · Đọc 20% · Viết 20% · Nói 20% |

## Nguồn và phạm vi đã kiểm tra

- Đã đọc 4 tài liệu ma trận/bản đặc tả trong repository: Văn (90 phút, tự luận; đọc hiểu 60% + viết 40%), Toán 10 KNTT (90 phút), Vật lí (PDF ghi 50 phút; 70% trắc nghiệm + 30% tự luận), và ma trận tiếng Anh (nghe, ngôn ngữ, đọc, viết, nói). Chi tiết/điểm chưa nhất quán được ghi tại `docs/phan-tich-ma-tran.md` và `docs/nghien-cuu-ban-dau.md`.
- **VietJack** (`vietjack.com`) và **Loigiaihay** (`loigiaihay.com`): chưa kiểm kê/đối chiếu từng trang đề hay từng câu hỏi trong môi trường thực hiện bản cập nhật này. Ghi chú nghiên cứu sẵn có trong kho chỉ mô tả khảo sát ở mức danh mục và nêu rằng chưa xác minh tính đầy đủ; vì vậy video không tuyên bố chứa mọi câu hỏi từ hai trang, cũng không gán bài tập cho các trang này.
- **OpenDesign** (`github.com/nexu-io/open-design`): workflow checkout và liệt kê một phần design-systems/design-templates; mã video dùng bộ design token nội bộ. Đây là tham khảo/tư duy thiết kế, không phải tích hợp HyperFrames hay API OpenDesign để render.

> Các câu hỏi/lời giải trong `src/data/` được biên soạn để luyện theo ma trận, không phải bản sao của đề thi thật. Video không đảm bảo mọi người xem đạt điểm 10; giáo viên cần kiểm duyệt nội dung và lời giải trước khi dùng làm học liệu chính thức.

## Hiệu ứng “mỗi giây”

Mỗi cảnh của Remotion đều **biến thiên theo từng frame**: blob gradient di chuyển, 42 hạt trôi, thanh tiến trình chạy, đồng hồ tổng thời gian cập nhật, chữ đánh máy (typewriter), vòng đếm ngược suy nghĩ, thẻ đáp án bật lò xo + pháo giấy, badge xoay liên tục. Nhạc nền là bản **tổng hợp số gốc** (pad + bass + arpeggio, progression C–G–Am–F) do `scripts/gen-music.mjs` sinh — không vi phạm bản quyền. Thuyết minh: edge-tts giọng Việt (`vi-VN-HoaiMyNeural`, Anh: `en-US-AriaNeural`), dự phòng `espeak-ng`.

## Cách render (GitHub Actions)

1. Vào tab **Actions** → workflow **“Render video ôn tập >90 phút”** → **Run workflow**.
2. Job `prepare` sinh thuyết minh + nhạc; 4 job `render` song song render từng môn (720p30 H.264); job `mux-release` mix tiếng + nhạc, nối bản **MEGA** và đăng **tất cả MP4 lên MỘT GitHub Release duy nhất** (`on-tap-cuoi-hki-lop10-2026-2027`), ghi chú sắp xếp theo **dung lượng MP4 giảm dần** (mỗi lần chạy lại sẽ thay thế release cũ để luôn có đúng một bản phát hành).

Chạy cục bộ: `npm install && npm run typecheck && npm run manifest`; xem thử nhanh bằng `npm run render:preview` (60 giây đầu).

## Cấu trúc

```
src/data/        Ngân hàng câu hỏi tự soạn theo ma trận (toan.ts, vatli.ts, van.ts, anh.ts)
src/components/  Scene.tsx — cảnh hoạt hình từng giây
src/design/      tokens.ts — design tokens (màu/chữ/motion, theo OpenDesign)
src/Main.tsx     Intro/Outro/Bumper + 4 composition theo môn + MegaAll
scripts/         manifest.ts (thuyết minh), gen-music.mjs (nhạc nền gốc)
.github/workflows/render-video.yml   Pipeline render → mix → 1 Release duy nhất
```

**Tuyên bố trung thực:** người xem làm trọn bộ luyện tập này sẽ nắm toàn bộ dạng bài của ma trận; điểm 10 tuyệt đối phụ thuộc vào mức độ làm tới nơi tới chốn — video chủ động thiết kế để người học tự dừng, tự làm trước khi xem đáp án.
