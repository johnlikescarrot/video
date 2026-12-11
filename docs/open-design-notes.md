# Ghi chú nghiên cứu nexu-io/open-design → áp dụng vào video

Kho [nexu-io/open-design](https://github.com/nexu-io/open-design) là một *workspace thiết kế
cộng tác* (local-first, Apache-2.0) gồm: `skills/` (agent skills), `design-systems/` (đặc tả
thương hiệu dạng `DESIGN.md`), `design-templates/`, `craft/` (quy tắc nghề: typography, motion,
spacing) và `docs/` (motion templates, skills protocol). Dưới đây là những gì đã đọc và cách
chúng được dùng trong video này.

## Đã đọc

| Tệp | Nội dung cốt lõi | Áp dụng ở đâu |
|---|---|---|
| `craft/typography-hierarchy.md` | Ba hợp đồng: *một điểm vào thị giác duy nhất*, *nhịp có chủ ý giữa các cấp*, *dòng thông tin còn khôi phục được*; hierarchy dựng bằng 5 vector (scale, weight, spacing, tracking, alignment) chứ không phải danh sách cỡ chữ sát nhau | `video/pipeline/theme.py` (thang chữ 66/36/23/21), `design.py` (tiêu đề serif là điểm vào duy nhất; mọi thứ khác hạ ≥ 2×) |
| `craft/typography.md` | Line-height rộng cho khối đọc dài; tracking mở khi chữ nhỏ (label mang tính "ceremonial") | `LINE_HEIGHT = 1.42`; `draw_tracked()` cho kicker và nhãn |
| `skills/video-hyperframes/SKILL.md` | Mỗi frame một ý; frame 1920×1080; một hệ màu điện ảnh với *một* màu nhấn; metadata thời lượng/chuyển cảnh đi kèm | 91 slide = 91 ý; palette giấy – mực – terracotta; `manifest.json` ghi start/end/duration từng slide + chapter |
| `skills/review-animations/STANDARDS.md` | Chuyển động phải có mục đích; enter dùng ease-out; UI ≤ 300 ms; không bao giờ `scale(0)` | Chỉ fade vào 1,4 s ở đầu và fade ra 3 s ở cuối; cắt cảnh đặt *sau* khi câu nói kết thúc (khoảng nghỉ 1,15 s; 1,9 s với slide thơ) |
| `design-systems/editorial/DESIGN.md` | Tinh thần editorial: nền giấy, mực đậm, đường kẻ mảnh, chữ serif cho tiêu đề | `PAPER #F6F1E7`, `INK #17161A`, hairline `RULE`, serif cho tiêu đề và thơ |
| `skills/speech/SKILL.md` | Bài học: TTS là một *skill* riêng, cần cấu hình giọng/ngôn ngữ rõ ràng, có đầu ra tách biệt khỏi phần dựng hình | `video/pipeline/speech.py` tách hẳn khỏi `build.py`; giọng `vi-VN-HoaiMyNeuural` … xem biến `VIDEO_VOICE`, có fallback ba tầng |

## Ba nguyên tắc rút ra và cách kiểm chứng

1. **Một điểm vào thị giác.** Mỗi slide chỉ có một tiêu đề lớn; chip, gạch đầu dòng, khối trích
   đều bị hạ cấp. *Kiểm chứng:* render 91 khung bằng `--slides-only`, xem hàng loạt ở 1280×720.
2. **Nhịp thay vì trang trí.** Không có hiệu ứng chuyển động trên từng slide — thứ tạo nhịp là
   *khoảng nghỉ sau câu nói*, lấy trực tiếp từ độ dài audio của từng đoạn thuyết minh.
3. **Thông tin khôi phục được.** Người xem dừng ở bất kì giây nào vẫn biết mình đang ở phần nào:
   kicker phần, số thứ tự `0xx / 091`, thanh tiến trình đáy khung, và chapter trong tệp MP4.

## Điều chỉnh so với open-design

Kho open-design sinh ra để tạo mockup/prototype trong trình duyệt; video này là *bài giảng dài*,
nên có ba điều chỉnh có chủ ý:

- **Bỏ chuyển cảnh giữa slide.** Với 91 slide trong 2 giờ, hiệu ứng chuyển cảnh sẽ thành tiếng ồn
  thị giác; nhịp đến từ lời nói.
- **Chữ trên slide không lặp lại lời nói.** Slide giữ *ý* (3–6 gạch đầu dòng), lời thuyết minh
  mới là nơi triển khai — đúng tinh thần "một frame một ý" nhưng tránh biến slide thành teleprompter.
- **Thêm cấu trúc học thuật.** Mỗi câu hỏi đi theo bốn bước cố định (đọc đề → tìm ý → đáp án mẫu →
  lỗi thường gặp); đây là phần *nội dung*, không nằm trong design system của open-design.
