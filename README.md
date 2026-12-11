

## Ghi chú học thuật

Tài liệu nguồn là **ma trận và bản đặc tả**, không kèm đề chính thức. Vì vậy đề thi trong video là
**bản biên soạn mới tuân thủ đúng các con số của ma trận** (10 câu đọc hiểu: 6 biết – 3 hiểu –
1 vận dụng; 01 câu viết 4,0 điểm), và ngữ liệu thơ là văn bản hư cấu phục vụ luyện tập — điều này
được nói rõ ngay trong video để không gây nhầm lẫn về tác giả, tác phẩm.

Nguyên tắc thiết kế lấy từ [nexu-io/open-design](https://github.com/nexu-io/open-design) được ghi
lại ở [`docs/open-design-notes.md`](docs/open-design-notes.md).

## Các pipeline khác trong kho

Trong quá trình làm việc, kho còn chứa một số pipeline thử nghiệm khác (các workflow
`build.yml`, `build-video.yml`, `render-exam*.yml`, `lecture-video.yml`, và các tệp
`video/scenes.py`, `video/theme.py`, `video/tts.py`). Chúng được giữ nguyên để tham chiếu, nhưng
**pipeline chính thức của video này** là `video/pipeline/` + `.github/workflows/build-ngu-van-10.yml`
— đó là đường dẫn tạo ra artifact và release trong tài liệu này.
