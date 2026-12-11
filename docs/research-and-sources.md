# Tài liệu nguồn và các quyết định biên soạn

Ngày rà soát nguồn trực tuyến: **11-12-2026**.

## 1. Ma trận Ngữ văn 10 do người dùng cung cấp

Nguồn: [`MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`](../MA%20TR%E1%BA%ACN%20CU%E1%BB%90I%20HKI%20NG%E1%BB%AE%20V%C4%82N%2010%20N%C4%82M%202026-2027.docx) trong repository.

Đã đọc phần ma trận và bản đặc tả trong DOCX (tệp Office Open XML). Nội dung quy định:

- Thời gian làm bài **90 phút**, hình thức **tự luận 100%**.
- **Đọc hiểu: 6,0 điểm** trên văn bản thơ trữ tình hiện đại: 6 câu Biết (3,0 điểm), 3 câu Hiểu (2,0 điểm, gồm 0,5 + 0,5 + 1,0), 1 câu Vận dụng (1,0 điểm).
- **Viết: 4,0 điểm**, một bài văn thuyết phục người khác từ bỏ một thói quen hoặc quan niệm. Điểm tích hợp theo mức độ: Biết 1,0; Hiểu 1,0; Vận dụng 2,0.
- Bản đặc tả nêu các năng lực cần đánh giá: nhận diện thể thơ/hình ảnh/vần/nhịp/biện pháp tu từ/chủ thể trữ tình; phân tích giá trị nghệ thuật, cảm xúc và thông điệp; liên hệ, rút ra bài học; lập luận thuyết phục bằng lí lẽ, bằng chứng, sự cảm thông và giải pháp phù hợp.

**Giới hạn quan trọng:** DOCX là ma trận và bản đặc tả, không có văn bản thơ, câu chữ của 10 câu Đọc hiểu, đề Viết hoặc hướng dẫn chấm chi tiết. Vì vậy không thể trung thực tuyên bố video chứa “nguyên văn tất cả câu hỏi của đề chính thức”. Video hiện tại là một **đề mô phỏng**: sáng tác bài thơ và câu hỏi mới, khớp số câu/mức độ/điểm trong ma trận. Nội dung mô phỏng được ghi rõ trên các trang mở đầu, chân trang, phụ đề và manifest.

## 2. OpenDesign — các phần liên quan đến video

Nguồn: [nexu-io/open-design](https://github.com/nexu-io/open-design), nhánh `main`, đã xem ngày 11-12-2026.

Repository mô tả HyperFrames như một quy trình video agent-native: HTML/CSS/GSAP là composition, được kết xuất thành MP4 bằng headless Chrome và FFmpeg. Các hướng dẫn liên quan nhấn mạnh việc xác định trải nghiệm, cấu trúc và timing trước; dựng bố cục tĩnh trước khi thêm chuyển động; giữ chữ lớn/đọc được trên khung hình video; dùng timeline xác định; kiểm tra tràn chữ, tương phản và metadata đầu ra.

Các trang đã đối chiếu:

- [README — Video & HyperFrames](https://github.com/nexu-io/open-design#5--video--hyperframes--agent-native-motion-graphics)
- [`skills/video-hyperframes/SKILL.md`](https://github.com/nexu-io/open-design/blob/main/skills/video-hyperframes/SKILL.md) và ví dụ HTML/Markdown trong cùng thư mục
- [`design-templates/hyperframes/SKILL.md`](https://github.com/nexu-io/open-design/blob/main/design-templates/hyperframes/SKILL.md), đặc biệt phần bố cục, timeline, typography, kiểm tra chất lượng
- [`design-templates/AGENTS.md`](https://github.com/nexu-io/open-design/blob/main/design-templates/AGENTS.md), hợp đồng cho template dựng artifact
- [`docs/skills-protocol.md`](https://github.com/nexu-io/open-design/blob/main/docs/skills-protocol.md) và [`docs/skills-contributing.md`](https://github.com/nexu-io/open-design/blob/main/docs/skills-contributing.md), phân biệt functional skills và design templates
- [`.github/workflows/ci.yml`](https://github.com/nexu-io/open-design/blob/main/.github/workflows/ci.yml), cùng các workflow dùng upload artifact

Thiết kế của kho này áp dụng các nguyên tắc hữu ích đó nhưng **không** chép source, template, hình, prompt hay asset của OpenDesign. Bộ dựng riêng dùng Pillow để dàn trang và FFmpeg để encode một timeline tĩnh, có countdown kiểm thử được; không cần tài khoản dịch vụ, stock media hay CDN. Điều này phù hợp hơn với một video thi thử hai giờ, nơi độ rõ chữ và thời gian chính xác quan trọng hơn chuyển động liên tục.

Nghiên cứu ở đây tập trung sâu vào tài liệu video, protocol, hướng dẫn template và CI liên quan; không tải xuống hay đọc từng asset của toàn repository OpenDesign.

## 3. Các quyết định của video

- Video dài **7.200 giây (2 giờ)**: 5 phút mở đầu + 90 phút làm bài + 20 phút tự rà sau bài + 5 phút kết thúc.
- Đồng hồ thi chỉ chạy trong đúng **5.400 giây (90 phút)**. Thời gian ngoài bài thi được gắn nhãn riêng, không làm sai thời lượng trong ma trận.
- Lịch 54 phút Đọc hiểu / 36 phút Viết là phân bổ luyện tập theo tỉ lệ 60/40 của ma trận, không phải thời lượng chính thức cho từng câu.
- Không thêm đáp án tự nhận là đáp án chấm chính thức. Phần sau bài chỉ đưa câu hỏi tự rà dựa trên năng lực trong bản đặc tả.
- Dùng MP4 H.264 1080p30, SRT theo phân đoạn và manifest có duration/codec/hash. Workflow chạy unit test, smoke test, render đầy đủ và kiểm tra MP4 bằng ffprobe trước khi upload artifact.
