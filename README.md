# Video ôn tập cuối học kỳ I — Ngữ văn 10 (2026–2027)

Dự án tạo một video học tập dài, chất lượng cao bằng **GitHub Actions**, bao phủ toàn bộ 11 câu của đề tái tạo dựng đúng ma trận/bản đặc tả trong `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`.

> **Minh bạch nguồn:** tệp DOCX chỉ có ma trận và bản đặc tả, không có đề in sẵn. Xem [`docs/research/SOURCE_DOCUMENT_ANALYSIS.md`](docs/research/SOURCE_DOCUMENT_ANALYSIS.md). Đề 11 câu trong repo là đề tái tạo chuẩn theo ma trận, dùng thơ nguyên tác CC0.

## Nghiên cứu thiết kế

- [`docs/research/OPEN_DESIGN_RESEARCH.md`](docs/research/OPEN_DESIGN_RESEARCH.md): khảo sát 16.821 mục cây `nexu-io/open-design`, README/AGENTS/craft, HyperFrames, Swiss Grid, OpenMotion, TTS, captions, accessibility; quyết định phong cách video.
- [`data/open_design_inventory.json`](data/open_design_inventory.json): thống kê máy đọc được.
- [`tools/extract_docx.py`](tools/extract_docx.py): trích xuất toàn bộ paragraph/bảng từ DOCX bằng Python stdlib.

Mọi thay đổi được đưa vào `main` qua các PR riêng biệt và merge tuần tự; chi tiết sẽ được cập nhật ở cuối README.
