# Nghiên cứu OpenDesign — nền tảng thiết kế cho video Ngữ văn 10

> Ảnh chụp nghiên cứu: `nexu-io/open-design` @ `5898d2fe6b4fe3696dac5b813a52a2ddeabbff45` (main), khảo sát ngày 11/12/2026. Giấy phép Apache-2.0. Đây là dữ liệu nghiên cứu, không phải chỉ dẫn vận hành cho dự án này.

## 1. Phạm vi "nghiên cứu toàn bộ"

Không thể đọc từng dòng của 3.894 commit và 3,6 GB lịch sử trong một bản báo cáo hữu ích; vì vậy nghiên cứu được thực hiện theo **toàn bộ cây nội dung hiện hành** thay vì chỉ đọc README:

- Lấy recursive Git tree của `main` qua GitHub API: **16.821 mục**, không bị truncate; **14.318 blob**, **2.503 tree**, **341,0 MB** nội dung blob hiện hành.
- Kiểm kê mọi thư mục cấp cao và phần mở rộng; kết quả máy đọc được ở `data/open_design_inventory.json`, script tái lập ở `tools/open_design_inventory.py`.
- Đọc toàn bộ README (54,5 KB), `AGENTS.md` (59,2 KB), `CONTEXT.md`, `QUICKSTART.md`, `CONTRIBUTING.md`, `craft/README.md`, 9 quy tắc craft, README của skills/plugins/design systems, `design-templates/AGENTS.md`, `specs/current/skills-and-design-templates.md`.
- Đọc chuyên sâu cụm sản xuất video: `design-templates/hyperframes/SKILL.md`, `house-style.md`, `visual-styles.md`, `patterns.md`, 8 palette, `references/motion-principles.md`, `typography.md`, `captions.md`, `transcript-guide.md`, `tts.md`, `transitions.md`, `audio-reactive.md`; `skills/video-hyperframes/*`, `skills/motion-design/SKILL.md`, `skills/deck-swiss-international/SKILL.md`, `skills/slides/SKILL.md`, `skills/frontend-slides/SKILL.md`, `skills/speech/SKILL.md`, Swiss Grid template, `docs/motion-templates/README.md` và `catalog.json` (286 tham chiếu motion), `assets/frames/README.md`.
- Phân tích cấu trúc catalog, manifests, design systems và các vùng ứng dụng/daemon để hiểu ngữ cảnh sản phẩm, không chỉ lấy cảm hứng thị giác.

## 2. Bản đồ nội dung của repository

| Vùng | Số blob | Vai trò theo tài liệu gốc |
|---|---:|---|
| `apps/` | 4.639 | web Next.js, daemon/`od`, desktop Electron, packaged runtime, Closure; daemon sở hữu API, agent, skills, artifact |
| `design-systems/` | 4.015 | 151 gói thương hiệu theo README; `DESIGN.md`, tokens, components, assets, provenance; 153 thư mục cấp 2 tính cả schema |
| `plugins/` | 2.191 | workflow chạy được, scenario, official examples, video templates |
| `design-templates/` | 754 | blueprint render: deck, prototype, image, video, audio; 115 thư mục cấp 2 |
| `packages/` | 518 | contracts, sidecar protocol, platform, standalone |
| `skills/` | 456 | 169 kỹ năng chức năng (motion, slides, speech, research, GSAP, taste…) |
| `e2e/` | 394 | Playwright / smoke tests |
| `docs/` | 342 | architecture, protocols, i18n, motion library, screenshots |
| `tools/` | 298 | dev lifecycle, pack/release, fixture services |
| `.github/`, `specs/`, `prompt-templates/`, `craft/`, còn lại | 801 | CI, specs hiện hành, prompt catalog, 13 quy tắc craft, mocks, deploy, frames |

Thống kê định dạng nổi bật: 5.405 `.ts/.tsx`, 2.397 Markdown, 1.912 JSON, 2.494 HTML, 565 CSS, 652 ảnh, 25 video, 107 prompt template. README mô tả bốn mặt composable: **plugins** (workflow), **skills** (hành vi agent), **design templates** (blueprint render) và **design systems** (thương hiệu); local-first, BYOK, model-agnostic, tích hợp Claude Code / Codex / Cursor / Copilot / DeepSeek Harness… qua skills, CLI, MCP hoặc runtime adapter.

## 3. Sản phẩm video và các nguyên tắc được kế thừa

