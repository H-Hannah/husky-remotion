import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from '../theme';

export const BigNum: React.FC<{
  value: number; decimals?: number; suffix?: string;
  cx: number; cy: number; from: number; to: number;
  size?: number; color?: string;
}> = ({value, decimals = 2, suffix = '', cx, cy, from, to, size = 220, color = C.orange}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < from || frame > to) return null;
  const p = spring({frame: frame - from, fps, config: {damping: 12, stiffness: 200}});
  return (
    <div style={{
      position: 'absolute', left: cx, top: cy,
      transform: `translate(-50%,-50%) scale(${0.5 + 0.5 * p})`,
      fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1,
      color, textShadow: '0 5px 0 #000', whiteSpace: 'nowrap',
    }}>
      {value.toFixed(decimals)}{suffix}
    </div>
  );
};