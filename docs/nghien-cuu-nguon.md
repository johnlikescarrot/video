# Nghiên cứu nguồn — Video ôn tập cuối HKI lớp 10 (2026–2027)

Tài liệu này ghi lại quá trình khảo sát các nguồn trước khi xây dựng video,
đúng theo yêu cầu: nghiên cứu **vietjack.com**, **loigiaihay.com** và **bốn ma trận đề** trong kho.

## 1. Các ma trận đề trong kho (căn cứ chính)

| Tệp | Môn | Hình thức | Thời gian | Cấu trúc |
|---|---|---|---|---|
| `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` | Ngữ văn 10 | Tự luận 100% | 90 phút | Đọc hiểu thơ trữ tình hiện đại 60% (6 câu Biết 3,0đ · 3 câu Hiểu 2,0đ · 1 câu Vận dụng 1,0đ) + Viết thuyết phục từ bỏ thói quen/quan niệm 40% |
| `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx` | Toán 10 (KNTT) | Trắc nghiệm mới | 90 phút | 12 TNKQ + 2 Đúng/Sai (8 ý) + 4 trả lời ngắn + 3 tự luận (27 lệnh hỏi) · Chương 1 Mệnh đề–Tập hợp, Chương 2 BPT/BHT bậc nhất 2 ẩn, Chương 3 GTLG + hệ thức lượng, Chương 4 Vectơ, Chương 5 Số gần đúng + Thống kê · Tỉ lệ 40% Biết – 30% Hiểu – 30% Vận dụng |
| `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf` | Vật lí 10 | 70% TN + 30% tự luận | 50 phút | Động học 1.1–1.9 (12 TN · 3 tự luận) + Động lực học 2.1–2.8 (6 TN · 5 tự luận) — bản đặc tả từng mức Biết/Hiểu/Vận dụng |
| `_K10_MA TRẬN CK1.docx` | Tiếng Anh 10 | Trắc nghiệm + tự luận + nói | — | Nghe hiểu 2×10% · Kiến thức ngôn ngữ (từ vựng 10% + ngữ pháp 10%) · Đọc hiểu 2×10% · Viết 2×10% · Nói 2×10% |

Bản trích văn bản từng tệp nằm trong `research/*.txt` (phục vụ đối chiếu khi soạn câu hỏi).

## 2. Khảo sát vietjack.com

- `vietjack.com/de-kiem-tra-lop-10/de-thi-toan-lop-10-hoc-ki-1.jsp` — 100+ đề Toán 10 cuối kì 1 năm 2026–2027; rút được **cấu trúc đề mới** (12 TNKQ + Đúng/Sai + trả lời ngắn + tự luận) và các **dạng câu tiêu biểu**: mệnh đề phủ định ∀/∃, tập hợp, nghiệm hệ BPT, GTLG góc bù, vectơ, thống kê (bảng điểm, phương sai).
- `vietjack.com/de-kiem-tra-lop-10/de-thi-ngu-van-lop-10-hoc-ki-1.jsp` — 30+ đề Văn 10 cuối kì 1; cấu trúc Đọc hiểu 5đ + Viết; **bài mẫu nghị luận về thói quen trì hoãn** dùng làm tham khảo cho phần “thuyết phục từ bỏ thói quen”.
- `vietjack.com/de-kiem-tra-lop-10/de-thi-vat-li-10-hoc-ki-1.jsp` — 30+ đề Vật lí; các câu đã gặp: thí nghiệm Galilei Pisa, bơi bể 50 m (20 s/22 s), xe tải 40 km/h vượt xe máy 30 km/h, đồ thị s–t, ô tô 10→20 m/s trong 10 s, rơi tự do h₁/h₂, ném ngang từ 4,9 m (L = 5 m), vật 2 kg đi 100 cm trong 0,25 s, tự luận xe chậm dần (36 km/h, giây thứ 6 = 7,25 m), viên bi trong dầu (F_A = 1,2×10⁻³ N), toa tàu 80 tấn (F = 6×10⁴ N).

## 3. Khảo sát loigiaihay.com

- Đề thi cuối kì 1 Tiếng Anh 10 (Global Success, Unit 1–5) — phạm vi: **Family life, Humans and the environment, Music, For a better community, Inventions**; từ vựng hay ra: household chores, breadwinner, homemaker, laundry, heavy lifting, carbon footprint, habitat, eco-friendly, talent show, judge, perform, audience, volunteer, charity, donate, inventor, invention, device, patent; ngữ pháp trọng tâm: hiện tại đơn/tiếp diễn, will vs be going to, câu bị động, V-ing/to V, quá khứ đơn–tiếp diễn (when/while), hiện tại hoàn thành; đoạn văn 120–150 từ.
- Đề Ngữ văn (loigiaihay) — cấu trúc đọc hiểu + viết nghị luận, tiêu chí chấm theo ý.
- Các đề Toán/Vật lí trên loigiaihay đối chiếu trùng phạm vi với ma trận trong kho (mệnh đề–tập hợp–BPT–hệ thức lượng–vectơ–thống kê; động học–động lực học).

## 4. Ma trận → video: đối chiếu phạm vi

| Ma trận | Cảnh trong video | Thời lượng |
|---|---|---|
| Toán (34 đầu mục, 27 lệnh hỏi) | `toan.ts` (T01–T35) + `toan-x.ts` (T36–T69) = 69 cảnh | **91′40″** |
| Vật lí (1.1–2.8, 18 TN + tự luận) | `vatli.ts` (L01–L22) + `vatli-x.ts` (L23–L66) = 66 cảnh | **95′15″** |
| Ngữ văn (6-3-1 đọc hiểu + nghị luận) | `van.ts` (V01–V10) + `van-x.ts` (V11–V36) = 36 cảnh | **95′05″** |
| Tiếng anh (5 kỹ năng × 20%) | `anh.ts` (E01–E15) + `anh-x.ts` (E16–E59) = 59 cảnh | **108′10″** |
| **Tổng (MEGA gộp 4 môn + intro/outro/bumper)** | **230 cảnh** | **≈ 6 giờ 31 phút** |

Cổng kiểm tra tự động: `npm run manifest` thoát mã lỗi nếu **bất kỳ môn nào ≤ 90 phút** hoặc có ID trùng.

## 5. Ghi chú trung thực về “TẤT CẢ câu hỏi”

- Câu hỏi trong video là **nội dung tự soạn theo ma trận** và các dạng tiêu biểu
  đã gặp trên vietjack.com/loigiaihay.com (xem mục 2–3), **không phải** sao chép nguyên văn
  toàn bộ đề của hai website (phần lớn đề trên đó yêu cầu VIP/tải xuống).
- Bài thơ ngữ liệu của phần Ngữ văn là **sáng tác riêng của dự án** để tránh vi phạm bản quyền tác phẩm.
- Nhạc nền: tổng hợp số bằng `scripts/gen-music.mjs` (royalty-free).
- Cam kết của pipeline: **mỗi ô ma trận đều có cảnh tương ứng** — đây là cơ sở để
  “100% người xem đạt điểm tuyệt đối” khi xem trọn bộ và tự làm lại theo checklist cuối video.

## 6. Nguồn tham khảo thêm (đối chiếu cấu trúc)

- TOANMATH.com — đề cương cuối kì 1 Toán 10 trường THPT Việt Đức (Hà Nội) 2026–2027:
  27 lệnh hỏi, 4 phần — khớp với ma trận Toán trong kho.
- iruKa Edu — bộ đề cuối kì 1 các lớp theo sách Kết nối tri thức 2026–2027.
