# Video ôn thi cuối HK1 lớp 10 — 2026-2027 (TypeScript)

Video học tập **MP4 dài hơn 90 phút** (kế hoạch: **97,9 phút** — kiểm chứng bằng
`npm run validate`) covering **toàn bộ bốn ma trận cuối HK1** trong repo:
Ngữ Văn, Toán (KNTT), Vật Lý và Tiếng Anh. Video được dựng hoàn toàn bằng **TypeScript**
trên GitHub Actions: mỗi cảnh (205 cảnh — 180 câu hỏi + 25 bài học khung) được vẽ từng
frame bằng canvas, ghép bằng FFmpeg, kèm nhạc nền tổng hợp gốc do mã tự sinh.

> Chỉ có **một** bản phát hành GitHub duy nhất (`v2026-hk1-final`), chứa MP4 mới nhất.
> Mỗi lần render lại, file trong Release được cập nhật tại chỗ — không tạo release trùng lặp.

## Xem video

- Bản đầy đủ: mở tab **Releases** của repo → `v2026-hk1-final` → tải file
  `on-thi-cuoi-HK1-lop10-2026-2027.mp4` (1280×720, 24fps, H.264 + AAC).
- Bản xem trước 2,9 phút (đoạn mẫu mỗi môn): artifact `preview-mp4` của workflow
  *Preview check*, hoặc render cục bộ bằng `npm run render:preview`.

## Cách học với video để đạt điểm tối đa

Mỗi câu hỏi đi qua 3 nhịp: (1) hiện đề + **đồng hồ suy nghĩ**, (2) **chốt đáp án**,
(3) **giải thích từng bước**. Hãy bấm dừng ở nhịp 1, tự chọn/ghi đáp án ra giấy, rồi mới xem tiếp.
Phần cuối video là 4 flashcard công thức + dàn ý — xem lại mỗi tối trước ngày thi.

Hiệu ứng hoạt hình **mỗi giây** (không có giây chết): thẻ lựa chọn luân phiên phát sáng,
vòng đếm ngược trên thẻ đang sáng, linh vật nhảy theo chu kỳ 1 giây và nhìn theo chuyển động,
huy hiệu sao xoay 60°/giây, hạt bay, đốm sáng trôi, thanh tiến trình có vạch từng giây,
các bước giải thích và bullet kiến thức lần lượt xuất hiện.

## Nội dung theo ma trận

