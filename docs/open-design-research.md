# Ghi chú nghiên cứu OpenDesign và quyết định thiết kế

## Phạm vi đã khảo sát

Kho mã [nexu-io/open-design](https://github.com/nexu-io/open-design) là một workspace thiết kế cộng tác với agent, không chỉ là một bộ mẫu giao diện. README mô tả các bề mặt prototype, slides, image và video; cấu trúc kho còn có skills, design templates, design systems, craft references, plugins và thư viện motion. Bản clone được khảo sát có 14.318 tệp được Git theo dõi, 153 gói design-system, 169 thư mục skill và 63 video-template chính thức. Do quy mô lớn, phần đọc sâu tập trung vào tài liệu kiến trúc/README, gói thiết kế editorial, craft về typography/motion/accessibility và hướng dẫn HyperFrames/video có liên quan trực tiếp đến một video đọc hiểu dài; không sao chép mã hay media từ kho nguồn.

## Những nguyên tắc áp dụng

1. **Đọc lâu cần nhịp biên tập, không phải một giao diện dày đặc.** `craft/typography-hierarchy-editorial.md` đề cao lối vào thị giác rõ, khoảng trắng, điểm nghỉ và nhịp thay đổi có chủ ý. Vì vậy video dùng tiêu đề serif lớn, nội dung sans dễ đọc, nhãn mono cho thời gian/điểm số và chia nội dung thành từng màn hình ngắn.
2. **Tông ấm, một điểm nhấn, tương phản rõ.** `design-systems/warm-editorial/DESIGN.md` và `design-systems/warm-editorial/tokens.css` dùng giấy ngà, chữ gần đen ấm và terracotta tiết chế; `design-systems/editorial/DESIGN.md` bổ sung nhịp lưới và phân cấp nội dung. Bản dựng chuyển các nguyên tắc đó thành palette ngà–mực–đất nung, ưu tiên nền phẳng, đường kẻ mảnh và không dùng gradient/trang trí không phục vụ nội dung.
3. **Chuyển động phải có mục đích và vẫn đọc được khi đứng yên.** `design-templates/hyperframes/house-style.md` yêu cầu nội dung thật, bảng màu được xác định trước và tránh các mẫu mặc định; `design-templates/hyperframes/references/motion-principles.md` nhấn mạnh nhịp build–breathe–resolve, hard cut khi đổi chức năng, và không lặp cùng một kiểu chuyển động ở mọi cảnh. Video học tập vì thế dùng chuyển cảnh gọn, bộ đếm thay đổi trong các khoảng làm bài và giữ khung tĩnh trong lúc người xem viết.
4. **Video là một khung hình 16:9, không phải trang web.** Các hướng dẫn HyperFrames/OpenMotion trong README và `docs/motion-templates/README.md` xem video như chuỗi cảnh có nhịp, nội dung cụ thể và xuất MP4. Bản dựng dùng khung 1920×1080, vùng tiêu đề/nội dung/chân trang ổn định, kèm mốc thời gian và trang/câu để người xem không bị lạc trong video dài.
5. **Tính dễ đọc là tiêu chí nội dung.** `craft/accessibility-baseline.md` và `craft/color.md` nêu tương phản chữ, cấu trúc rõ và ưu tiên HTML/ngữ nghĩa chuẩn khi có giao diện tương tác. Bản dựng dùng cỡ chữ lớn, tương phản cao, câu hỏi xuất hiện nguyên văn, không đặt thông tin quan trọng chỉ bằng màu sắc.

## Ánh xạ sang video Ngữ văn

- Phần mở đầu làm rõ nguồn tài liệu, tỉ trọng 6 điểm đọc hiểu/4 điểm viết và tỉ lệ 40–30–30; đây là thông tin có trong DOCX.
- Thơ, câu hỏi, lời giải gợi ý và dàn ý đều nằm trong nội dung dự án để kiểm tra được; hình ảnh/ngữ liệu thơ được tự biên soạn, không vay mượn từ thư viện motion.
- Bộ đếm 90 phút chỉ chạy trong phần mô phỏng làm bài. Các khoảng chữa bài và luyện viết ở sau được ghi rõ là tự học, không bị trình bày nhầm thành thời gian thi.
- Không có nhạc nền mặc định: các khoảng dài dành cho đọc/viết cần yên tĩnh; chữ và bộ đếm là nội dung chính.

## Nguồn OpenDesign đã đọc sâu

- [README — OpenDesign, OpenMotion và HyperFrames](https://github.com/nexu-io/open-design/blob/main/README.md)
- [Design system: Warm Editorial](https://github.com/nexu-io/open-design/blob/main/design-systems/warm-editorial/DESIGN.md) và [tokens.css](https://github.com/nexu-io/open-design/blob/main/design-systems/warm-editorial/tokens.css)
- [Design system: Editorial](https://github.com/nexu-io/open-design/blob/main/design-systems/editorial/DESIGN.md)
- [Editorial typography craft](https://github.com/nexu-io/open-design/blob/main/craft/typography-hierarchy-editorial.md)
- [Color craft](https://github.com/nexu-io/open-design/blob/main/craft/color.md), [accessibility baseline](https://github.com/nexu-io/open-design/blob/main/craft/accessibility-baseline.md) và [animation discipline](https://github.com/nexu-io/open-design/blob/main/craft/animation-discipline.md)
- [HyperFrames house style](https://github.com/nexu-io/open-design/blob/main/design-templates/hyperframes/house-style.md), [motion principles](https://github.com/nexu-io/open-design/blob/main/design-templates/hyperframes/references/motion-principles.md) và [caption guidance](https://github.com/nexu-io/open-design/blob/main/design-templates/hyperframes/references/captions.md)
- [OpenMotion template library](https://github.com/nexu-io/open-design/blob/main/docs/motion-templates/README.md)

Các tài liệu trên được dùng làm tham chiếu thiết kế; dự án này không tuyên bố là sản phẩm của OpenDesign và không sao chép template, logo, hình ảnh hay mã nguồn của họ.