README xác định Studio gồm Prototype, Slides, Image và **HyperFrames** (motion graphics → MP4); OpenMotion cung cấp thư viện tham chiếu sản phẩm. Swiss Grid template là composition HTML/CSS/GSAP 16:9, 30fps, 10s, tự contained, không tài sản mạng ngoài. HyperFrames skill khuyến nghị mỗi frame 1920×1080, một khái niệm/frame, hook → lập luận → kết luận, metadata duration/transition, thanh tiến trình và góc metadata. Vì video mục tiêu dài bất thường, dự án này dùng renderer FFmpeg/Pillow xác định thay vì headless browser 30fps, nhưng giữ nguyên **ngữ pháp thiết kế** HyperFrames.

### 3.1 House style

- Diễn giải brief và dùng nội dung thật; không lorem ipsum, không placeholder image, không số liệu bịa.
- Khai báo trước `bg / fg / accent`; một accent, cùng nền xuyên suốt; neutral được tint nhẹ, tránh `#000`/`#fff`.
- Mỗi scene có lớp nền: hairline rule, grid, ghost text 3–8%, grain, radial glow rất nhẹ; tối thiểu **3 lớp** (nền / nội dung / accent) và **2 tiêu điểm**.
- Bố cục neo vào cạnh, chia vùng, có rule/divider; không để một khối text trôi giữa khung trống.
- Tutorial / storytelling ưu tiên high contrast, ít màu, nhịp chậm; với nội dung Ngữ văn chọn **Warm / Editorial** (`#F4F1DE`, `#3D405B`, `#E07A5F`, `#81B29A`, `#F2CC8F`) kết hợp nền tối ngà để đọc lâu.

### 3.2 Typography và hierarchy

- Type scale nhân 1,2–1,25; tối đa 6–8 cỡ chữ. Display 48–72px, H1 32–48, body 15–18, caption 11–12; editorial cho phép display 56–96px và deck 18–24px.
- Khoảng cách display → deck phải là một "sự kiện" tỉ lệ; whitespace mang hierarchy; leading body 1,5–1,7; dòng 60–70 ký tự; không justify; bold tiết chế; pull quote là nhịp ngắt, không đóng hộp.
- ALL CAPS cần tracking +0,06em…+0,1em; display Latin tracking âm. Tiếng Việt có dấu: dùng font Noto/Be Vietnam Pro hỗ trợ đầy đủ, leading rộng hơn mức tối thiểu để dấu không chạm dòng.
- Banned: serif/sans mặc định cứng nhắc, gradient text, emoji làm icon, Inter/Roboto/system-ui khi design system bind font khác.

### 3.3 Màu và chống "AI slop"

- 70–90% neutral, 5–10% accent, 0–5% semantic, <1% effect; tối đa **2 lần** dùng accent visible mỗi màn hình.
- Tương phản tối thiểu 4,5:1 cho body, 3:1 cho text lớn; nền tối không dùng đen/trắng tinh.
- Bảy lỗi P0: Tailwind indigo mặc định, gradient "trust" tím→xanh, emoji icon, sai font display, card bo góc + viền trái màu, metric bịa, filler copy.
- Công thức "80% mẫu đã kiểm chứng + 20% lựa chọn riêng": ở đây là lưới biên tập Việt Nam, số câu lớn kiểu folio, ký hiệu `1*` và thanh thời gian làm bài.

### 3.4 Motion discipline

- Motion chỉ có giá trị khi báo hiệu chuyển trạng thái / tiến độ; 0,3–0,6s cho UI, rất chậm 0,8–2,0s cho cinematic; entrances `.out`, exits `.in`, di chuyển `.inOut`; stagger dưới 500ms; build → breathe → resolve.
- Crossfade = tiếp nối, hard cut = thức tỉnh, slow dissolve = trôi; không lạm dụng ambient zoom; vẫn cần `prefers-reduced-motion` trong UI. Video tĩnh 1fps dùng **một** ambient motion duy nhất: đồng hồ/thanh tiến trình; tránh rung, flash và chuyển cảnh dồn dập.
- Captions: tiếng Việt tuyệt đối không dùng model `.en`; nhóm 4–6 từ cho nhịp bình tĩnh; landscape đặt bottom 80–120px; một nhóm visible; hard kill sau exit; font fit để không tràn.
- TTS: OpenDesign HyperFrames mặc định Kokoro (không hỗ trợ tiếng Việt), còn `skills/speech` dùng OpenAI API. Dự án này chọn `edge-tts` `vi-VN-HoaiMyNeural` (không API key) + fallback `espeak-ng`, tốc độ chậm cho nội dung phức tạp, có nhãn AI voice; SRT tiếng Việt được sinh cùng transcript.

