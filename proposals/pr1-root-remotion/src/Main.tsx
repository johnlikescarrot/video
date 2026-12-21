import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Scene} from './components/Scene';
import {ALL_ITEMS, BUMPER_SECONDS, INTRO_SECONDS, OUTRO_SECONDS, SUBJECT_ITEMS, megaSeconds, subjectSeconds, totalSeconds} from './data';
import type {SceneItem} from './data/types';
import {COLORS, FONT, SUBJECT_THEME, type SubjectId} from './design/tokens';
import {fmtDuration} from './data/types';

const BigTitle: React.FC<{title: string; sub: string; small?: string; from: string; to: string}> = ({title, sub, small, from, to}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const s1 = spring({frame: frame - 4, fps, config: {damping: 120}});
  const s2 = spring({frame: frame - 16, fps, config: {damping: 160}});
  const s3 = spring({frame: frame - 28, fps, config: {damping: 160}});
  const drift = Math.sin(frame / 40) * 24;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(130deg, #070b18 10%, ${from} 130%)`,
        fontFamily: FONT.family, color: '#fff', overflow: 'hidden',
      }}
    >
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute', borderRadius: '50%',
            width: 6 + (i % 4) * 3, height: 6 + (i % 4) * 3,
            left: (i * 113 + frame * (0.5 + (i % 3) * 0.4)) % (width + 40) - 20,
            top: 60 + ((i * 167) % (height - 160)) + Math.sin(frame / 26 + i * 1.7) * 12,
            background: i % 2 ? COLORS.gold : '#7dd3fc', opacity: 0.55,
          }}
        />
      ))}
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 60, textAlign: 'center', transform: `translateY(${drift * 0.15}px)`}}>
        <div style={{transform: `scale(${s1})`, background: 'rgba(255,255,255,0.12)', border: `1px solid ${COLORS.stroke}`, padding: '8px 22px', borderRadius: 999, fontSize: 20, fontWeight: 800, letterSpacing: 2, marginBottom: 22}}>
          ÔN TẬP CUỐI HỌC KÌ I · LỚP 10 · 2026–2027
        </div>
        <div style={{transform: `translateY(${interpolate(s2, [0, 1], [40, 0])}px)`, opacity: s2, fontSize: 64, fontWeight: 900, lineHeight: 1.12, maxWidth: 1080}}>
          {title}
        </div>
        <div style={{transform: `scale(${s3})`, fontSize: 28, color: COLORS.textDim, marginTop: 22, lineHeight: 1.5, maxWidth: 1020}}>
          {sub}
        </div>
        {small ? (
          <div style={{marginTop: 26, transform: `scale(${1 + 0.025 * Math.sin(frame / 8)})`, background: `linear-gradient(90deg, ${from}, ${to})`, padding: '12px 30px', borderRadius: 999, fontSize: 23, fontWeight: 900}}>
            {small}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

interface BodyProps {
  items: SceneItem[];
  withIntro?: boolean;
  withOutro?: boolean;
  withBumpers?: boolean;
}

const VideoBody: React.FC<BodyProps> = ({items, withIntro, withOutro, withBumpers}) => {
  const {fps} = useVideoConfig();
  const seqs: React.ReactNode[] = [];
  let offsetSec = 0;
  let globalIndex = 0;

  if (withIntro) {
    seqs.push(
      <Sequence key="intro" durationInFrames={INTRO_SECONDS * fps}>
        <BigTitle
          title="VIDEO ÔN TẬP CUỐI KÌ I LỚP 10 — TRỌN BỘ 4 MÔN"
          sub={`Toán · Vật lí · Ngữ văn · Tiếng Anh — ${ALL_ITEMS.length} cảnh luyện tập bám đúng ma trận đề 2026–2027. Tự dừng video, làm trước, rồi xem lời giải từng giây.`}
          small={`Tổng thời lượng: ${fmtDuration(megaSeconds())}`}
          from="#4f46e5"
          to="#db2777"
        />
      </Sequence>,
    );
    offsetSec += INTRO_SECONDS;
  }

  let lastSubject: SubjectId | null = null;
  items.forEach((item) => {
    if (withBumpers && item.subject !== lastSubject) {
      const theme = SUBJECT_THEME[item.subject];
      seqs.push(
        <Sequence key={`bumper-${item.subject}`} from={Math.round(offsetSec * fps)} durationInFrames={BUMPER_SECONDS * fps}>
          <BigTitle
            title={theme.name}
            sub={`Chuyển sang phần ${Object.keys(SUBJECT_ITEMS).indexOf(item.subject) + 1}/4 — ${SUBJECT_ITEMS[item.subject].length} cảnh · ${fmtDuration(subjectSeconds(item.subject))}`}
            from={theme.from}
            to={theme.to}
          />
        </Sequence>,
      );
      offsetSec += BUMPER_SECONDS;
      lastSubject = item.subject;
    }
    seqs.push(
      <Sequence key={item.id} from={Math.round(offsetSec * fps)} durationInFrames={item.seconds * fps}>
        <Scene item={item} index={globalIndex} total={items.length} startOffsetSec={offsetSec} />
      </Sequence>,
    );
    offsetSec += item.seconds;
    globalIndex += 1;
  });

  if (withOutro) {
    seqs.push(
      <Sequence key="outro" from={Math.round(offsetSec * fps)} durationInFrames={OUTRO_SECONDS * fps}>
        <BigTitle
          title="HOÀN THÀNH TRỌN BỘ ÔN TẬP!"
          sub="Hãy tự kiểm tra lại bằng một đề tự soạn theo ma trận, phân bổ thời gian như video đã hướng dẫn. Chúc các bạn đạt điểm tuyệt đối 10/10 ở kì thi cuối học kì I!"
          small={`${ALL_ITEMS.length} cảnh · ${fmtDuration(totalSeconds())} nội dung + intro/outro`}
          from="#059669"
          to="#2563eb"
        />
      </Sequence>,
    );
  }

  return <AbsoluteFill>{seqs}</AbsoluteFill>;
};

export const Preview60: React.FC = () => <VideoBody items={[ALL_ITEMS[0]]} />;
export const ToanVideo: React.FC = () => <VideoBody items={SUBJECT_ITEMS.toan} />;
export const VatLiVideo: React.FC = () => <VideoBody items={SUBJECT_ITEMS.vatli} />;
export const NguVanVideo: React.FC = () => <VideoBody items={SUBJECT_ITEMS.nguvan} />;
export const TiengAnhVideo: React.FC = () => <VideoBody items={SUBJECT_ITEMS.tienganh} />;
export const MegaAll: React.FC = () => (
  <VideoBody items={ALL_ITEMS} withIntro withOutro withBumpers />
);
