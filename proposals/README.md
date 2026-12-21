# Lưu trữ các pipeline từ PR song song (#4–#9)

Các PR #4–#9 là những pipeline video TypeScript khác được tạo bởi các phiên làm việc song song
cho cùng nhiệm vụ. Tất cả đều đang ở trạng thái **CONFLICTING** với `main` (chung các đường dẫn
`package.json`, `README.md`, `.github/workflows/render-video.yml`...) và **chưa chứa file MP4 nào trong git**
(kiểm tra ngày 21/12/2026: không PR nào có `.mp4/.mov/.webm` trong diff — kích thước MP4 đồng hạng 0 byte).

Để không mất bất kỳ pipeline nào mà cũng không phá pipeline chính trên `main`, toàn bộ mã nguồn của
từng PR được lưu nguyên vẹn tại đây theo đúng thứ tự sắp xếp giảm dần của tiêu chí
"kích thước MP4 lớn nhất trước" (đồng hạng 0 byte → sắp xếp tiếp theo số dòng thay đổi giảm dần):

| Thứ tự | PR | Branch | MP4 trong git | Dòng thêm | Pipeline | Thư mục lưu trữ |
|---:|---|---|---:|---:|---|---|
| 1 | #4 | `arena/8ec22a25-video` | 0 byte (không có) | +4.741 | Remotion (`src/Video.tsx`, `remotion.config.ts`) | `proposals/pr4/` |
| 2 | #6 | `arena/ba5dce1e-video` | 0 byte (không có) | +2.781 | TypeScript tự dựng (`src/render.ts`) | `proposals/pr6/` |
| 3 | #7 | `arena/7aa088d6-video` | 0 byte (không có) | +2.713 | TypeScript + SVG frames (`src/makeVideo.ts`) | `proposals/pr7/` |
| 4 | #5 | `arena/0218b893-video` | 0 byte (không có) | +1.606 | TypeScript (`src/render.ts`, `src/course.ts`) | `proposals/pr5/` |
| 5 | #8 | `arena/572a21da-video` | 0 byte (không có) | +996 | TypeScript generator (`src/generate.ts`) | `proposals/pr8/` |
| 6 | #9 | `arena/c87c2371-video` | 0 byte (không có) | +282 | Script đơn lẻ (`scripts/build-video.ts`) | `proposals/pr9/` |

Các PR gốc vẫn còn nguyên trên GitHub (chưa đóng) cùng với lịch sử commit của chúng;
thư mục tại đây là bản snapshot để tra cứu/chạy thử độc lập (mỗi thư mục tự chứa `package.json` riêng,
không ảnh hưởng pipeline ở root `main`). Khi muốn đưa một pipeline trong số này thành bản chính thức,
hãy chạy thử trong thư mục của nó, render MP4, rồi tải MP4 lên **Release duy nhất**
`on-tap-cuoi-hki-lop10-2026-2027` và ghi lại kích thước MP4 để xếp hạng lại.

Các PR đã hợp nhất trực tiếp vào `main` trước đó: #1 và #2 (nghiên cứu ma trận),
#3 và #4 (pipeline Remotion ở root, ~140 phút), #10 (pipeline TypeScript trong `mega-typescript/`).
