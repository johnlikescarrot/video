# Nội dung video — Đề kiểm tra cuối học kì I, Ngữ văn 10 (2026–2027)

Thư mục này chứa **toàn bộ nội dung** của video: đề thi, đáp án và kịch bản thuyết minh.
Không có mã nguồn ở đây — phần dựng hình nằm ở [`../pipeline`](../pipeline).

## Đề thi

[`exam.md`](exam.md) là đề hoàn chỉnh, biên soạn bám sát **“MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM
2026-2027.docx”** ở gốc kho:

| Phần | Nội dung | Điểm | Câu |
|---|---|---|---|
| I. Đọc hiểu | Văn bản thơ trữ tình hiện đại | 6,0 (60%) | 10 câu |
| II. Viết | Nghị luận thuyết phục từ bỏ một thói quen | 4,0 (40%) | 01 câu |

Phân bố theo đúng bản đặc tả: **6 câu biết (3,0 điểm)**, **3 câu hiểu (2,0 điểm)**,
**1 câu vận dụng (1,0 điểm)**, câu viết tích hợp cả ba mức (1,0 – 1,0 – 2,0).

Ngữ liệu: bài thơ *Chiều về qua bến cũ* (5 khổ, 20 dòng, thể thơ bảy chữ) — **ngữ liệu tự
sáng tác** cho đề luyện tập, đủ để hỏi cả ba tầng: thể thơ/bố cục/nhân vật trữ tình, biện pháp
tu từ, và liên hệ với Bài 2 *Vẻ đẹp của thơ ca*.

## Kịch bản (`script/`)

Mười tệp, đọc theo thứ tự, tổng **91 slide** và khoảng **36.500 ký tự** lời thuyết minh —
tương đương hơn 100 phút nói liên tục:

| Tệp | Nội dung | Slide |
|---|---|---|
| `00_mo-dau.md` | Giới thiệu, cách học với video dài | 4 |
| `01_ma-tran.md` | Đọc ma trận và bản đặc tả | 6 |
| `02_ngu-lieu.md` | Đọc bài thơ ngữ liệu, mạch cảm xúc | 7 |
| `03_cau-1-3.md` | Câu 1–3: thể thơ, bố cục, nhân vật trữ tình | 11 |
| `04_cau-4-6.md` | Câu 4–6: từ ngữ, biện pháp tu từ, vần – nhịp | 9 |
| `05_cau-7-9.md` | Câu 7–9: điệp ngữ, tâm trạng, chủ đề | 13 |
| `06_cau-10.md` | Câu 10: liên hệ *Mùa xuân chín*, bài học | 9 |
| `07_phan-viet.md` | Phần viết: dàn ý, bài văn mẫu, thang điểm | 15 |
| `08_on-tap.md` | Ôn tập kĩ năng, chiến lược phòng thi | 12 |
| `09_ket.md` | Tổng kết, đáp án cô đọng, lời nhắn | 7 |

### Cú pháp kịch bản

```
# SECTION <kicker> | <tên phần>
@short <nhãn hiển thị ở chân slide>
## <tiêu đề slide>          // hoặc: ## !cover / !divider / !verse / !outro
TAG <chip nhãn>             // Mức độ · điểm số
- <gạch đầu dòng>           // hỗ trợ **in đậm**
QUOTE <một dòng thơ/trích>  // khối trích, hiển thị trong thẻ riêng
QMETA <chú thích nguồn trích>
SAY <lời thuyết minh>       // các dòng sau đó được nối tiếp vào SAY
```

Mỗi slide **bắt buộc** có `SAY` ≥ 120 ký tự: dòng thời gian của video được dựng từ độ dài
lời thuyết minh, nên slide không có lời nói sẽ không có thời lượng.

## Kiểm tra nhanh

```bash
cd video && python -m pipeline.main --check
```

Lệnh này in số slide, số ký tự, ước lượng thời lượng và cảnh báo nội dung (slide quá ngắn,
quá dài, quá nhiều gạch đầu dòng).
