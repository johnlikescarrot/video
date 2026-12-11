# BÁO CÁO NGHIÊN CỨU

> Nghiên cứu trước khi xây dựng pipeline tạo video cho nhiệm vụ:
> "Tạo video chất lượng cao, thời lượng dài nhất có thể, bao gồm TẤT CẢ các câu hỏi
> từ Đề kiểm tra cuối học kỳ I môn Ngữ văn lớp 10 (Năm học 2026–2027), vượt quá 90 phút,
> đồng bộ hóa mọi thay đổi qua Pull Request."

---

## 1. Nghiên cứu repo `nexu-io/open-design`

**Nguồn:** https://github.com/nexu-io/open-design
**Thông tin chung:** Apache-2.0 · TypeScript · 112k stars · 12.6k forks · 3.894 commits · 2.916 nhánh.
Mô tả: *"The 1st Collaborative AI Design Agent Workspace. Local-first and open source.
Create motion, prototypes, websites, apps, dashboards, presentations, images, and videos
with your team and AI agents."*

### 1.1. Kiến trúc tổng thể (đọc toàn bộ README + cây thư mục gốc)

| Tầng | Công nghệ / Thành phần |
|---|---|
| Frontend | Next.js 16 App Router + React 18 + TypeScript |
| Daemon | Node 24 · Express · SSE streaming · better-sqlite3 |
| Desktop | Electron shell + sandboxed renderer + sidecar IPC |
| Preview | iframe srcdoc sandboxed; filesystem-backed project files |
| Export | HTML (inlined) · PDF · PPTX · ZIP · Markdown · **MP4 (HyperFrames)** |
| Lifecycle | `pnpm tools-dev` (start / stop / run / status / logs / inspect) |

Cây thư mục chính: `.claude-plugin/`, `.github/`, `apps/`, `design-browser-task-handoff.md`,
`design-systems/` (151 gói DESIGN.md), `design-templates/`, `docs/`, `figma-plugin/`,
`plugins/` (277 plugin chính thức + 183 ví dụ), `prompt-templates/` (93 prompt tạo ảnh/video),
`skills/` (100+ skill), `shells/`, `specs/`, `story/`, `templates/`, `tools/`.

### 1.2. Khả năng tạo VIDEO (quan trọng nhất cho nhiệm vụ này)

- **HyperFrames** – framework video HTML→MP4 mã nguồn mở của HeyGen, tích hợp dạng
  `design-templates/hyperframes/` (mode `video`). Agent viết **HTML + CSS + GSAP**,
  HyperFrames render sang MP4 xác định (deterministic) qua **headless Chrome + FFmpeg**.
- Skill `hyperframes/SKILL.md` khẳng định: *"HTML is the source of truth for video"* –
  composition là HTML có `data-*` timing, timeline GSAP, CSS tạo diện mạo; framework lo
  clip visibility, media playback, timeline sync. Có lệnh `init / lint / preview / render / transcribe / tts`.
- **Prompt TTS** ("voiceover") và **caption đồng bộ word-by-word** được hỗ trợ sẵn
  (mẫu `hyperframes-tiktok-karaoke-talking-head.json`).
- 11 template HyperFrames + 39 prompt Seedance kèm repo; 63 plugin `video-templates/`
  (HyperFrames / Seedance / Veo); tích hợp Seedance 2.0, Veo 3, Sora 2, Kling 2, Suno v5/Lyria 2.
- Template mẫu có thời lượng ngắn (4–30 giây) – **không** phù hợp trực tiếp cho video >90 phút:
  render frame-by-frame bằng headless Chrome cho 90+ phút (≈162.000 frame @30fps) sẽ vượt
  ngân sách CI. Do đó bài toán của ta cần cách tiếp cận thích nghi (xem §3).

### 1.3. Kỹ thuật / quy trình值得 học hỏi (đáng học hỏi)

- **Bốn mặt phẳng mở rộng:** `plugins/` (workflow chạy được) · `skills/` (SKILL.md)
  · `design-templates/` (blueprint render) · `design-systems/` (thương hiệu DESIGN.md) –
  mọi thứ đều là thư mục portable, version được bằng Git.
- **Đóng góp qua PR:** CONTRIBUTING.md yêu cầu `pnpm guard && pnpm typecheck`,
  template PR, agent-flow `gh issue develop` → làm việc → `gh pr create --fill`.
