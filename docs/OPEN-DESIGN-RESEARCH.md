# Nghiên cứu `nexu-io/open-design` và cách áp dụng cho video Ngữ văn 10

> Tài liệu này ghi lại những gì đã đọc/kiểm chứng từ mã nguồn
> `https://github.com/nexu-io/open-design` (nhánh `main`, commit
> `5898d2f` — 10/12/2026) và cách repo `video` vay mượn các **hợp đồng**
> (contract) của nó để dựng pipeline video. Không có mã nguồn open-design nào
> bị sao chép vào repo này; chỉ có *cấu trúc gói* và *triết lý* được tái sử dụng.

---

## 1. OpenDesign là gì (theo README + docs/modes.md)

OpenDesign là **workspace thiết kế cộng tác với AI agent**, local-first,
Apache-2.0. Một brief → agent dựng ra prototype / deck / image / **video**.
Các bề mặt sáng tạo (creation surfaces) mà `docs/modes.md` mô tả:

| Tab | Project metadata | Skill routing | Đặc trưng |
|---|---|---|---|
| Prototype | `kind: prototype` | skill `prototype` | Web/mobile/desktop UI |
| Live Artifact | `kind: prototype`, `intent: live-artifact` | prototype skill | Artifact có dữ liệu/connector |
| Deck | `kind: deck` | skill `deck` | Slide + export PPTX/PDF |
| Template | `kind: template` | template đã lưu | Bắt đầu từ Share |
| **Media** | `kind: image / video / audio` | skill media tương ứng | Provider/model, aspect, duration, voice |
| Other | `kind: other` | — | Tự do |

Skill mode video của open-design (`skills/video-hyperframes/SKILL.md`) dạy agent
sinh **N frame liên tiếp** `1920×1080`, mỗi frame một "cảnh", kèm metadata
`<!-- frame:N duration:3000 transition:fade -->`, và **HyperFrames** render
HTML+CSS+GSAP → MP4 (headless Chrome + FFmpeg). README khẳng định 11 template
HyperFrames + 39 prompt Seedance có sẵn, và pipeline "HTML → MP4 motion
graphics" được coi là first-class.

**Kết luận cho repo này:** video của ta là *chương trình giáo dục dài* (không
phải promo 30 giây), nên mô hình "frame + duration + transition" được giữ
nguyên về *khái niệm*, nhưng renderer là **Pillow → rawvideo → ffmpeg** thay vì
headless Chrome, để chạy được 2+ giờ video trong runner 2-core mà không cần
GPU/Chromium.

## 2. Hợp đồng Design System của OpenDesign (đã đọc kỹ)

`design-systems/README.md` + `design-systems/_schema/AGENTS.md` quy định mỗi
gói gồm:

```
design-systems/<slug>/
├── manifest.json      # od-design-system-project/v1: id, name, category, source, files…
├── DESIGN.md          # văn xuôi thiết kế (≥7 H2 cho gói "rich")
└── tokens.css         # hợp đồng token ngữ nghĩa (A1/A2 + B-slot)
```

Các điểm quan trọng:

- `manifest.id` **phải trùng** tên thư mục, `files.design` = `DESIGN.md`,
  `files.tokens` = `tokens.css`.
- Token dùng *slot ngữ nghĩa*: `--bg, --surface, --fg, --muted, --accent,
  --accent-on, --border, --font-display, --font-body, --text-*, --space-*,
  --radius-*, --elev-*, --motion-*, --ease-*…` (đã đối chiếu
  `packages/contracts/src/design-systems/token-schema.ts` — 56 slot).
- `USAGE.md` (nếu có) phải có các H2: `Read Order`, `Design Highlights`,
  `Do`, `Avoid`.
- Accessibility: text thường ≥ 4.5:1, chữ lớn ≥ 3:1.
- Motion: ease-out mạnh, `--ease-standard: cubic-bezier(0.23, 1, 0.32, 1)`.
- Derived files (`design-tokens.json`, `tailwind-v4.css`) chỉ là *cache* của
  `tokens.css`.

## 3. Cách repo này áp dụng

Repo `video` định nghĩa gói `design-systems/ngu-van-10/` theo đúng v1 shape
(manifest + DESIGN.md + tokens.css + USAGE.md + design-tokens.json), nhưng
**thêm một adapter cho môi trường render không có trình duyệt**:

1. `renderer/tokens.py` parse `tokens.css` và ánh xạ 1-1 sang token Python
   (`T.bg`, `T.accent`, …). Vì vậy "nguồn chân lý" về màu/chữ vẫn là CSS —
   đổi token là đổi video.
2. `renderer/slides.py` dùng token thay vì hard-code màu, đúng tinh thần
   "Use semantic variables in component CSS instead of repeating raw colors".
3. Mỗi *section* kịch bản có metadata `SCENE:` ánh xạ tới layout component
   (title, quote, analysis, exam-question, essay-thesis, recap, outro…), giống
   `components.html` của open-design là "executable proof that tokens compose
   into real controls".

Những thứ **cố ý không** làm theo open-design: không kéo pnpm/daemon/Chromium
vào CI (nặng, không cần thiết); không tự nhận là plugin open-design.

## 4. Những điều chỉnh cho bối cảnh giáo dục Việt Nam

- Bộ chữ Việt: **Be Vietnam Pro** (sans, thân thiện, đủ dấu), **Lora** (serif
  cho thơ/trích dẫn), **Playfair Display** cho tiêu đề lớn. Đã kiểm tra phủ
  đủ `ữỹỵỗậệỉĩũơưđĐăâêôƠƯ` bằng `fontTools`.
- Contrast: chữ trên nền giấy ấm `#FBF7F0` dùng `#1F1A16` (~14.6:1), nhấn
  `#9A5A2F` (~5.2:1) — đạt AA.
- Thời lượng: một tiết học 45 phút là quá ngắn cho yêu cầu > 90 phút, nên
  video được thiết kế như **"đề + đáp án + bài giảng chi tiết"**: mỗi câu hỏi
  có phần *nhận diện đề*, *hướng dẫn/đáp án*, *phân tích sâu*, *lỗi thường
  gặp*, *mẹo ghi nhớ*, *mở rộng kiến thức*.