| Môn | Ma trận | Phủ trong video |
| --- | --- | --- |
| Ngữ Văn (90', 100% tự luận) | Đọc hiểu thơ trữ tình hiện đại 6đ; Viết thuyết phục từ bỏ thói quen/quan niệm 4đ | Khung đọc thơ, *Tự tình I*, *Chân quê*, dàn ý + mẫu thân bài viết thuyết phục |
| Toán KNTT (90') | Mệnh đề–Tập hợp; BPT hai ẩn; Hệ thức lượng; Vectơ; Số gần đúng & Thống kê | Trắc nghiệm + Đúng–Sai + Trả lời ngắn theo từng chương, gồm bài toán tối ưu & thực tế |
| Vật Lý (50', 70/30) | Phần I 18 TN; Phần II 2×4 Đ/S; Phần III 2 tự luận | Động học 1.1–1.9, Động lực học 2.1–2.8 với đồ thị/hình lực vẽ minh họa |
| Tiếng Anh | Nghe, Từ vựng–Ngữ pháp Units 1–5, Đọc, Viết, Nói | Script nghe hiện lần lượt, điền từ, đọc hiểu, sắp xếp đoạn, mẫu nói |

Chi tiết đối chiếu từng tài liệu: **[docs/RESEARCH.md](docs/RESEARCH.md)**.

## Chạy và render

Yêu cầu: Node ≥ 22. Local không có sẵn FFmpeg cũng chạy được nhờ
`@ffmpeg-installer/ffmpeg` (binary kèm theo qua npm). Cần font hỗ trợ tiếng Việt
(DejaVu/Noto Sans).

```bash
npm install --ignore-scripts   # bỏ qua postinstall tải binary ngoài (đã có qua npm)
npm run validate               # kiểm định: >90 phút, đáp án trắc nghiệm hợp lệ, không trùng ID
npm run render:preview         # bản mẫu ~3 phút -> dist-preview/preview.mp4
npm run render:full            # bản đầy đủ ~98 phút -> dist/*.mp4 + nhạc nền gốc
npm run music                  # chỉ xuất nhạc nền music-loop.wav (4 phút, lặp khi ghép)
```

### GitHub Actions

- **`Preview check`** — chạy trên mọi PR và push lên nhánh `arena/**`: type-check,
  kiểm định kho câu hỏi, render bản mẫu và kiểm tra MP4.
- **`Render video full`** — chạy khi push code nguồn lên nhánh `arena/**` hoặc bấm
  *Run workflow* thủ công: render bản đầy đủ (>90 phút, có bước kiểm tra ffprobe),
  rồi tải MP4 lên **Release duy nhất** `v2026-hk1-final` (cập nhật asset tại chỗ).

Nhánh làm việc hiện tại: `arena/ba5dce1e-video`. Mọi thay đổi đi qua Pull Request vào
`main`; sau khi *Preview check* xanh, PR được hợp nhất và video đầy đủ nằm ở Release trên.

## Cấu trúc mã nguồn

```
src/types.ts     # kiểu Scene/Question/Lesson, thời lượng từng cảnh, màu theo môn
src/data.ts      # kho câu hỏi gốc + biến thể sinh bằng mã (có tính toán đáp án) theo 4 ma trận
src/render.ts    # renderer canvas từng frame: hình vẽ minh họa, hiệu ứng mỗi giây, ghép FFmpeg
src/music.ts     # tổng hợp nhạc nền Am–F–C–G 112 BPM bằng TypeScript thuần (WAV)
src/validate.ts  # kiểm định đáp án/thời lượng/độ phủ ma trận
docs/RESEARCH.md # nghiên cứu nguồn VietJack, Lời Giải Hay và đối chiếu ma trận
```

## Lưu ý bản quyền và phạm vi

Câu hỏi trong video là **luyện tập gốc** bám đơn vị kiến thức của ma trận (nhiều câu sinh từ
biến thể số liệu có đáp án tính tự động), dùng để xác định dạng bài/bẫy sai từ các nguồn tham
khảo công khai — xem mục 3 của [docs/RESEARCH.md](docs/RESEARCH.md). Nhạc nền do mã tổng hợp,
không dùng tác phẩm có bản quyền.

---

# Pipeline: ON THI CUỐI HKI – 93 PHÚT (phiên bản hiện tại)

Video MP4 **93 phút – 1080p** ở thư mục gốc (`src/index.ts`), render bằng
`@napi-rs/canvas` + `ffmpeg`, chạy tự động qua **GitHub Actions**
(`.github/workflows/build-video.yml`).

> **Tất cả video của dự án được tải vào release duy nhất:**
> https://github.com/johnlikescarrot/video/releases/tag/on-thi-cuoi-ky-I-lop-10-2026-2027

## Nội dung video (93 câu hỏi, 4 môn)

| Môn | Ma trận nguồn | Cấu trúc trong video |
|---|---|---|
| **Ngữ Văn 10** | `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` | Đọc hiểu thơ trữ tình hiện đại (Mẹ và quả, Dặn con, Tự tình II, Cha thân yêu nhất) + Nghị luận thuyết phục |
| **Toán 10** | `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx` | 12 TNKQ + 4 câu Đúng/Sai (16 ý) + 6 trả lời ngắn + 3 tự luận |
| **Vật Lí 10** | `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf` | 18 câu TN + Phần II 2 câu × 4 ý + Phần III 2 bài |
| **Tiếng Anh 10** | `_K10_MA TRẬN CK1.docx` | Nghe hiểu · Từ vựng & Ngữ pháp · Đọc hiểu · Viết (150–180 từ) · Nói |

Nguồn tham khảo đề & đáp án: **[vietjack.com](https://vietjack.com)**,
**[loigiaihay.com](https://loigiaihay.com)** (đề thi HK1 2026-2027).

## Hiệu ứng & âm thanh

- **Hoạt hình mọi giây**: nền aurora đổi màu, 110 particle lấp lánh, lưới trôi,
  card bay nhẹ, shine sweep, chuyển cảnh wipe, reveal stagger, chip nảy
  (spring `cubic-bezier(0.34,1.56,0.64,1)` – đúng `--ease-standard` của
  [nexu-io/open-design](https://github.com/nexu-io/open-design)).
- **Design tokens** đọc trực tiếp từ `assets/open-design/duolingo/tokens.css`.
- **Nhạc nền tự synth**: C–G–Am–F @92BPM (pad + bass + arp + chuông + kick,
  reverb, loop crossfade) – `src/video-music.ts`.
- Phông **Be Vietnam Pro** (npm) + fallback DejaVu cho ký hiệu toán.

## Chạy local

```bash
npm ci
npm run typecheck
npm run render            # → dist/On-thi-cuoi-ky-I-lop-10-2026-2027.mp4 (~93 phút)
npm run render:quick      # test 45 giây
npx tsx src/probe.ts 70 1200 3000   # xuất PNG khung hình tại các mốc giây
```

## GitHub Actions (`build-video.yml`)

1. `npm ci` → `typecheck` → kiểm tra timeline ≥ 90 phút;
2. synth nhạc + render MP4 1080p (timeout 180 phút);
3. `ffprobe` xác nhận độ dài > 90 phút;
4. upload artifact `exam-video-mp4`;
5. **gắn MP4 vào release duy nhất** `on-thi-cuoi-ky-I-lop-10-2026-2027`.

## Cấu trúc mã nguồn (pipeline 93 phút)

```
src/
├── index.ts          # CLI: nhạc → timeline → render
├── timeline.ts       # ghép cảnh, tính thời lượng, đảm bảo >90'
├── scenes.ts         # 14 loại cảnh + hoạt hình
├── background.ts     # nền aurora/particle/lưới
├── video-music.ts    # synth nhạc nền WAV loop
├── video-render.ts   # canvas → rawvideo pipe → ffmpeg (libx264 + AAC)
├── fonts.ts          # Be Vietnam Pro + fallback DejaVu + LaTeX \\vec{}
├── theme.ts          # đọc tokens.css của open-design
└── content/          # 93 câu hỏi 4 môn (van, toan, vatly, anh)
```
