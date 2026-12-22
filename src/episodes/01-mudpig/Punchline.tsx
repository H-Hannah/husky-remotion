import React, {useContext} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {TalkCtx} from '../../kit/CueCtx';
import {C, FONT, MOTION, SHADOW} from '../../theme';

// 左上角留给哈士奇的内心戏。用实际配音的句窗切换，不占水枪操作区。
const beats: Record<string, {label: string; lines: string[]; strike?: boolean}> = {
  's05-other-side-v3': {label: '下班倒计时', lines: ['准备关机', '新消息  1'], strike: true},
  's06-head-v3': {label: '浴室原声', lines: ['妈妈说的', '我说的？！']},
  's07-back-v3': {label: '今日待办', lines: ['洗碗', '洗猪'], strike: true},
  's09-hooves-ears-v3': {label: '下班倒计时', lines: ['申请下班', '耳后漏洗', '驳回！'], strike: true},
};

export const Punchline: React.FC<{id: string}> = ({id}) => {
  const frame = useCurrentFrame();
  const cues = useContext(TalkCtx);
  const beat = beats[id];
  if (!beat) return null;
  const last = cues[beat.lines.length - 1];
  if (!last || frame < cues[0].from || frame >= last.to + MOTION.punchCam.hold) return null;
  const index = cues.reduce((n, cue, i) => frame >= cue.from ? i : n, 0);
  const age = frame - cues[index].from;
  const pop = MOTION.chipPop;
  const scale = interpolate(age, [0, pop.in, pop.in + pop.settle], [0.8, pop.over, 1],
    {extrapolateRight: 'clamp'});
  const crossed = beat.strike && index > 0;
  const lastBeat = index === beat.lines.length - 1;
  return (
    <div style={{position: 'absolute', left: 54, top: 98, fontFamily: FONT,
      fontWeight: 900, color: C.paper, transform: 'rotate(-3deg)', boxShadow: SHADOW}}>
      <div style={{background: C.ink, fontSize: 32, padding: '4px 16px'}}>
        {beat.label}
      </div>
      <div style={{position: 'relative', padding: '6px 16px', fontSize: 50,
        background: C.paper, color: C.ink}}>
        {crossed ? beat.lines[0] : beat.lines[index]}
        {crossed && <div style={{position: 'absolute', left: 4, right: 4, top: '48%',
          height: 7, background: C.red, transformOrigin: 'left',
          transform: `rotate(-6deg) scaleX(${Math.min(1, (frame - cues[1].from) / pop.in)})`}} />}
      </div>
      {index > 0 && <div style={{position: 'absolute', top: '75%', left: '66%',
        background: C.red, border: `4px solid ${C.ink}`, boxShadow: SHADOW,
        padding: '0 14px', fontSize: lastBeat ? 58 : 46, whiteSpace: 'nowrap',
        transform: `rotate(9deg) scale(${scale})`}}>
        {crossed ? beat.lines[index] : '遗传了'}
      </div>}
    </div>
  );
};
