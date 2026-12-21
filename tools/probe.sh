#!/usr/bin/env bash
mkdir -p reports
exec > reports/probe.txt 2>&1
echo "== ENV"
nproc; free -h | head -2; df -h / | tail -1
node -v; npm -v; python3 --version; pip --version
ffmpeg -version 2>&1 | head -1 || echo NOFFMPEG
echo "== SITES"
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
for u in \
  "https://vietjack.com/de-kiem-tra-lop-10/de-thi-cuoi-ki-1-toan-10-nam-2026-2027-co-loi-giai-de-1.jsp" \
  "https://vietjack.com/de-kiem-tra-lop-10/de-thi-ngu-van-lop-10-hoc-ki-1.jsp" \
  "https://loigiaihay.com/de-thi-hoc-ki-1-toan-10-ket-noi-tri-thuc-de-so-1-a124204.html" ; do
  code=$(curl -sL --max-time 40 -A "$UA" -o /tmp/page.html -w "%{http_code}" "$u")
  echo "STATUS=$code SIZE=$(stat -c%s /tmp/page.html 2>/dev/null) URL=$u"
done
echo "== PIP edge-tts"
pip install --quiet edge-tts 2>&1 | tail -3
python3 -c "import edge_tts; print('edge_tts import ok')" 2>&1
echo "== TTS try"
timeout 60 edge-tts --voice vi-VN-HoaiMyNeural --text "Xin chào các em học sinh lớp 10, chào mừng đến với video ôn thi học kì một." --write-media /tmp/t.mp3 2>&1 | tail -3
ls -la /tmp/t.mp3 2>&1
ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 /tmp/t.mp3 2>&1
echo "== NPM check"
npm view @napi-rs/canvas version 2>&1 | tail -2
npm view @ffmpeg-installer/ffmpeg version 2>&1 | tail -1
npm view ffmpeg-static version 2>&1 | tail -1
echo "== WHISPER try"
pip install --quiet faster-whisper 2>&1 | tail -3
python3 -c "import faster_whisper; print('faster_whisper ok')" 2>&1
echo "== PY figs"
pip install --quiet matplotlib numpy sympy 2>&1 | tail -2
python3 -c "import matplotlib, numpy, sympy; print('mpl ok', matplotlib.__version__)" 2>&1
echo "== DONE"
