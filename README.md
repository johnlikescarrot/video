# Video luyện tập Ngữ văn 10 · HKI 2026–2027

Một video trình chiếu đề luyện tập bằng tiếng Việt, dựng bằng Python/Pillow + FFmpeg và xuất bản dưới dạng GitHub Actions artifact. MP4 cuối dài **100 phút**: 2 phút mở đầu, đúng 90 phút làm bài theo khung thời gian gợi ý, và 8 phút tự rà soát sau giờ làm bài. Khung hình 1280×720, 15 fps, có bộ đếm ngược và thanh tiến độ cho từng phần; nội dung đề hiện trên các thẻ chữ tương phản cao, tối ưu cho trình chiếu.

## Lưu ý về nguồn đề

Tài liệu DOCX trong kho là **ma trận và bản đặc tả**, không chứa đề chính thức, bài thơ ngữ liệu hay nguyên văn các câu hỏi. Vì vậy video này biên soạn một **đề luyện tập mới** bám số lượng câu, mức độ nhận thức, điểm số và kiểu bài viết trong ma trận; không khẳng định là đề thi chính thức hoặc tái tạo những câu hỏi không có trong tài liệu nguồn. Bài thơ cũng là ngữ liệu nguyên tác biên soạn cho bản luyện tập.

## Cấu trúc đề và thời lượng

- Đọc hiểu: 10 câu / 6 điểm — 6 câu nhận biết (3 điểm), 3 câu thông hiểu (2 điểm: 0,5 + 0,5 + 1), 1 câu vận dụng (1 điểm).
- Viết: 1 bài nghị luận thuyết phục từ bỏ thói quen trì hoãn / 4 điểm, tích hợp ba mức độ.
- Thời gian làm bài: 8 phút đọc ngữ liệu + 43 phút cho phần đọc hiểu + 47 phút viết = 90 phút. Cộng phần mở đầu và tự rà soát: 100 phút tổng cộng.

## Tạo video

- **Actions → Render Vietnamese literature exam video → Run workflow** để kết xuất MP4 đầy đủ. Có thể chọn `preview=true` để tạo bản kiểm tra ngắn.
- Kết quả nằm ở artifact `ngu-van-10-hki-2026-2027-video` (hoặc `ngu-van-10-preview`) trong lần chạy Actions; tải artifact về để xem MP4.
- Chạy cục bộ: cần Python 3.12+, Pillow, FFmpeg và font Noto Sans; sau đó `python -m unittest discover -s tests -v` rồi `python scripts/render_exam.py`.

Bộ dựng tạo các phân đoạn độc lập rồi ghép không mã hóa lại, để giữ thời lượng chính xác và tránh giữ toàn bộ video 100 phút trong RAM. Thời lượng theo đồng hồ trình phát là xấp xỉ 100 phút.
