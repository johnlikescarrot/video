# USAGE

Gói `ngu-van-10` là **nguồn chân lý duy nhất** về màu, chữ, khoảng cách của
video ôn tập. Renderer đọc trực tiếp `tokens.css`.

## Read Order

1. `manifest.json` — slug, metadata, đường dẫn file.
2. `DESIGN.md` — không khí thị giác, quyết định thiết kế.
3. `tokens.css` — giá trị cụ thể; đây là file được renderer parse.
4. `design-tokens.json` — bản cache cho công cụ khác (không sửa trực tiếp).

## Design Highlights

- Giấy ấm + mực nâu + một nhấn terracotta duy nhất.
- Ba bộ chữ: Playfair (display), Lora (thơ), Be Vietnam Pro (thân bài).
- Stage chuẩn 1920×1080, gutter 84px, chữ tối thiểu 20px.
- Progress bar chân trang dùng `--progress-track` + `--accent`.

## Do

- Dùng token (`T.accent`, `T.text_base`…) trong `renderer/slides.py`.
- Giữ mỗi cảnh một ý; tách cảnh thay vì thu nhỏ chữ.
- Kiểm tra cặp màu mới bằng `python -m renderer.check_tokens` trước khi thêm.

## Avoid

- Hard-code mã màu trong layout.
- Dùng ảnh nền dưới chữ.
- Dùng hiệu ứng nhấp nháy hoặc chuyển động > 600ms.
- Đổi `tokens.css` mà không chạy lại `tests/test_renderer.py`.
