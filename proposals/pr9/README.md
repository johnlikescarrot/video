# Ôn tập cuối học kì I lớp 10 · 2026–2027

Mã TypeScript tạo một composition **HyperFrames** cho video ôn tập 93 phút (MP4, 1280×720, 24 fps), sau đó GitHub Actions dựng và cập nhật video trong **một GitHub Release cố định**. Nội dung gồm 24 thẻ bài học nguyên bản: Ngữ văn, Toán, English và Vật lí; nhạc nền ambient được tổng hợp bằng mã; các thẻ, hạt sáng, đèn nền và thanh tiến độ chuyển động liên tục theo timeline.

> **Giới hạn quan trọng:** các tệp trong repository là ma trận/bản đặc tả, không phải đề thi hoàn chỉnh. Các trang VietJack/Loigiaihay cũng có nhiều bộ sách, năm học và đề khác nhau. Do đó video bám phạm vi và tỉ trọng của các ma trận được cung cấp, dùng **câu hỏi luyện tập tự biên soạn**, không thể cam kết bao gồm mọi câu hỏi trên hai website hoặc câu hỏi sẽ xuất hiện trong đề thật. Không có tài liệu học tập nào bảo đảm 100% người xem được điểm 10. Đây là video tự học dạng chữ/đồ họa có nhạc nền, **chưa có thuyết minh giọng nói**.

## Phạm vi đã đọc và đối chiếu

- `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`: bài thi 90 phút tự luận; thơ trữ tình hiện đại (đọc hiểu, 60%) và bài thuyết phục người khác từ bỏ/điều chỉnh thói quen hoặc quan niệm (viết, 40%).
- `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx`: Toán 10 Kết nối tri thức; mệnh đề, tập hợp, bất phương trình, lượng giác và tam giác, vectơ, số gần đúng/sai số và thống kê.
- `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf`: **Vật lí 10** (5 trang), 50 phút; 70% trắc nghiệm, 30% tự luận; động học, lực/định luật Newton và thực hành đo.
- `_K10_MA TRẬN CK1.docx`: **Tiếng Anh 10**, nghe, từ vựng, ngữ pháp, đọc, viết và nói. Đây là ma trận tiếng Anh, không phải đề Ngữ văn.
- [VietJack — danh sách đề Ngữ văn 10 cuối kì 1](https://vietjack.com/de-kiem-tra-lop-10/de-thi-ngu-van-lop-10-hoc-ki-1.jsp) và [VietJack — Ngữ văn 10 Kết nối tri thức](https://vietjack.com/de-kiem-tra-lop-10/de-thi-hoc-ki-1-ngu-van-lop-10-ket-noi.jsp): trang tổng hợp nhiều đề/đáp án theo trường và bộ sách, không phải một ngân hàng đề duy nhất khớp toàn bộ ma trận trong repository.
- [Loigiaihay — đề kiểm tra Ngữ văn 10](https://loigiaihay.com/v2/de-thi-lop-10-s-de-thi-de-kiem-tra-ngu-van-10-c299.html) và [Loigiaihay — đề kiểm tra Toán 10 Kết nối tri thức](https://loigiaihay.com/v2/de-thi-lop-10-s-de-thi-kiem-tra-toan-10-ket-noi-tri-thuc-c995.html): nguồn ôn tập theo môn/bộ sách; các ví dụ trên trang có thể thuộc năm học khác. Nội dung trên web không được chép nguyên văn vào video.
- [OpenDesign](https://github.com/nexu-io/open-design) giới thiệu HyperFrames là hướng tạo đồ họa/video HTML→MP4. Workflow dùng trực tiếp CLI của [HyperFrames](https://github.com/heygen-com/hyperframes) để dựng HTML/GSAP thành MP4; OpenDesign không phải một action GitHub hay thư viện TypeScript render MP4 độc lập.

Đối chiếu nguồn và ma trận: 21-12-2026. Nội dung ví dụ trong `scripts/build-video.ts` do dự án biên soạn để ôn kỹ năng; hãy đối chiếu hướng dẫn của trường/giáo viên trước kỳ thi.

## Tạo và kiểm tra nguồn video

Yêu cầu Node.js 22.22+; riêng bước render cần FFmpeg, FFprobe và tải HyperFrames/Chromium.

```bash
npm run test:video   # xác nhận video >90 phút và đủ 24 thẻ học
npm run build:video  # sinh build-source/index.html, nhạc wav, course-plan.json
```

Thư mục `build-source/` là nguồn video được sinh tự động và không nên commit. Workflow Actions scaffold một project HyperFrames, chép các tệp sinh ra rồi chạy render.

## Render và phát hành qua GitHub Actions

1. Mở **Actions → Render Grade 10 revision course → Run workflow** trên branch cần dùng.
2. Chọn `confirm_release: true`. Mặc định workflow không bắt đầu render nếu ô này chưa được xác nhận.
3. Workflow cài FFmpeg, xác nhận thời lượng/nội dung, dựng MP4 và xác minh duration > 5,400 giây.
4. Tệp MP4 duy nhất được tạo/cập nhật tại release tag `grade10-end-hki-2026-2027-video`. Chạy lại sẽ thay asset MP4 trong release đó, không tạo thêm release theo từng lần chạy.

Thời gian render video 93 phút có thể lâu; Actions có giới hạn job 6 giờ. GitHub Release cũng áp giới hạn dung lượng từng asset. Nếu render vượt hạn mức, giảm `--quality`/độ phân giải trong workflow hoặc chạy trên runner tự quản lý có đủ dung lượng và thời gian.

## Giới hạn chất lượng và nội dung

- Không tuyên bố đây là video “lớn nhất/tốt nhất”, không sao chép phong cách/nhạc của một kênh cụ thể; phần nhạc ambient là âm thanh tổng hợp đơn giản, không phải nhạc được cấp phép từ YouTube.
- Chuyển động có timeline liên tục và hiệu ứng lặp; việc dựng thực tế nên được preview/kiểm tra trước khi chia sẻ.
- Video chưa có giọng đọc, chưa thay thế giáo viên hoặc đề cương chính thức. Câu hỏi, đáp án trong thẻ là bài tập minh họa — không phải “tất cả đề thi” của VietJack/Loigiaihay.
- Workflow chỉ phát hành video khi được khởi chạy thủ công. Nó không tự tạo PR, không tự merge PR và không tự merge những PR khác trong repository.
