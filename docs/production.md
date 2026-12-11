# Production notes

## Scene budget

| Chặng | Content | Target |
|---|---|---|
| 00 | Mở đầu, cách dùng phim | 6–8 min |
| 01 | Cấu trúc đề, ma trận, quy trình 90' | 18–22 min |
| 02 | Mùa xuân chín: bối cảnh, từng khổ, nghệ thuật | 35–45 min |
| 03 | Sáu câu hỏi chính thức + giảng giải | 45–60 min |
| 04 | Phần viết 4,0 điểm | 40–50 min |
| 05 | Luyện đề tổng hợp có đếm ngược | 45–55 min |
| 06 | Ôn nhanh, tổng kết | 12–15 min |
| **Total** | | **≈ 200–240 min** |

## Encoding

Each scene is encoded independently:

```
ffmpeg -loop 1 -framerate 1 -t DUR -i slide.png -i narration.mp3 \
  -filter_complex "[0:v]scale=1920:1080,setsar=1,fps=24,fade=in/out,format=yuv420p[v]" \
  -map "[v]" -map 1:a -c:v libx264 -preset ultrafast -crf 28 -tune stillimage \
  -g 120 -keyint_min 24 -sc_threshold 0 -c:a aac -b:a 128k -ar 48000 -ac 2 \
  -af "adelay=450|450,apad,atrim=0:DUR" -t DUR -movflags +faststart segment.mp4
```

- `-framerate 1` still input + `fps=24` filter decodes each slide once instead of
  24 times, which is what makes a three-hour render fit in a CI job.
- Long GOP (120 frames) keeps bitrate low on static slides; every segment starts
  with a keyframe so `concat -c copy` is safe.
- Measured throughput on a 4-vCPU runner: roughly 12–20× realtime per worker;
  four workers put a 3-hour film at ~25–35 minutes wall clock.

## GitHub Actions

`.github/workflows/build-video.yml` runs on `workflow_dispatch` and on pushes
that touch `content/`, `renderer/`, `pipeline/`, `assets/`, `design-system/`.
Artifacts are retained 14 days; the release asset is the final deliverable.

## Verification gate

`stats.json` records narration seconds, padded total, final duration from
ffprobe and file size. The workflow fails nothing on length but prints a warning
below 90 minutes, and the release title includes the measured duration.