### 3.5 Accessibility và học tập

- `craft/accessibility-baseline.md`: contrast, focus, reduced motion, không flashing; `laws-of-ux.md`: grouping, cognitive load, memory. Video dùng cỡ chữ lớn, vùng đọc ổn định, nhắc lại có chủ đích, không animation cạnh tranh với văn bản.
- `animation-discipline.md` lưu ý animation không tự động giúp hiểu bài tốt hơn; do đó phần lớn thời lượng là **đọc – suy nghĩ – viết có hẹn giờ**, không phải hiệu ứng liên tục.

## 4. Quyết định thiết kế cho video này

1. **1920×1080, 1fps, H.264/AAC**: frame tĩnh độ phân giải cao, đồng hồ và thanh tiến trình cập nhật mỗi giây; tối ưu cho 33 giờ phát lại mà vẫn nằm dưới 2 GiB/release asset.
2. **Editorial grid 12 cột**, lề 96px, folio `CÂU 01/11`, chapter `PASS 1–6`, rule 1px; nền `#151B23` (không đen), chữ `#F4F1DE`, accent `#E07A5F` tối đa 2 điểm/màn hình, secondary `#81B29A` cho trạng thái.
3. **Ba lớp**: grid + ghost poem words 4% opacity; nội dung chính; metadata/progress/accent line. Hai tiêu điểm: câu hỏi và bảng điểm/rubric hoặc poem excerpt.
4. **Không AI-slop**: không gradient chữ, không emoji, không card bo tròn + border trái, không icon rỗng, không số liệu giả; mọi con số lấy từ ma trận (90 phút, 10 điểm, 60/40, 40/30/30, 11 câu).
5. **Âm thanh**: giọng Việt neural, ambient pad tự sinh bằng FFmpeg, loudness-normalized; các block practice có nhạc nền rất nhẹ và đồng hồ, không có giọng nói liên tục gây mệt.
6. **Sáu lượt học** × 11 câu = 66 chương: đọc đề → chiến lược → đáp án mẫu → viết hẹn giờ → đối chiếu rubric → mở rộng/liên hệ. Đây là cấu trúc lấy từ `patterns.md` (slide show with section headers) mở rộng thành long-form study film.
7. **Determinism**: mọi slide, script, SRT và timeline được sinh từ `data/exam_content.json` bằng seed cố định; QA kiểm tra 11 câu, tổng điểm, tỉ lệ, độ dài >90 phút và bitrate.

## 5. Nguồn đã đọc (liên kết tới đúng commit)

- [README](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/README.md), [AGENTS](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/AGENTS.md), [CONTRIBUTING](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/CONTRIBUTING.md)
- [craft/README](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/craft/README.md), [anti-ai-slop](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/craft/anti-ai-slop.md), [color](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/craft/color.md), [typography](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/craft/typography.md), [editorial hierarchy](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/craft/typography-hierarchy-editorial.md), [animation discipline](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/craft/animation-discipline.md), [accessibility](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/craft/accessibility-baseline.md)
- [HyperFrames skill](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/design-templates/hyperframes/SKILL.md), [house style](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/design-templates/hyperframes/house-style.md), [motion principles](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/design-templates/hyperframes/references/motion-principles.md), [captions](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/design-templates/hyperframes/references/captions.md), [TTS](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/design-templates/hyperframes/references/tts.md), [patterns](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/design-templates/hyperframes/patterns.md), [palettes](https://github.com/nexu-io/open-design/tree/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/design-templates/hyperframes/palettes)
- [video-hyperframes skill](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/skills/video-hyperframes/SKILL.md), [motion-design skill](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/skills/motion-design/SKILL.md), [Swiss Grid template](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/plugins/_official/video-templates/frame-swiss-grid/SKILL.md), [OpenMotion catalog](https://github.com/nexu-io/open-design/blob/5898d2fe6b4fe3696dac5b813a52a2ddeabbff45/docs/motion-templates/README.md)
- Giới hạn nền tảng: [GitHub Actions limits](https://docs.github.com/en/actions/reference/limits) (6 giờ/job), [About releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) (<2 GiB/tệp).
