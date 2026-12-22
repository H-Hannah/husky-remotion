import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FONT, W, SUB_TOP, SHADOW} from '../theme';

export const Sub: React.FC<{text: string; from: number; to: number}> = ({text, from, to}) => {
  const frame = useCurrentFrame();
  if (!text) return null;
  const visible = frame >= from && frame < to;
  const size = [...text].length > 22 ? 36 : [...text].length > 16 ? 42 : 48;
  return (
    <div style={{
      position: 'absolute', left: 0, top: SUB_TOP, width: W, height: 1080 - SUB_TOP,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', fontFamily: FONT, fontWeight: 600, fontSize: size,
      lineHeight: 1.2, color: C.white, whiteSpace: 'nowrap', textShadow: SHADOW,
      opacity: visible ? 1 : 0,
      pointerEvents: 'none',
    }}>
      {text}
    </div>
  );
};
