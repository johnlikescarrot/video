# Báo cáo bàn giao — Video Ngữ văn 10, cuối học kì I (2026–2027)

## 1. Sản phẩm

| | |
|---|---|
| **Video** | `ngu-van-10-cuoi-hki-1.mp4` — 1920×1080, 12 fps, H.264 + AAC |
| **Thời lượng đo bằng ffprobe** | **6.294 giây = 104,9 phút** (yêu cầu: > 90 phút) |
| **Dung lượng** | 88,3 MB |
| **Số slide** | 110 |
| **Số chương (chapter marker)** | 14 |
| **Phát hành** | GitHub Release `ngu-van-10-cuoi-hki-1-14` |
| **Tái lập** | Actions → *Build Ngữ văn 10 lecture film* → Run workflow |

Bản dựng thành công: run [#48819445024](https://github.com/johnlikescarrot/video/actions/runs/48819445024),
workflow [`.github/workflows/build-ngu-van-10.yml`](../.github/workflows/build-ngu-van-10.yml).

> Lưu ý kĩ thuật: sandbox của phiên làm việc chỉ ra được `github.com`, `api.github.com`, `pypi.org`,
> `registry.npmjs.org` — **không** ra được `*.blob.core.windows.net` (nơi GitHub lưu artifact) nên
> không thể tải MP4 về để xem lại trong phiên. Vì vậy phần kiểm chứng dựa trên:
> (a) log/annotation của CI (`::notice title=Built film::104.9 min (6294s), 88.3 MB`),
> (b) bước `Verify duration and coverage` dùng `ffprobe` và **fail nếu ≤ 90 phút**,
> (c) render cục bộ toàn bộ 110 khung bằng `--slides-only` để soát bố cục.

## 2. Đối chiếu yêu cầu

| Yêu cầu | Kết quả |
|---|---|
| Nghiên cứu `nexu-io/open-design` | Đọc `craft/typography-hierarchy.md`, `craft/typography.md`, `skills/video-hyperframes/SKILL.md`, `skills/review-animations/STANDARDS.md`, `design-systems/editorial/DESIGN.md`, `skills/speech/SKILL.md` → ghi lại ở [`open-design-notes.md`](open-design-notes.md) |
| Nghiên cứu ma trận/bản đặc tả HKI Ngữ văn 10 | Trích xuất từ `MA TRẬN CUỐI HKI NGỮ VĂN 10 NĂM 2026-2027.docx`; đề biên soạn đúng tỉ lệ 6,0 đọc hiểu (6 biết · 3 hiểu · 1 vận dụng) + 4,0 viết |
| Dùng GitHub Actions | 10 bước: fonts/ffmpeg → pip → validate → preview 110 khung → forecast → smoke → build → upload → verify → release |
| Video chất lượng cao | 1080p, thiết kế editorial paper, giọng neural `vi-VN-HoaiMyNeu`, chapter marker, fade in/out |
| Dài nhất có thể | 104,9 phút, gồm 40 phút thi thử có đồng hồ |
| Bao gồm **tất cả** câu hỏi | 11/11 câu (10 đọc hiểu + 1 viết), mỗi câu có đề, cách làm, đáp án mẫu, lỗi thường gặp |
| Mọi thay đổi qua PR | PR #14, #37, #49, #57 — tất cả đã merge; hiện **không còn PR nào mở** |

## 3. Cấu trúc 14 chương

1. Mở đầu — cách học với video dài
2. Ma trận & bản đặc tả — đọc bản đồ điểm
3. Ngữ liệu — bài thơ *Chiều về qua bến cũ*, 5 khổ
4. Câu 1–3 — thể thơ, bố cục, nhân vật trữ tình
5. Câu 4–6 — từ ngữ, biện pháp tu từ, vần và nhịp
6. Câu 7–9 — điệp ngữ, tâm trạng, chủ đề & thông điệp
7. Câu 10 — liên hệ *Mùa xuân chín*, bài học bản thân
8. **Thi thử · Đọc hiểu — đồng hồ 10:00**
9. Phần viết — dàn ý bốn luận điểm, bài văn mẫu, thang chấm
10. **Thi thử · Phần viết — đồng hồ 30:00**
11. Ôn tập kĩ năng — thơ trữ tình, tu từ, nghị luận thuyết phục
12. Đọc chậm — bình từng khổ thơ
13. Tự kiểm tra — 8 câu hỏi nhanh kèm đáp án
14. Tổng kết — bảng đáp án cô đọng, lời nhắn

## 4. Điều đáng nói về con số 104,9 phút

Tốc độ đọc thực đo được của `vi-VN-HoaiMyNeu` ở mức `-15%` là **~11,4 ký tự/giây** (nhanh hơn dự
tính ban đầu 3,5 ký tự/giây gần 3 lần). Vì thế 44.355 ký tự thuyết minh chỉ cho ~65 phút lời nói.
Hai lần chạy đầu vì vậy **ngắn hơn 90 phút và bị cổng CI chặn** — đúng như thiết kế.

Cách xử lý, theo thứ tự ưu tiên chất lượng nội dung:

1. **Tăng nội dung thật** (+13 slide: đọc chậm 5 khổ, 8 câu tự kiểm tra) — không phải kéo dài slide.
2. **Hai khối thi thử có đồng hồ** (10:00 và 30:00): im lặng là nội dung, người học tự làm bài.
3. **Adaptive pacing** (`--target-minutes 105`): giữ thêm tối đa 6 s/slide nếu vẫn thiếu.
4. Tốc độ đọc hạ xuống `-15%` cho dễ nghe và dễ ghi chép.

Bài học để lần sau: **đo tốc độ đọc thật bằng `--forecast` trước khi viết kịch bản**, thay vì giả
định — bước forecast trong CI hiện đã làm việc này trên 4 slide đầu.

## 5. Ghi chú về kho trong lúc làm việc

Trong thời gian này, nhiều phiên làm việc song song cùng đẩy PR vào kho (các workflow
`build.yml`, `build-video.yml`, `render-exam*.yml`, `lecture-video.yml`, `max-length-video.yml`…).
Kết quả: `main` chứa nhiều pipeline thử nghiệm cạnh nhau. Pipeline tạo ra bản phát hành trong báo
cáo này là **duy nhất**:

```
video/content/script/*.md  +  video/pipeline/*.py  +  .github/workflows/build-ngu-van-10.yml
```

Nếu cần dọn kho, xoá các workflow còn lại và các thư mục `content/`, `scripts/`, `src/` của các
pipeline thử nghiệm — không ảnh hưởng tới video này.

## 6. Cách dựng lại

```bash
gh workflow run build-ngu-van-10.yml -f min_minutes=90 -f publish_release=true
```

Hoặc cục bộ:

```bash
cd video && python -m pipeline.main --check      # 110 slide, 44.355 ký tự
cd video && python -m pipeline.main --forecast   # đo tốc độ đọc thật
cd video && python -m pipeline.main --min-minutes 90 --target-minutes 105
```
