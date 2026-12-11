# Nghiên cứu & Phân tích nguồn

Tài liệu này ghi lại kết quả nghiên cứu hai nguồn dữ liệu chính của dự án:
(1) repository `nexu-io/open-design` trên GitHub và (2) tài liệu
`MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`. Từ đó rút ra các quyết định
thiết kế cho pipeline dựng video bằng GitHub Actions.

---

## 1. Repository `github.com/nexu-io/open-design`

### 1.1. Tổng quan (đã đọc toàn bộ README 748 dòng + cấu trúc repo)

| Thuộc tính | Giá trị |
|---|---|
| Mô tả | "The 1st Collaborative AI Design Agent Workspace. Local-first and open source." |
| Ngôi sao / Fork | ~112k ★ / 12.6k |
| License | Apache-2.0 |
| Branch chính | `main` — 3.894 commits, 2.916 branches, 52 tags |
| Quy mô | ~3,6 GB (`size: 3663662` KB) |
| Website | https://open-design.ai |

OpenDesign là không gian làm việc hợp tác cho AI design agent: nhận brief →
agent (Claude Code, Codex, Cursor, Copilot, DeepSeek Harness, …) tạo prototype /
deck / image / video / audio trong cùng một workspace, chia sẻ phản hồi và iterate.

### 1.2. Cấu trúc top-level (đã liệt kê qua GitHub API)

```
.claude-plugin/ .claude/ .github/ apps/ assets/ charts/ clipper/ craft/
data/ deploy/ design-browser-task-handoff.md design-systems/ design-templates/
docs/ e2e/ figma-plugin/ mocks/ package.json packages/ plugins/
prompt-templates/ scripts/ shells/ skills/ specs/ story/ templates/ tools/
ui-audit/ AGENTS.md CHANGELOG.md CLAUDE.md CONTEXT.md CONTRIBUTING.md
QUICKSTART.md README.md TRANSLATIONS.md …
```

### 1.3. Các subsystem liên quan đến tạo VIDEO (mục tiêu nghiên cứu chính)

1. **HyperFrames** — framework video "agent-native" (HeyGen OSS, Apache-2.0):
   agent viết HTML + CSS + GSAP → render deterministic MP4 qua **headless Chrome
   + FFmpeg**. Được tích hợp đầu tiên-class trong OpenDesign (`design-templates/hyperframes/`),
   ghép với Seedance 2.0 / Veo 3 / Sora 2 / Kling 2 (t2v/i2v) và Suno v5 / Lyria 2 (audio).
   Có 11 HyperFrames template + 39 Seedance prompt trong repo.
2. **63 `video-templates/` plugins** (HyperFrames / Seedance / Veo) trong
   `plugins/_official/video-templates/`.
3. **Skills liên quan video/audio**: `remotion`, `sora`, `fal-video-edit`,
   `fal-kling-o3`, `fal-lip-sync`, `speech` (TTS – curated từ openai/skills),
   `venice-video`, `venice-audio-speech`, `minimax-docx`, `youtube-clipper`,
   `stitch-loop`, `gif-sticker-maker`, cùng các template video theo ngành
   (`weread-year-in-review-video-template`, `8-bit-orbit-video-template`,
   `swiss-user-research-video-template`, `motion-design`, `motion-lab`…).
4. **Skills protocol** (`docs/skills-protocol.md`): mọi skill là thư mục
   self-contained có `SKILL.md` (frontmatter: name, description, triggers,
   `od.mode`) — mô hình "nội dung = dữ liệu có cấu trúc" được áp dụng tương tự
   ở dự án này (`content/*.json` + `scripts/`).
5. **Export surface**: HTML · PDF · PPTX · ZIP · Markdown · **MP4 (HyperFrames)**.

### 1.4. Kĩ thuật CI/CD của OpenDesign (đã liệt kê `.github/workflows/`)

Repo có 50+ workflow: `ci.yml`, `e2e-*`, `visual-baseline.yml`,
`cut-release.yml`, `release-stable.yml`, `metrics.yml` (sinh badge hằng ngày),
`docker-image.yml`, `catalog-publish.yml`, `bake-plugin-previews-*.yml`,
`fork-pr-workflow-approval.yml`, `stale-issues.yml`, …
Đặc điểm chung: **mọi thay đổi đi qua Pull Request + checks**, release được
tạo bằng workflow chuyên biệt, artifact/metrics được publish tự động.

### 1.5. Quy trình đóng góp dành cho agent (README → `CONTRIBUTING.md`)

```
clone → branch (`gh issue develop`) → code → `pnpm guard && pnpm typecheck`
     → test → `gh pr create --fill` → review → merge
```

### 1.6. Rút ra cho dự án này

| Học từ open-design | Áp dụng tại đây |
|---|---|
| Render deterministic (không dùng AI video): hình + audio → FFmpeg | Slide PIL + TTS + FFmpeg segment/concat |
| "Skills" tách content khỏi engine | `content/*.json` tách khỏi `scripts/` |
| Mọi thay đổi qua PR + CI checks | 3 PR tuần tự, workflow validate thời lượng ≥ 90 phút |
| Publish artifact/MP4 tự động | `actions/upload-artifact` + `gh release create` |
| CI có workflow chuyên biệt, timeout rõ ràng | `build-video.yml`: timeout 300 phút, concurrency group |

> Lưu ý: repo `open-design` không được clone vào workspace (3,6 GB); nghiên cứu
> được thực hiện qua trang README đầy đủ, GitHub API (`gh api`) cho cây thư mục,
> `.github/workflows/`, `skills/`, `docs/` và đọc các skill liên quan.

---

## 2. Tài liệu `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`

