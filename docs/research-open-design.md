# Nghiên cứu `nexu-io/open-design` và cách áp dụng vào bộ video Ngữ văn 10

> Tài liệu này ghi lại những gì đã đọc trong kho **nexu-io/open-design** (OpenDesign,
> Apache-2.0, ~112k sao) và **cách từng ý tưởng được áp dụng cụ thể** vào pipeline
> video trong kho này. Mỗi mục đều có đường dẫn tới tệp gốc trong kho upstream.

## 1. OpenDesign là gì

OpenDesign là "collaborative AI design agent workspace", local-first: người dùng đưa
một *brief*, một coding agent (Claude Code, Codex, Cursor, DeepSeek Harness…) dựng ra
**artifact** — prototype, deck, template, design system, hoặc **video/motion** — trong
một project có thể chia sẻ, góp ý, lặp. Ba trụ cột:

1. **Skills** — đơn vị năng lực nguyên tử, đóng gói dưới dạng thư mục có `SKILL.md`
   (đúng chuẩn Claude Code Agent Skills).
2. **Design systems** — thư mục `design-systems/<name>/DESIGN.md` với schema 9 phần
   (color, typography, layout, components, …).
3. **Design templates** — entry trong catalogue render, mỗi template là một HTML
   artifact tự chứa.

Thống kê đọc được từ `git sparse-checkout` của kho (commit ngày 2026-12-11):

| Thành phần | Số lượng |
|---|---|
| `skills/*/SKILL.md` | **169** (7 thuộc `category: video`, 4 `slides`, 3 `poster`, 6 `card`, 1 `doc`, …) |
| `design-systems/*/` | **154** |
| `design-templates/*/` | **116** |
| `plugins/*/` | 6 bundle |
| `docs/**` | 342 tệp (architecture, spec, modes, skills-protocol, plugins-spec, …) |
| `packages/*` | 17 package TypeScript (daemon, contracts, plugin-runtime, …) |

## 2. Những tài liệu đã đọc

| Tệp | Điều rút ra |
|---|---|
| `README.md` | Định vị sản phẩm; bảng 26 agent CLI hỗ trợ; 4 nhóm demo (prototype, live artifact, deck, media). |
| `docs/skills-protocol.md` | Grammar frontmatter; quy tắc discovery; **skill ≠ design template**; compatibility promise với Agent Skills. |
| `docs/modes.md` | 6 tab tạo project ↔ 7 mode skill; media có `image`/`video`/`audio`. |
| `docs/architecture.md` | Topology web/daemon/desktop; HTTP+SSE; SQLite; sidecar. |
| `docs/plugins-spec.md` | Plugin = bundle phân phối quanh một `SKILL.md`; `open-design.json` là sidecar marketplace. |
| `docs/motion-templates/` | Catalogue motion reference + adaptation guide. |
| `skills/video-hyperframes/SKILL.md` | Hợp đồng **frame script**: N `<section class="frame">` 1920×1080, marker `<!-- frame:N duration:3000 transition:fade -->`, autoplay 3 s/frame, meta JSON cho Remotion. |
| `skills/motion-design/SKILL.md` | Motion craft: beat map, visual continuity, pacing, typography; "deliver both editable source and MP4". |
| `skills/frame-light-leak-cinema/SKILL.md` | Bảng màu film (nền tối + 1 accent ấm), letterbox, grain, typography serif lớn. |
| `skills/deck-swiss-international/SKILL.md` | 16-cột grid, 1 accent bão hòa, 22 layout khoá cứng. |
| `skills/swiss-user-research-video-template/SKILL.md` | Warm-paper editorial, thin rules, micro-interaction. |
| `skills/docx/SKILL.md`, `skills/doc/SKILL.md` | Cách đọc/ghi DOCX; đọc ma trận từ `.docx`. |
| `CONTEXT.md` | Từ điển domain: Project, Live Artifact, HyperFrames Composer Surface, … |

## 3. Bảy nguyên tắc đã áp dụng vào video này

### 3.1 Skill là hợp đồng, không phải gợi ý
OpenDesign biến năng lực thành `SKILL.md` có frontmatter + workflow + output contract.
**Áp dụng:** mỗi chương bài giảng là một module `content/lessons/cNN.py` có hợp đồng
`scenes(exam, wpm) -> list[Scene]`; engine `scripts/video_engine/` là runtime đọc hợp
đồng đó. Không có chương nào "vẽ tay" ngoài hợp đồng.

