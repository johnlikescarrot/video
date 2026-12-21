# 🎬 Video Ôn Tập Cuối Học Kì I Lớp 10 (2026–2027) — MEGA >90 phút

Pipeline TypeScript/Remotion để dựng một video ôn tập cuối kì I lớp 10 gồm **4 môn**, dự kiến **82 cảnh, khoảng 140 phút**. MP4 chỉ được tạo khi chạy workflow; chưa có tệp video đã render/kiểm định trong repository.

| Môn | Số cảnh | Thời lượng | Cấu trúc đề bám theo |
|---|---|---|---|
| Toán 10 (KNTT) | 35 | 43′10″ | 12 TNKQ + 4 Đ-S + 6 TLN (34 đầu mục ma trận) + luyện tập biến thể |
| Vật lí 10 | 22 | 30′00″ | Phần I 18 câu · Phần II Đ-S · Phần III tự luận (đơn vị 1.1–2.8) |
| Ngữ văn 10 | 10 | 43′00″ | Đọc hiểu thơ trữ tình hiện đại 6-3-1 (60%) + Viết thuyết phục (40%) |
| Tiếng Anh 10 | 15 | 23′05″ | Nghe · ngôn ngữ · đọc · viết · nói (tỉ lệ/ô tổng cần giáo viên xác nhận) |

## Căn cứ nội dung và giới hạn nguồn

- Bốn tệp đính kèm trong kho là **ma trận/bản đặc tả**, không phải đề thi đầy đủ; chúng xác định phạm vi và dạng năng lực. Tóm tắt, điểm cần xác minh và giới hạn trích xuất được ghi trong `docs/phan-tich-ma-tran.md`.
- Các câu hỏi, ví dụ và bài thơ trong video là **nội dung tự biên soạn** theo ma trận, không phải đề chính thức hoặc bản sao của VietJack/Loigiaihay. Đã rà soát trang tổng hợp VietJack 2026–2027 và một số trang mẫu cả bốn môn; trang Ngữ văn mẫu khác cấu trúc ma trận đính kèm. Đã xem một mẫu Vật lí Loigiaihay theo chương trình cũ và không dùng làm đề cương hiện tại. Không thể xác nhận đây là tất cả câu hỏi trên hai website; ghi chú URL và giới hạn kiểm tra ở `docs/nghien-cuu-ban-dau.md`. Không tái bản nguyên văn câu hỏi/bài thơ nếu chưa xác minh quyền sử dụng.
- `docs/nghien-cuu-ban-dau.md` ghi rõ phạm vi khảo sát ban đầu và các phần chưa được kiểm chứng. Không cam kết đầy đủ mọi đề, kỷ lục “nhất từ trước đến nay” hay bảo đảm người xem đạt điểm 10.
- OpenDesign là workspace thiết kế; workflow kiểm tra các thư mục design-system/template nếu có và dự án dùng Remotion/TypeScript để render. Đây không phải tích hợp một API render OpenDesign.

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

Video là tài liệu luyện tập, không thay thế đề cương/giáo viên và không thể bảo đảm kết quả thi. Hãy tự giải trước khi xem lời giải, rồi đối chiếu với tài liệu học chính thức.

## Pipeline bổ sung hk1-alt (TypeScript + resvg + ffmpeg)

Repo còn chứa một pipeline render độc lập thứ hai trong thư mục `hk1-alt/` (291 cảnh, kế hoạch 112 phút, 93 lệnh hỏi: Văn 11 · Toán 22 · Lý 22 · Anh 38), dựng bằng SVG/resvg + ffmpeg zoompan, chạy mẫu trên mỗi PR và render full khi dispatch thủ công workflow `render-hk1-alt.yml`; MP4 của nó cũng tải lên **đúng Release duy nhất** `on-tap-cuoi-hki-lop10-2026-2027` của repo. Chi tiết: `hk1-alt/README.md`, nghiên cứu tại `docs/hk1-alt-research.md`.

---

## Pipeline TypeScript thứ hai: `mega-typescript/` (đã kiểm chứng encode mẫu)

Bên cạnh pipeline Remotion ở root, repo còn có pipeline TypeScript độc lập trong thư mục
[`mega-typescript/`](mega-typescript/README.md): slide SVG → PNG bằng resvg → MP4 bằng ffmpeg,
78 mục luyện tập theo 4 ma trận (**5.560 giây ≈ 92,7 phút**, 341 slide, phụ đề SRT, nhạc nền tự sinh).
Chạy workflow **"Render video TypeScript (mega-typescript)"** ở tab Actions với `mode=full` để render
và tải video của pipeline này lên **cùng một Release duy nhất** `on-tap-cuoi-hki-lop10-2026-2027`.
Các pipeline khác từ các PR song song được lưu nguyên vẹn tại [`proposals/`](proposals/README.md).
