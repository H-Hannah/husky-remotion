import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import type {Clip} from '../types';
import {C, FONT, SHADOW} from '../theme';

// 右上角：当前这一双的名字。按录屏时间走，快进也会跟着换。
export const PairTag: React.FC<{clip: Clip; from: number; to?: number}> = ({clip, from, to}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const marks = clip.marks;
  if (!marks?.length) return null;

  const played = Math.max(1, Math.round(clip.frames / (clip.rate ?? 1)));
  const end = to ?? from + played;
  if (frame < from || frame >= end) return null;
  const local = Math.min(frame - from, played - 1);

  const src = (clip.range?.[0] ?? 0) + (local / fps) * (clip.rate ?? 1);
  if (clip.quiet?.some(([a, b]) => src >= a && src < b)) return null;
  let name = marks[0].name;
  for (const m of marks) if (src + 0.05 >= m.at) name = m.name;
  const [head, ...rest] = name.split(/\s+/);
  const tail = rest.join('');

  return (
    <div style={{
      position: 'absolute', top: 720, left: 1080, width: 700, zIndex: 6,
      display: 'flex', flexDirection: 'column', alignItems: 'flex-end', textAlign: 'right',
      fontFamily: FONT, fontWeight: 900, color: C.orange, textShadow: SHADOW,
    }}>
      <div style={{fontSize: 68, lineHeight: 1.05, whiteSpace: 'nowrap'}}>{head}</div>
      {tail ? (
        <div style={{fontSize: 80, lineHeight: 1.1, marginTop: 12, whiteSpace: 'nowrap'}}>{tail}</div>
      ) : null}
    </div>
  );
};
