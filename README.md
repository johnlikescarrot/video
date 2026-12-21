# Video ôn thi cuối kì 1 – Lớp 10 (Năm học 2026–2027)

Video MP4 **dài hơn 90 phút** (95.9 phút), **hoạt hình MỖI GIÂY**, có **nhạc nền** tự sinh,
bao gồm **TẤT CẢ câu hỏi** theo ma trận đề kiểm tra cuối học kì I 2026–2027 của **4 môn**,
dựng hoàn toàn bằng **TypeScript** và build tự động qua **GitHub Actions**.

## Nguồn nghiên cứu

| Nguồn | Nội dung dùng |
|---|---|
| [vietjack.com](https://vietjack.com) | Dạng đề, câu hỏi mẫu Toán 10 / Văn 10 HK1 2026–2027, hướng dẫn chấm nghị luận |
| [loigiaihay.com](https://loigiaihay.com) | Cấu trúc đề, dạng bài trắc nghiệm & tự luận các môn lớp 10 |
| `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` | Ma trận Văn 10: Đọc hiểu 6,0đ (60%) + Viết 4,0đ (40%), tỉ lệ 40–30–30 |
| `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx` | Ma trận Toán 10 KNTT: 12 TN + 2 Đ/S (16 ý) + 6 TLN = 34 câu |
| `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf` | Ma trận Vật lí 10: 18 câu TN (70%) + 2×4 ý + 2 câu vận dụng (30%) |
| `_K10_MA TRẬN CK1.docx` | Ma trận Tiếng Anh 10: Nghe–Đọc–Viết–Nói, 5 chủ đề, ngữ pháp trọng tâm |
| [nexu-io/open-design](https://github.com/nexu-io/open-design) | Thiết kế giao diện/ hiệu ứng theo phong cách design workspace hiện đại |

## Cấu trúc video (114 cảnh, 98 câu hỏi)

1. **Intro** (32s) – 4 môn, cam kết "mọi giây đều có hoạt hình"
2. **Ngữ Văn 10** – Đọc hiểu "Tây Tiến" (10 câu: 6 Biết + 3 Hiểu + 1 Vận dụng) + Nghị luận thuyết phục (4 phần: đề bài → bố cục → lí lẽ → tiêu chí 10 điểm → bài mẫu)
3. **Toán 10 KNTT** – 12 câu TN 4 lựa chọn + 2 câu Đúng/Sai (4 ý mỗi câu) + 6 câu trả lời ngắn
4. **Vật lí 10** – 18 câu TN (Động học + Động lực học) + 2 câu×4 ý + 2 câu tự luận vận dụng
5. **Tiếng Anh 10** – Nghe hiểu (2 dạng) + Từ vựng + Ngữ pháp + Đọc hiểu (2 dạng) + Viết (sắp xếp, đoạn văn mẫu) + Nói (mẫu trả lời)
6. Sau mỗi môn: **bảng điểm 10/10** + **mẹo ôn tập**; xen kẽ **chuyển cảnh wipe**
7. **Outro** – pháo hoa, chúc thi tốt

Mỗi câu hỏi có: đề bài typewriter → phương án xuất hiện lần lượt → **đồng hồ đếm ngược "SUY NGHĨ"** →
lộ đáp án (pháo hoa) → **lời giải chi tiết** từng dòng → chip điểm.

## Kỹ thuật

- **TypeScript** + `@napi-rs/canvas` (Skia) render từng frame 1280×720 @ 24fps → rawvideo → `libx264` (MP4)
- **138,048 frames**, render **2 đoạn song song** rồi ghép (concat) + trộn nhạc AAC
- **Nhạc nền lo-fi** sinh 100% bằng code: hợp âm I–V–vi–IV, pad/bass/kick/hat/melody/arp, fade in/out → AAC 192kbps
- Font DejaVu Sans (phủ đầy đủ dấu tiếng Việt + ký hiệu toán √ ∀ ∈ ℝ …)
- Timeline tự động đảm bảo **> 90 phút** (mục tiêu 96 phút)

## Build locally

```bash
npm ci
npm run typecheck      # kiểm tra kiểu
npm run build:video    # sinh nhạc + render + trộn → dist/video.mp4 (~30-60 phút trên 2 nhân)
```

Chạy từng phần:

```bash
npm run build:audio                    # chỉ nhạc → dist/music.m4a
FRAMES=0-240 npx tsx src/main.ts       # render thử 10 giây đầu
ONLY=render npx tsx src/main.ts        # chỉ render (bỏ qua nhạc)
SEGMENTS=4 npx tsx src/main.ts         # render 4 đoạn song song
```

## CI/CD (GitHub Actions)

Workflow `.github/workflows/build-video.yml`:

- **Pull Request** → typecheck + smoke render 2 giây (không bao giờ merge code lỗi)
- **Push main / workflow_dispatch** → build full MP4 → upload artifact
- **workflow_dispatch** → tự động tải `dist/video.mp4` + `dist/music.m4a` lên
  **bản phát hành GitHub duy nhất** (`video-hk1-lop10-2026-2027`)

## Quy trình PR

```bash
git push origin arena/e2655481-video
gh pr create --title "Video ôn thi cuối kì 1 lớp 10 - 96 phút" --body "..."
gh pr merge <số> --merge    # luôn sync mọi thứ qua PR
```

---

## 📦 Một release duy nhất (bắt buộc)

**TẤT CẢ video của dự án phải nằm trong MỘT release duy nhất:**
[`on-thi-cuoi-ky-I-lop-10-2026-2027`](https://github.com/johnlikescarrot/video/releases/tag/on-thi-cuoi-ky-I-lop-10-2026-2027)
(hiện chứa toàn bộ MP4 của mọi pipeline, sắp xếp theo dung lượng giảm dần).

- Workflow **`consolidate-release.yml`** (workflow_dispatch) tự động: tải mọi asset
  từ mọi release khác → gắn vào release đích (đổi tên nếu trùng) → xóa release rỗng.
  Chạy lại bất kỳ lúc nào sau khi có release mới:
  `gh workflow run consolidate-release.yml`
- **Không tạo release mới** khi render — hãy `gh release upload` vào release đích.

## 🎬 Pipeline 93 phút (93 câu hỏi, 4 môn) — mã nguồn gốc

```bash
npm ci
npx tsx src/index.ts                    # → dist/On-thi-cuoi-ky-I-lop-10-2026-2027.mp4
npx tsx src/index.ts --quick 45         # bản xem trước 45 giây
npx tsx src/probe.ts 70 1200 3000       # xuất PNG khung hình để QA
```

- Timeline: 155 cảnh · **93.0 phút** · 93 câu hỏi · 4 môn (`src/timeline-hk1.ts`,
  nội dung trong `src/content-hk1/`) — cổng CI bắt buộc ≥ 90 phút.
- Nhạc synth loop (`src/video-music.ts`), render canvas → rawvideo → libx264
  (`src/video-render.ts`), hoạt hình mỗi giây (`src/scenes.ts`, `src/anim.ts`).
- Workflow CI: `.github/workflows/build-video.yml` (typecheck → gate ≥90′ → render
  1080p → ffprobe ≥5400s → artifact → upload release duy nhất).
