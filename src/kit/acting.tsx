import React from 'react';
import {interpolate} from 'remotion';
import type {Face} from '../types';
import {C, MOTION} from '../theme';

const paths: Record<Face, string> = {
  normal: 'puppet/normal', think: 'puppet/think', angry: 'puppet/angry', happy: 'puppet/happy',
  question: 'stickers/05-question', disdain: 'stickers/06-disdain', shock: 'stickers/07-shock',
  cry: 'stickers/08-cry', smug: 'stickers/09-smug', meltdown: 'stickers/10-meltdown',
};
export const facePath = (face: Face, open: boolean) =>
  `common/${paths[face]}${open ? '-open' : ''}.png`;

// 固定姿势在同一拍内不切换不同构图的原画（例如问号和抱头）。
export const poseMouth = (face: Face, speaking: boolean) =>
  face === 'question' ? false : face === 'meltdown' || face === 'shock' ? true : speaking;

export const roles = {
  inspect: ['think', 'lean', 'lens', '让我看看'],
  doubt: ['question', 'tilt', 'none', '你确定？'],
  refuse: ['disdain', 'shake', 'cross', '我不干！'],
  gasp: ['shock', 'jump', 'rays', '啊？还有？'],
  panic: ['meltdown', 'shake', 'none', '救命啊！'],
  tears: ['cry', 'sink', 'drops', '又加班…'],
  proud: ['smug', 'tilt', 'spark', '拿捏了'],
  cheer: ['happy', 'jump', 'spark', '下班啦！'],
  blush: ['happy', 'shy', 'hearts', '心动了'],
  rage: ['angry', 'shake', 'cross', '谁改的？'],
  wait: ['normal', 'lean', 'dots', '在吗？'],
  again: ['smug', 'shy', 'hearts', '再来一局'],
} as const satisfies Record<string, readonly [Face, string, string, string]>;
export type Act = keyof typeof roles;

export const pose = (act: Act, age: number, size: number) => {
  const [,action] = roles[act];
  const {keys, strength} = MOTION.acting;
  const t = interpolate(age, keys, strength, {extrapolateRight: 'clamp'});
  const drift = action === 'lean' ? 0.06 : 0;
  const dy = action === 'jump' ? -0.08 : action === 'sink' ? 0.09 : action === 'shy' ? 0.04 : 0;
  const angle = action === 'shake' ? Math.sin(age * 1.3) * 4 :
    action === 'tilt' ? -7 : action === 'lean' ? 5 : action === 'shy' ? 6 : 0;
  return `translate(${size * drift * t}px, ${size * dy * t}px) rotate(${angle * t}deg)`;
};

export const Accent: React.FC<{act: Act; age: number; size: number; x: number; down: number}> =
({act, age, size, x, down}) => {
  const kind = roles[act][2];
  if (kind === 'none') return null;
  const p = interpolate(age, MOTION.acting.keys, MOTION.acting.strength, {extrapolateRight: 'clamp'});
  return <svg viewBox="0 0 100 100" style={{position:'absolute', width:size, height:size,
    left:x - size * 0.17, bottom:down, overflow:'visible', pointerEvents:'none', opacity: Math.min(1, p * 3)}}
    stroke={C.ink} strokeWidth={1.2} strokeLinejoin="round" strokeLinecap="round" fill={C.orange}>
    {kind === 'lens' && <g transform={`translate(${80 + 4 * p} 35) rotate(-15)`}>
      <path d="M6 7L15 18" strokeWidth={5}/><path d="M6 7L15 18" stroke={C.orange} strokeWidth={2.5}/>
      <circle r={10} fill={C.paper}/><circle r={7} fill={C.denim}/><path d="M-4 0Q-4 -4 0 -4" stroke={C.paper} fill="none"/>
    </g>}
    {kind === 'cross' && <path d="M71 6Q79 10 80 1M85 2Q83 10 92 11M92 16Q83 14 82 23M77 22Q79 14 70 11" stroke={C.red} strokeWidth={3} fill="none"/>}
    {kind === 'rays' && <path d="M76 9L84 0L88 4L79 13ZM81 16L96 11L97 17L82 20ZM82 24L94 25L93 30Z"/>}
    {[0,1,2].map((i) => {
      const scale = Math.max(0, p * Math.min(1, (age - i * 2) / 4));
      const lift = Math.max(0, age - i * 2);
      const cx = [79, 18, 88][i];
      const cy = [16, 26, 38][i];
      if (kind === 'dots') return <circle key={i} cx={80 + 7 * i} cy={14} r={2.5 * scale} fill={C.paper}/>;
      if (kind === 'spark') return <path key={i} transform={`translate(${cx} ${cy}) scale(${scale})`} d="M0 -9Q1 -1 7 0Q1 1 0 9Q-1 1 -7 0Q-1 -1 0 -9Z"/>;
      if (kind === 'drops') return <path key={i} fill={C.denim} transform={`translate(${cx} ${cy + lift}) scale(${scale})`} d="M0 -6 Q-8 5 0 5Q8 5 0 -6Z"/>;
      return kind === 'hearts' && <path key={i} fill={C.red} stroke={C.paper}
        transform={`translate(${cx} ${cy + 8 - lift * 0.6}) rotate(${i === 1 ? -18 : 18}) scale(${scale * (1 - i * 0.17)})`}
        d="M0 7C-17 -3 -6 -11 0 -5C6 -11 17 -3 0 7Z"/>;
    })}
  </svg>;
};
