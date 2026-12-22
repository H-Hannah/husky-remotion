import React, {useContext} from 'react';
import {TalkCtx} from '../../kit/CueCtx';
import {Sfx} from '../../kit/Sfx';
import {MOTION} from '../../theme';
import type {Scene} from '../../types';

// 每幕使用句窗相对时间，重新配音后音效随动作移动。
const sounds: Record<string, string[]> = {
  s01: ['', 'spark'], s02: ['bubble','bubble'], s03: ['', 'spark'],
  s04: ['bubble'], s05: ['check', 'reject'], s06: ['', 'bubble'],
  s07: ['', 'stamp'], s08: ['check'], s09: ['stamp', 'check', 'reject'],
  s11: ['', 'bubble'], s14: ['', 'stamp', 'bubble'],
};

export const PigEffects: React.FC<{scene: Scene}> = ({scene}) => {
  const cues = useContext(TalkCtx);
  const key = scene.id.slice(0, 3);
  const audio = (name: string, at: number) =>
    <Sfx key={at} src={`episodes/01-mudpig/audio/${name}.wav`} at={at} volume={0.53} dur={15}/>;
  return <>
    {(sounds[key] ?? []).map((name, i) => name && cues[i] ? audio(name, cues[i].from) : null)}
    {key === 's09' && audio('stamp', cues[2].from + 18)}
    {key === 's13' && audio('love', MOTION.pig.chapter)}
  </>;
};
