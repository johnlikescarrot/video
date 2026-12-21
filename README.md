# 🎬 Video Ôn Tập Cuối Học Kì I Lớp 10 (2026–2027) — MEGA >90 phút

Video **MP4** ôn tập trọn bộ cuối kì I lớp 10 gồm **4 môn**, dựng hoàn toàn bằng **TypeScript (Remotion) trên GitHub Actions** — **82 cảnh, ~140 phút** (vượt xa mốc 90 phút):

| Môn | Số cảnh | Thời lượng | Cấu trúc đề bám theo |
|---|---|---|---|
| Toán 10 (KNTT) | 35 | 43′10″ | 12 TNKQ + 4 Đ-S + 6 TLN (34 đầu mục ma trận) + luyện tập biến thể |
| Vật lí 10 | 22 | 30′00″ | Phần I 18 câu · Phần II Đ-S · Phần III tự luận (đơn vị 1.1–2.8) |
| Ngữ văn 10 | 10 | 43′00″ | Đọc hiểu thơ trữ tình hiện đại 6-3-1 (60%) + Viết thuyết phục (40%) |
| Tiếng Anh 10 | 15 | 23′05″ | Nghe 20% · Ngôn ngữ 20% · Đọc 20% · Viết 20% · Nói 20% |

## Nguồn đã nghiên cứu

- **4 tài liệu ma trận/bản đặc tả trong repo** (Văn: tự luận 100%; Toán KNTT: 34 câu; Lý: 70% TN + 30% TL; Anh: 5 kĩ năng × 20%).
- **VietJack** (vietjack.com) — phạm vi bài học/đề cương HKI Toán 10 KNTT (mệnh đề, tập hợp, BPT hai ẩn, hệ thức lượng, vectơ, số đặc trưng mẫu) và Vật lí 10 (động học, rơi tự do, chuyển động ném).
- **Loigiaihay** (loigiaihay.com) — cấu trúc đề mẫu Văn 10 HKI: đọc hiểu thơ + viết bài văn nghị luận thuyết phục người khác từ bỏ thói quen/quan niệm.
- **Phân tích ma trận từ các PR trước** — xem `docs/phan-tich-ma-tran.md` và `docs/nghien-cuu-ban-dau.md` (đã hợp nhất vào main trước PR này).
- **OpenDesign (github.com/nexu-io/open-design)** — hệ thống design-system/design-template: workflow tự checkout hai thư mục này làm nguồn thiết kế; bộ token chuyển động trong `src/design/tokens.ts` được viết lại theo triết lý đó.

> ⚠️ 100% câu hỏi trong video là **đề tự soạn** cho mục đích ôn tập, bám từng ô của ma trận — không sao chép nguyên văn đề/bài giải có bản quyền từ bất kỳ nguồn nào. Bài thơ Ngữ văn cũng là sáng tác riêng cho video.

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

---

## Pipeline TypeScript thứ hai: `mega-typescript/` (đã kiểm chứng encode mẫu)

Bên cạnh pipeline Remotion ở root, repo còn có pipeline TypeScript độc lập trong thư mục
[`mega-typescript/`](mega-typescript/README.md): slide SVG → PNG bằng resvg → MP4 bằng ffmpeg,
78 mục luyện tập theo 4 ma trận (**5.560 giây ≈ 92,7 phút**, 341 slide, phụ đề SRT, nhạc nền tự sinh).
Chạy workflow **"Render video TypeScript (mega-typescript)"** ở tab Actions với `mode=full` để render
và tải video của pipeline này lên **cùng một Release duy nhất** `on-tap-cuoi-hki-lop10-2026-2027`.
Các pipeline khác từ các PR song song được lưu nguyên vẹn tại [`proposals/`](proposals/README.md).
