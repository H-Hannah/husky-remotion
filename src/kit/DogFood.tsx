import React from 'react';
import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, SHADOW, SP, STROKE} from '../theme';

/** 狗粮评分 1–5：罐头依次点亮 */
export const DogFood: React.FC<{
  from: number;
  to: number;
  value: 1 | 2 | 3 | 4 | 5;
  cx?: number;
  cy?: number;
}> = ({from, to, value, cx = 1280, cy = 620}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < from || frame >= to) return null;

  const lit = Math.min(
    value,
    Math.floor(
      interpolate(frame, [from, from + 18], [0, value], {extrapolateRight: 'clamp'}) + 0.001,
    ),
  );

  return (
    <div style={{
      position: 'absolute', left: cx, top: cy, transform: 'translate(-50%, -50%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: SP.sm,
    }}>
      <div style={{
        fontFamily: FONT, fontWeight: 900, fontSize: 40, color: C.paper,
        textShadow: SHADOW, letterSpacing: '0.12em',
      }}>狗粮评分</div>
      <div style={{display: 'flex', gap: 14, alignItems: 'flex-end'}}>
        {[1, 2, 3, 4, 5].map((i) => {
          const on = i <= lit;
          const pop = spring({
            frame: frame - from - (i - 1) * 4,
            fps,
            config: {damping: 12, stiffness: 180},
          });
          return (
            <div key={i} style={{
              width: 88, height: 100,
              background: on ? C.orange : C.ink,
              border: `${STROKE}px solid ${on ? C.orange : C.paper}`,
              boxShadow: on ? SHADOW : undefined,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: `scale(${on ? Math.max(0.4, pop) : 0.85})`,
              opacity: on ? 1 : 0.35,
            }}>
              <Img
                src={staticFile('common/stickers/can.png')}
                style={{width: 64, height: 64, objectFit: 'contain', filter: on ? 'none' : 'grayscale(1)'}}
              />
            </div>
          );
        })}
      </div>
      <div style={{
        fontFamily: FONT, fontWeight: 900, fontSize: 48, color: C.orange, textShadow: SHADOW,
      }}>{value === 5 ? '5 根 · 满分' : `${value} 根狗粮`}</div>
    </div>
  );
};
