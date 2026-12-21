import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {cards, FPS, HEIGHT, TARGET_SECONDS, WIDTH} from './content';

const colors: Record<string, string> = {
  'VĂN HỌC': '#ff7aa8',
  TOÁN: '#79aaff',
  'VẬT LÝ': '#5be0c2',
  'TIẾNG ANH': '#ffc66d',
};

const phaseNames = ['KHỞI ĐỘNG', 'TỰ THỬ', 'GỢI Ý & LỜI GIẢI', 'GHI NHỚ'];
const phaseText = (phase: number, card: (typeof cards)[number]) => {
  if (phase === 0) return `Cùng ôn: ${card.chapter.toLocaleLowerCase('vi-VN')}`;
  if (phase === 1) return card.prompt;
  if (phase === 2) return card.explanation;
  return card.takeaway;
};

const CardScene: React.FC<{card: (typeof cards)[number]; index: number}> = ({card, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const accent = colors[card.subject];
  const phase = Math.min(3, Math.floor(frame / (24 * fps)));
  const localFrame = frame % (24 * fps);
  const titleIn = spring({frame: localFrame, fps, config: {damping: 18, stiffness: 100}});
  const drift = Math.sin(frame / 37 + index) * 14;
  const orbX = interpolate((frame * 1.2) % (WIDTH + 240), [0, WIDTH + 240], [-120, WIDTH + 120]);
  const secondsLeft = Math.max(0, Math.ceil((24 * fps - localFrame) / fps));
  const content = phaseText(phase, card);
  const elapsed = cards.slice(0, index).reduce((sum, item) => sum + item.seconds, 0) + frame / fps;
  const progress = elapsed / TARGET_SECONDS;

  return (
    <AbsoluteFill style={{backgroundColor: '#08101e', color: '#f5f7fb', fontFamily: 'Arial, sans-serif', overflow: 'hidden'}}>
      <AbsoluteFill style={{opacity: 0.17, backgroundImage: 'linear-gradient(rgba(100,130,180,.24) 1px, transparent 1px), linear-gradient(90deg, rgba(100,130,180,.24) 1px, transparent 1px)', backgroundSize: '54px 54px', transform: `translateY(${(frame * 0.35) % 54}px)`}} />
      <div style={{position: 'absolute', left: orbX, top: 120 + drift, width: 420, height: 420, borderRadius: '50%', background: `radial-gradient(circle, ${accent}24, transparent 68%)`, filter: 'blur(12px)'}} />
      <div style={{position: 'absolute', right: -130 + drift, bottom: -180, width: 500, height: 500, border: `1px solid ${accent}33`, borderRadius: '50%', boxShadow: `0 0 0 42px ${accent}08, 0 0 0 84px ${accent}06`}} />
      <div style={{position: 'absolute', top: 34, left: 58, right: 58, display: 'flex', justifyContent: 'space-between', alignItems: 'center', letterSpacing: 2, fontSize: 18, color: '#aab6ca'}}>
        <span>ÔN TẬP CUỐI HỌC KÌ I · LỚP 10</span>
        <span style={{color: accent, fontWeight: 800}}>{card.subject}</span>
      </div>
      <div style={{position: 'absolute', top: 92, left: 58, right: 58, height: 2, background: '#ffffff18'}}>
        <div style={{height: '100%', width: `${Math.max(1, progress * 100)}%`, background: accent, boxShadow: `0 0 14px ${accent}`}} />
      </div>
      <div style={{position: 'absolute', left: 78, top: 156, width: 300, color: accent, fontWeight: 800, fontSize: 17, letterSpacing: 3}}>{phaseNames[phase]} <span style={{color: '#8b97aa'}}>· {secondsLeft}s</span></div>
      <div style={{position: 'absolute', left: 78, right: 78, top: 205, fontSize: 48, fontWeight: 800, lineHeight: 1.12, transform: `translateY(${(1 - titleIn) * 26}px)`, opacity: titleIn}}>{card.title}</div>
      <div key={`${index}-${phase}`} style={{position: 'absolute', top: 314, left: 82, right: 82, minHeight: 205, display: 'flex', alignItems: 'center', padding: '30px 36px', boxSizing: 'border-box', border: `1px solid ${accent}60`, borderRadius: 22, background: 'linear-gradient(135deg, #121e31eF, #101827dd)', boxShadow: `0 18px 60px #0005, inset 0 0 30px ${accent}09`, fontSize: phase === 1 ? 31 : 29, lineHeight: 1.42, transform: `translateX(${(1 - titleIn) * 36}px)`, opacity: titleIn}}>
        <div style={{position: 'absolute', top: 0, left: 24, width: 4, height: '100%', background: accent, boxShadow: `0 0 18px ${accent}`}} />
        {content}
      </div>
      <div style={{position: 'absolute', left: 82, bottom: 82, fontSize: 17, color: '#aab6ca', letterSpacing: 1}}>{card.chapter} <span style={{color: '#58657a'}}> / </span> {String(index + 1).padStart(2, '0')} — {cards.length}</div>
      <div style={{position: 'absolute', right: 82, bottom: 78, width: 38, height: 38, border: `2px solid ${accent}70`, borderRadius: '50%', display: 'grid', placeItems: 'center', color: accent, fontWeight: 700}}>{phase + 1}</div>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 5, width: `${(frame / (card.seconds * fps)) * 100}%`, background: accent, opacity: 0.9}} />
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => {
  let from = 0;
  const sequences = cards.map((card, index) => {
    const start = from;
    from += card.seconds * FPS;
    return <Sequence key={`${card.subject}-${index}`} from={start} durationInFrames={card.seconds * FPS}><CardScene card={card} index={index} /></Sequence>;
  });
  return <AbsoluteFill>
    <Audio src={staticFile('score.wav')} loop volume={0.2} />
    {sequences}
  </AbsoluteFill>;
};

export const videoMetadata = {
  width: WIDTH,
  height: HEIGHT,
  fps: FPS,
  durationInFrames: TARGET_SECONDS * FPS,
};