- **CI/CD:** `.github/workflows/` gồm ~60 workflow: `ci.yml`, `metrics.yml`
  (tự regen SVG chỉ số hằng ngày bằng lowlighter/metrics), `visual-baseline.yml`,
  `bake-plugin-previews*.yml`, `cut-release*.yml`, `release-*.yml`, `docker-image.yml`,
  `fork-pr-workflow-approval.yml`, `stale-issues.yml`… → mô hình: **mỗi thay đổi đi qua
  PR + checks tự động, việc phát hành tách riêng bằng workflow có trigger rõ ràng.**
- **Định danh thiết kế:** hướng "editorial/Swiss", DESIGN.md làm hợp đồng thương hiệu,
  bảng `DESIGN.md`-only → token CSS. Ta áp dụng tinh thần này: một theme thị giác duy nhất
  (màu, font, nhịp khoảng trắng) cho toàn bộ video.

### 1.4. Kết luận rút ra cho dự án

1. Tách **nội dung** (đề bài, lời bình giảng) khỏi **render** (slide + TTS + encode) –
   giống OpenDesign tách design-template khỏi design-system.
2. Render **xác định** (deterministic): cùng input → cùng output; có thể kiểm thử.
3. Dùng GitHub Actions như họ dùng `metrics.yml`/`ci.yml`: build tự động trên `main`,
   artifact + step summary, mọi thay đổi qua PR.
4. Giữ pipeline "agent-native": nội dung do AI biên soạn, code render minh bạch, mở rộng được.

---

## 2. Phân tích tài liệu `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`

**File:** `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` (33.855 bytes,
trích xuất văn bản: `docs/docx-extract.txt`, 5.145 ký tự).

Nội dung gồm 2 phần:

### 2.1. I. Ma trận đề kiểm tra

- Môn: Ngữ văn – Lớp 10; **Thời gian: 90 phút; Hình thức: Tự luận 100%; Tổng: 10,0 điểm.**

| TT | Kĩ năng | Nội dung | Biết | Hiểu | Vận dụng | Tổng |
|---|---|---|---|---|---|---|
| 1 | Đọc hiểu | Văn bản thơ trữ tình hiện đại | 6 câu (3,0 đ) | 3 câu (2,0 đ) = 0,5+0,5+1,0 | 1 câu (1,0 đ) | **6,0 đ (60%)** |
| 2 | Viết | Thuyết phục người khác từ bỏ một thói quen hay một quan niệm | 1* (1,0 đ) | 1* (1,0 đ) | 1* (2,0 đ) | **4,0 đ (40%)** |
| | | **Tổng** | 40% (4,0) | 30% (3,0) | 30% (3,0) | **100% (10,0)** |

→ **Tổng số câu hỏi của đề = 10 câu Đọc hiểu + 1 câu Viết = 11 câu hỏi.**

### 2.2. II. Bản đặc tả đề kiểm tra (yêu cầu theo mức độ)

**Đọc hiểu (10 câu):**
- *Biết (6 câu/3,0 đ):* nhận biết thể thơ, bố cục; nhận biết từ ngữ, hình ảnh tiêu biểu,
  cách gieo vần, ngắt nhịp, đối, biện pháp tu từ; xác định nhân vật trữ tình & đối tượng
  trữ tình; nhận biết biểu hiện trực tiếp của tình cảm, cảm xúc, giọng điệu.
- *Hiểu (3 câu/2,0 đ):* phân tích & đánh giá giá trị thẩm mĩ, tác dụng biểu đạt của yếu tố
  nghệ thuật (từ ngữ, hình ảnh, vần, nhịp, đối, tu từ); lí giải tình cảm, tâm trạng qua ngôn
  từ, hình ảnh; nêu cảm hứng chủ đạo, chủ đề, tư tưởng, thông điệp.
- *Vận dụng (1 câu/1,0 đ):* rút bài học về cách nghĩ, ứng xử; liên hệ so sánh với tác phẩm
  đã học **(trong Bài 2: Vẻ đẹp của thơ ca)**; bày tỏ rung động, quan điểm cá nhân trước
  vẻ đẹp thiên nhiên, con người, cuộc sống.

