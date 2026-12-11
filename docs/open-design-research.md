# Nhật ký nghiên cứu: OpenDesign (nexu-io/open-design) → pipeline video đề thi Ngữ văn 10

Tài liệu này ghi lại những gì đã đọc trong repo `nexu-io/open-design` và cách các ý
tưởng đó được chuyển thành pipeline video của repo này. Đây là cơ sở để review PR.

## 1. Những gì đã nghiên cứu trong OpenDesign

| Nguồn | Điều đọc được | Áp dụng vào đây |
|---|---|---|
| `README.md`, `AGENTS.md` | OpenDesign là workspace thiết kế cộng tác, mọi artifact (deck, prototype, video) đều do một agent dựng từ **brief + design system**, rồi export ra MP4. | Mỗi cảnh video là một "artifact" dựng từ dữ liệu JSON, không chỉnh tay từng khung hình. |
| `AGENTS.md` → *Development workflow* | Nguyên tắc "focused change, kiểm chứng cục bộ trước khi đẩy lên"; mọi thay đổi đi qua PR. | Mỗi PR một lớp: dữ liệu → theme/dựng cảnh → audio → encode → CI. Mỗi lớp có test riêng. |
| `design-templates/AGENTS.md` | Design template = shape + `SKILL.md` + side files; deck phải tự điều hướng được trong iframe. | Các "shape" của video: bìa, ma trận, ngữ liệu, câu hỏi, đáp án, rubric, checklist. |
| `design-templates/motion-frames/SKILL.md` | Công thức motion design: nền giấy + lưới chấm mảnh, vòng tròn đồng tâm xoay chậm, nhãn chữ theo vòng, headline serif với một từ nhấn italic, khung chrome ở góc, **chỉ dùng CSS/@keyframes, không JS** để exporter lấy khung hình tất định. | Chuyển sang Python/Pillow: 3 lớp chuyển động đồng tâm + lưới chấm + chrome góc; mọi chuyển động là **hàm của thời gian**, không random ⇒ render tất định. |
| `design-templates/video-shortform/SKILL.md` | Shotlist trước khi dựng (subject/camera/lighting/motion/sound); model ngắn chỉ nên một ý mỗi cảnh. | Mỗi cảnh chỉ một ý: một câu hỏi, một luận điểm, một bước chấm. |
| `docs/motion-templates/README.md` (OpenMotion) | "From reference to your video": chọn reference → copy brief → agent dựng → review → export HTML/MP4. | `docs/brief.md` đóng vai brief; `content/` là nguồn sự thật; CI dựng MP4. |
| `craft/` (brand-agnostic craft rules) | Tương phản typography, một accent duy nhất, grid thoáng, không trang trí thừa. | Palette giấy–mực–son, một accent đỏ son, serif Lora cho tiêu đề, Be Vietnam Pro cho thân bài. |
| README phần HyperFrames | Video dài = nhiều cảnh ghép trên một timeline; export MP4 là bước cuối. | Timeline gồm các segment encode song song rồi concat, giữ đồng bộ audio theo từng cảnh. |

## 2. Nguyên tắc rút ra (và ràng buộc kỹ thuật của repo này)

1. **Tất định (deterministic):** cùng dữ liệu ⇒ cùng khung hình. Không random, không phụ
   thuộc mạng khi dựng hình.
2. **Một nguồn sự thật:** `content/exam.json` + `content/chapters/*.md`. Test chặn mọi
   lệch ma trận (6 câu Biết = 3,0 · 3 câu Hiểu = 2,0 · 1 câu Vận dụng = 1,0 · Viết 4,0).
3. **Một ý mỗi cảnh, chữ lớn, ít chữ:** 1920×1080, thân bài ≥ 34 px, tiêu đề ≥ 60 px.
4. **Chuyển động có mục đích:** Ken Burns rất nhẹ + vòng đồng tâm xoay chậm + thanh tiến
   trình; không hiệu ứng nhấp nháy.
5. **Đồng bộ lời đọc – hình ảnh:** mỗi cảnh có audio riêng, độ dài cảnh = độ dài audio
   + phần nghỉ; segment được ghép theo đúng thứ tự.
6. **PR là đơn vị thay đổi:** mỗi lớp thay đổi một PR, có test, CI xanh rồi mới merge.

## 3. Khác biệt có chủ đích so với PR trước

- PR #1 (đã mở) dùng ngữ liệu "Mùa xuân nho nhỏ" **không chính xác nguyên văn** (trộn câu
  chế), vài câu hỏi lệch ma trận (8 câu Biết, 2 câu Hiểu). Ở đây dùng **ngữ liệu biên soạn
  riêng** – đúng như ghi chú của tài liệu ma trận là "đề không kèm ngữ liệu" – và khoá
  số câu theo từng mức độ bằng test.
- Video không chỉ là slide tĩnh: có lời giảng tiếng Việt (edge-tts), phần chữa từng câu,
  phần kỹ năng làm bài, và phần đối chiếu ma trận.

## 4. Giới hạn đã biết

- Tài liệu nguồn chỉ là ma trận/đặc tả, **không phải đề chính thức**, nên đề và ngữ liệu
  là bản biên soạn mới, được ghi rõ trong video và trong `content/exam.json`.
- Ngữ liệu thơ trong video là văn bản hư cấu phục vụ luyện tập, không trích tác giả thật.
