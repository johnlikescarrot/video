# BIÊN BẢN NGHIÊN CỨU — nexu-io/open-design (áp dụng cho video này)

Nguồn: https://github.com/nexu-io/open-design — "The 1st Collaborative AI Design Agent
Workspace" (TypeScript, Apache-2.0, ~112k sao, monorepo `apps/`, `packages/`, `skills/`,
`design-templates/`, `plugins/`, `docs/motion-templates/`). Ngày nghiên cứu: 2026-12-11.

## 1. Cốt lõi sản phẩm (đã đọc README, CONTEXT.md, catalog)
- **Project** chứa hội thoại agent + tệp thiết kế; **Normal Artifact** (tệp + manifest) khác
  **Live Artifact** (tái sinh được). Home có **Chip Rail** chọn bề mặt media: `image`,
  `video`, `hyperframes`, `audio`.
- **HyperFrames**: "HTML là source of truth cho video" — composition là HTML với `data-*`
  (timing), GSAP timeline (animation), CSS (hình thức); framework lo clip visibility, media
  playback, timeline sync. Kết xuất MP4 qua `hyperframes render` hoặc `od media generate`.
- Hệ **motion-templates** (`docs/motion-templates/catalog.json`, 40 mã V002–V396) tham chiếu
  video sản phẩm của các brand lớn kèm "adaptation guide"; thư viện **video-shortform**,
  **motion-frames**, 100+ **skills** (gsap-*, frame-*, fal-*, deck-*, …).

## 2. Các tài liệu kỹ thuật đã nghiên cứu và rút ra cho video này
| Tài liệu trong repo | Rút ra áp dụng |
|---|---|
| `design-templates/hyperframes/SKILL.md` | Quy trình: **What → Structure → Timing → Layout trước, Animation sau**; cảnh có 3 pha **Build / Breathe / Resolve**; HARD-GATE "Visual Identity": phải có DESIGN.md trước khi dựng (palette + typography + what-not-to-do) |
| `house-style.md` | 2–5 lớp trang trí nền/scene (radial glow, ghost text, hairline rules, grain); **một accent hue**; neutral ám màu accent; tránh "lazy defaults" (gradient text, cyan-on-dark, mọi thứ căn giữa đều nhau, font bị cấm) |
| `palettes/warm-editorial.md`, `palettes/nature-earth.md` | Chọn bảng **Warm/Editorial** (`#F4F1DE #E07A5F #3D405B #81B29A #F2CC8F` và dải `#003049 #D62828 #F77F00 #FCBF49 #EAE2B7`) cho nội dung học thuật kể chuyện, kết hợp xanh thiên nhiên `#588157/#3A5A40/#F2E8CF` |
| `references/motion-principles.md` | Không lặp ease/duration/chiều vào; eases = cảm xúc (`.out` vào, `.in` ra, `.inOut` chuyển vị); nhịp nhanh/chậm lệch ≥3×; stagger theo tầm quan trọng; cảnh cần ≥2 tiêu điểm, ≥3 lớp; neo mép, chia khung |
| `references/typography.md` | Tương phản font (serif tiêu đề + sans nội dung), headline 700–900 / body 300–400; chữ sáng trên nền tối phải tăng line-height; dùng `tabular-nums` cho số liệu |
| `references/captions.md` | **Language Rule (non-negotiable): không dùng mô hình `.en` cho audio không phải tiếng Anh**; caption nhóm 3–5 từ, canh đáy, có "exit guarantee"; phong cách storytelling: serif, fade chậm, tông ấm |
| `references/transcript-guide.md` | Transcribe audio không-EN phải `--language <code>`, model KHÔNG `.en` (mô hình `.en` sẽ DỊCH thay vì phiên âm); luôn quality-check transcript |
| `references/tts.md` | Kokoro-82M local TTS; speed 0.7–0.8 cho tutorial/nội dung khó — nhịp chậm cho bài giảng; sinh audio trước, đồng bộ timeline theo audio |
| `video-shortform/SKILL.md` | Đa cảnh nên **compose nhiều shot vào một timeline** thay vì clip monolithic; không "roleplay" camera với renderer HTML |
| `plugins/_official/examples/*/example.html` | Mặt phẳng composition thực tế: root `#main` `data-duration`, `data-width/height`, `<audio data-track-index>`; preview có scrub bar; tách assets font/ảnh |

## 3. Quyết định kỹ thuật cho video 90+ phút trong GitHub Actions
OpenDesign daemon/Chrome renderer không chạy được trong runner công khai (không có `od`,
render 2h bằng puppeteer rất chậm). Vì vậy pipeline **giữ nguyên triết lý HyperFrames**
(HTML/CSS-clock làm nguồn sự thật về timing, scene có Build–Breathe–Resolve, DESIGN.md
bắt buộc) nhưng **thực thi bằng renderer Python/PIL + ffmpeg** xác định (deterministic):
1. `content/*.txt` → `blocks.json` (mỗi block = 1 cảnh, narration + pause → duration thật đo bằng ffprobe).
2. `tts.py`: edge-tts giọng `vi-VN-NamMinhNeural` (rate −10% cho tốc độ giảng), fallback
   `espeak-ng -v vi` (tuân thủ Language Rule: không dùng mô hình `.en` cho tiếng Việt).
3. `scenes.py` + `render.py`: dựng frame 1920×1080 theo "đồng hồ composition" `--t`, pipe
   MJPEG vào ffmpeg → H.264 CRF 21; ghép narration → MP4 phân đoạn; job cuối concat 6
   phân đoạn → bản full > 90 phút, đăng GitHub Release kèm tệp gốc.
4. Mọi thay đổi đi qua **Pull Request → merge** để tránh mất tiến độ khi chạm giới hạn tool.
