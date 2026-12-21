# DESIGN.md — Hệ hình ảnh video (theo OpenDesign HyperFrames house-style)

> Visual Identity Gate (OpenDesign `design-templates/hyperframes/SKILL.md`):
> một nền duy nhất cho toàn video, một accent theo từng chương (đánh dấu bằng
> quyết định chủ ý, không phải mặc định), typography 700–900 cho tiêu đề.

## Style Prompt
Một "lớp học điện ảnh" ấm, giàu năng lượng kiểu các kênh giáo dục hoạt hình:
nền mực ấm nhất quán, chữ lớn dễ đọc từ xa, chuyển động mỗi giây (vòng nhịp,
hạt bay, đếm ngược, làm nổi từ khóa) để mắt không bao giờ nghỉ — nhưng nội
dung học thuật luôn là nhân vật chính.

## Colors
- Nền toàn video: `#16130F` (mực ấm, tint theo accent — không dùng đen thuần)
- Chữ chính: `#F5EFE6` (kem ấm, không dùng trắng thuần)
- Chữ phụ: `#B8AD9C`
- Ngữ Văn — hổ phách `#E8A33D` (editorial, hợp thơ ca)
- Toán — san hô `#FF6B4A` (năng lượng, hợp giải bài nhanh)
- Tiếng Anh — tím hoa cà `#A78BFA` (âm nhạc/chủ đề sáng tạo)
- Vật Lý — thiên thanh `#38BDF8` (chuyển động, bầu trời chuyển động)
- Đáp án đúng: `#4ADE80` · Bẫy/cảnh báo: `#FB7185`

## Typography
- Display: `'Noto Serif','Georgia',serif` cho chương Ngữ Văn (tính văn chương)
- Sans chủ đạo: `'Noto Sans','Segoe UI','DejaVu Sans',sans-serif` 700–900 tiêu đề, 400–600 thân bài
- Mono: `'DejaVu Sans Mono','Consolas',monospace` cho đồng hồ đếm giây/số liệu
- Cỡ tối thiểu trong frame 720p: thân bài ≥26px, đáp án ≥30px (đọc rõ trên điện thoại)

## Motion rules (HyperFrames house-style)
- Mỗi cảnh có lớp nền sống: đốm sáng thở (breathing glow), chữ bóng ma trôi
  chậm, đường lưới/ghost-word theo chủ đề.
- **Hoạt hình MỖI GIÂY (yêu cầu người dùng):** vòng nhịp lan tỏa theo
  `frac(t)`, đồng hồ giây lật theo `floor(t)`, hạt bay theo hàm hạt giống
  của giây, từ khóa được tô lần lượt, thanh tiến độ toàn video chảy liên tục.
  Mọi trạng thái là hàm thuần của `t` (deterministic seek) — renderer
  `window.__seek(t)` đặt frame chính xác tuyệt đối, không tích lũy trạng thái.
- Entrance 0.3–0.6s, exit 0.3s, chồng lớp (overlap) các chuyển động vào.

## What NOT to do
- Không chép giao diện/nhạc của bất kỳ kênh YouTube nào (chỉ học *nguyên lý*
  nhịp hình nhanh, chữ động, nhạc nền — nhạc trong video là nhạc tổng hợp
  thủ tục gốc, không bản quyền).
- Không nhồi chữ nhỏ khó đọc; không đổi nền giữa các cảnh cùng môn.
- Không dùng ảnh/video stock không rõ giấy phép: toàn bộ hình là HTML/CSS/SVG
  do TypeScript sinh.
