import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COLORS, FONT, MOTION, SUBJECT_THEME} from '../design/tokens';
import type {SceneItem} from '../data/types';

const rand = (i: number, salt = 0): number => {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

interface Props {
  item: SceneItem;
  index: number;
  total: number;
  /** Giây đã trôi qua trước cảnh này (để hiện đồng hồ tổng) */
  startOffsetSec: number;
}

export const Scene: React.FC<Props> = ({item, index, total, startOffsetSec}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames, width, height} = useVideoConfig();
  const theme = SUBJECT_THEME[item.subject];
  const p = durationInFrames > 0 ? frame / durationInFrames : 0;

  // --- Nhịp chuyển động: mọi phần tử đều biến thiên theo frame (mỗi giây có chuyển động) ---
  const hueShift = Math.sin(frame / 45) * 14;
  const blob1x = 180 + Math.sin(frame / 38) * 130;
  const blob1y = 130 + Math.cos(frame / 47) * 80;
  const blob2x = width - 220 + Math.cos(frame / 53) * 140;
  const blob2y = height - 150 + Math.sin(frame / 41) * 90;
  const spin = frame * 0.6; // badge xoay liên tục
  const pulse = 1 + 0.03 * Math.sin(frame / 7);
  const clockSec = startOffsetSec + frame / fps;
  const mm = String(Math.floor(clockSec / 60)).padStart(2, '0');
  const ss = String(Math.floor(clockSec % 60)).padStart(2, '0');

  // --- Pha cảnh ---
  const titleIn = spring({frame: frame - 6, fps, config: {damping: 200}});
  const chapterIn = spring({frame: frame - 14, fps, config: {damping: 200}});
  const typeChars = Math.floor(
    clamp01((p - 0.08) / 0.22) * item.prompt.length,
  );
  const shownPrompt = item.prompt.slice(0, Math.max(typeChars, 0));
  const passagePan = clamp01((p - 0.1) / 0.75) * -160;

  const thinkStart = 0.34;
  const thinkEnd = 0.5;
  const inThink = p >= thinkStart && p < thinkEnd;
  const thinkRemaining = Math.max(
    0,
    Math.ceil((thinkEnd - Math.max(p, thinkStart)) * (durationInFrames / fps)),
  );
  const ringProgress = clamp01((p - thinkStart) / (thinkEnd - thinkStart));
  const CIRC = 2 * Math.PI * 34;

  const correctIdx = (() => {
    const m = item.answer.match(/^\s*([A-D])\s*[-—.–]/);
    return m ? 'ABCD'.indexOf(m[1]) : -1;
  })();

  const answerIn = spring({
    frame: frame - Math.floor(0.86 * durationInFrames),
    fps,
    config: {damping: 90, stiffness: 160},
  });
  const burstT = frame - Math.floor(0.86 * durationInFrames);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, #070b18 0%, #0b1128 45%, #101a3d 100%)`,
        fontFamily: FONT.family,
        color: COLORS.text,
        overflow: 'hidden',
      }}
    >
      {/* Blob nền chuyển động */}
      <div
        style={{
          position: 'absolute', width: 560, height: 560, borderRadius: '50%',
          left: blob1x - 280, top: blob1y - 280,
          background: `radial-gradient(circle, ${theme.from}55 0%, transparent 65%)`,
        }}
      />
      <div
        style={{
          position: 'absolute', width: 640, height: 640, borderRadius: '50%',
          left: blob2x - 320, top: blob2y - 320,
          background: `radial-gradient(circle, ${theme.to}4d 0%, transparent 65%)`,
        }}
      />
      {/* Hạt trôi — chuyển động từng frame */}
      {Array.from({length: 42}).map((_, i) => {
        const baseX = rand(i) * width;
        const speed = 0.4 + rand(i, 1) * 1.6;
        const x = (baseX + frame * speed * MOTION.floatSpeed) % (width + 40) - 20;
        const y = 40 + rand(i, 2) * (height - 120) + Math.sin(frame / 30 + i) * 9;
        const r = 1.5 + rand(i, 3) * 3.2;
        return (
          <div
            key={i}
            style={{
              position: 'absolute', width: r * 2, height: r * 2, borderRadius: '50%',
              left: x, top: y,
              background: theme.accent,
              opacity: 0.25 + rand(i, 4) * 0.5,
            }}
          />
        );
      })}

      {/* Hiệu ứng ánh sáng quét MỖI GIÂY (chu kỳ 30 frame = 1 giây @30fps) */}
      <div
        style={{
          position: 'absolute', top: 0, bottom: 0, width: 300,
          left: ((frame % 30) / 30) * (width + 300) - 300,
          background:
            'linear-gradient(90deg, transparent, rgba(255,255,255,0.055), rgba(255,255,255,0.02), transparent)',
          pointerEvents: 'none',
        }}
      />
      {/* Chấm nháy kim đồng hồ mỗi giây ở góc trên trái */}
      <div
        style={{
          position: 'absolute', top: 92, left: 44, width: 10, height: 10,
          borderRadius: '50%', background: COLORS.gold,
          opacity: frame % 30 < 15 ? 1 : 0.25,
          boxShadow: frame % 30 < 6 ? '0 0 14px 4px rgba(251,191,36,0.55)' : 'none',
        }}
      />

      {/* Thanh tiến trình môn */}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 8, background: 'rgba(255,255,255,0.08)'}}>
        <div
          style={{
            height: '100%', width: `${((index + p) / total) * 100}%`,
            background: `linear-gradient(90deg, ${theme.from}, ${theme.accent})`,
          }}
        />
      </div>

      {/* Header */}
      <div
        style={{
          position: 'absolute', top: 26, left: 44, right: 44,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}
      >
        <div
          style={{
            transform: `scale(${chapterIn})`, opacity: chapterIn,
            background: `linear-gradient(90deg, ${theme.from}, ${theme.to})`,
            padding: '9px 20px', borderRadius: 999, fontWeight: 800,
            fontSize: 21, letterSpacing: 1.4,
          }}
        >
          {theme.name} · {item.chapter.toUpperCase()}
        </div>
        <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
          <div style={{background: COLORS.bgCard, border: `1px solid ${COLORS.stroke}`, padding: '8px 16px', borderRadius: 999, fontSize: 18, fontWeight: 700}}>
            {item.kind} · Mức {item.level}
          </div>
          <div style={{fontFamily: FONT.mono, fontSize: 19, color: COLORS.textDim, minWidth: 120, textAlign: 'right'}}>
            {mm}:{ss}
          </div>
        </div>
      </div>

      {/* Cụm trái: đề + lựa chọn */}
      <div style={{position: 'absolute', left: 44, top: 104, width: 700}}>
        <div
          style={{
            transform: `translateY(${interpolate(titleIn, [0, 1], [26, 0])}px)`,
            opacity: titleIn,
            fontSize: 34, fontWeight: 900, lineHeight: 1.18, marginBottom: 14,
          }}
        >
          {item.title}
        </div>

        {item.passage ? (
          <div
            style={{
              background: COLORS.bgPanel, border: `1px solid ${COLORS.stroke}`,
              borderRadius: 18, padding: '18px 22px', height: 208, overflow: 'hidden',
              marginBottom: 16, position: 'relative',
            }}
          >
            <div style={{transform: `translateY(${passagePan}px)`, fontSize: 20, lineHeight: 1.55, whiteSpace: 'pre-line', color: '#e8ecff'}}>
              {item.passage}
            </div>
          </div>
        ) : null}

        <div
          style={{
            background: COLORS.bgPanel, border: `2px solid ${theme.accent}66`,
            borderRadius: 18, padding: '18px 22px', fontSize: item.prompt.length > 220 ? 22 : 25,
            lineHeight: 1.42, minHeight: item.passage ? 120 : 150,
          }}
        >
          <span style={{color: theme.accent, fontWeight: 900}}>ĐỀ: </span>
          {shownPrompt}
          <span style={{opacity: frame % 30 < 15 ? 1 : 0}}>▌</span>
        </div>

        {item.options ? (
          <div style={{marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10}}>
            {item.options.map((opt, i) => {
              const start = 0.14 + i * 0.045;
              const s = spring({frame: frame - Math.floor(start * durationInFrames), fps, config: {damping: 200}});
              const isCorrect = correctIdx === i;
              const revealed = p >= thinkEnd;
              return (
                <div
                  key={i}
                  style={{
                    transform: `translateX(${interpolate(s, [0, 1], [-36, 0])}px) scale(${isCorrect && revealed ? pulse : 1})`,
                    opacity: s,
                    background: isCorrect && revealed ? 'rgba(52,211,153,0.22)' : COLORS.bgCard,
                    border: `2px solid ${isCorrect && revealed ? COLORS.mint : COLORS.stroke}`,
                    borderRadius: 14, padding: '11px 18px', fontSize: 21, lineHeight: 1.32,
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block', width: 34, height: 34, lineHeight: '34px', textAlign: 'center',
                      borderRadius: 10, marginRight: 12, fontWeight: 900, fontSize: 18,
                      background: isCorrect && revealed ? COLORS.mint : theme.from, color: '#fff',
                    }}
                  >
                    {'ABCD'[i]}
                  </span>
                  {opt}
                </div>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Cụm phải: đếm ngược suy nghĩ + lời giải */}
      <div style={{position: 'absolute', right: 44, top: 104, width: 460}}>
        {inThink || p < thinkStart ? (
          <div
            style={{
              background: COLORS.bgPanel, border: `1px solid ${COLORS.stroke}`, borderRadius: 20,
              padding: '22px 24px', minHeight: 250, display: 'flex', flexDirection: 'column', alignItems: 'center',
            }}
          >
            <div style={{position: 'relative', width: 92, height: 92, marginBottom: 12}}>
              <svg width="92" height="92" viewBox="0 0 92 92">
                <circle cx="46" cy="46" r="34" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="8" />
                <circle
                  cx="46" cy="46" r="34" fill="none" stroke={COLORS.gold} strokeWidth="8"
                  strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - ringProgress)}
                  transform="rotate(-90 46 46)" strokeLinecap="round"
                />
              </svg>
              <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 900, fontFamily: FONT.mono}}>
                {inThink ? thinkRemaining : '•'}
              </div>
            </div>
            <div style={{fontSize: 23, fontWeight: 800, textAlign: 'center', transform: `scale(${1 + 0.02 * Math.sin(frame / 9)})`}}>
              {inThink ? 'Hãy dừng và suy nghĩ!' : 'Đọc kĩ đề bài…'}
            </div>
            <div style={{fontSize: 18, color: COLORS.textDim, textAlign: 'center', marginTop: 8, lineHeight: 1.45}}>
              {inThink ? 'Tự làm trước khi xem lời giải — ghi đáp án của bạn ra nháp.' : 'Sắp tới phần suy nghĩ tập trung.'}
            </div>
          </div>
        ) : null}

        {p >= thinkEnd ? (
          <div style={{display: 'flex', flexDirection: 'column', gap: 11}}>
            {item.steps.map((step, i) => {
              const startF = Math.floor((0.52 + i * (0.34 / Math.max(1, item.steps.length))) * durationInFrames);
              const s = spring({frame: frame - startF, fps, config: {damping: 200}});
              const active = frame >= startF && frame < startF + fps * 4;
              return (
                <div
                  key={i}
                  style={{
                    transform: `translateY(${interpolate(s, [0, 1], [22, 0])}px) scale(${active ? 1.02 : 1})`,
                    opacity: s,
                    background: active ? 'rgba(255,255,255,0.12)' : COLORS.bgCard,
                    border: `1px solid ${active ? theme.accent : COLORS.stroke}`,
                    borderLeft: `6px solid ${theme.accent}`,
                    borderRadius: 14, padding: '12px 16px', fontSize: item.steps.length > 3 ? 18 : 20, lineHeight: 1.4,
                  }}
                >
                  <span style={{color: COLORS.gold, fontWeight: 900, marginRight: 8}}>{i + 1}.</span>
                  {step}
                </div>
              );
            })}
            {item.formula ? (
              <div
                style={{
                  transform: `scale(${pulse})`,
                  background: `linear-gradient(90deg, ${theme.from}, ${theme.to})`,
                  borderRadius: 14, padding: '13px 18px', fontSize: 22, fontWeight: 800, textAlign: 'center',
                  fontFamily: FONT.mono,
                }}
              >
                {item.formula}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Đáp án + pháo giấy */}
      {burstT >= 0 && burstT < 46 ? (
        <AbsoluteFill style={{pointerEvents: 'none'}}>
          {Array.from({length: 36}).map((_, i) => {
            const ang = (i / 36) * Math.PI * 2 + rand(i, 7) * 0.4;
            const dist = 60 + rand(i, 8) * 260 + burstT * (5 + rand(i, 9) * 6);
            const cx = width / 2 + Math.cos(ang) * dist;
            const cy = height - 130 + Math.sin(ang) * dist * 0.55;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute', left: cx, top: cy,
                  width: 10, height: 16, borderRadius: 3,
                  background: [COLORS.gold, COLORS.mint, theme.accent, COLORS.pink][i % 4],
                  transform: `rotate(${burstT * (4 + rand(i, 10) * 8) + i * 40}deg)`,
                  opacity: interpolate(burstT, [30, 46], [1, 0]),
                }}
              />
            );
          })}
        </AbsoluteFill>
      ) : null}

      <div
        style={{
          position: 'absolute', left: 170, right: 170, bottom: 30,
          transform: `translateY(${interpolate(answerIn, [0, 1], [40, 0])}px) scale(${answerIn})`,
          opacity: answerIn,
          background: 'linear-gradient(90deg, rgba(52,211,153,0.95), rgba(16,185,129,0.95))',
          borderRadius: 18, padding: '16px 24px', textAlign: 'center',
          boxShadow: '0 18px 50px rgba(16,185,129,0.35)',
        }}
      >
        <div style={{fontSize: 17, fontWeight: 800, letterSpacing: 3, opacity: 0.9}}>ĐÁP ÁN</div>
        <div style={{fontSize: item.answer.length > 120 ? 22 : 27, fontWeight: 900, lineHeight: 1.3, marginTop: 4}}>
          {item.answer}
        </div>
        {item.tip ? (
          <div style={{fontSize: 18, marginTop: 6, opacity: 0.95}}>💡 {item.tip}</div>
        ) : null}
      </div>

      {/* Badge xoay góc phải dưới — sống động mọi giây */}
      <div
        style={{
          position: 'absolute', right: 30, bottom: 118, width: 74, height: 74,
          transform: `rotate(${spin + hueShift}deg) scale(${pulse})`, opacity: 0.9,
        }}
      >
        <svg viewBox="0 0 100 100" width="74" height="74">
          <circle cx="50" cy="50" r="40" fill="none" stroke={theme.accent} strokeWidth="5" strokeDasharray="10 8" />
          <text x="50" y="60" textAnchor="middle" fontSize="30" fontWeight="900" fill="#fff">
            {item.level === 'Biết' ? 'B' : item.level === 'Hiểu' ? 'H' : 'V'}
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};