**Viết (1 câu tích hợp 3 mức, 4,0 đ):**
- *Biết (1,0):* xác định đúng vấn đề nghị luận về tuổi trẻ; xác định mục đích & đối tượng;
  cấu trúc 3 phần (Mở–Thân–Kết) của văn nghị luận xã hội.
- *Hiểu (1,0):* triển khai hệ thống luận điểm (biểu hiện → lí do cần từ bỏ → cách từ bỏ);
  lí lẽ + bằng chứng thực tiễn; mạch lạc, chuẩn chính tả.
- *Vận dụng (2,0):* giọng điệu thuyết phục (cảm thông, tôn trọng, không hô hào);
  bằng chứng tích cực, dự đoán & hóa giải tâm lí e ngại; linh hoạt biểu cảm/miêu tả/tự sự
  + biện pháp tu từ; suy nghĩ độc lập, góc nhìn sáng tạo.
- *Ghi chú:* kí hiệu `1*` = câu tự luận tích hợp cả 3 mức, chấm theo tiêu chí Hướng dẫn chấm.

---

## 3. Thiết kế thích nghi cho video >90 phút (kết hợp 2 nguồn nghiên cứu)

| Yếu tố | Quyết định | Lý do |
|---|---|---|
| Nguồn câu hỏi | **Toàn bộ 11 câu** từ ma trận/đặc tả — đã đối chiếu và thông nhất với `content/de-thi.md` trên `main`: ngữ liệu đọc hiểu = **"Mùa xuân chín" – Hàn Mặc Tử** (thuộc Bài 2 *Vẻ đẹp của thơ ca*, thơ thất ngôn, thuộc phạm vi công cộng), 10 câu Đọc hiểu + 1 câu Viết | Ma trận không nêu bài thơ cụ thể; lựa chọn này do các PR trên `main` ấn định và được release notes, README thống nhất — nhánh này tái sử dụng, không tạo đề trùng |
| Kiểu render | **Slide PNG (PIL) + audio TTS (edge-tts vi-VN) + FFmpeg** | Giữ tinh thần HyperFrames "render xác định", nhưng bỏ headless-Chrome frame-by-frame để render được >90 phút trong ngân sách CI |
| Chất lượng | 1920×1080@30fps, CRF 18–20, AAC 128k, font DejaVu (đủ dấu tiếng Việt), theme editorial tối + điểm nhấn vàng | "Chất lượng cao" theo nghĩa chữ sắc nét, giọng đọc tự nhiên, nội dung chuẩn |
| Thời lượng | Nội dung ~80–90 nghìn ký tự lời bình + giãn trang + cơ chế **bảo đảm thời lượng** (nếu <target thì nới khoảng nghỉ / chậm tốc độ đọc một chút) | Vượt chắc chắn mốc 90 phút, hướng tới "dài nhất có thể" (~100+ phút) |
| Đồng bộ thay đổi | **Mọi thay đổi qua PR → merge → GitHub Actions tự build trên `main`** | Đúng yêu cầu, tránh chạm giới hạn công cụ một lượt |
| CI | Workflow `build-video.yml`: cài ffmpeg/Pillow/edge-tts → build → kiểm tra duration > 90:00 → upload artifact + step summary | Mô hình CI giống `ci.yml`/`metrics.yml` của open-design |

---

## 4. Nguồn tham khảo

- https://github.com/nexu-io/open-design (README đầy đủ, `design-templates/hyperframes/SKILL.md`, `.github/workflows/`)
- File đính kèm: `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` (trích xuất: `docs/docx-extract.txt`)
- Ngữ liệu "Mùa xuân chín" – Hàn Mặc Tử (khoảng 1937–1938, phần *Hương thơm* trong tập
  *Đau thương* / *Thơ Điên*): đối chiếu Wikipedia tiếng Việt, vanvn.net, vietjack.com,
  tailieumoi.vn (thể thất ngôn 4 khổ × 4 câu, nhịp 4/3; Hàn Mặc Tử 1912–1940)
- Chương trình GDPT 2018 – sách *Kết nối tri thức với cuộc sống*, Ngữ văn 10 Tập 1:
  Bài 2 "Vẻ đẹp của thơ ca" (Thu hứng, Mùa xuân chín, Tiếng thu…), Bài 3 "Nghệ thuật thuyết
  phục trong văn nghị luận" (Viết bài luận thuyết phục từ bỏ thói quen/quan niệm).
