# Pipeline ôn tập HK1 lớp 10 (bản thử nghiệm)

Pipeline TypeScript dựng video MP4 cho bốn môn Ngữ văn, Toán, Vật lí và Tiếng Anh theo bốn ma trận trong kho. Nội dung là **ví dụ tự biên soạn**, không phải đề thi chính thức hay tập hợp đầy đủ câu hỏi trên VietJack và Loigiaihay. Các ma trận quy định phạm vi và cấu trúc, không chứa toàn bộ câu hỏi của đề thi thực tế. Đã khảo sát danh mục và một số trang đề; chưa nghiên cứu đầy đủ từng đề (xem `NGUON.md`). Không thể bảo đảm điểm 10 hoặc khẳng định video này là dài nhất, hay nhất.

`npm run check` ước lượng khoảng 106,9 phút cho nội dung hiện có, không phải thời lượng MP4 đã xác thực. Pipeline full có thể lặp lại một số nội dung để đạt mục tiêu 95 phút. Workflow kiểm tra thời lượng MP4 thực tế phải lớn hơn 90 phút trước khi tải lên. Full yêu cầu tạo thành công toàn bộ giọng đọc bằng edge-tts, và sẽ thất bại nếu dịch vụ không truy cập được; phụ đề là thời gian ước lượng, không phải căn chỉnh theo từng từ.

Slide dùng Pillow; ffmpeg thêm zoom, chuyển cảnh, thanh tiến trình và nhạc nền tổng hợp. Đây không phải phân tích hoặc tái tạo 10 kênh YouTube hàng đầu. Dự án lấy cảm hứng chung từ open-design, không tích hợp thư viện của dự án đó.

## Chạy

Trong thư mục này, cần Node.js 20+, Python 3, ffmpeg, Pillow và edge-tts:

```sh
npm ci
pip install Pillow edge-tts
npm run build
npm run check
FORCE_SILENT=1 npm run build:preview  # 4 đoạn đầu, khoảng 9 phút 24 giây; nhạc + phụ đề, không lời
npm run build:video                    # render đầy đủ, rất tốn thời gian
```

GitHub Actions build preview trên nhánh và full khi thay đổi pipeline vào `main` hoặc chạy thủ công. File preview nội bộ vẫn mang tên `preview-3phut.mp4`, nhưng nó gồm bốn đoạn và dài khoảng 9 phút, không phải 3 phút. Artifacts và các video hoàn tất được tải lên [Release chung](https://github.com/johnlikescarrot/video/releases/tag/v1.0.0-mega-lop10-hki-2026-2027) khi workflow thành công. Kết quả thực tế tùy môi trường render và dịch vụ giọng đọc.

Các tài liệu nguồn: `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`, `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx`, `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf`, `_K10_MA TRẬN CK1.docx`. Nguồn tham khảo: https://vietjack.com/ và https://loigiaihay.com/ .
