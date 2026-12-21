# 🎓 Video-studio: Ôn thi cuối học kỳ I năm học 2026-2027

Video ôn tập **dài hơn 90 phút** (100 phút · 180.000 frames · MP4 1280x720@30fps) cho **4 môn lớp 10**,
dựng hoàn toàn bằng **TypeScript** và phát hành tự động qua **GitHub Actions** lên **MỘT bản phát hành duy nhất**.

## Nội dung

| Môn | Câu hỏi | Căn cứ ma trận |
| --- | ---: | --- |
| 📖 Ngữ Văn 10 | 22 | `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` |
| ➗ Toán 10 | 22 (34 ý) | `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx` |
| ⚡ Vật Lí 10 | 22 (34 ý) | `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf` |
| 🌍 Tiếng Anh 10 | 31 | `_K10_MA TRẬN CK1.docx` |

- **97 câu hỏi + lời giải từng bước + mẹo nhớ (tip) cho từng câu**
- Nguồn tham khảo: [vietjack.com](https://vietjack.com), [loigiaihay.com](https://loigiaihay.com)
- **Hoạt hình MỌI GIÂY** (bằng chứng QA: mọi cặp frame cách 1 giây đều khác biệt ≥ 27%)
- **Nhạc nền chế tác riêng** (lo-fi 96 BPM, sinh bằng mã - royalty-free), loop vô hạn, đồng bộ với equalizer trên màn hình

## Cấu trúc mã nguồn

```
video-studio/
├── src/
│   ├── content/          # Ngân hàng câu hỏi 4 môn (dữ liệu)
│   │   ├── ngu-van.ts
│   │   ├── toan.ts
│   │   ├── vat-li.ts
│   │   └── tieng-anh.ts
│   ├── render/
│   │   ├── fonts.ts      # Đăng ký font (DejaVu - hỗ trợ tiếng Việt)
│   │   ├── draw.ts       # Hiệu ứng: hạt, confetti, equalizer, stamp đáp án...
│   │   ├── scenes.ts     # Vẽ từng loại cảnh (intro/section/question/commit/outro)
│   │   └── frame.ts      # Render 1 frame → JPEG
│   ├── audio/music.ts    # Trình sinh nhạc nền (WAV 40s loop)
│   ├── timeline.ts       # Dựng timeline + chuẩn hóa > 90 phút
│   ├── worker.ts         # Worker render dải frame → mp4 (song song)
│   └── cli.ts            # info | render | concat | mux | preview | pipeline
└── .github/workflows/render-video.yml   # Pipeline GitHub Actions
```

## Lệnh thường dùng

```bash
cd video-studio
npm ci
npm run build

node dist/cli.js info                 # thống kê (bắt buộc > 90 phút)
node dist/cli.js preview --seconds 45 # render nhanh 45s để xem
node dist/cli.js pipeline --count 6   # render FULL 100 phút (6 segment song song)
```

## GitHub Actions (`.github/workflows/render-video.yml`)

- **Pull Request** → render preview 45 giây (artifact) để review trước khi merge
- **Push vào `main` / chạy tay** → 6 job render song song → ghép → lồng nhạc → **upload lên release duy nhất**
  `hk1-2026-2027`, **sắp xếp theo kích thước MP4 lớn nhất trước** (`gh release upload --clobber`)

## Thiết kế hình ảnh (mô phong kênh YouTube giáo dục hàng đầu)

- Thẻ câu hỏi lớn, badge (điểm · mức độ · chủ đề · dạng bài)
- Máy chữ khi hiện đề, phương án trượt vào so le, **vòng đếm ngược** suy nghĩ
- **Stamp đáp án** nẩy弹性 + tia lấp lánh, phương án đúng phát sáng xanh
- Lời giải hiện dần từng dòng, thẻ **★ MẸO NHỚ** vàng
- Background aurora chuyển động + sao bay + equalizer phản ứng nhịp 96 BPM
- Confetti ở mở đầu, cam kết và kết thúc
