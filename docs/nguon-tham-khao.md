# Nguồn tham khảo đã nghiên cứu

Ngày khảo sát: 21/12/2026. Mục đích: đối chiếu cấu trúc đề cuối HKI lớp 10 2026–2027 và phong cách
trình bày video giáo dục. Câu hỏi trong video được **biên soạn mới theo ma trận**, không sao chép
nguyên văn đề/lời giải có bản quyền.

## 1. Bốn ma trận trong kho (nguồn chính cho phạm vi nội dung)

| Tệp | Môn | Cấu trúc theo ma trận |
|---|---|---|
| `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` | Ngữ văn | Tự luận 100%, 90 phút. Đọc hiểu thơ trữ tình hiện đại 6,0 điểm (Biết 3,0 / Hiểu 2,0 / Vận dụng 1,0). Viết thuyết phục người khác từ bỏ một thói quen hay quan niệm 4,0 điểm. Tỉ lệ chung 40% Biết – 30% Hiểu – 30% Vận dụng. |
| `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx` | Toán 10 KNTT | Trắc nghiệm nhiều lựa chọn + đúng–sai + trả lời ngắn, 90 phút. Chương: mệnh đề/tập hợp; bất phương trình và hệ bất phương trình bậc nhất hai ẩn; giá trị lượng giác và hệ thức lượng trong tam giác; vectơ (phép toán, toạ độ, tích vô hướng); số gần đúng/sai số và các số đặc trưng mẫu số liệu. |
| `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf` | Vật lí 10 | 70% trắc nghiệm + 30% tự luận, 50 phút. Động học (độ dịch chuyển, tốc độ/vận tốc, đồ thị d–t, gia tốc, chuyển động thẳng biến đổi đều, rơi tự do, chuyển động ném) và động lực học (tổng hợp/phân tích lực, ba định luật Newton, trọng lực/lực căng, ma sát, lực cản/lực nâng). |
| `_K10_MA TRẬN CK1.docx` | Tiếng Anh 10 | Nghe hiểu (đúng/sai + chọn đáp án), kiến thức ngôn ngữ (từ vựng, ngữ pháp), đọc hiểu (điền từ + trả lời câu hỏi), viết (sắp xếp, viết đoạn 150–180 từ), nói. Chủ đề: Family life, Humans and Environment, Music, For a better community, Inventions. Ngữ pháp: tenses, passive voice, compound sentences, to-infinitive/gerund. |

Chi tiết phân tích: `docs/phan-tich-ma-tran.md`, `docs/nghien-cuu-ban-dau.md` (từ PR #1 và #2 đã hợp nhất).

## 2. VietJack (đối chiếu cấu trúc dạng đề)

- Toán 10 cuối HKI: [vietjack.com/de-kiem-tra-lop-10/de-thi-toan-lop-10-hoc-ki-1.jsp](https://vietjack.com/de-kiem-tra-lop-10/de-thi-toan-lop-10-hoc-ki-1.jsp)
  — cấu trúc gồm phần trắc nghiệm nhiều phương án lựa chọn, đúng–sai và trả lời ngắn, phủ các chủ đề
  mệnh đề/tập hợp, bất phương trình, hệ thức lượng, vectơ, số gần đúng — khớp với ma trận Toán trong kho.
- Ngữ văn 10 cuối HKI: [vietjack.com/de-kiem-tra-lop-10/de-thi-ngu-van-lop-10-hoc-ki-1.jsp](https://vietjack.com/de-kiem-tra-lop-10/de-thi-ngu-van-lop-10-hoc-ki-1.jsp)
  — gồm phần đọc hiểu và tạo lập văn bản; ma trận Văn trong kho thu hẹp vào thơ trữ tình hiện đại + bài viết thuyết phục.
- Vật lí 10: [vietjack.com/de-kiem-tra-lop-10/de-kiem-tra-vat-li-10.jsp](https://vietjack.com/de-kiem-tra-lop-10/de-kiem-tra-vat-li-10.jsp)
  — hệ thống đề theo chương Động học/Động lực học có đáp án, đối chiếu được phạm vi chủ đề.

## 3. Lời Giải Hay (đối chiếu tài liệu học tập lớp 10)

- Danh mục lớp 10 theo bộ sách/môn: [loigiaihay.com/lop-10.html](https://loigiaihay.com/lop-10.html)
  — có mục đề kiểm tra học kì theo môn Toán, Vật lí, Ngữ văn, Tiếng Anh (Kết nối tri thức), dùng để
  đối chiếu tên chủ đề và dạng bài.

**Nguyên tắc bản quyền áp dụng:** chỉ dùng các trang trên để xác nhận cấu trúc dạng đề và phạm vi chủ đề.
Toàn bộ câu hỏi, đoạn văn/thơ luyện tập và lời giải trong video là nội dung tự biên; nhạc nền tự sinh
bằng code, không lấy nhạc/hình ảnh của bên thứ ba.

## 4. OpenDesign (nền tảng thiết kế tham khảo)

- Repo: [github.com/nexu-io/open-design](https://github.com/nexu-io/open-design) — workspace thiết kế dạng
  agent, có sẵn các template HyperFrames để tạo motion graphics và xuất MP4, cùng hệ thống "design system"
  (thư mục chứa `DESIGN.md`/`tokens.css`) quy định màu, chữ và thành phần cho từng sản phẩm.
- Cách áp dụng trong dự án này: dùng **design tokens theo môn** (mỗi môn một màu nhận diện, nền tối —
  `src/model.ts` + `src/design.ts`) và pipeline render TypeScript riêng (resvg + ffmpeg) đã được
  kiểm chứng chạy thật bằng `npm run render:sample` trong sandbox và sẽ chạy lại trên GitHub Actions.

## 5. Phong cách các kênh giáo dục lớn trên YouTube (chỉ tham khảo phong cách)

Tham khảo các danh mục xếp hạng kênh giáo dục (ví dụ [ChannelHunt – Best Educational YouTube Channels 2026](https://channel-hunt.com/blog/best-education-youtube-channels-2026),
[vidIQ – Top Education channels](https://vidiq.com/youtube-stats/top/category/education/)) để ghi nhận các đặc điểm trình bày nổi bật:

- **Hoạt hình phẳng, màu chủ đạo theo chủ đề** (Kurzgesagt, TED-Ed): áp dụng bằng màu nhận diện theo môn + nền tối thống nhất.
- **Trực quan hoá từng bước tính toán** (3Blue1Brown): áp dụng bằng slide lời giải tách từng bước, mỗi bước một slide với fade/zoom liên tục.
- **Cấu trúc như một khoá học** (CrashCourse): áp dụng bằng bản đồ ma trận ở phần Mở đầu và thứ tự môn → chương → câu hỏi.
- **Mở đầu bằng câu hỏi, dừng để người xem tự trả lời** (Veritasium): áp dụng bằng slide CÂU HỎI tách riêng với khoảng dừng làm bài trước khi hiện lời giải.

Dự án không sử dụng hình ảnh, đoạn phim, giọng đọc hay nhạc của các kênh trên.
