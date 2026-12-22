import React, {useContext} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {Clip, Scene} from '../types';
import {ClipBox, SlugCtx} from '../kit/Clip';
import {Stamp} from '../kit/Stamp';
import {Sub} from '../kit/Sub';
import {Puppet} from '../kit/Puppet';
import {WeirdMeter} from '../kit/WeirdMeter';
import {useCues} from '../kit/CueCtx';
import {DUR, C, isLaidLayout} from '../theme';
import {BigText} from '../kit/BigText';
import {PairTag} from '../kit/PairTag';

const played = (c: Clip) => Math.max(1, Math.round(c.frames / (c.rate ?? 1)));

const clipSchedule = (clips: Clip[], wins: {line: {id: number}; from: number; to: number}[], sceneTotal: number) => {
  const lined = clips.length > 0 && clips.every((c) => (c.forLines?.length ?? 0) > 0);
  if (!lined) {
    let acc = 0;
    return clips.map((c, i) => {
      const from = acc;
      acc += played(c);
      return {clip: c, from, holdTo: i === clips.length - 1 ? sceneTotal : undefined as number | undefined};
    });
  }
  return clips.map((c, i) => {
    if (c.cueFrom != null && c.cueTo != null) {
      return {clip: c, from: c.cueFrom, holdTo: i === clips.length - 1 ? sceneTotal : c.cueTo};
    }
    const span = wins.filter((w) => c.forLines!.includes(w.line.id));
    const from = span.length ? span[0].from : 0;
    const end = span.length ? Math.max(...span.map((w) => w.to)) : from + played(c);
    const hold = Math.max(end, from + played(c));
    return {clip: c, from, holdTo: i === clips.length - 1 ? sceneTotal : hold};
  });
};

export const Escalation: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const laid = isLaidLayout(useContext(SlugCtx));
  const clips = scene.clips ?? [];
  const subs = useCues(scene);
  const boards = subs.filter((w) => w.line.board);
  const schedule = clipSchedule(clips, subs, scene.total);
  const playEnd = schedule.reduce((a, s) => Math.max(a, s.from + played(s.clip)), 0);
  const stampFrom = playEnd + 12;
  const meterFrom = laid ? stampFrom + DUR.in : playEnd;
  const stampPop = laid && frame >= stampFrom && frame < stampFrom + DUR.in;

  return (
    <AbsoluteFill>
      {schedule.map(({clip: c, from, holdTo}) => (
        <ClipBox key={c.key} clip={c} from={from} holdTo={holdTo} />
      ))}
      {schedule.map(({clip: c, from, holdTo}) => (
        <PairTag key={`tag-${c.key}`} clip={c} from={from} to={holdTo ?? scene.total} />
      ))}
      {scene.weirdMeter ? <WeirdMeter from={meterFrom} to={scene.total - 8} value={scene.weirdMeter} /> : null}
      {scene.stamp ? <Stamp text={scene.stamp} cx={1320} cy={256} from={stampFrom} to={scene.total - 8} /> : null}
      <Puppet emo={scene.emo ?? 'angry'} enter={laid ? 'none' : 'whipIn'} enterAt={0} size={laid ? 640 : 420} x={laid ? 64 : 20} down={laid ? 80 : 176} calm={laid} hold={stampPop} />
      {subs.map((w) => <Sub key={w.line.id} text={w.line.text} from={w.from} to={w.to} />)}
      {scene.bigtext ? (
        <BigText text={scene.bigtext} cx={1300} cy={195} size={92} color={C.orange} from={0} to={scene.total - 8} />
      ) : null}
      {clips.length > 0
        ? boards.map((w, i) => (
            <BigText
              key={`punch-${w.line.id}`}
              text={w.line.board ?? ''}
              cx={laid ? 1560 : 1320}
              cy={laid ? 720 : 700}
              size={laid ? 84 : 80}
              color={C.orange}
              tilt={i % 2 === 0 ? -3 : 3}
              from={w.from}
              to={w.to}
              hard={laid}
            />
          ))
        : null}
    </AbsoluteFill>
  );
};