### 2.1. Trích xuất

File được giải nén (`word/document.xml`) và trích toàn bộ văn bản
(112 đoạn, 3.808 ký tự). Nội dung gồm 2 phần đúng như tiêu đề:

- **I. MA TRẬN ĐỀ KIỂM TRA**
- **II. BẢN ĐẶC TẢ ĐỀ KIỂM TRA**
- **Ghi chú** về kí hiệu `(1*)`.

### 2.2. Ma trận đề (bảng I)

| TT | Kĩ năng | Nội dung | Biết | Hiểu | Vận dụng | Tổng |
|---|---|---|---|---|---|---|
| 1 | Đọc hiểu | Văn bản thơ trữ tình hiện đại | 6 câu (3,0đ) | 3 câu (2,0đ) (0,5+0,5+1,0) | 1 câu (1,0đ) | 6,0đ (60%) |
| 2 | Viết | Thuyết phục từ bỏ thói quen/quan niệm | 1* (1,0đ) | 1* (1,0đ) | 1* (2,0đ) | 4,0đ (40%) |
| | **Tổng** | | **40% (4,0đ)** | **30% (3,0đ)** | **30% (3,0đ)** | **100% (10,0đ)** |

- Thời gian: **90 phút**, hình thức: **Tự luận 100%**, tổng **10,0 điểm**.
- `(1*)` = một câu tự luận tích hợp cả 3 mức (Biết 1,0 + Hiểu 1,0 + Vận dụng 2,0).

### 2.3. Danh sách CÂU HỎI suy ra (11 câu — dùng nguyên văn trong video)

Từ số câu × mức độ của ma trận + các gạch đầu dòng bản đặc tả:

| # | Mức | Điểm | Câu hỏi (theo bản đặc tả) |
|---|---|---|---|
| Câu 1 | Biết | 0,5 | Thể thơ + bố cục bài thơ trữ tình hiện đại |
| Câu 2 | Biết | 0,5 | Từ ngữ, hình ảnh tiêu biểu + giá trị biểu đạt |
| Câu 3 | Biết | 0,5 | Cách gieo vần, ngắt nhịp, đối |
| Câu 4 | Biết | 0,5 | Biện pháp tu từ + tác dụng |
| Câu 5 | Biết | 0,5 | Nhân vật trữ tình & đối tượng trữ tình |
| Câu 6 | Biết | 0,5 | Biểu hiện trực tiếp tình cảm, cảm xúc, giọng điệu |
| Câu 7 | Hiểu | 0,5 | Phân tích/đánh giá giá trị thẩm mĩ yếu tố nghệ thuật |
| Câu 8 | Hiểu | 0,5 | Lí giải tình cảm qua ngôn từ, hình ảnh thơ |
| Câu 9 | Hiểu | 1,0 | Cảm hứng chủ đạo, chủ đề, tư tưởng, thông điệp |
| Câu 10 | Vận dụng | 1,0 | Bài học + liên hệ Bài 2 "Vẻ đẹp của thơ ca" + rung động cá nhân |
| Câu 11 | Tích hợp | 4,0 | Viết bài nghị luận thuyết phục từ bỏ thói quen/quan niệm |

Kiểm tra cộng điểm: 6×0,5 + (0,5+0,5+1,0) + 1,0 + 4,0 = **10,0 điểm** ✓
Số câu Đọc hiểu = 6+3+1 = **10 câu** ✓ (6,0 điểm) + **1 bài Viết** (4,0 điểm).

### 2.4. Bản đặc tả (bảng II) — 19 gạch đầu dòng năng lực

- **Đọc hiểu** (10 câu): Biết 4 yêu cầu, Hiểu 3 yêu cầu, Vận dụng 3 yêu cầu.
- **Viết** (1 bài): Biết 3 yêu cầu, Hiểu 3 yêu cầu, Vận dụng 3 yêu cầu.
 Toàn bộ 19 bullet được đưa **nguyên văn** vào video (`content/exam.json →
  competencies`) và được lồng ghép làm lời dẫn cho các câu hỏi tương ứng.

---

## 3. Quyết định thiết kế pipeline video

1. **Nội dung = JSON có cấu trúc** (`content/exam.json`, `content/narration.json`,
   `content/theory.json`) — tách bạch "đề bài/đáp án" khỏi "cơ chế dựng video".
2. **Slide 1920×1080** vẽ bằng Pillow, font Noto Sans (CI) / DejaVu (local) —
   phủ đủ dấu tiếng Việt; 7 loại slide: title, section, content, question,
   table, index, timer.
3. **TTS tiếng Việt có fallback**: `edge-tts (vi-VN-NamMinhNeural)` → `gTTS` →
   `espeak-ng` (cài sẵn trong workflow) — chống lỗi mạng/limit.
4. **FFmpeg** ghép từng segment (slide + audio) rồi `concat -c copy`;
   encode `libx264 -preset veryfast -tune stillimage -crf 27 -r 10`,
   audio `aac 64k` — tối ưu cho slide tĩnh, dung lượng nhỏ, chất lượng 1080p.
5. **Bảo đảm thời lượng**: `--min-duration 5400` (90 phút) là ràng buộc cứng
   (exit 2 nếu vi phạm); `--target 14400` (4 giờ) đạt được bằng khối "luyện tập
   có đồng hồ" chèn trước slide kết.
6. **Phủ đủ 11 câu hỏi**: builder gắn `qid` cho mọi segment; kiểm tra
   11/11 trước khi encode, in vào `output/report.json` và GitHub Step Summary.
7. **GitHub Actions** dựng video: upload artifact (90 ngày) + `gh release create`.
