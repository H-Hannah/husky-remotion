import React, {useContext} from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {TalkCtx} from '../../kit/CueCtx';
import {C, FONT, MOTION, SHADOW} from '../../theme';

// 左上角留给哈士奇的内心戏。用实际配音的句窗切换，不占水枪操作区。
const beats: Record<string, {label: string; lines: string[]; strike?: boolean}> = {
  's05-other-side-v4': {label: '下班申请', lines: ['准时下班', '还有一面！']},
  's06-head-v4': {label: '浴室原声', lines: ['妈妈说的', '我说的？！']},
  's07-back-v4': {label: '今日待办', lines: ['洗碗', '洗猪'], strike: true},
  's09-hooves-ears-v4': {label: '验收单  /  03', lines: ['蹄缝待查', '耳后漏洗', '加班人：我']},
};

export const Punchline: React.FC<{id: string}> = ({id}) => {
  const frame = useCurrentFrame();
  const cues = useContext(TalkCtx);
  const beat = beats[id];
  if (!beat) return null;
  const last = cues[beat.lines.length - 1];
  if (!last || frame < cues[0].from || frame >= last.to + MOTION.punchCam.hold) return null;
  const M = MOTION.pig;
  const opacity = M.ease(Math.max(0, Math.min(1, (frame - cues[0].from) / M.card,
    (last.to + M.settle - frame) / M.card)));
  const index = cues.reduce((n, cue, i) => frame >= cue.from ? i : n, 0);
  const age = frame - cues[index].from;
  const pop = MOTION.chipPop;
  const scale = interpolate(age, [0, pop.in, pop.in + pop.settle], [0.8, pop.over, 1],
    {extrapolateRight: 'clamp'});
  if (id === 's05-other-side-v4') {
    return (
      <div style={{position:'absolute', opacity, left:56, top:78, fontFamily:FONT, fontWeight:900,
        minWidth:322, background:C.paper, color:C.ink, boxShadow:SHADOW, transform:`scale(${scale})`}}>
        <div style={{display:'flex', alignItems:'center', gap:14, padding:'8px 18px',
          background:C.ink, color:C.paper, fontSize:32}}>
          <span style={{background:C.orange, width:18, height:18}}/>
          {index ? '下班申请 · 驳回' : '下班申请'}
        </div>
        <div style={{fontSize:56, padding:'4px 20px 14px'}}>{beat.lines[index]}</div>
      </div>
    );
  }
  if (id === 's09-hooves-ears-v4') {
    return (
      <div style={{position:'absolute', opacity, left:52, top:68, fontFamily:FONT, fontWeight:900,
        background:C.paper, color:C.ink, padding:'12px 20px', boxShadow:SHADOW, transform:'rotate(-3deg)'}}>
        <div style={{letterSpacing:5, fontSize:30, borderBottom:`4px solid ${C.ink}`}}>{beat.label}</div>
        <div style={{fontSize:34}}>✓ 猪头、猪背</div>
        {index > 0 && <div style={{fontSize:34}}>✓ 蹄缝通过</div>}
        {frame >= cues[1].from + 12 && <div style={{fontSize:34, color:C.red}}>× 耳后漏洗</div>}
        {index === 2 && <div style={{fontSize:32}}>× 测试员精神状态</div>}
        {index === 2 && age >= 18 && <div style={{position:'absolute', left:224, top:75, padding:'2px 14px',
          fontSize:44, whiteSpace:'nowrap', background:C.red, color:C.paper,
          transform:`rotate(8deg) scale(${interpolate(age,[18,23],[MOTION.stamp.fromScale,1],{extrapolateRight:'clamp'})})`}}>打回重洗</div>}
      </div>
    );
  }
  const crossed = beat.strike && index > 0;
  const lastBeat = index === beat.lines.length - 1;
  return (
    <div style={{position: 'absolute', opacity, left: 54, top: 98, fontFamily: FONT,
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
      {index > 0 && <div style={{position: 'absolute', top: '91%', left: '60%',
        background: C.red, border: `4px solid ${C.ink}`, boxShadow: SHADOW,
        padding: '0 14px', fontSize: lastBeat ? 58 : 46, whiteSpace: 'nowrap',
        transform: `rotate(9deg) scale(${scale})`}}>
        {crossed ? beat.lines[index] : '遗传了'}
      </div>}
    </div>
  );
};
