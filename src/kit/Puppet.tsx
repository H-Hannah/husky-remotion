import React, {useContext} from 'react';
import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Emo} from '../types';
import {TalkCtx} from './CueCtx';
import {MOTION} from '../theme';

const K = MOTION.puppet;
const hash01 = (n: number) => (((n * 2654435761) >>> 0) % 1000) / 1000;

export const Puppet: React.FC<{
  emo: Emo;
  size?: number;
  x?: number;
  down?: number;
  enter?: 'faceIn' | 'whipIn' | 'dropIn' | 'none';
  enterAt?: number;
  mouth?: boolean;
  calm?: boolean;
  hold?: boolean;
}> = ({emo, size = 420, x = 48, down = 112, enter = 'none', enterAt = 0, mouth = true, calm = false, hold = false}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cues = useContext(TalkCtx);
  const talking = cues.some((w) => frame >= w.from && frame < w.to);

  // 口型：跟着说话起伏同步（与 bob 同一相位，起伏往上 = 张嘴）
  const withMouth = mouth;
  const phase = Math.sin((frame / K.mouthStep) * Math.PI);
  const open = withMouth && talking && phase > 0;
  const src = `common/puppet/${emo}${open ? '-open' : ''}.png`;

  // 入场
  const t = frame - enterAt;
  let base = 'none';
  if (enter === 'faceIn') {
    base = 'none';
  } else if (enter === 'whipIn') {
    const p = spring({frame: t, fps, config: {damping: 12, stiffness: 120}});
    base = `translateX(${interpolate(p, [0, 1], [-260, 0])}px) rotate(${interpolate(p, [0, 1], [-8, 0])}deg)`;
  } else if (enter === 'dropIn') {
    const p = spring({frame: t, fps, config: {damping: 14, stiffness: 140}});
    base = `translateY(${interpolate(p, [0, 1], [-420, 0])}px)`;
  }

  // 常驻呼吸 + 摇摆；说话上下起伏
  const sway = calm ? 0 : Math.sin((frame / K.swayPeriod) * Math.PI * 2 + 1.2) * K.swayDeg;
  const bob = talking ? Math.abs(phase) * K.speakBob : 0;

  // 情绪微动
  let tilt = sway;
  let jx = 0;
  if (emo === 'think') tilt += K.thinkTiltDeg;
  if (emo === 'angry') jx = (hash01(Math.floor(frame / 2) + 17) - 0.5) * 2 * K.angryJitterPx;
  if (emo === 'happy') tilt += Math.sin((frame / K.bouncePeriod) * Math.PI) * K.bounceDeg;

  const common = {
    position: 'absolute' as const,
    height: size,
    width: Math.round(size * (692 / 1050)),
    objectFit: 'contain' as const,
    objectPosition: 'center bottom',
    transformOrigin: '50% 100%',
    transform: hold ? base : `${base} translateX(${jx}px) translateY(${bob}px) rotate(${tilt}deg)`,
  };

  return (
    <>
      {/* 橙色剪影背影 */}
      <Img src={staticFile(src)} style={{
        ...common,
        left: x + K.shadowDx,
        bottom: down - K.shadowDy,
        opacity: K.shadowAlpha,
        filter: 'brightness(0) saturate(100%) invert(57%) sepia(78%) saturate(1400%) hue-rotate(353deg) brightness(98%)',
      }} />
      {/* 本体 */}
      <Img src={staticFile(src)} style={{...common, left: x, bottom: down}} />
    </>
  );
};