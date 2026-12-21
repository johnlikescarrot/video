import {mkdirSync, writeFileSync} from 'node:fs';

// Short, original synthesized loop. No third-party recording or licensing dependency.
const sampleRate = 22050;
const seconds = 16;
const total = sampleRate * seconds;
const data = Buffer.alloc(total * 2);
const chordProgression = [
  [130.81, 164.81, 196.0], // C
  [110.0, 130.81, 164.81], // Am
  [87.31, 110.0, 130.81], // F
  [98.0, 123.47, 146.83], // G
];
const melody = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 440.0, 349.23];

for (let i = 0; i < total; i++) {
  const t = i / sampleRate;
  const beat = Math.floor(t / 0.5);
  const chord = chordProgression[Math.floor(t / 4) % chordProgression.length];
  const local = t % 0.5;
  const attack = Math.min(1, local / 0.025);
  const release = Math.min(1, (0.5 - local) / 0.12);
  const pluck = Math.sin(2 * Math.PI * melody[beat % melody.length] * t) * Math.max(0, attack * release) * Math.exp(-local * 2.4);
  const pad = chord.reduce((sum, hz) => sum + Math.sin(2 * Math.PI * hz * t) * 0.14 + Math.sin(2 * Math.PI * hz * 2 * t) * 0.025, 0);
  const pulse = 0.75 + 0.25 * Math.sin(2 * Math.PI * 0.08 * t);
  const value = Math.max(-1, Math.min(1, (pad + pluck * 0.16) * pulse * 0.54));
  data.writeInt16LE(Math.round(value * 32767), i * 2);
}

const header = Buffer.alloc(44);
header.write('RIFF', 0); header.writeUInt32LE(36 + data.length, 4); header.write('WAVE', 8);
header.write('fmt ', 12); header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20);
header.writeUInt16LE(1, 22); header.writeUInt32LE(sampleRate, 24); header.writeUInt32LE(sampleRate * 2, 28);
header.writeUInt16LE(2, 32); header.writeUInt16LE(16, 34); header.write('data', 36); header.writeUInt32LE(data.length, 40);
mkdirSync('public', {recursive: true});
writeFileSync('public/score.wav', Buffer.concat([header, data]));
console.log(`Created ${seconds}s original score loop (${(data.length / 1024).toFixed(0)} KiB).`);
