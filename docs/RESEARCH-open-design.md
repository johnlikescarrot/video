# Nghiên cứu: nexu-io/open-design — áp dụng cho video "Đề kiểm tra cuối HK I Ngữ văn 10"

> Tài liệu này tóm tắt kết quả nghiên cứu **toàn bộ** repository
> [`github.com/nexu-io/open-design`](https://github.com/nexu-io/open-design)
> (clone depth-1 tại thời điểm 2026-12-11, commit `5898d2f`, 3.894 commits,
> 112k stars, license Apache-2.0) và rút ra các nguyên tắc thiết kế được áp dụng
> trực tiếp vào pipeline dựng video trong repo này.

---

## 1. Tổng quan repository

**OpenDesign** là "workspace thiết kế cộng tác cho AI agent" — local-first, open
source. Repo không chứa một ứng dụng duy nhất mà là một **hệ sinh thái 4 lớp**
(portable, versionable):

| Lớp | Vị trí | Quy mô (số file) | Vai trò |
|---|---|---|---|
| Functional skills | `skills/` | 456 | Hành vi agent tái sử dụng, theo convention `SKILL.md` (Agent Skills) |
| Design templates | `design-templates/` | 754 | Blueprint render (prototype / deck / image / video / audio) |
| Plugins | `plugins/_official/` + `community/` | 2.191 | Workflow chạy được, manifest `open-design.json` |
| Design systems | `design-systems/` | (thuộc plugins) | 151 gói thương hiệu quanh hợp đồng `DESIGN.md` |

Kiến trúc runtime: **Next.js 16** (UI) → **daemon Express + SQLite** (local,
chỉ bind 127.0.0.1, BYOK proxy có SSRF-guard) → spawn coding-agent CLI
(26 runtime definition) → artifact HTML/PDF/PPTX/MP4.

Điều đáng chú ý nhất cho dự án của chúng ta: repo này **không ship model AI** —
agent có sẵn trên máy (Claude Code, Codex, Cursor…) là "design engine". Tương
tự, pipeline video của chúng ta không phụ thuộc API trả phí: dựng hình bằng
Pillow, âm thanh bằng edge-tts, ghép bằng FFmpeg — tất cả deterministic.

## 2. Các đường tạo video trong OpenDesign

Repo có **nhiều đường tạo video**, mỗi đường một trade-off:

### 2.1 HyperFrames (đường chính, `design-templates/hyperframes/`, `skills/video-hyperframes/`)

- Framework HTML→MP4 mã nguồn mở của HeyGen (`heygen-com/hyperframes`).
- **HTML là nguồn sự thật**: composition = HTML + `data-*` timing + GSAP
  timeline + CSS. Renderer headless Chrome + FFmpeg ra MP4 deterministic.
- Quy ước frame (từ `skills/video-hyperframes/SKILL.md`):
  - Mỗi frame một khái niệm/shot: chữ + cấu trúc hình (tâm điểm, tỷ lệ vàng, luật ba).
  - Ký hiệu ẩn `<!-- frame:N duration:3000 transition:fade -->` để render script đọc.
  - Frame 1 là *hook* (dữ liệu / câu hỏi), frame 2..N là luận chứng, cuối là kết + CTA.
  - Chữ **cực lớn**, một câu thôi, đừng堆砌; một bộ phim màu thống nhất
    (nền tối + 1 màu nhấn neon); có progress bar ở góc.
  - Metadata `HYPERFRAMES_META` (JSON duration/transition/sceneSummary) để chuyển tiếp sang Remotion.

### 2.2 Remotion (`skills/remotion/`)

Programmatic video bằng React — "branded explainers, reproducible motion
graphics". Catalog entry, cần cài bundle upstream.

### 2.3 Speech / TTS (`skills/speech/`)

TTS bằng OpenAI API (cần key). Catalog entry trỏ về `github.com/openai/skills`.

### 2.4 Các template video khác

- `plugins/_official/video-templates/` (63 template): Seedance / Veo / Kling / Sora… — đều cần API key bên thứ ba.
- `skills/sora`, `skills/venice-video`, `skills/fal-*` — adapter model trả phí.
- `skills/video-downloader`, `skills/youtube-clipper`, `skills/gif-sticker-maker` — hậu kỳ/tái sử dụng.

### 2.5 Motion-design skill (`skills/motion-design/`) — cẩm nang craft

Đây là nguồn **giá trị nhất cho chất lượng video**, trích những nguyên tắc chính:

1. **Resolve một frame đại diện mạnh trước khi thêm chuyển động.** "A weak still
   will not be rescued by particles, camera shake or effects."
2. **Typography là đối tượng đồ họa**: scale, canh lề, ngắt dòng, khoảng trắng;
   *chọn font phủ đúng ngôn ngữ* (cover đúng ngôn ngữ!), đợi font sẵn sàng trước khi capture.
3. **Bảng màu nhỏ, tương phản có chủ đích**; một *material/world logic* duy nhất
   (editorial ink, folded paper, vector geometry…) mang xuyên suốt phim.
4. **Beat map**: `time → viewer takeaway → focal object → transformation → copy/audio → exit`.
   Time budget gồm cả entrance, reading hold, exit.
5. **Timing vs spacing**: timing đặt beat, spacing đặt gia tốc/khối lượng.
   Accent 120–220ms · phần tử chính 350–650ms · biến hình 600–1200ms · reveal lớn 900–1800ms.
6. **Choreograph attention**: 1 hành động chính mang ý tưởng; 2 layers phụ
   (weight/causality) và ambient chỉ khi cần; "Quiet scenes and reading holds may be genuinely still."
7. **Đổi action/relax**: giữ biến hình mạnh nhất cho ý trung tâm.
8. **"Never describe an unrendered video file as complete."** — bắt buộc render
   MP4 thật + kiểm tra playback trước khi giao.

## 3. GitHub Actions của open-design (55 workflow)

Đọc `.github/workflows/` cho thấy quy cách CI "nặng":

- `ci.yml`: trigger `pull_request` + `merge_group` + `workflow_dispatch` (input
  `ci_mode: full|hot`), `permissions:` minimal theo job, **concurrency group**
  + `cancel-in-progress: true` cho PR (ưu tiên commit head mới nhất).
- Phân tách release: `cut-release`, `release-gate`, `finalize-release`,
  `release-stable`, `release-rollback`… — mọi thứ qua PR, gate rõ ràng.
- Bot riêng cho hành vi PR: `pr-author-inactivity`, `stale-issues`,
  `fork-pr-workflow-approval` (approve workflow run cho fork).

**Áp dụng cho repo này:** một workflow `build-video` với
`workflow_dispatch` (chạy thủ công, chọn target minutes) + `push` paths
(`content/**`, `scripts/**`) để rebuild khi nội dung đổi; `permissions:
contents: write` chỉ vì cần tạo Release; `concurrency` chống chạy chồng;
assert duration & coverage ngay trong job (fail nhanh thay vì giao video sai).

## 4. Quyết định thiết kế cho video "Đề kiểm tra cuối HK I"

Áp dụng trực tiếp:

| Nguyên tắc từ open-design | Áp dụng trong dự án |
|---|---|
| HTML/frame là nguồn sự thật + metadata frame | `content/segments/*.json`: mỗi segment = 1 frame (kind, title, bullets, narration, min_seconds) — metadata.duration được render script đọc |
| Một frame một khái niệm, chữ lớn, một màu nhấn | Slide 1920×1080: 1 ý chính/slide, tối đa ~6 bullet, kicker gold `#F2C14E` trên nền mực `#0B1220→#111A2E` |
| Font phủ đúng ngôn ngữ (Be Vietnam Pro…) | Font bundle trong `fonts/`: Be Vietnam Pro (6 weight) + Playfair Display/Lora (variable) — phủ đủ dấu tiếng Việt, có OFL |
| Beat map + reading hold | Timeline: cover → ma trận → bản đặc tả → 11 câu hỏi (yêu cầu → gợi ý trả lời → *hold luyện tập*) → chiến lược → recap; hold có đếm giờ |
| Material/world logic duy nhất | "Editorial ink": giấy mực tối, kẻ mảnh, số serif lớn, progress bar vàng đồng nhất xuyên suốt |
| Motion-design: resolve frame trước, hold có thể "genuinely still" | Slide tĩnh + fade 0,4s đầu/cuối segment (đúng "reading hold"), không effects thừa |
| Render thật + verify (never claim unrendered) | Workflow build render MP4 thật, `report.json` assert `total_seconds > 5400` và đủ 11/11 câu hỏi trước khi upload artifact + release |
| CI: workflow_dispatch + concurrency + minimal perms | `.github/workflows/build-video.yml` |

**Điểm khác biệt có chủ đích:** HyperFrames/Remotion cần headless Chrome và
speech skill cần OpenAI key — không khả dụng trong sandbox (egress giới hạn
github/pypi/npm). Thay bằng: **Pillow dựng slide (deterministic) + edge-tts
(miễn phí, không key, có giọng vi-VN) + FFmpeg** — cùng triết lý "render
deterministic từ metadata", khác implementation.

## 5. Cấu trúc nội dung đề (từ DOCX)

Tài liệu `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` chứa **ma trận +
bản đặc tả** của "Đề kiểm tra cuối học kỳ I môn Ngữ văn lớp 10 (Năm học
2026–2027)": 90 phút, tự luận 100%, 10,0 điểm. Danh sách **tất cả câu hỏi**
trích ra được (chi tiết tại `content/questions.json`):

- **Đọc hiểu – Thơ trữ tình hiện đại (6,0đ · 60%)**
  - Câu 1–6 · mức **Biết** · 6 × 0,5đ = 3,0đ
  - Câu 7–9 · mức **Hiểu** · 0,5 + 0,5 + 1,0 = 2,0đ
  - Câu 10 · mức **Vận dụng** · 1,0đ
- **Viết – Thuyết phục từ bỏ thói quen/quan niệm (4,0đ · 40%)**
  - Câu 11 · tích hợp 1* (Biết 1,0 + Hiểu 1,0 + Vận dụng 2,0)
- Tổng: 40% Biết (4,0) – 30% Hiểu (3,0) – 30% Vận dụng (3,0) = 100% (10,0đ)

→ **11 câu hỏi**, video bắt buộc phủ đủ 11/11 (assert trong build).
