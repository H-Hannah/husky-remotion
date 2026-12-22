import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, SP, STROKE} from '../theme';

export const WeirdMeter: React.FC<{from: number; to: number; value: number; cx?: number; cy?: number}> = ({
  from, to, value, cx = 1240, cy = 560,
}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;
  const p = interpolate(frame, [from, from + Math.round((to - from) * 0.7)], [0, value], {extrapolateRight: 'clamp'});
  const lit = Math.floor(p + 0.0001);
  return (
    <div style={{position: 'absolute', left: cx, top: cy, transform: 'translate(-50%,-50%)', display: 'flex', gap: SP.sm}}>
      {[1, 2, 3, 4, 5].map((i) => {
        const on = i <= lit;
        const col = i >= 4 ? C.pink : C.cyan;
        return <div key={i} style={{width: 96, height: 40, background: on ? col : 'transparent', border: `${STROKE}px solid ${on ? col : C.gray}`}} />;
      })}
    </div>
  );
};