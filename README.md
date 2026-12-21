# Ôn tập cuối kì I lớp 10 — video MP4

Một bộ dựng video học tập 720p bằng **TypeScript + FFmpeg**, với chuyển động nền/đường tiến độ chạy liên tục, từng thẻ xuất hiện có hiệu ứng, ví dụ và lời giải tự biên soạn, cùng nền âm thanh tổng hợp nguyên bản (không lấy nhạc từ YouTube). Video đầy đủ mặc định dài hơn 90 phút. GitHub Actions có thể dựng MP4 và cập nhật **một release ổn định duy nhất**.

## Nội dung và giới hạn nguồn

Trong workspace có bốn tài liệu ma trận/đặc tả: ma trận Toán 10 (DOCX và PDF), Ngữ văn 10 (DOCX), và tài liệu tiếng Anh lớp 10 `_K10_MA TRẬN CK1.docx`. Bộ thẻ hiện tại là tài liệu ôn tập **Toán, Ngữ văn, Vật lý và tiếng Anh**, bám theo các chủ đề/kĩ năng nhận diện được trong các ma trận: mệnh đề, bất phương trình, lượng giác, vectơ, thống kê; đọc hiểu thơ và bài văn thuyết phục; cơ học (động học, lực, định luật Newton); nghe, từ vựng, ngữ pháp, đọc, viết và nói.

Ma trận mô tả cấu trúc/năng lực cần đánh giá; **không chứa đề thi cuối kì hoàn chỉnh**. Nội dung VietJack/Loigiaihay cũng không được lưu trong repository, và không có cơ sở để khẳng định đã thu thập “tất cả câu hỏi” của một kì thi chưa được các trang xác nhận. Vì vậy video dùng **câu hỏi luyện tập và lời giải mới, nguyên bản**, không sao chép ngân hàng câu hỏi của các trang, không giả danh đề chính thức và không thể bảo đảm mọi người xem đạt điểm 10. Các trang tham khảo để đối chiếu chương trình: [VietJack](https://vietjack.com/) và [Loigiaihay](https://loigiaihay.com/).

## Dựng video

Yêu cầu: Node.js 22+, FFmpeg có `drawtext`/libx264, và phông Noto Sans. Ubuntu Actions cài FFmpeg cùng phông tiếng Việt tự động.

```bash
npm ci
npm run build
npm run preview                         # bản kiểm tra ngắn: artifacts/preview.mp4
npm run render -- --out dist/review.mp4 # bản đầy đủ: 93 thẻ × 84 giây = 130 phút 12 giây
```

Có thể đổi nhịp hiển thị nhưng bản xuất đầy đủ bị chặn nếu ngắn hơn 90 phút:

```bash
npm run render -- --seconds-per-slide 90 --out dist/review.mp4
```

Các thẻ lần lượt dành thời gian cho ý chính, tự giải câu hỏi rồi xem lời giải. Có thể nhấn dừng để làm bài; đây là video đồ họa/chữ, không có giọng đọc. Nhạc nền là một lớp hợp âm tổng hợp nhẹ do FFmpeg tạo tại chỗ, không phải nhạc thương mại hay bản nhạc được cấp phép từ bên thứ ba.

## GitHub Actions và OpenDesign

- Chạy thủ công workflow **Render semester review video** trong tab Actions. Khi workflow chạy xong, MP4 được tải lên release cố định `grade10-semester-review-latest`; lần chạy tiếp theo thay thế asset cùng tên thay vì tạo thêm release/video.
- Bản dựng dài tốn thời gian và tài nguyên: workflow dành tối đa 6 giờ; cần giữ dung lượng MP4 trong giới hạn upload của GitHub Releases. Workflow không chạy tự động cho mọi commit trong nhánh, tránh vô tình tạo nhiều bản render lớn.
- [`design/creative-brief.md`](design/creative-brief.md) là brief để đưa vào [OpenDesign](https://github.com/nexu-io/open-design) nếu muốn cộng tác/duyệt hướng thiết kế. OpenDesign là workspace thiết kế cộng tác; renderer ở đây là TypeScript + FFmpeg chạy trong Actions, không giả định OpenDesign có API render video headless.

## Bảo đảm chất lượng

Nguồn nội dung có thể cập nhật theo ma trận/đề thi thực tế sau này. Hãy kiểm tra đáp án, thể thức do trường công bố và độ dài MP4 trước khi dùng làm tài liệu chính thức. Thời lượng không đồng nghĩa với độ bao phủ tuyệt đối, và nội dung ôn tập không thay thế việc học/chấm theo hướng dẫn của giáo viên.
