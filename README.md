# Video ôn tập cuối học kì I · Lớp 10

Bộ dựng video TypeScript tạo MP4 ôn tập dài **104 phút**, khung hình 1280×720, H.264/AAC, có chuyển động đồ họa ở từng giây và nhạc nền synth nguyên bản do FFmpeg tổng hợp. Video được dựng theo 4 ma trận có trong repository, vì vậy đây là **một video ôn tập liên môn**, không phải một đề thi duy nhất.

> **Giới hạn quan trọng:** Đây không phải bộ sưu tập “tất cả câu hỏi” từ VietJack/Loigiaihay hay đề thi chính thức. Các ví dụ và câu luyện trong video được tự biên soạn để minh họa ma trận; không chép lại nội dung của các trang đó. Tôi không thể truy cập hai website này trong môi trường hiện tại (chỉ cho phép kết nối mạng tới một số host khác), và các tài liệu được cung cấp là ma trận/đặc tả, không phải tập câu hỏi kèm đáp án. Vì vậy không thể xác nhận câu hỏi của hai trang, độ bao phủ toàn bộ đề thật, hoặc hứa rằng 100% người xem đạt 10 điểm. Video là tài liệu ôn tập, không thay thế đề cương/hướng dẫn chấm của giáo viên.

## Phạm vi đã đối chiếu từ các tài liệu trong repository

- `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`: đọc hiểu thơ trữ tình hiện đại (nhận biết–hiểu–vận dụng) và bài văn thuyết phục người khác từ bỏ một thói quen/quan niệm; ma trận nêu 90 phút, tự luận, tỉ trọng 60% đọc hiểu và 40% viết.
- `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx`: mệnh đề, tập hợp, bất phương trình hai ẩn, thống kê/sai số, lượng giác và tam giác, vectơ; tài liệu ghi môn Toán 10 KNTT, 90 phút.
- `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf`: **Vật lí 10** (không phải Ngữ văn), động học và động lực học; ma trận ghi 50 phút, 70% trắc nghiệm và 30% tự luận.
- `_K10_MA TRẬN CK1.docx`: **Tiếng Anh 10**, nghe, từ vựng/ngữ pháp, đọc, viết và nói; có các chủ đề đời sống gia đình, môi trường, âm nhạc, cộng đồng và phát minh.

Các tài liệu mô tả những môn và cấu trúc khác nhau. Renderer gộp cả bốn thành một video liên môn; không suy diễn rằng chúng là cùng một đề thi. Nội dung được dựng trong `src/course.ts`, gồm 29 chủ điểm với bốn thẻ học tập mỗi chủ điểm (ý cốt lõi, tình huống, lời giải/tự kiểm tra, lỗi thường gặp). Ví dụ Toán, Vật lí, Ngữ văn và Tiếng Anh là ví dụ luyện tập do dự án biên soạn.

## Tạo video trên máy có FFmpeg

Yêu cầu Node.js 22+, FFmpeg/ffprobe và phông Noto Sans (hoặc DejaVu Sans có tiếng Việt).

```bash
npm ci
npm run check
npm test
npm run render -- --plan                 # xem thời lượng / số khung hình
npm run render                           # mặc định 104 phút
npm run render -- --minutes 120 --output output/on-tap.mp4
```

Thời lượng cho phép: 91–240 phút. Mỗi giây được tạo một khung đồ họa riêng; FFmpeg mã hóa thành 30 fps. Vì vậy render đầy đủ cần thời gian, dung lượng đĩa tạm và công suất CPU đáng kể. Thư mục khung hình tạm được dọn sau khi kết thúc; MP4 nằm trong `output/` (đã được gitignore). Renderer hiện tạo nhạc nền synth không lời; **không có thuyết minh/TTS**.

## GitHub Actions và bản phát hành

Vào **Actions → Render Grade 10 review video → Run workflow**, chọn thời lượng (mặc định 104 phút, tối thiểu 91). Khi render thành công, workflow tạo hoặc cập nhật một GitHub Release có tag cố định `study-video-latest`, chỉ giữ một asset MP4 tên `grade-10-semester-1-review.mp4` (ghi đè asset đó khi chạy lại). MP4 không được commit vào Git vì kích thước lớn. Workflow chỉ chạy khi được kích hoạt thủ công; nó không tự tạo PR, không tự hợp nhất PR và không thay đổi các PR khác trong repository.

## OpenDesign

[OpenDesign](https://github.com/nexu-io/open-design) là workspace thiết kế; README của dự án giới thiệu HyperFrames như một luồng tạo motion graphics và xuất MP4 trong Studio. Repo này lưu nội dung, phong cách đồ họa và renderer TypeScript có thể kiểm tra/lặp lại trong GitHub Actions. **Action không gọi dịch vụ OpenDesign hoặc HyperFrames trực tiếp**: upstream không cung cấp giao diện CI công khai được xác nhận trong mã này. Không cần tài khoản/khóa OpenDesign để chạy workflow. Điều này tránh giả vờ rằng một render của Actions đã được tạo bên trong OpenDesign.

## Bản quyền, âm thanh và giới hạn kết quả

Không dùng hình, nhạc, câu hỏi hay lời giải lấy từ các kênh YouTube/VietJack/Loigiaihay. Nhạc nền là các sóng âm synth được tạo tại chỗ, không phải nhạc thương mại hay nhạc của một kênh cụ thể. Hiệu ứng mỗi giây là chuyển động đồ họa nhẹ (quỹ đạo, nhịp sáng, bộ đếm và tiến độ), không phải hoạt hình nhân vật dày đặc. Không thể xác minh xếp hạng “hay nhất/nhiều nhất/lớn nhất từ trước đến nay” hoặc đảm bảo kết quả học tập tuyệt đối; thời lượng và định dạng MP4 là các điều kiện kỹ thuật mà pipeline kiểm soát được.
