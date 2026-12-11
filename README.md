# Ngữ văn 10 — Video ôn tập & giải đề kiểm tra cuối học kì I (2026–2027)

Kho này chứa **một video bài giảng 1080p dài hơn 90 phút** giải trọn bộ đề kiểm tra cuối học
kì I môn Ngữ văn lớp 10, cùng toàn bộ nội dung và quy trình dựng video bằng GitHub Actions.

| | |
|---|---|
| **Đề bài** | Đề kiểm tra cuối học kì I — Ngữ văn 10, năm học 2026–2027 |
| **Cấu trúc** | Phần I Đọc hiểu 6,0 điểm (10 câu) · Phần II Viết 4,0 điểm (01 câu) |
| **Thời lượng video** | > 90 phút (mục tiêu 100–130 phút), 91 slide, 9 chương |
| **Nguồn chuẩn** | [`MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`](MA%20TR%E1%BA%ACN%20CU%E1%BB%90I%20HKI%20NG%E1%BB%AE%20V%C4%82N%2010%20N%C4%82M%202026-2027.docx) |
| **Video** | Artifact của workflow *Build Ngữ văn 10 lecture film* + GitHub Release |

## Nội dung

- **Đề hoàn chỉnh** — [`video/content/exam.md`](video/content/exam.md): 10 câu đọc hiểu chia đúng
  ba tầng nhận thức (6 biết · 3 hiểu · 1 vận dụng) và 01 câu viết nghị luận thuyết phục, kèm đáp
  án chi tiết và thang điểm.
- **Ngữ liệu** — bài thơ *Chiều về qua bến cũ* (5 khổ, 20 dòng, thể thơ bảy chữ), tự sáng tác cho
  đề luyện tập: đủ chất liệu để hỏi thể thơ, bố cục, nhân vật trữ tình, biện pháp tu từ, vần –
  nhịp, và để liên hệ với Bài 2 *Vẻ đẹp của thơ ca*.
- **Kịch bản** — [`video/content/script/`](video/content/script): 10 tệp, 91 slide, ~36.500 ký tự
  thuyết minh, phủ toàn bộ 11 câu hỏi cùng phần ôn tập kĩ năng và chiến lược phòng thi.
- **Quy trình dựng** — [`video/pipeline/`](video/pipeline): TTS tiếng Việt (edge-tts → gTTS →
  espeak-ng), renderer slide bằng Pillow, ffmpeg ghép timeline + chapter marker.

## Dựng video

```bash
cd video
python -m venv .venv && . .venv/bin/activate
pip install -r pipeline/requirements.txt     # cần thêm ffmpeg và fonts-noto-core

python -m pipeline.main --check              # kiểm tra nội dung + ước lượng thời lượng
python -m pipeline.main --forecast           # đo tốc độ đọc, ngoại suy tổng thời lượng
python -m pipeline.main --min-minutes 90     # dựng bản đầy đủ
```

Hoặc đơn giản nhất: vào **Actions → Build Ngữ văn 10 lecture film → Run workflow**. CI sẽ dựng
video, kiểm tra độ dài > 90 phút, đăng artifact và release. Chi tiết ở
[`video/README.md`](video/README.md).

## Quy ước chất lượng

1. **Không bịa nội dung văn học.** Ngữ liệu thơ là bài tự sáng tác, được ghi rõ là ngữ liệu luyện
   đề; các tác phẩm được liên hệ (*Mùa xuân chín* — Hàn Mặc Tử, *Tiếng thu* — Lưu Trọng Lư) chỉ
   được trích ngắn và gọi đúng tên.
2. **Đúng ma trận.** Mỗi câu hỏi gắn với một mức độ nhận thức và một số điểm theo bản đặc tả.
3. **Độ dài là yêu cầu kĩ thuật, không phải mục tiêu hình thức.** Video dài vì mỗi câu hỏi được
   dạy theo bốn bước (đọc đề → tìm ý → đáp án mẫu → lỗi thường gặp), không phải vì kéo dài slide.
4. **Giao diện có cơ sở thiết kế.** Bảng màu, thang chữ và nhịp slide tuân theo các quy tắc đã đọc
   trong kho [nexu-io/open-design](https://github.com/nexu-io/open-design)
   (`craft/typography-hierarchy.md`, `craft/typography.md`, `skills/video-hyperframes/SKILL.md`,
   `skills/review-animations/STANDARDS.md`, `design-systems/editorial/DESIGN.md`).
