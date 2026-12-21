import type { Scene, SubjectId } from "./types.js";

/**
 * He thiet ke hinh anh (theo tinh than "design systems + motion templates" cua
 * nexu-io/open-design: token mau theo chu de, luoi, the glass-card, trang tri chuyen dong
 * duoc render thanh PNG roi duoc ffmpeg thuc hien zoompan + overlay hat chuyen dong lien tuc).
 */
const FONT = "'Noto Sans','DejaVu Sans','Liberation Sans',sans-serif";
export const W = 1280;
export const H = 720;

const PALETTE: Record<SubjectId, { a: string; b: string; c: string; chip: string; glow: string }> = {
  van: { a: "#1e1b4b", b: "#7e22ce", c: "#db2777", chip: "#9333ea", glow: "#f0abfc" },
  toan: { a: "#0f172a", b: "#0369a1", c: "#059669", chip: "#0284c7", glow: "#7dd3fc" },
  ly: { a: "#111827", b: "#6d28d9", c: "#2563eb", chip: "#7c3aed", glow: "#a78bfa" },
  anh: { a: "#450a0a", b: "#c2410c", c: "#db2777", chip: "#ea580c", glow: "#fdba74" },
};

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** RNG xac dinh theo seed - moi scene co hoa tiet "quay quanh" rieng, on dinh khi render lai. */
function rng(seed: number) {
  let a = seed >>> 0 || 1;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function wrapText(text: string, maxChars: number, maxLines: number): string[] {
  const clean = text.replace(/\s+/g, " ").trim();
  const words = clean.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > maxChars && cur) {
      lines.push(cur.trim());
      cur = w;
      if (lines.length === maxLines) break;
    } else {
      cur = cur ? cur + " " + w : w;
    }
  }
  if (lines.length < maxLines && cur.trim()) lines.push(cur.trim());
  if (lines.length === maxLines && cur && words.length > 0) {
    // con tu chua dua vao -> danh dau cat
    const all = clean;
    const joined = lines.join(" ");
    if (joined.length < all.length - 1) lines[maxLines - 1] = lines[maxLines - 1].replace(/…?$/, "…");
  }
  return lines.slice(0, maxLines);
}

interface SvgOptions { index: number; total: number; totalLabel: string }

