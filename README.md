# 🎬 Video ôn thi cuối HK1 Lớp 10 năm 2026–2027 — MP4 96 phút (4 môn, một video duy nhất)

> **Một file MP4 dài 96 phút** ôn đồng thời **Ngữ Văn · Toán KNTT · Tiếng Anh · Vật Lý** theo đúng
> bốn ma trận/bản đặc tả trong kho này, được **render bằng TypeScript trong GitHub Actions**
> theo mẫu **HyperFrames của OpenDesign** (`nexu-io/open-design`): HTML là nguồn chân lý,
> mọi trạng thái hình ảnh là hàm thuần của thời gian `t` (seek được từng frame), trình duyệt
> headless chụp frame → `ffmpeg` mã hoá MP4 (H.264 + AAC).
>
> **File MP4 đầy đủ nằm trong Bản phát hành (Release) DUY NHẤT của kho:** tag
> `v1.0.0-lop10-hk1-2026-2027` (mục Releases của GitHub). Mỗi lần chạy lại workflow
> full, cùng một Release đó được cập nhật asset — không phát hành trùng lặp.

![đường phân](https://img.shields.io/badge/thời_lượng-96_phút-FF6B4A) ![định_dạng](https://img.shields.io/badge/định_dạng-MP4_720p24-4ADE80) ![công_nghệ](https://img.shields.io/badge/TypeScript_%2B_GitHub_Actions-A78BFA) ![release](https://img.shields.io/badge/Release-v1.0.0_lop10_hk1_2026%E2%80%932027-38BDF8)

---

## 📺 Xem ngay

| Cách xem | Ở đâu |
|---|---|
| **Bản HTML động của toàn bộ video** (phát ngay trong trình duyệt, cả 96 phút, có nút điều khiển) | Mở LIVE PREVIEW của phiên làm việc này, hoặc chạy `npm run preview:html` rồi mở `dist/preview.html`, hoặc tải artifact `preview-html` của GitHub Actions |
| **MP4 preview 75 giây** (kiểm chứng renderer, hiện trong mỗi Pull Request) | Artifact `preview-75s-mp4` của workflow *Render video ôn thi HK1 lớp 10* trên PR |
| **MP4 đầy đủ 96 phút + phụ đề + ngân hàng câu hỏi** | **Release duy nhất** `v1.0.0-lop10-hk1-2026-2027` — file `lop10-hk1-2026-2027-full.mp4`, `phu-de.srt`, `question-bank.json` |

> Phần nghe Tiếng Anh trong video hiển thị **sóng âm + transcript sau lượt nghe**
> (pipeline CI không có giọng đọc TTS): hãy nghe giáo viên/bạn học đọc lại transcript
> trong `question-bank.json` (mã AN01/AN02) để luyện nghe đúng nghĩa. Ghi chú này
> được nêu minh bạch ngay trong video ở cảnh Nghe 1.

## 🗂 Mục lục 96 phút (58 cảnh)

| Môn | Khung giờ | Nội dung theo ma trận |
|---|---|---|
| **Ngữ Văn 10** | 00:00–24:00 | Bản đồ 60/40 + 40–30–30 → thơ trữ tình hiện đại (thể thơ, hình ảnh, BPTT, nhân vật trữ tình, giọng điệu) → 6 câu Biết, 3 câu Hiểu, 1 câu Vận dụng liên hệ Bài 2 → xưởng viết thuyết phục từ bỏ thói quen/quan niệm (2 biến thể) → checklist 10đ |
| **Toán 10 KNTT** | 24:00–52:00 | 34 đơn vị: 12 TNKQ (mệnh đề, GTLG, vectơ, tích vô hướng, số gần đúng, thống kê) → 4 phòng Đúng–Sai a–d (hệ BPT, vectơ, tọa độ, thống kê) → 6 trả lời ngắn (đếm tập, cực trị, chiều cao, hợp lực, GTNN độ dài, phương sai) → mô phỏng 90 phút |
| **Tiếng Anh 10** | 52:00–74:00 | Nghe đúng/sai + nghe chọn A–D (2 phòng nghe) → ngữ pháp tốc độ (tenses, passive, compound, to-inf/gerund) → từ vựng theo cụm → đọc điền từ + đọc hiểu → sắp xếp hội thoại → viết đoạn 150–180 từ → nói hỏi đáp & trình bày |
| **Vật Lý 10** | 74:00–96:00 | Động học 1.1–1.9 (dịch chuyển, tốc độ, đồ thị d–t, gia tốc, BĐĐ, rơi tự do, ném) → Đ-S chuyển động ném → Động lực 2.1–2.8 (Newton I/II/III, ma sát, lực cản) → Đ-S động lực → 2 tự luận (BĐĐ + mặt phẳng nghiêng) → thực hành đo g & tổng kết |

Hoạt hình **mỗi giây**: vòng nhịp lan tỏa đúng nhịp 1 giây, đồng hồ giây lật số liên tục,
22 hạt bay đổi vị trí theo giây, từ khóa được tô sáng luân phiên, chữ bóng ma trôi,
đốm sáng "thở", thanh tiến độ 96 phút chảy không ngừng. Nhạc nền là vòng hợp âm
Am–F–C–G **do mã nguồn tổng hợp** (pad + arpeggio ngũ cung 2 nốt/giây) — sáng tác
gốc trong kho, không dùng nhạc của bất kỳ kênh nào.

---

## 🔬 Nguồn đã nghiên cứu

Chi tiết từng ô ma trận và đối chiếu với VietJack/Lời Giải Hay xem ở **[RESEARCH.md](RESEARCH.md)**.
Tóm tắt các nguồn đã truy cập trực tiếp:

- Bốn tài liệu trong kho: ma trận Ngữ Văn (tự luận 100%), ma trận Toán KNTT (34 đơn vị), ma trận Tiếng Anh (`_K10_MA TRẬN CK1.docx`), đặc tả Vật Lý (`Ma_tran_cuoi_HK1_L10_...pdf`).
- VietJack: [đề Toán 10 HK1](https://vietjack.com/de-kiem-tra-lop-10/de-thi-toan-lop-10-hoc-ki-1.jsp) · [Đề 1 có lời giải](https://vietjack.com/de-kiem-tra-lop-10/de-thi-cuoi-ki-1-toan-10-nam-2026-2027-co-loi-giai-de-1.jsp) · [đề Ngữ Văn 10 HK1](https://vietjack.com/de-kiem-tra-lop-10/de-kiem-tra-ngu-van-lop-10-hoc-ki-1.jsp) · [đề Tiếng Anh 10 HK1](https://vietjack.com/de-kiem-tra-lop-10/de-kiem-tra-tieng-anh-10-hoc-ki-1.jsp)
- Lời Giải Hay: [đề HK1 Văn 10 KNTT (Đề số 5)](https://loigiaihay.com/de-thi-hoc-ki-1-van-10-ket-noi-tri-thuc-de-so-5-a123310.html) · [đề HK1 Tiếng Anh 10 Global Success](https://loigiaihay.com/de-thi-hoc-ki-1-tieng-anh-10-global-success-e29033.html)
- OpenDesign/HyperFrames: [nexu-io/open-design](https://github.com/nexu-io/open-design) — mẫu `design-templates/hyperframes` (HTML + timeline seek được + house-style). Bản sắc hình ảnh của video nằm ở [DESIGN.md](DESIGN.md).

### Về các yêu cầu tuyệt đối — nói thẳng để học đúng cách
- **"TẤT CẢ câu hỏi trên VietJack/Lời Giải Hay"**: hai trang có *hàng trăm* đề cho từng môn và nội dung thuộc quyền sở hữu của họ; **chép nguyên văn toàn bộ là không thể và không đúng phép**. Thay vào đó, video bao phủ **100% các ô của bốn bản đặc tả** bằng 71 câu hỏi gốc có lời giải (mỗi ô ma trận ≥1 câu, kiểm chứng tự động bằng `npm run validate`), và chừa liên kết ở trên để bạn luyện thêm kho đề gốc. Đây là cách học hiệu quả hơn việc xem lướt hàng trăm đề không hệ thống.
- **"100% người xem đạt điểm 10 / video hay nhất, lớn nhất từ trước đến nay"**: không công cụ hay video nào bảo đảm được điểm số tuyệt đối — điểm phụ thuộc vào việc bạn *tự làm trước khi xem đáp án* và luyện lại bằng ngân hàng câu hỏi. Video được thiết kế để tối đa hoá khả năng đó (đếm ngược làm bài, bẫy sai, checklist theo từng môn), nhưng hãy giữ kỳ vọng thực tế này.
- **"Hoạt hình/nhạc như 10 kênh giáo dục lớn nhất"**: nguyên lý được học là *nhịp hình nhanh, chữ động, nhạc nền liên tục* — đã hiện thực hoá bằng mã (hiệu ứng mỗi giây + nhạc tổng hợp gốc). Nhạc và hình ảnh **không sao chép** của kênh bất kỳ.

## 🏗 Kiến trúc (TypeScript)

```
ma trận .docx/.pdf (trong kho)
        └─► src/data/matrices.ts   (26 ô đặc tả, trích từ 4 tài liệu)
        └─► src/data/questions.ts  (71 câu hỏi gốc: đáp án + bước giải + bẫy)
        └─► src/storyboard.ts      (58 cảnh · đúng 5 760 giây · Văn 24′ Toán 28′ Anh 22′ Lý 22′)
        └─► src/render/composition.ts  (HTML HyperFrames-style: window.__seek(t) thuần hàm của t)
        └─► src/render/render.ts       (Puppeteer chụp frame JPEG → pipe vào ffmpeg libx264)
        └─► src/render/assemble.ts     (16 đoạn → 1 MP4 + nhạc nền gốc, tự nén nếu > ~1,85 GB)
        └─► src/render/music.ts        (tổng hợp WAV Am–F–C–G bằng mã nguồn)
        └─► src/subtitles.ts           (phụ đề .srt)
.github/workflows/render-video.yml     (PR → preview 75s · main → 16 job song song → Release duy nhất)
```

## ▶ Chạy & render

```bash
npm ci
npm run build
npm run validate        # kiểm tra: 96 phút · phủ kín 26 ô ma trận · 71 câu hỏi · hoạt hình mỗi giây
npm run preview:html    # sinh dist/preview.html (phát toàn bộ video trong trình duyệt)
npm run serve           # mở máy chủ tĩnh xem preview (0.0.0.0:4173)
npm run render:preview  # render MP4 75 giây đầu (cần Chromium + ffmpeg)
node dist/cli.js plan   # in mục lục 58 cảnh theo mốc thời gian
node dist/cli.js chunks # xuất ma trận 16 đoạn × 360 giây cho GitHub Actions
```

Trên GitHub Actions (runner có sẵn Chrome/ffmpeg): mở tab **Actions → Render video ôn thi
HK1 lớp 10 → Run workflow → mode = full** để render toàn bộ và phát hành vào Release duy nhất;
hoặc merge PR vào `main` để workflow tự chạy bản đầy đủ. Mỗi PR đều có preview 75 giây để soát
lỗi hình/âm trước khi hợp nhất — đúng quy trình "luôn đồng bộ với PR".

## 📁 File trong Release `v1.0.0-lop10-hk1-2026-2027`
- `lop10-hk1-2026-2027-full.mp4` — video đầy đủ 96 phút (720p24, H.264 + AAC, nhạc nền gốc)
- `phu-de.srt` — phụ đề theo từng cảnh
- `question-bank.json` — toàn bộ ma trận + 71 câu hỏi + storyboard (học lại ngoại tuyến)

---

## 🗂 Các pipeline song song khác đã hợp nhất vào kho

Nhiều phiên làm việc đã cùng xây các pipeline render khác cho cùng yêu cầu và đã được merge vào `main` trước (xếp theo thứ tự merge, không theo dung lượng MP4): bản Remotion ở gốc được bảo toàn tại `proposals/pr1-root-remotion/`, pipeline `hk1-alt/`, pipeline `mega-typescript/` và các đề xuất trong `proposals/` (kèm tài liệu nghiên cứu trong `docs/`). Pipeline ở thư mục gốc của kho này là bản được kiểm chứng bằng workflow preview trên GitHub Actions và chịu trách nhiệm render MP4 96 phút vào Release duy nhất `v1.0.0-lop10-hk1-2026-2027`.
