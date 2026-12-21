# Video mega ôn tập cuối HKI lớp 10 (2026–2027) — trên 90 phút

Bản phát hành **duy nhất** chứa toàn bộ video của dự án.

## Tệp trong bản phát hành này

- **`final.mp4`** — video đầy đủ dài trên 90 phút (kịch bản ≈ 92,7 phút / 5.560 giây, 342 slide), 720p.
  Gồm lần lượt: Mở đầu → Ngữ văn → Toán → Vật lí → Tiếng Anh.
- **`Intro.mp4`, `Van.mp4`, `Toan.mp4`, `Ly.mp4`, `Anh.mp4`** — từng phần riêng để học theo môn.
- **`transcript.srt`** — phụ đề theo từng slide (câu hỏi, lời giải, đáp án) để xem không tiếng vẫn học được.
- **`manifest.json`** — danh mục slide/thời lượng; **`final-info.json`** — thời lượng đo bằng ffprobe + SHA-256 của `final.mp4`.
- **`music-loop.wav`** — vòng lặp nhạc nền tự sinh bằng TypeScript (miễn phí bản quyền), dùng khi muốn tự dựng lại.

## Cách học

Mỗi câu có slide **CÂU HỎI** riêng: hãy dừng video, làm bài ra giấy trước khi xem các slide
**LỜI GIẢI TỪNG BƯỚC** và banner đáp án ở cuối câu.

## Nội dung theo ma trận cuối HKI lớp 10 năm học 2026–2027

- **Ngữ văn:** đọc hiểu thơ trữ tình hiện đại + viết thuyết phục người khác từ bỏ một thói quen hay quan niệm.
- **Toán (Kết nối tri thức):** mệnh đề/tập hợp, bất phương trình bậc nhất hai ẩn, hệ thức lượng trong tam giác,
  vectơ và toạ độ, số gần đúng và thống kê (dạng nhiều lựa chọn / đúng–sai / trả lời ngắn).
- **Vật lí:** động học và động lực học (định luật Newton, rơi tự do, chuyển động ném, ma sát...).
- **Tiếng Anh:** từ vựng 5 chủ đề đã học, ngữ pháp (tenses, passive voice, compound sentences,
  to-infinitive/gerund), đọc hiểu, sắp xếp hội thoại, viết đoạn và khung nói.

## Nguồn biên soạn

Câu hỏi được biên soạn **mới bám sát bốn ma trận** trong kho (xem `docs/phan-tich-ma-tran.md` và
`docs/nguon-tham-khao.md`), có đối chiếu cấu trúc dạng đề tại VietJack và Lời Giải Hay. Nhạc nền do
TypeScript tự sinh (`src/music.ts`). Video do GitHub Actions render từ mã nguồn TypeScript trong kho
(slide SVG → resvg → ffmpeg), không dùng tài sản có bản quyền của bên thứ ba.

> Đề kiểm tra chính thức do trường tổ chức theo ma trận; video là tài liệu luyện tập kèm đáp án,
> không phải đề thi thật và không đảm bảo điểm số tuyệt đối — hãy luyện tập chủ động trong video.
