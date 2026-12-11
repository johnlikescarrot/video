# Ngữ văn 10 — Ôn tập HKI

> Category: Education
> Gói design-system theo hợp đồng OpenDesign `od-design-system-project/v1`, điều
> chỉnh cho renderer Pillow của repo video.

## 1. Không khí thị giác

Một lớp học văn buổi sáng: giấy ấm, mực nâu đậm, một nhịp terracotta duy nhất
đánh dấu điều quan trọng. Không gradient rực rỡ, không neon. Cảm giác tin cậy,
tĩnh tại, "có thể ghi chép được" — vì người xem thật sự ghi chép trong 2 giờ.

## 2. Màu

- Nền giấy `--bg` #FBF7F0; card `--surface` #FFFDF8.
- Chữ chính `--fg` #1F1A16 (14.6:1 trên nền) — vượt AA.
- Nhấn `--accent` #9A5A2F (5.2:1) dùng cho số câu, đường kẻ, chip.
- Bảng/board `--board` #22303A cho phần "lỗi thường gặp" và "ghi nhớ".
- Highlight `--highlight` #F6E3B4 chỉ dùng như nền đánh dấu, không dùng cho chữ.

## 3. Kiểu chữ

- `--font-display` Playfair Display: tiêu đề section, số thứ tự lớn.
- `--font-serif` Lora: thơ, trích dẫn, nhan đề — nơi cần chất "văn".
- `--font-body` Be Vietnam Pro: mọi nội dung giải thích, đủ dấu tiếng Việt.
- Thang cỡ chữ 20/26/34/42/54/68/88/116 px; tiêu đề dùng `--leading-tight`
  1.12, thân bài dùng 1.55.

## 4. Khoảng cách & lưới

- Lưới 12 cột trên stage 1920×1080, gutter 84px mỗi bên.
- Vùng nội dung tối đa 1760px, vùng chữ tối đa ~1440px để mắt không phải quét ngang.
- Nhịp dọc theo bội số 8px; giữa khối lớn dùng `--space-8`/`--space-12`.

## 5. Bố cục & thành phần

- **Hero**: một câu hỏi lớn + nhãn "PHẦN I · CÂU 3" + điểm số.
- **Quote**: thơ in serif, thụt lề trái, đường kẻ dọc accent.
- **Analysis**: tiêu đề nhỏ + bullet giàu nội dung, mỗi bullet ≤ 2 dòng.
- **ExamQuestion**: khung "ĐỀ BÀI" nổi bật, chữ đọc to, viền accent.
- **Board/Recap**: nền tối, chữ sáng, dùng cho tổng kết và cảnh báo lỗi.
- Chân trang luôn có progress bar + tên chương — người xem biết mình đang ở đâu.

## 6. Chuyển động

- Mọi phần tử vào bằng ease-out mạnh `cubic-bezier(0.23, 1, 0.32, 1)`, 340ms.
- Text chính fade+rise 14px; thẻ nhỏ stagger 90ms; không bounce.
- Mỗi cảnh giữ tối thiểu 2.5s sau khi chữ cuối xuất hiện để đọc kịp.

## 7. Tiếp cận & khả đọc

- Cỡ chữ nhỏ nhất trên video 20px @1080p (tương đương 26px khi xem trên laptop).
- Không đặt chữ trên ảnh; mọi chữ nằm trên nền đặc.
- Tương phản mọi cặp fg/bg đã kiểm tra ≥ 4.5:1 (xem `USAGE.md`).

## 8. Giọng điệu

- Xưng "chúng ta", gọi người học là "các em" luân phiên nhẹ nhàng.
- Câu ngắn, động từ rõ. Không dùng từ ngữ hành chính khi không cần.
- Luôn nói *vì sao* trước khi nói *làm thế nào*.

## 9. Chống mẫu (anti-patterns)

- Không dùng quá 2 font trong một cảnh.
- Không nhồi quá 6 bullet trên một cảnh; tách cảnh thay vì thu nhỏ chữ.
- Không dùng màu ngoài token cho chữ.
- Không dùng hiệu ứng nhấp nháy — video dài, người xem sẽ mỏi mắt.
