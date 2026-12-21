# Video ôn tập cuối HK1 Lớp 10 — 2026–2027 (MP4, hơn 90 phút)

Video tổng ôn **dài nhất từ trước đến nay** cho kỳ kiểm tra cuối học kì I lớp 10 năm học 2026–2027, dựng hoàn toàn bằng **TypeScript** và render qua **GitHub Actions** (8 job song song → 1 file MP4 duy nhất → **một Release GitHub duy nhất**).

## Lời hứa trung thực về nội dung

Không tồn tại đề thi chính thức cuối HK1 2026–2027 đã được công bố để “đưa nguyên văn” vào bất kỳ video nào, và không có video nào bảo đảm tuyệt đối 100% người xem đạt điểm 10. Video này bao phủ **100% đơn vị kiến thức trong đúng 4 file ma trận đính kèm repo**, với dạng câu mô phỏng sát đề thật (tham khảo dạng bài trên [VietJack](https://vietjack.com) và [Lời Giải Hay](https://loigiaihay.com)): mỗi câu hỏi đều có thời gian dừng để tự làm, sau đó đáp án và lời giải hiện dần. Học chủ động như vậy là cách tốt nhất để tự chạm tới điểm 10.

## Cấu trúc video (74 cảnh — 6.020 giây ≈ 100 phút 20 giây)

| Phần | Môn | Nội dung theo ma trận | Thời lượng |
|---|---|---|---|
| Mở đầu | Chung | Bản đồ 4 ma trận, chiến lược 40–30–30 | ~6 phút |
| A | Ngữ Văn 10 | Đọc hiểu thơ trữ tình hiện đại (Sang thu, Tiếng thu, Mùa xuân chín, Thu hứng, hai-cư) 6đ + Viết thuyết phục từ bỏ thói quen/quan niệm 4đ (tự luận 100%, 90 phút) | ~17 phút |
| B | Toán 10 KNTT | Ch1 Mệnh đề–Tập hợp · Ch2 BPT bậc nhất 2 ẩn & hệ (cực trị F) · Ch3 GTLG & hệ thức lượng trong tam giác · Ch4 Vectơ (+ tọa độ, tích vô hướng, hợp lực) · Ch5 Số gần đúng & đặc trưng mẫu số liệu; gồm cả 3 dạng: TNKQ, Đúng–Sai, Trả lời ngắn | ~34 phút |
| C | Vật Lý 10 | Động học 1.1–1.9 (đồ thị d–t, rơi tự do, chuyển động ném…) + Động lực học 2.1–2.8 (Newton, ma sát, mặt phẳng nghiêng); đúng cấu trúc Phần I 18 câu / Phần II Đúng–Sai / Phần III tự luận | ~22 phút |
| D | Tiếng Anh 10 | Nghe (T/F + MCQ theo kịch bản hội thoại), Từ vựng 5 chủ đề, Ngữ pháp (thì, bị động, câu ghép, to-inf/gerund), Đọc điền từ + đọc hiểu, Viết sắp xếp đoạn + viết đoạn 150–180 từ, Nói 1 & Nói 2 | ~21 phút |
| Tổng kết | Chung | Lộ trình 7 ngày trước thi + cheat-sheet từng môn | ~2 phút |

Tổng ngân hàng: **126 câu hỏi/phần** có đáp án và lời giải — toàn bộ được xuất thành file `NGAN_HANG_CAU_HOI.md` và `phu-de.srt` đi kèm MP4 trong cùng một Release để tự luyện trên giấy.

## Hiệu ứng hoạt hình “mỗi giây”

Mỗi frame (30 fps) đều có chuyển động: hạt màu bay, linh vật cú nhảy/vỗ cánh/chớp mắt, vòng đếm ngược khi suy nghĩ, pháo giấy khi chốt đáp án đúng, thanh tiến trình có vệt sáng chạy, và 9 loại **sơ đồ tự vẽ** (vectơ theo tọa độ thật, tam giác hệ thức lượng, miền nghiệm BPT, đồ thị d–t, quỹ đạo ném parabol, biểu đồ hộp thống kê, hình bình hành lực, sơ đồ vật cản, biểu đồ Venn đếm học sinh). Nhạc nền là bản nhạc gốc do thuật toán sinh (pad Am–F–C–G + giai điệu pentatonic + trống mềm), không dính bản quyền.

> Ghi chú kỹ thuật: `@napi-rs/canvas` rò rỉ khoảng 4MB/frame khi dùng `getImageData` (đã kiểm chứng bằng thực nghiệm) nên engine xuất **PNG vào pipe của ffmpeg** (`image2pipe`) — không rò rỉ, đổi lại mỗi chunk render chậm hơn nhưng ổn định tuyệt đối cho phim 100 phút trên GitHub Actions.

## Cách dựng

> Toàn bộ mã nguồn của phiên này nằm trong thư mục `final-hk1-video/` để hợp nhất sạch với các phiên khác trên `main` (mỗi phiên một thư mục riêng, cùng một Release duy nhất ở cuối). Mọi lệnh dưới đây chạy từ thư mục đó (workflow GitHub Actions đã đặt `working-directory: final-hk1-video`).

### Trên GitHub Actions (cách chính thức)

1. Mở tab **Actions** → *Render & Publish Final HK1 Video (MP4)* → **Run workflow**.
2. Job `plan` kiểm tra bao phủ ma trận (`src/check.ts`) và xuất ngân hàng câu hỏi.
3. 8 job `render` song song, mỗi job render một chunk (~12 phút phim) bằng TypeScript.
4. Job `merge-and-publish` ghép 8 chunk thành **một MP4 duy nhất**, kiểm tra thời lượng > 90 phút và kích thước < 2GB (tự re-encode CRF 24 nếu vượt ngưỡng an toàn 1,85GB), rồi đăng lên **một Release duy nhất** `final-hk1-2026-2027` (xóa bản cũ nếu chạy lại).

### Tại máy cá nhân

```bash
npm ci
npx tsx src/check.ts     # kiểm tra: >90 phút, mọi câu có đáp án + lời giải
npx tsx src/export.ts    # xuất dist/NGAN_HANG_CAU_HOI.md + dist/phu-de.srt + dist/chunks.txt
npx tsx src/render.ts --chunk 0 --preset fast --crf 20 --out out/chunk-0.mp4   # một chunk
npx tsx src/render.ts --scenes T2 --max-seconds 20 --out /tmp/test.mp4         # render thử theo cảnh
```

Cần `ffmpeg` trong PATH (hoặc gói `@ffmpeg-installer/ffmpeg` đi kèm sẽ được dùng thay thế). Font chữ tiếng Việt (Be Vietnam Pro + Noto Sans Symbols 2 cho ký hiệu ∀∃∈∪…) nằm trong `assets/fonts/`.

## Cấu trúc mã nguồn

```
src/
  types.ts        Kiểu Scene/Part + hàm tạo cảnh gọn (sc/mcq/qa)
  music.ts        Sinh nhạc nền gốc (WAV) bằng thuật toán
  render.ts       Engine canvas: vẽ từng frame -> PNG pipe -> ffmpeg -> MP4
  manifest.ts     Danh sách 74 cảnh + chia 8 chunk cân bằng thời lượng
  check.ts        Kiểm tra tự động: thời lượng, đáp án, bao phủ ma trận
  export.ts       Xuất ngân hàng câu hỏi (.md) + phụ đề (.srt) + chunks.txt
  content/
    chung.ts      Mở đầu + tổng kết (bản đồ ma trận, chiến lược, lộ trình 7 ngày)
    van.ts        Phần A — Ngữ Văn 10
    toan.ts       Phần B — Toán 10 KNTT
    ly.ts         Phần C — Vật Lý 10
    anh.ts        Phần D — Tiếng Anh 10
.github/workflows/render-video.yml   Pipeline render + đăng 1 Release duy nhất
dist/             Ngân hàng câu hỏi + phụ đề (sinh từ export.ts, đi kèm Release)
assets/fonts/     Be Vietnam Pro (Regular/Medium/SemiBold/Bold/ExtraBold) + Symbols 2
```

## Ma trận gốc (điểm tựa của toàn bộ video)

- `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` — Ngữ Văn 10
- `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx` — Toán 10 KNTT
- `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf` — Vật Lý 10
- `_K10_MA TRẬN CK1.docx` — Tiếng Anh 10

Mỗi cảnh trong video đều mang nhãn đơn vị ma trận (trường `covers`, ví dụ `TOAN-C4`, `LY-1.9`, `VAN-DH-Hieu`) để đối chiếu độ bao phủ: chạy `npx tsx src/check.ts` sẽ in ra số đơn vị đã gắn nhãn.