### 3.2 Design system trước, màn hình sau
Mọi template OD đọc `DESIGN.md` trước khi vẽ. **Áp dụng:** `scripts/video_engine/tokens.py`
là "DESIGN.md của video" — một palette Ink & Amber, một cặp chữ (Be Vietnam Pro + Lora),
một grid 12 cột, một thang chữ. 20 scene family đều compose từ token, không có mã màu
hay cỡ chữ nào viết tay trong scene.

### 3.3 Frame script + metadata (từ `video-hyperframes`)
OD yêu cầu marker `frame:N duration:… transition:fade` để một renderer khác (Remotion)
đọc lại được. **Áp dụng:** `Scene.to_meta()` + `Film.timeline()` xuất
`dist/timeline.json` gồm `id, kind, section, chapter, duration, narration_words,
start`; `dist/narration-manifest.json` là manifest để job render không cần lại TTS.
Đây đúng là "editable source + MP4" mà `motion-design/SKILL.md` đòi.

### 3.4 Motion có chủ đích, không trang trí
`motion-design` yêu cầu beat map và continuity. **Áp dụng:** mỗi frame là still +
Ken Burns 1,2 % + nhịp thở luminance; chuyển cảnh bằng dissolve 0,55 s; nhịp nghỉ
(`pad`, `hold`) khác nhau theo loại cảnh (cover 14 s, câu hỏi trong phòng thi 240–2100 s).

### 3.5 Editorial trên giấy ấm (từ `swiss-user-research` + `deck-swiss`)
Hai template OD chọn paper ấm + rule mảnh + typography tương phản cao. **Áp dụng:**
hai chế độ nền: `ink` (chương, statement, phòng thi) và `paper` (câu hỏi, bài mẫu,
dàn ý). Đây là lý do video đọc được 3 tiếng mà không mỏi mắt: mỗi chương đổi "trang".

### 3.6 Một accent, nhiều tầng nghĩa
`frame-light-leak-cinema` giới hạn ≤ 4 hue. **Áp dụng:** Amber là accent duy nhất;
Teal/Amber/Rose/Plum chỉ dùng để mã hoá **mức độ nhận thức** (Biết / Hiểu / Vận dụng)
— màu có nghĩa, không chỉ để đẹp.

### 3.7 Headless-first, CI là công dân hạng nhất
OD chạy được headless qua `od` CLI và MCP. **Áp dụng:** toàn bộ video dựng được bằng
`python scripts/build_film.py` không cần UI; GitHub Actions chia 4 job
(`plan → narrate → render → release`) đúng mô hình "daemon + run + artifact".

## 4. Cái KHÔNG áp dụng (và vì sao)

| Ý tưởng OD | Lý do không dùng |
|---|---|
| Remotion/React render | Repo này chạy Python + Pillow + FFmpeg; thêm Node/Chromium sẽ vượt giới hạn runner 6 h. |
| HyperFrames autoplay 3 s/frame | Nhịp 3 s phù hợp motion 8–10 frame, không phù hợp bài giảng có lời giảng 60–90 s/cảnh. |
| Design system registry 154 mục | Một bộ token duy nhất giữ được tính nhất quán cho 104 cảnh; nhiều hệ sẽ loãng. |
| Plugin marketplace | Ngoài phạm vi: repo này chỉ có một deliverable là MP4. |

## 5. Đối chiếu với ma trận DOCX

Ma trận trong `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx` là **nguồn chân lý**
cho nội dung; OpenDesign là **nguồn chân lý** cho hình thức. Hai nguồn gặp nhau trong
`content/exam.py`:

- 6 câu Nhận biết · 3 câu Thông hiểu (0,5 + 0,5 + 1,0) · 1 câu Vận dụng → đúng 10 câu,
  6,0 điểm (kiểm bằng `tests/test_exam.py`).
- 1 bài Viết tích hợp 3 mức → 4,0 điểm.
- Thời gian làm bài 90 phút → chương 09 dựng đúng 90 phút có đồng hồ.

Câu hỏi "dài nhất có thể" được trả lời bằng cấu trúc: **42 phút giảng + 90 phút thi +
32 phút bài mẫu/kết luận = 2 giờ 44 phút** (bản đầy đủ), vượt xa mốc 90 phút.

## 6. Nguồn

- Kho: <https://github.com/nexu-io/open-design> (Apache-2.0)
- Skill liên quan trực tiếp: `video-hyperframes`, `motion-design`, `frame-light-leak-cinema`,
  `deck-swiss-international`, `swiss-user-research-video-template`, `animate`, `remotion`.
- Tài liệu: `docs/skills-protocol.md`, `docs/modes.md`, `docs/plugins-spec.md`,
  `docs/architecture.md`, `CONTEXT.md`.
