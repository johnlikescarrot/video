# Video ôn tập cuối học kì I · Lớp 10

Dự án này tạo một composition HyperFrames/HTML có thể render thành MP4 bằng GitHub Actions. Thời lượng mặc định **100 phút** (có thể tăng/giảm qua workflow nhưng phải >90 phút), độ phân giải 1280×720, 24 fps. Nội dung có **41 chuyên đề**, mỗi chuyên đề đi qua năm nhịp học: ý chính → ví dụ → câu tự luyện → lời giải có lí do → chuyển giao; tổng cộng 205 nhịp nội dung. Một yếu tố đồ họa chuyển động liên tục và thanh tiến độ thay đổi theo thời gian. Nhạc nền là âm thanh ambient tổng hợp nguyên bản, âm lượng thấp; không dùng bản thu thương mại.

## Nội dung và giới hạn

Bốn tệp ma trận có trong checkout đã được đọc để xác định phạm vi:

- **Ngữ văn 10:** ma trận ghi bài 90 phút, tự luận; đọc hiểu thơ trữ tình hiện đại (60%) và bài văn thuyết phục từ bỏ/điều chỉnh một thói quen hoặc quan niệm (40%).
- **Toán 10 Kết nối tri thức:** cấu trúc 90 phút; mệnh đề–tập hợp, bất phương trình hai ẩn, số gần đúng và thống kê, giá trị lượng giác/hệ thức lượng tam giác, vectơ; trắc nghiệm nhiều lựa chọn, đúng–sai và trả lời ngắn.
- **Tiếng Anh 10:** ma trận bao gồm nghe, từ vựng/ngữ pháp, đọc điền từ và đọc hiểu, sắp xếp văn bản, viết và nói; các chủ đề gồm đời sống gia đình, môi trường, âm nhạc, cộng đồng và phát minh.
- **Vật lí 10:** PDF đính kèm là ma trận Vật lí, ghi 50 phút và 70% trắc nghiệm + 30% tự luận; động học và động lực học.

Các bài tập, ví dụ và lời giải trong video được **biên soạn mới** theo các năng lực/chủ điểm của ma trận. Video **không** chép lại toàn bộ câu hỏi hoặc lời giải có bản quyền từ VietJack/Loigiaihay; ma trận cũng không phải một đề thi hoàn chỉnh. Không thể cam kết 100% người xem đạt điểm 10. Mỗi trường, bộ sách và đề thực tế có thể khác; hãy dùng đây làm video ôn tập, không thay thế đề cương của giáo viên.

## Tư liệu tham khảo đã rà soát

- Tệp ma trận có sẵn trong repository: `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`, `MA-TRẬN-ĐỀ-KIỂM-TRA-TOÁN-10-CUỐI-HỌC-KỲ-I-2026-2027.docx`, `_K10_MA TRẬN CK1.docx`, `Ma_tran_cuoi_HK1_L10_-_2026-2027_61e22.pdf`.
- VietJack — [Ngữ văn 10 cuối kì I 2026–2027](https://vietjack.com/de-kiem-tra-lop-10/de-thi-hoc-ki-1-ngu-van-lop-10-ket-noi.jsp), [Toán 10 cuối kì I 2026–2027](https://vietjack.com/de-kiem-tra-lop-10/de-thi-hoc-ki-1-toan-lop-10-ket-noi.jsp), [Tiếng Anh 10 cuối kì I 2026–2027](https://vietjack.com/de-kiem-tra-lop-10/de-kiem-tra-tieng-anh-10-hoc-ki-1.jsp). Các trang liệt kê đề tham khảo/đề trường; phạm vi và định dạng không đồng nhất với từng ma trận đính kèm.
- Loigiaihay — [tổng hợp đề học kì I lớp 10](https://loigiaihay.com/tong-hop-de-thi-hoc-ki-1-lop-10-e30189.html) và [đề thử Ngữ văn 10](https://loigiaihay.com/hoc-online/de-thi/797-de-thi-thu-hoc-ki-1-van-10-de-so-1). Đây là tư liệu tham khảo về dạng bài; một phần nội dung được đăng cho năm học/định dạng khác, nên không coi đó là đề chính thức khớp hoàn toàn ma trận này.
- OpenDesign mô tả HyperFrames là cách tạo motion graphics HTML/CSS/GSAP rồi xuất MP4: [nexu-io/open-design](https://github.com/nexu-io/open-design) · [HyperFrames CLI/render guide](https://hyperframes.heygen.com/guides/rendering).

Việc rà soát nguồn trực tuyến cho thấy VietJack đang đăng các trang đề cuối kì 1 Toán, Văn và Tiếng Anh lớp 10 năm 2026–2027. Trang tổng hợp Loigiaihay đã tham khảo có nhiều đề lớp 10 nhưng không xác nhận rằng mọi câu hỏi đều cùng năm, cùng cấu trúc hay cùng bộ sách. Vì vậy pipeline chỉ bám ma trận người dùng cung cấp và không scrape/tái phát hành ngân hàng câu hỏi.

## Tạo và render

Có Node.js 22.19+, npm và FFmpeg:

```bash
npm ci
npm run build
npm test
VIDEO_MINUTES=100 npm run generate
npx --yes hyperframes@0.10.58 lint build/video
npx --yes hyperframes@0.10.58 render build/video --output build/study-film.mp4 --fps 24 --quality looks
```

Kết quả trung gian nằm trong `build/video/`; MP4 nằm trong `build/` hoặc `build/releases/` và không được commit vào Git.

## GitHub Actions và release

Vào **Actions → Render semester-one Grade 10 study film → Run workflow**. Có thể đặt thời lượng (mặc định 100 phút; phải lớn hơn 90) và fps. Workflow kiểm tra TypeScript/nội dung, sinh soundtrack, lint composition, render và xác minh MP4 bằng `ffprobe`. Cần quyền `contents: write` cho `GITHUB_TOKEN`.

Mỗi lần chạy tải **một MP4 mới** lên cùng một GitHub Release có tag `grade10-semester1-study-films`; tên asset gồm run ID để các lần chạy trước không bị ghi đè. Release sẽ dần tích lũy các MP4 được tạo bởi workflow này. GitHub Actions có giới hạn thời gian và GitHub Releases có giới hạn lưu trữ/asset; không thể bảo đảm một kỷ lục độ dài/kích thước, tốc độ render hay điểm thi. Các PR không được tự động hợp nhất; việc review và merge cần quyết định của người duy trì.