export function sceneToSvg(scene: Scene, opts: SvgOptions): string {
  const p = PALETTE[scene.subject];
  const rand = rng(opts.index * 7919 + scene.id.length * 131);
  const decor: string[] = [];
  // Vong lan (orbit) + cham phat sang: ffmpeg zoompan se lam chung "chuyen dong" lien tuc.
  for (let i = 0; i < 9; i++) {
    const cx = 80 + rand() * 1120;
    const cy = 40 + rand() * 240;
    const r = 4 + rand() * 16;
    decor.push(`<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="${r.toFixed(0)}" fill="${p.glow}" opacity="${(0.12 + rand() * 0.3).toFixed(2)}"/>`);
  }
  for (let i = 0; i < 4; i++) {
    const cx = 90 + rand() * 1100;
    const cy = 40 + rand() * 200;
    const r = 26 + rand() * 54;
    decor.push(`<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="${r.toFixed(0)}" fill="none" stroke="#ffffff" stroke-opacity="${(0.10 + rand() * 0.16).toFixed(2)}" stroke-width="2"/>`);
  }
  const wave = [0, 1, 2, 3].map((i) => {
    const y = 610 + i * 22;
    const ph = rand() * 6.28;
    let d = `M -20 ${y}`;
    for (let x = 0; x <= 1300; x += 100) d += ` L ${x} ${(y + Math.sin(x / 160 + ph) * 13).toFixed(1)}`;
    return `<path d="${d}" fill="none" stroke="${p.glow}" stroke-opacity="${0.20 - i * 0.035}" stroke-width="3"/>`;
  }).join("");

  // Body layout: chon co chu dua tren tong so dong da wrap.
  const bullets = scene.body.filter((b) => b.trim().length > 0);
  const probeSize = 26;
  const probeChars = Math.floor(1020 / (probeSize * 0.50));
  let totalLines = 0;
  const wrapped: string[][] = bullets.map((b) => {
    const lines = wrapText(b, probeChars, 4);
    totalLines += lines.length;
    return lines;
  });
  const fontSize = totalLines > 13 ? 20 : totalLines > 10 ? 22 : totalLines > 7 ? 24 : 26;
  const lineH = Math.round(fontSize * 1.42);
  const maxChars = Math.floor(1020 / (fontSize * 0.50));
  const finalWrapped: string[][] = bullets.map((b) => wrapText(b, maxChars, 4));

  const titleLines = wrapText(scene.title, 52, 2);
  const kickerLines = wrapText(scene.kicker, 86, 1);
  const kickerText = kickerLines[0] ?? scene.kicker;
  const kickerFont = kickerText.length > 64 ? 12.5 : kickerText.length > 48 ? 14 : 16;
  const kickerW = Math.min(920, Math.round(34 + kickerText.length * kickerFont * 0.66));
  let y = 214 + titleLines.length * 40 + 8;
  const bodySvg: string[] = [];
  for (const lines of finalWrapped) {
    lines.forEach((line, li) => {
      if (li === 0) {
        bodySvg.push(`<circle cx="118" cy="${y - 8}" r="6" fill="${p.chip}"/>`);
        bodySvg.push(`<text x="140" y="${y}" font-family="${FONT}" font-size="${fontSize}" fill="#1f2430">${esc(line)}</text>`);
      } else {
        bodySvg.push(`<text x="140" y="${y}" font-family="${FONT}" font-size="${fontSize}" fill="#1f2430">${esc(line)}</text>`);
      }
      y += lineH;
    });
    y += Math.round(lineH * 0.35);
  }

  const highlightSvg = scene.highlight
    ? `<g><rect x="104" y="512" width="1072" height="64" rx="18" fill="url(#grad)"/>` +
      wrapText("Đáp án: " + scene.highlight, 78, 2).map((l, i) =>
        `<text x="128" y="${540 + i * 26}" font-family="${FONT}" font-size="23" font-weight="700" fill="#ffffff">${esc(l)}</text>`).join("") +
      `</g>`
    : "";

  const progress = Math.min(1, (opts.index + 1) / Math.max(1, opts.total));
  const barW = Math.round(1152 * progress);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
<linearGradient id="grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.b}"/><stop offset="1" stop-color="${p.c}"/></linearGradient>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.a}"/><stop offset="0.55" stop-color="${p.b}"/><stop offset="1" stop-color="${p.c}"/></linearGradient>
<filter id="shadow" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000000" flood-opacity="0.35"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
${decor.join("")}
<text x="1160" y="112" text-anchor="end" font-family="${FONT}" font-size="46" font-weight="800" fill="#ffffff" opacity="0.16">${{ van: "NGỮ VĂN", toan: "TOÁN", ly: "VẬT LÝ", anh: "TIẾNG ANH" }[scene.subject]}</text>
<g filter="url(#shadow)"><rect x="64" y="120" width="1152" height="488" rx="30" fill="#ffffff" opacity="0.97"/></g>
<rect x="96" y="140" width="${kickerW}" height="32" rx="16" fill="${p.chip}"/>
<text x="112" y="162" font-family="${FONT}" font-size="${kickerFont}" font-weight="700" fill="#ffffff">${esc(kickerText)}</text>
<text x="1152" y="172" text-anchor="end" font-family="${FONT}" font-size="17" font-weight="600" fill="#6b7280">${esc(scene.id)}</text>
${titleLines.map((l, i) => `<text x="104" y="${214 + i * 40}" font-family="${FONT}" font-size="33" font-weight="800" fill="#111827">${esc(l)}</text>`).join("")}
${bodySvg.join("")}
${highlightSvg}
${wave}
<text x="64" y="662" font-family="${FONT}" font-size="17" fill="#ffffff" opacity="0.92">Màn ${opts.index + 1}/${opts.total} · ${esc(scene.chapter)} · Tổng thời lượng: ${esc(opts.totalLabel)}</text>
<rect x="64" y="678" width="1152" height="10" rx="5" fill="#ffffff" opacity="0.25"/>
<rect x="64" y="678" width="${barW}" height="10" rx="5" fill="#ffffff"/>
<text x="1216" y="662" text-anchor="end" font-family="${FONT}" font-size="15" fill="#ffffff" opacity="0.75">${esc(scene.footer.slice(0, 46))}</text>
</svg>`;
}

/** Mot frame lop hat trong suot (24 frame lap lai) — overlay len moi phan doan video bang ffmpeg. */
export function particleFrameSvg(frame: number, frames = 24): string {
  const rand = rng(4242);
  const dots: { x: number; y: number; r: number; s: number; o: number }[] = [];
  for (let i = 0; i < 70; i++) dots.push({ x: rand() * W, y: rand() * H, r: 1.5 + rand() * 4.5, s: 0.4 + rand() * 1.6, o: 0.25 + rand() * 0.55 });
  const t = frame / frames;
  const circles = dots.map((d) => {
    const x = ((d.x + t * 140 * d.s) % (W + 20)) - 10;
    const y = (d.y + Math.sin((t * 6.28 + d.x) * 0.01) * 14 + H) % H;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${d.r.toFixed(1)}" fill="#ffffff" opacity="${d.o.toFixed(2)}"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${circles}</svg>`;
}
