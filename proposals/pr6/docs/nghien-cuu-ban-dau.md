# Nghiên cứu ban đầu: ôn tập cuối HKI lớp 10 (2026–2027)

Trạng thái: **chưa hoàn thành video**. Ngày khảo sát: 21/12/2026. Đây là bản xác định phạm vi, không phải ngân hàng đề đầy đủ hoặc khẳng định đề thi thực tế.

## Đối chiếu các tài liệu trong kho

| Tệp | Môn / cấu trúc | Phạm vi cần xây dựng |
| --- | --- | --- |
| `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` | Ngữ văn, 90 phút, tự luận; đọc hiểu 6 điểm, viết 4 điểm | Thơ trữ tình hiện đại: hình ảnh, vần, nhịp, tu từ, chủ thể và cảm xúc; phân tích, liên hệ. Bài văn thuyết phục từ bỏ một thói quen hoặc quan niệm. |
| `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx` | Toán 10 Kết nối tri thức, 90 phút; nhiều lựa chọn, đúng/sai, trả lời ngắn | Mệnh đề, tập hợp; bất phương trình bậc nhất hai ẩn; lượng giác và hệ thức lượng trong tam giác; vectơ, tọa độ, tích vô hướng; số gần đúng và thống kê. |
| `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf` | Vật lí, 50 phút; 70% trắc nghiệm và 30% tự luận theo tài liệu | Động học: dịch chuyển, tốc độ, đồ thị, gia tốc, rơi tự do, chuyển động ném; động lực học: lực, ba định luật Newton, trọng lực, lực căng, ma sát, lực cản và lực nâng. |
| `_K10_MA TRẬN CK1.docx` | Ma trận ngôn ngữ có nội dung tiếng Anh; bảng không ghi tên môn trong phần đầu, cần giáo viên xác nhận | Nghe đúng/sai và chọn đáp án; từ vựng, ngữ pháp; đọc điền từ và đọc hiểu; sắp xếp, viết, nói. Các chủ đề gồm Family life, Humans and Environment, Music, For a better community, Inventions. |

Các ma trận mô tả cấu trúc và năng lực, không cung cấp toàn bộ câu hỏi của kỳ thi. Tệp tiếng Anh có một số số liệu tổng hợp không nhất quán với các dòng chi tiết; không tự suy diễn cơ cấu điểm chính thức, cần người phụ trách xác nhận. Công thức trong tệp Toán có đối tượng Word có thể không trích xuất đầy đủ dưới dạng văn bản; khi biên soạn cần đối chiếu trực tiếp bản gốc.

## Khảo sát nguồn công khai

- [VietJack – danh mục đề lớp 10](https://vietjack.com/de-kiem-tra-lop-10/index.jsp) liên kết tới các bộ đề theo môn và một số đề ghi năm học 2026–2027. Chỉ mới khảo sát trang danh mục, chưa kiểm kê từng đề hay xác minh tính đầy đủ của tất cả câu hỏi.
- [Loigiaihay – danh mục lớp 10](https://loigiaihay.com/lop-10.html) liệt kê tài liệu học và đề theo môn, bộ sách. Chỉ mới khảo sát trang danh mục, chưa kiểm kê từng đề.
- [OpenDesign](https://github.com/nexu-io/open-design) mô tả HyperFrames là một chế độ làm motion graphics và xuất MP4. Chưa xác thực quy trình tự động hóa headless, phụ thuộc, giới hạn thời gian hay cách tích hợp trực tiếp vào GitHub Actions. Không nên tuyên bố đã tích hợp chỉ vì sử dụng TypeScript hoặc FFmpeg.

Không sao chép hàng loạt nội dung đề và lời giải của bên thứ ba khi chưa xác định quyền sử dụng. Có thể biên soạn bài tập gốc tương ứng ma trận và dẫn nguồn tham khảo. Cần phân biệt đề luyện được công bố với đề chính thức của trường.

## Các bước còn thiếu để có sản phẩm

1. Xác nhận `_K10_MA TRẬN CK1.docx` là tiếng Anh, xử lý các điểm chưa nhất quán trong ma trận và xác nhận phạm vi xuất bản.
2. Lập bảng truy vết từng yêu cầu → câu hỏi gốc → đáp án và lời giải → cảnh video; giáo viên kiểm tra độc lập từng môn. Kiểm kê nguồn cụ thể và quyền sử dụng trước khi tái bản.
3. Viết kịch bản, lời dẫn và nội dung thực chất cho từng video dài hơn 90 phút; không kéo dài giả bằng cảnh lặp. Tạo phụ đề, âm thanh nghe rõ và nhạc có quyền sử dụng phù hợp; tránh bắt chước trực tiếp tài sản riêng của các kênh.
4. Xác minh cách chạy OpenDesign/HyperFrames trong môi trường CI trước khi thiết kế pipeline TypeScript; thử một đoạn ngắn, kiểm tra font tiếng Việt, âm thanh, frame và đồng bộ. Đo giới hạn runner, thời gian render và dung lượng; cân nhắc render theo chương rồi ghép không lỗi, kiểm tra thời lượng và nội dung.
5. Chỉ sau khi sản phẩm và pipeline được kiểm chứng, xuất MP4 và đưa tất cả tệp hợp lệ vào cùng một GitHub Release; kiểm tra kích thước, quyền phát hành, retry và checksum. Không hợp nhất PR khác chỉ dựa trên kích thước MP4.

Không có cơ sở bảo đảm mọi học sinh đạt 10 điểm, hay chứng minh sản phẩm là dài nhất/tốt nhất thế giới. Hiện chưa có MP4, workflow, nội dung đầy đủ hoặc GitHub Release.
