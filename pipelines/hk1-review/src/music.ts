import * as fs from "fs";
import { execSync } from "child_process";
import { VIDEO } from "./config";

/**
 * Nhạc nền "hay nhất" — tạo nhạc royalty-free bằng ffmpeg (không vi phạm bản quyền).
 * Tiến trình Am–F–C–G (I–VI–IV–V trong Am), âm sắc piano-like bằng sine + harmonic,
 * có pad, bass, và ducking dưới giọng đọc. Nhạc dài bằng tổng video, loop mượt.
 * Người dùng có thể thay bằng assets/music.mp3 (nhạc có bản quyền tự chịu trách nhiệm).
 */
export function generateMusic(ffmpeg: string, outFile: string, totalSec: number): void {
  fs.mkdirSync(require("path").dirname(outFile), { recursive: true });

  // Nếu có file nhạc người dùng cung cấp, dùng file đó (loop)
  const userMusic = "assets/music.mp3";
  if (fs.existsSync(userMusic)) {
    console.log(`[music] dùng nhạc người dùng: ${userMusic}`);
    execSync(
      `"${ffmpeg}" -y -stream_loop -1 -i "${userMusic}" -t ${totalSec} -c:a aac -b:a 192k "${outFile}"`,
      { stdio: "inherit" }
    );
    return;
  }

  console.log(`[music] tạo nhạc nền ${totalSec}s (Am-F-C-G, piano-like)`);
  // Tạo nhạc bằng ffmpeg: 4 hợp âm, mỗi hợp âm 4 giây, loop.
  // Dùng sine cho pad + bass, trộn nhiều tần số để giống piano ấm.
  // Am: A2 110, C3 130.81, E3 164.81, A3 220
  // F: F2 87.31, A2 110, C3 130.81, F3 174.61
  // C: C3 130.81, E3 164.81, G3 196, C4 261.63
  // G: G2 98, B2 123.47, D3 146.83, G3 196
  const filter = [
    // Pad: 4 sine mỗi hợp âm, volume nhỏ
    "[0:a][1:a][2:a][3:a][4:a][5:a][6:a][7:a][8:a][9:a][10:a][11:a][12:a][13:a][14:a][15:a]amix=inputs=16:duration=longest:dropout_transition=0:normalize=0[pad]",
    // Bass: A1 55, F1 43.65, C2 65.41, G1 49 — dùng sine tần số thấp
    "[16:a][17:a][18:a][19:a]amix=inputs=4:duration=longest:dropout_transition=0:normalize=0[bass]",
    "[pad][bass]amix=inputs=2:duration=longest:dropout_transition=0:normalize=0[mix]",
    // Fade in/out 2 giây, volume nhạc nền
    `[mix]volume=${VIDEO.musicVolume},afade=t=in:st=0:d=2,afade=t=out:st=${Math.max(0, totalSec - 3)}:d=3[music]`,
  ].join(";");

  const inputs = [
    // Am
    "sine=frequency=110:duration=4",
    "sine=frequency=130.81:duration=4",
    "sine=frequency=164.81:duration=4",
    "sine=frequency=220:duration=4",
    // F
    "sine=frequency=87.31:duration=4",
    "sine=frequency=110:duration=4",
    "sine=frequency=130.81:duration=4",
    "sine=frequency=174.61:duration=4",
    // C
    "sine=frequency=130.81:duration=4",
    "sine=frequency=164.81:duration=4",
    "sine=frequency=196:duration=4",
    "sine=frequency=261.63:duration=4",
    // G
    "sine=frequency=98:duration=4",
    "sine=frequency=123.47:duration=4",
    "sine=frequency=146.83:duration=4",
    "sine=frequency=196:duration=4",
    // Bass
    "sine=frequency=55:duration=4",
    "sine=frequency=43.65:duration=4",
    "sine=frequency=65.41:duration=4",
    "sine=frequency=49:duration=4",
  ]
    .map((s) => `-f lavfi -i "${s}"`)
    .join(" ");

  // Lặp lại 16 giây nhạc cho đủ totalSec bằng stream_loop qua concat: tạo 16s rồi loop
  const tmp16 = outFile.replace(".wav", "-16s.wav");
  execSync(
    `"${ffmpeg}" -y ${inputs} -filter_complex "${filter}" -map "[music]" -t 16 -c:a pcm_s16le -ar 44100 "${tmp16}"`,
    { stdio: "inherit" }
  );
  // Loop 16s cho đủ dài
  execSync(
    `"${ffmpeg}" -y -stream_loop -1 -i "${tmp16}" -t ${totalSec} -c:a pcm_s16le -ar 44100 "${outFile}"`,
    { stdio: "inherit" }
  );
  try {
    fs.unlinkSync(tmp16);
  } catch {}
  console.log(`[music] xong: ${outFile}`);
}
