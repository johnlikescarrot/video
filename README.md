# 🎬 Pipeline video ôn tập cuối học kì I lớp 10 (2026–2027) — MEGA >90 phút

Pipeline TypeScript/Remotion để dựng video ôn tập cuối kì I lớp 10 gồm **4 môn**, dự kiến **82 cảnh, khoảng 140 phút**. MP4 chỉ được tạo sau khi workflow chạy thành công; chưa có tệp video đã render/kiểm định trong repository.

| Môn | Số cảnh | Thời lượng | Cấu trúc đề bám theo |
|---|---|---|---|
| Toán 10 (KNTT) | 35 | 43′10″ | 12 TNKQ + 4 Đ-S + 6 TLN (34 đầu mục ma trận) + luyện tập biến thể |
| Vật lí 10 | 22 | 30′00″ | Phần I 18 câu · Phần II Đ-S · Phần III tự luận (đơn vị 1.1–2.8) |
| Ngữ văn 10 | 10 | 43′00″ | Đọc hiểu thơ trữ tình hiện đại 6-3-1 (60%) + Viết thuyết phục (40%) |
| Tiếng Anh 10 | 15 | 23′05″ | Nghe · ngôn ngữ · đọc · viết · nói (tỉ lệ/ô tổng cần giáo viên xác nhận) |

## Căn cứ nội dung và giới hạn nguồn

- Bốn tệp đính kèm trong kho là **ma trận/bản đặc tả**, không phải đề thi đầy đủ; chúng xác định phạm vi và dạng năng lực. Tóm tắt, điểm cần xác minh và giới hạn trích xuất được ghi trong `docs/phan-tich-ma-tran.md`.
- **VietJack** hiện liệt kê “30+” đề cuối kì 1 Ngữ văn 10 năm 2026–2027 cùng đề từ các năm trước; đây là tập hợp nhiều đề/bộ sách, không phải một đề duy nhất khớp ma trận. **Loigiaihay** có danh mục đề theo môn/bộ sách; chưa xác minh được một bộ toàn văn năm 2026–2027 khớp các ma trận này. URL, ngày truy cập và ghi chú cụ thể ở `docs/nghien-cuu-ban-dau.md`.
- Các câu hỏi, ví dụ và bài thơ trong video là **nội dung tự biên soạn** theo ma trận, không phải câu hỏi chính thức hoặc bản sao của hai website. Không thể xác nhận đây là tất cả câu hỏi trên VietJack/Loigiaihay. Muốn thêm câu hỏi cụ thể cần URL, kiểm tra ngày và quyền sử dụng.
- OpenDesign là workspace thiết kế; workflow kiểm tra các thư mục design-system/template nếu có và dự án dùng Remotion/TypeScript để render. Đây không phải tích hợp một API render OpenDesign.
- Không cam kết đầy đủ mọi đề, kỷ lục “nhất từ trước đến nay” hay bảo đảm người xem đạt điểm 10.

Nhạc nền được tổng hợp bằng mã trong `scripts/gen-music.mjs`, không dùng bản ghi thương mại bên thứ ba. Workflow thử giọng edge-tts và dự phòng espeak-ng; dịch vụ giọng đọc có thể có điều khoản riêng.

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

Video là tài liệu luyện tập, không thay thế đề cương/giáo viên, không bao gồm toàn bộ đề thi trên hai website và không thể bảo đảm điểm 10. MP4 chưa tồn tại trong repository; cần chạy workflow thành công và kiểm tra kết quả trước khi chia sẻ.
