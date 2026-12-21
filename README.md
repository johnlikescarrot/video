# Lớp 10 · Ôn tập cuối học kì I

Dự án TypeScript dùng **Remotion** để dựng một video ôn tập 96 phút, 1280×720, 12 fps, có chuyển động liên tục, câu hỏi luyện tập tự biên soạn và nhạc nền tổng hợp nguyên bản. GitHub Actions có thể dựng **một MP4 gộp** rồi tạo/cập nhật một GitHub Release để đính kèm tệp.

## Phạm vi nội dung và độ tin cậy

Bốn nguồn ma trận có trong kho đã được đọc và dùng làm khung chủ đề:

- `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`: Ngữ văn 10; đọc hiểu thơ trữ tình hiện đại và bài nghị luận thuyết phục; bài kiểm tra 90 phút.
- `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx`: Toán 10; mệnh đề/tập hợp, bất phương trình, tam giác, vectơ và thống kê.
- `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf`: Vật lí 10; động học và động lực học; thời lượng bài kiểm tra ghi trong ma trận là 50 phút.
- `_K10_MA TRẬN CK1.docx`: Tiếng Anh 10; nghe, từ vựng-ngữ pháp, đọc, viết và nói.

**Các tệp trên là ma trận/đặc tả, không phải đề thi hoàn chỉnh và không chứa toàn bộ câu hỏi đề thi.** Các câu hỏi trong video là ví dụ ôn tập mới, được viết theo chủ đề/năng lực của ma trận; chúng **không phải** câu hỏi chính thức của VietJack hay Loigiaihay. Trong môi trường này không thể truy cập hai website đó để kiểm chứng hoặc trích xuất câu hỏi. Vì vậy video hiện tại không thể được mô tả trung thực là “đầy đủ mọi câu hỏi” từ hai website. Muốn thêm đề cụ thể, hãy cung cấp đề bạn được phép sử dụng và ghi nguồn/giấy phép; không chép hàng loạt nội dung có bản quyền.

Không có cách bảo đảm 100% người xem đạt điểm 10 hoặc khẳng định đây là video dài/đẹp/hoạt hình/âm nhạc “nhất từ trước đến nay”. Video là công cụ ôn tập, không phải cam kết kết quả thi. Video có nhạc tổng hợp nguyên bản nhẹ; không có lời thuyết minh/TTS trong phiên bản này.

## Dựng cục bộ

Yêu cầu Node.js 22 trở lên.

```bash
npm ci
npm run validate
npm run typecheck
npm run score
npm run studio
```

Để dựng toàn bộ video (thời gian dựng dài, cần đủ dung lượng đĩa và RAM):

```bash
npm run render
```

Tệp kết quả: `out/grade-10-final-review.mp4`. `src/content.ts` là nguồn nội dung chính. Mỗi thẻ có bốn nhịp 24 giây: khởi động, tự thử, lời giải, ghi nhớ. Chuyển động được tính theo từng khung hình; thời lượng hiện tại là 60 thẻ × 96 giây = 96 phút.

## GitHub Actions và Release

Mở **Actions → Render study video and attach to one GitHub release → Run workflow**, nhập tag release. Workflow chỉ chạy thủ công, kiểm tra nội dung/TypeScript, dựng MP4 và:

- đính kèm/thay thế MP4 vào release có tag đó; hoặc
- tạo release nếu tag chưa tồn tại.

Dùng cùng một tag để giữ tất cả đầu ra trong một release. Tác vụ yêu cầu quyền `contents: write`; thời gian render phụ thuộc runner và có thể hết giới hạn thời gian/kích thước tải lên của GitHub. Không nên đưa tệp video lớn vào Git.

## OpenDesign

[OpenDesign](https://github.com/nexu-io/open-design) là không gian làm việc cộng tác/thiết kế mở rộng được, không phải thư viện dựng video TypeScript hay API render GitHub Actions. Pipeline thực tế ở đây là Remotion + TypeScript trên GitHub Actions; giao diện đồ họa có thể được thiết kế/phê duyệt trong OpenDesign riêng, nhưng workflow không giả vờ gọi một API OpenDesign không được tài liệu hóa.
