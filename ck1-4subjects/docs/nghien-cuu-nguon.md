# Nguồn Nghiên cứu & Tuân thủ Bản quyền

## 1. Framework Thiết kế & Render Video
- **OpenDesign** (`https://github.com/nexu-io/open-design`, Apache-2.0): Tham chiếu cấu trúc `hyperframes-runtime.ts`, `hyperframes-audio.ts`, `house-style.md` (canvas tối có sắc độ, tương phản WCAG AA+, phối phông serif + sans, nền động liên tục), và đặc tả `window.__timelines["main"]` với GSAP.
- **HyperFrames** (`https://github.com/heygen-com/hyperframes`): Chuẩn `data-start`, `data-duration`, `HYPERFRAMES_META` cho tệp HTML tương tác xuất ra tại `out/hyperframes/<subject>/index.html`.
- **Engine render video >92 phút**: TypeScript + `@napi-rs/canvas` (1920×1080 @ 24fps, ~119 fps/core raw readback) + `@fontsource/*` (Vietnamese `.woff2` nhúng sẵn) + FFmpeg (`libx264` + `aac` 48kHz stereo).

## 2. Nguồn Đề thi & Dạng bài Tham khảo
Toàn bộ câu hỏi trong 4 video là **bài tập biên soạn gốc / mô phỏng chuẩn ma trận** dựa trên cấu trúc và dạng bài tiêu biểu từ:

### Ngữ văn 10
- `vietjack.com/soan-van-10-kn/bai-2-ve-dep-cua-tho-ca.jsp`
- `vietjack.com/de-thi-hoc-ki-1-ngu-van-lop-10-chan-troi.jsp`
- `vietjack.com/viet-bai-van-nghi-luan-thuyet-phuc-nguoi-khac-tu-bo-mot-thoi-quen-hay-mot-quan-niem.jsp`
- `loigiaihay.com` (bài `a123385` — nghị luận trì hoãn, *Đất Vị Hoàng*, *Đây thôn Vỹ Dạ*)
- **Bản quyền ngữ liệu thơ**: Sử dụng tác phẩm thuộc **phạm vi công cộng** (*Chiều xuân* — Nguyễn Bính, mất 1966; *Đây thôn Vỹ Dạ* — Hàn Mặc Tử, mất 1940) kết hợp 1 bài thơ tự do sáng tác mới (*Những chuyến tàu qua phố*). Không sao chép tác phẩm còn thời hạn bảo hộ.

### Toán 10 (Kết nối tri thức)
- `vietjack.com/de-thi-hoc-ki-1-toan-lop-10-ket-noi.jsp`
- `loigiaihay.com` (`a131917`, `a124425`, `a109819`, `a105938` biến đổi mẫu số liệu, `a109910` tích vô hướng, `a109971` giá trị bất thường Tukey)

### Vật lí 10 (Kết nối tri thức)
- `vietjack.com/de-thi-vat-li-10-hoc-ki-1.jsp`
- `vietjack.com` — Bài 11 (Thực hành đo `g`), Bài 12 (Chuyển động ném), Bài 17 (Trọng lực & lực căng), Bài 19 (Lực cản & lực nâng)
- `loigiaihay.com` (`a154531`, `a150286` — hãm phanh, rơi tự do, đồ thị d–t, thuyền qua sông, mặt phẳng nghiêng 30°)

### Tiếng Anh 10 (Global Success)
- `vietjack.com/de-cuong-on-tap-hoc-ki-1-tieng-anh-lop-10-global-success.jsp`
- `vietjack.com/de-cuong-on-tap-giua-ki-1-tieng-anh-lop-10-global-success.jsp`
- `loigiaihay.com` (`a124079`, `a154602` — volunteering, smart homes, music festival, sentence arrangement, rewriting)

## 3. Âm nhạc & Giọng đọc
- **Nhạc nền**: 100% **tự tổng hợp bằng TypeScript thuần** (`src/audio/music-engine.ts`, 48kHz stereo WAV, 3 biến tấu × 16 ô nhịp mỗi môn, crossfade không đứt đoạn, chuẩn hóa -6 dBFS) → **0% rủi ro bản quyền / Content ID**.
- **Giọng đọc**: `edge-tts` (`vi-VN-HoaiMyNeural`, `vi-VN-NamMinhNeural`, `en-US-AriaNeural`, `en-US-GuyNeural`) với cơ chế fallback nhạc nền tự động nếu môi trường mạng bị giới hạn.
