import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, SP} from '../theme';
import {Sfx} from './Sfx';

export const Stamp: React.FC<{text: string; cx: number; cy: number; from: number; to: number; color?: string}> = ({
  text, cx, cy, from, to, color = C.yellow,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (!text) return null;
  const visible = frame >= from && frame < to;
  const t = Math.max(0, frame - from);
  const p = spring({frame: t, fps, config: {damping: 14, stiffness: 200}});
  return (
    <>
      <Sfx src="common/sfx/pop.wav" at={from} volume={0.3} dur={10} />
      <div
        style={{
          position: 'absolute', left: cx, top: cy,
          transform: `translate(-50%,-50%) rotate(-6deg) scale(${visible ? interpolate(p, [0, 1], [0.6, 1]) : 0.6})`,
          border: `8px solid ${color}`, background: C.ink, color,
          fontFamily: FONT, fontWeight: 900, fontSize: 64, padding: `${SP.xs}px ${SP.md}px`,
          whiteSpace: 'nowrap', lineHeight: 1,
          opacity: visible ? 1 : 0,
          pointerEvents: 'none',
        }}
      >
        {text}
      </div>
    </>
  );
};
