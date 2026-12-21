# Video mega ôn tập cuối HKI lớp 10 (2026–2027) — trên 90 phút

Video **MP4 dài trên 90 phút** ôn tập cuối học kì I lớp 10 cho **cả bốn môn** trong repo:
Ngữ văn, Toán (Kết nối tri thức), Vật lí và Tiếng Anh — được biên soạn **theo đúng ma trận đề**
của bốn tệp gốc, rồi **render tự động bằng TypeScript trên GitHub Actions** và đưa lên
**một GitHub Release duy nhất**: tag [`on-tap-cuoi-hki-lop10-2026-2027`](https://github.com/johnlikescarrot/video/releases/tag/on-tap-cuoi-hki-lop10-2026-2027).

> Lưu ý trung thực: đề kiểm tra thật là do trường ra theo ma trận. Video này là **bài luyện tập tự biên có đáp án**
> bám sát ma trận đó — không có video nào đảm bảo "100% người xem được 10 điểm"; điểm cao đến từ việc
> **dừng video làm bài trước khi xem lời giải** (mỗi câu đều có khoảng dừng làm bài).

## Video có gì

| Phần | Nội dung chính | Thời lượng theo kịch bản |
|---|---|---:|
| Mở đầu | Bản đồ 4 ma trận, cách học, chiến thuật phòng thi, nhật ký lỗi sai | 5,8 phút |
| Ngữ văn | Thơ trữ tình hiện đại (thể thơ, hình ảnh, tu từ, chủ thể, thông điệp, vận dụng) + viết thuyết phục từ bỏ thói quen/quan niệm (dàn ý, mở bài mẫu, thân bài, kết bài, checklist) | 20,6 phút |
| Toán | Mệnh đề, tập hợp, bất phương trình/hệ bất phương trình, giá trị lượng giác, hệ thức lượng trong tam giác, vectơ toạ độ/tích vô hướng, số gần đúng, thống kê, tối ưu tuyến tính — theo dạng trắc nghiệm / đúng-sai / trả lời ngắn | 27,2 phút |
| Vật lí | Động học (dịch chuyển, tốc độ, đồ thị d–t, gia tốc, chuyển động thẳng biến đổi đều, rơi tự do, ném ngang/xiên) và động lực học (định luật Newton, trọng lực, ma sát, lực cản/nâng, phương pháp động lực học) | 20,7 phút |
| Tiếng Anh | Từ vựng 5 chủ đề (Family life, Humans and Environment, Music, For a better community, Inventions), ngữ pháp (tenses, passive, compound sentences, to-V/V-ing), đọc hiểu, sắp xếp hội thoại, viết đoạn và nói | 18,5 phút |
| **Tổng** | **78 mục luyện tập, 342 slide, có phụ đề SRT** | **≈ 92,7 phút (5.560 giây)** |

### Cách xem để hiệu quả

1. Mở đúng môn còn yếu nhất; mỗi **slide CÂU HỎI** hãy dừng video và làm ra giấy trước.
2. Xem tiếp các slide **LỜI GIẢI TỪNG BƯỚC**, đối chiếu đáp án ở slide cuối của từng câu.
3. Sau buổi học, làm lại các câu sai và ghi vào "nhật ký lỗi sai" (giới thiệu ở phần Mở đầu).

## Cách video được tạo ra (TypeScript + GitHub Actions)

```
mega-typescript/src/content-*.ts   Ngân hàng câu hỏi tự biên theo từng ma trận (có đáp án + lời giải)
src/build.ts       Sinh 342 slide, phụ đề transcript.srt, nhạc nền; kiểm tra tổng > 90 phút
src/design.ts      Thiết kế slide SVG (màu theo môn, banner đáp án, thanh tiến độ) bằng resvg
src/music.ts       Nhạc nền tự sinh bằng TypeScript (Am–F–C–G, 96 BPM) — không dùng nhạc có bản quyền
src/render.ts      Render từng slide bằng ffmpeg (zoompan liên tục, nhịp sáng mỗi giây, fade, nhạc nền)
.github/workflows/render-video.yml
                   Push lên main: render đoạn mẫu kiểm tra.
                   Chạy tay chọn mode=full (hoặc tag mega-video-v*): render 5 phần song song,
                   ghép thành 1 MP4 > 90 phút và tải lên Release duy nhất ở trên.
```

**Hiệu ứng hoạt hình được áp dụng trong lần render này:** chuyển động zoom/pan liên
tục theo từng frame (đổi chiều zoom luân phiên theo slide), một "nhịp sáng" nhẹ lặp
mỗi giây, chuyển cảnh fade ở đầu/cuối mỗi slide, và những slide lời giải bước nối tiếp
nhau — phong cách trình bày học tập trực quan lấy cảm hứng từ các kênh giáo dục lớn
(bố cục phẳng, màu theo chủ đề, reveal từng bước) mà **không sao chép** hình ảnh,
âm thanh hay nhạc của bất kỳ kênh nào.

Hướng dẫn chạy lại:

```bash
npm ci
npm run check          # kiểm tra nội dung + tổng thời lượng > 90 phút
npm run slides         # sinh slide PNG + transcript.srt + music-loop.wav
npm run render:sample  # render video mẫu ngắn bằng ffmpeg (cần ffmpeg trong PATH)
```

Render toàn bộ: vào tab **Actions → "Render video TypeScript (mega-typescript)" → Run workflow → mode = full**.
Khi hoàn tất, Release duy nhất chứa: `final.mp4` (video > 90 phút), 5 file từng phần,
`manifest.json`, `transcript.srt`, `music-loop.wav` và `final-info.json` (thời lượng + SHA-256).

## Nguồn đã nghiên cứu

- Bốn ma trận trong repo: Ngữ văn (tự luận, đọc hiểu thơ trữ tình hiện đại + viết thuyết phục),
  Toán KNTT (mệnh đề/tập hợp, bất phương trình, lượng giác/hệ thức lượng, vectơ, số gần đúng/thống kê),
  Vật lí (động học + động lực học), và ma trận tiếng Anh (nghe–từ vựng/ngữ pháp–đọc–viết–nói).
  Phân tích chi tiết: [docs/phan-tich-ma-tran.md](docs/phan-tich-ma-tran.md) và
  [docs/nghien-cuu-ban-dau.md](docs/nghien-cuu-ban-dau.md).
- VietJack và Lời Giải Hay (lớp 10): dùng để đối chiếu **cấu trúc dạng đề** cuối HKI (trắc nghiệm nhiều
  lựa chọn / đúng–sai / trả lời ngắn; đọc hiểu + viết) — xem danh sách liên kết trong
  [docs/nguon-tham-khao.md](docs/nguon-tham-khao.md). Câu hỏi trong video được **biên soạn mới**, không chép
  nguyên văn đề và lời giải của các trang này.
- [OpenDesign](https://github.com/nexu-io/open-design): workspace thiết kế có các template HyperFrames xuất MP4.
  Pipeline trong repo áp dụng tinh thần "design system/design tokens" của OpenDesign (màu theo môn, hệ thống
  slide nhất quán), còn bộ render TypeScript + resvg + ffmpeg được tự viết và đã kiểm chứng bằng đoạn mẫu chạy thật.
- Các kênh giáo dục lớn (Kurzgesagt, TED-Ed, Veritasium, 3Blue1Brown, CrashCourse…): chỉ tham khảo
  **phong cách trình bày** (hoạt hình phẳng, reveal từng bước, màu theo chủ đề), không sử dụng tài sản của họ.

## Giới hạn cần biết

- Phần **Nghe** của Tiếng Anh được mô phỏng bằng hội thoại trên màn hình; khi thi thật phần nghe dùng audio —
  nhạc nền của video không thay thế được bài nghe (đã ghi rõ trong slide A12).
- Video hiện dùng **chữ trên màn hình + nhạc nền tự sinh** (không có giọng đọc máy); bản phụ đề `transcript.srt`
  đi kèm để học/im lặng xem đều thuận tiện.
- Các ma trận là tài liệu định hướng; cấu trúc đề thật (số câu chi tiết) do từng trường quyết định.
