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

## Pipeline phụ: `video-studio/` (release `hk1-2026-2027`)

Ngoài pipeline chính ở trên, repo còn một pipeline độc lập trong [`video-studio/`](video-studio/README.md):

- 🎓 **Video MP4 100 phút** (180.000 frames, 1280×720@30fps) · **97 câu hỏi** bám sát 4 ma trận
  (Ngữ Văn · Toán · Vật Lí · Tiếng Anh 10), tham khảo [vietjack.com](https://vietjack.com) & [loigiaihay.com](https://loigiaihay.com)
- ✅ Đáp án + lời giải từng bước + **mẹo nhớ** cho từng câu · 🎨 hoạt hình MỌI GIÂY · 🎵 nhạc lo-fi 96 BPM tự sinh
- ⚙️ TypeScript (`@napi-rs/canvas` + FFmpeg) · GitHub Actions: PR → preview 45s; push `main` →
  render 6 segment song song → ghép → lồng nhạc → **tải lên release duy nhất `hk1-2026-2027`**
  (sắp xếp theo kích thước MP4 lớn nhất trước, `--clobber` để không tạo release trùng)
