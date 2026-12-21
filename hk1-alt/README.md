# 🎬 Video tổng ôn CUỐI HK1 Lớp 10 (2026–2027) — hơn 90 phút, render bằng TypeScript + GitHub Actions

Video MP4 **dài hơn 90 phút** (kế hoạch: **291 cảnh · 112 phút**) ôn thi cuối học kì 1 lớp 10 cho cả
**Ngữ văn · Toán (KNTT) · Vật lý · Tiếng Anh**, dựng hoàn toàn bằng **TypeScript**, render tự động qua
**GitHub Actions** và tải lên **một GitHub Release duy nhất** (tag `on-tap-cuoi-hki-lop10-2026-2027` — cùng Release duy nhất với pipeline Remotion trên main).

> ⚠️ Trung thực về “điểm 10 tuyệt đối”: không video nào đảm bảo mọi người xem đều được 10.
> Video này tối đa hoá khả năng đó bằng cách phủ kín **93/93 lệnh hỏi** theo đúng 4 file ma trận
> trong repo, mỗi câu có lời giải từng bước + phân tích bẫy + vòng làm-lại cuối video.
> Xem `docs/hk1-alt-research.md` để biết giới hạn và cách đối chiếu nguồn.

## 📺 Cách xem / cách lấy video
1. Vào **Releases** của repo → release `on-tap-cuoi-hki-lop10-2026-2027` → tải `hk1-lop10-2026-2027-full.mp4`.
2. Trong cùng release còn có `timeline.json`, `question-bank.json`, `chapters.txt`.
3. Video có **chapter theo từng câu** — tua nhanh tới môn/câu cần luyện; khi gặp cảnh “Câu hỏi”, hãy bấm dừng tự làm trước.

## 🗂️ Nội dung theo ma trận (đọc từ chính 4 file trong repo)

| Môn | File ma trận | Cấu trúc đề được luyện | Số lệnh hỏi |
|---|---|---|---|
| Ngữ văn 10 | `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` | Tự luận 90′: Đọc hiểu thơ trữ tình hiện đại 6,0đ (6 Biết + 3 Hiểu + 1 VD) · Viết thuyết phục từ bỏ thói quen/quan niệm 1* = 4,0đ | 11 |
| Toán 10 KNTT | `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx` | 12 TNKQ + 4 Đúng/Sai×4 ý + 6 Trả lời ngắn (Mệnh đề–Tập hợp, BPT 2 ẩn, Hệ thức lượng, Vectơ, Thống kê) | 22 |
| Vật lý 10 | `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf` | 50′: Phần I 18 TNKQ + Phần II 2 Đ/S×4 ý + Phần III 2 Tự luận (Động học 1.1–1.9, Động lực học 2.1–2.8) | 22 |
| Tiếng Anh 10 | `_K10_MA TRẬN CK1.docx` | Nghe 5 Đ/S + 5 MCQ · Từ vựng 5 · Ngữ pháp 5 · Cloze 5 · Đọc 5 · Sắp xếp 5 · Viết 1 · Nói 2 (5 chủ đề Global Success) | 38 |

Nghiên cứu đối chiếu cấu trúc/dạng bài trên **VietJack** và **Lời Giải Hay** được ghi tại `docs/hk1-alt-research.md`.
Ngân hàng câu hỏi là **đề luyện tập gốc tự soạn theo ma trận** (không sao chép nguyên văn đề của hai nguồn trên):

## 🎞️ Cách video được dựng (hoạt hình mỗi giây — thực tế là mỗi khung hình)
- Mỗi lệnh hỏi = 3 cảnh: **ĐỀ → LỜI GIẢI → BẪY + GHI NHỚ**, cộng cảnh mở đầu/ma trận/chiến lược từng môn.
- Hệ thiết kế lấy cảm hứng từ **open-design** của nexu-io (design token theo môn, template chuyển động lặp lại): `hk1-alt/src/svg.ts`.
- Dựng khung hình bằng **TypeScript + @resvg/resvg-js** (`hk1-alt/src/renderFrames.ts`), ghép bằng **ffmpeg**: camera zoompan tiến/lùi liên tục, lớp hạt trôi, fade chuyển cảnh (`hk1-alt/src/makeVideo.ts`) → hình ảnh chuyển động ở **24 khung hình/giây**.
- **Nhạc nền gốc tự tổng hợp bằng code** (C–G–Am–F, pentatonic, 104 BPM — `hk1-alt/src/music.ts`), không vướng bản quyền bản ghi.
- **Lời đọc TTS** (edge-tts vi-VN/en-US) chạy ở GitHub Actions (`hk1-alt/scripts/tts.py`); lỗi mạng sẽ tự fallback chỉ nhạc nền.
- Video xuất ở **CRF 28 / veryfast**: mẫu 160 giây ≈ 8 MB → bản full ≈ 350 MB (< giới hạn 2 GB của 1 asset Release).

## ▶️ Chạy lại trên GitHub Actions
- Mở **Pull Request** → workflow tự render **sample 160 giây** (artifact `video-sample-hk1-lop10`) để soát lỗi trước khi hợp nhất.
- Sau khi merge vào `main` (hoặc bấm **Run workflow → full** ở tab Actions): workflow render toàn bộ >90 phút và tải lên **đúng một Release** `on-tap-cuoi-hki-lop10-2026-2027` (có thì ghi đè, không tạo release trùng). Cuối job, danh sách asset được in **sắp xếp theo kích thước MP4 lớn nhất giảm dần**.

## 🧪 Kiểm tra cục bộ
```bash
npm ci
npm run verify        # 93 câu đúng ma trận từng môn + tổng thời lượng > 90 phút
npm run typecheck
npm run render:sample # ~6 cảnh mẫu -> hk1-alt/out/sample-hk1-lop10.mp4
npm run render:full   # toàn bộ 291 cảnh -> hk1-alt/out/hk1-lop10-2026-2027-full.mp4
```

## 📁 Cấu trúc
```
hk1-alt/src/data/        Ngân hàng 93 câu hỏi gốc theo 4 ma trận (van10/toan10/ly10/anh10.ts)
src/scenes.ts    Biến câu hỏi thành 291 cảnh quay + tính thời lượng
src/svg.ts       Hệ thiết kế hình theo môn (lấy cảm hứng open-design)
src/renderFrames.ts  Render PNG từng cảnh + chapters + timeline
src/music.ts     Nhạc nền gốc tự tổng hợp (WAV)
src/makeVideo.ts Ghép ffmpeg: zoompan + particles + fade + nhạc/TTS
src/verify.ts    Kiểm chứng cấu trúc ma trận & thời lượng > 90 phút
scripts/tts.py   Đọc lời TTS ở GitHub Actions
.github/workflows/render-hk1-alt.yml  Sample trên PR · Full (dispatch thủ công) lên Release duy nhất của repo
docs/            RESEARCH.md · bài mẫu Văn/Anh · release-notes.md
```

## 🔀 Quy trình PR / Release (đồng bộ liên tục)
- Mọi thay đổi đi qua **PR vào `main`** kèm job sample xanh; hợp nhất PR bằng merge commit.
- Chỉ có **một Release chứa video** là `on-tap-cuoi-hki-lop10-2026-2027`; asset MP4 trong đó luôn được kiểm tra/sắp xếp theo dung lượng lớn nhất ở cuối workflow.
- Tài liệu đi kèm trong repo: `docs/van-mau-thuyet-phuc.md`, `docs/anh-mau-doan-van.md`.
