import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, SHADOW, SP} from '../theme';
import {Sfx} from './Sfx';

export const BigText: React.FC<{
  text: string; cx: number; cy: number; size: number;
  color?: string; tilt?: number; from: number; to: number;
  hard?: boolean;
}> = ({text, cx, cy, size, color = C.white, tilt = 0, from, to, hard = false}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (!text) return null;
  // Sfx 始终挂着，避免 Studio  scrub 时 Audio 节点 removeChild 报错
  const visible = frame >= from && frame < to;
  const t = Math.max(0, frame - from);
  const p = spring({frame: t, fps, config: {damping: 12, stiffness: 200, mass: 0.6}});
  return (
    <>
      <Sfx src="common/sfx/pop.wav" at={from} volume={0.3} dur={10} />
      <div style={{
        position: 'absolute', left: cx, top: cy,
        transform: `translate(-50%,-50%) translateY(${visible ? interpolate(p, [0, 1], [SP.xxl, 0]) : SP.xxl}px) rotate(${visible ? interpolate(p, [0, 1], [tilt - 8, tilt]) : tilt - 8}deg) scale(${visible ? interpolate(p, [0, 1], [0.5, 1]) : 0.5})`,
        fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1,
        whiteSpace: 'nowrap', color, textShadow: SHADOW,
        opacity: visible ? (hard ? 1 : interpolate(t, [0, 4], [0, 1], {extrapolateRight: 'clamp'})) : 0,
        pointerEvents: 'none',
      }}>
        {text}
      </div>
    </>
  );
};
