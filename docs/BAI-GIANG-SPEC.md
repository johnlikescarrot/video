# Đặc tả bài giảng — Ngữ văn 10, cuối HK I 2026–2027

Tài liệu này là **hợp đồng giữa nội dung và renderer**: mọi cảnh đều là một
khối `SCENE:` và có thể kiểm tra tự động. Bốn PR trước đã dựng nội dung và
pipeline; tài liệu này chốt lại quy ước để các PR sau mở rộng đúng chuẩn.

## 1. Ngữ pháp kịch bản

```markdown
SCENE: analysis
[KICKER: PHẦN I · ĐỌC HIỂU]        ← nhãn nhỏ trên đầu slide (không đọc)
[TITLE: Hai khổ thơ đầu]            ← tiêu đề lớn (không đọc, trừ chapter/exam)
[SUB: Tiêu đề phụ]                 ← dòng chú thích dưới tiêu đề (chỉ đọc ở chapter/exam)
[NOTE: Mẹo ghi nhớ]                ← dải vàng cuối slide (được đọc)
- Bullet thứ nhất                   ← danh sách (được đọc)
- Bullet thứ hai
Đoạn văn xuôi.                      ← thân bài (được đọc)
```

Các loại cảnh: `chapter`, `title`, `quote`, `ver se` (dùng `[VERSE:]`),
`analysis`, `exam`, `answer`, `board`, `essay`, `recap`, `outro`.

### Quy tắc đọc

| Trường | Được đọc? | Lý do |
|---|---|---|
| `KICKER` | chỉ cảnh `exam` | người học cần nghe số câu và mức điểm |
| `TITLE` | `chapter`, `title`, `outro`, `exam` | tiêu đề cảnh lớn phải được đọc |
| `SUB` | `chapter`, `title`, `outro`, `exam` | như trên |
| `NOTE` | có | dải ghi nhớ luôn được đọc |
| `VERSE` | có | thơ phải đọc đúng từng dòng |
| bullet, đoạn văn | có | thân bài |

## 2. Mười layout và vùng an toàn

Mỗi layout tự co chữ để vừa khung. `renderer/check_layout.py` render **mọi
cảnh** và fail nếu nội dung chạm vùng footer 120 px. Cổng này chạy trên mọi PR.

| Layout | Dùng cho | Điểm nhấn thị giác |
|---|---|---|
| `chapter` | mở chương | nền giấy ấm, số chương, dải terracotta trái |
| `title` | mở đầu | dải terracotta trái, tiêu đề Playfair |
| `quote` | thơ/trích | dòng kẻ dọc accent, chữ Lora, giữ xuống dòng |
| `analysis` | thân bài | tiêu đề + card trắng + bullet |
| `exam` | đề bài | card nổi, viền đỏ, số câu + điểm |
| `answer` | đáp án | bullet xanh, tiêu đề lớn |
| `board` | lỗi/ghi nhớ | nền tối, chữ sáng, mũi tên vàng |
| `essay` | dàn ý | tối đa 4 card có nhãn |
| `recap` | tổng kết | tick xanh + dải highlight văn xuôi |
| `outro` | kết | nền tối, vòng tròn trang trí |

## 3. Ngân sách thời lượng

- Tốc độ đọc đo được: **~14,2 ký tự/giây** (edge-tts `vi-VN-HoaiMyNeural`, rate `-6%`).
- Mỗi cảnh cộng thêm `LEAD_IN 0,35 s` + `TAIL 1,15 s`; chapter/outro `2,4 s`.
- Chuyển cảnh: 0,45 s crossfade (0,9 s ở ranh giới chương).
- **Công thức:** `phút ≈ (ký tự / 14,2 + 1,5 × số cảnh) / 60`.
- Mục tiêu: **≥ 95 phút ước lượng** để video thực tế chắc chắn > 90 phút
  (test `test_script_is_long_enough_for_a_90_minute_video` chặn PR nếu thiếu).

## 4. Bao phủ đề

Bắt buộc: **11/11 câu** của `content/de-thi.md` phải xuất hiện **nguyên văn**
trong kịch bản, kiểm bằng `test_video_script_quotes_every_exam_question`.
Câu hỏi trích nguyên văn nằm trong cảnh `exam`; đáp án và phân tích ở các cảnh
`answer`/`analysis`/`board`/`recap` ngay sau đó.

## 5. Cấu trúc chương hiện tại

| Thời điểm (mock) | Chương |
|---|---|
| 00:00 | Mở đầu — cách học, ma trận, ngữ liệu |
| ~07:00 | Phần I — Đọc hiểu (10 câu) |
| ~52:00 | Phần II — Viết (câu 11) |
| ~84:00 | Tổng ôn học kì |
| ~92:00 | Kế hoạch ôn thi & lời nhắn |

## 6. Cách mở rộng

1. Thêm file `content/script/NN_ten.md` với các khối `SCENE:` hợp lệ.
2. Chạy `python -m renderer estimate` → phải ≥ 95 phút.
3. Chạy `python -m renderer.check_layout` → phải 0 overflow.
4. Chạy `python -m pytest -q` → toàn bộ test phải xanh.
5. Mở PR; workflow `Ngữ văn 10 · bài giảng > 90 phút (renderer/)` sẽ tự
   render, verify `ffprobe > 90 phút`, và đính kèm artifact + release.
