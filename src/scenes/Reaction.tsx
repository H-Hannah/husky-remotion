import React, {useContext} from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import type {Clip, Scene} from '../types';
import {ClipBox, SlugCtx} from '../kit/Clip';
import {BigText} from '../kit/BigText';
import {Sub} from '../kit/Sub';
import {Puppet} from '../kit/Puppet';
import {PairTag} from '../kit/PairTag';
import {useCues} from '../kit/CueCtx';
import {C, DUR, FONT, SHADOW, isLaidLayout} from '../theme';

const played = (c: Clip) => Math.max(1, Math.round(c.frames / (c.rate ?? 1)));

/** 有 forLines 时按口播句窗排期；否则整幕顺序连播。末截一律 hold 到幕尾，禁止露 Backdrop。 */
const clipSchedule = (clips: Clip[], wins: {line: {id: number}; from: number; to: number}[], sceneTotal: number) => {
  const lined = clips.length > 0 && clips.every((c) => (c.forLines?.length ?? 0) > 0);
  if (!lined) {
    let acc = 0;
    return clips.map((c, i) => {
      const from = acc;
      const dur = played(c);
      acc += dur;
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

export const Reaction: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const clips = scene.clips ?? [];
  const laid = isLaidLayout(useContext(SlugCtx));
  const subs = useCues(scene);
  const listen = scene.listenFrames ? scene.total - scene.listenFrames - 12 : undefined;
  const focusAt = listen ?? subs.find((w) => w.line.act === 'inspect')?.from;
  const close = focusAt == null ? 0 : interpolate(frame,
    [focusAt - 8, focusAt + 12, scene.total - 20, scene.total - 1], [0, 1, 1, 0],
    {extrapolateLeft:'clamp', extrapolateRight:'clamp'});
  const schedule = clipSchedule(clips, subs, scene.total);
  // 大字默认当「幕标题」：开场砸一下就收，绝不盖在操作高潮上
  const playEnd = schedule.reduce((a, s) => Math.max(a, s.from + played(s.clip)), 0);
  const bigCue = scene.bigtextLine != null
    ? subs.find((w) => w.line.id === scene.bigtextLine)
    : undefined;
  const bigUntilCue = scene.bigtextUntilLine != null
    ? subs.find((w) => w.line.id === scene.bigtextUntilLine)
    : undefined;
  const titleEnd = Math.min(
    scene.total - 8,
    subs[1]?.from ?? subs[0]?.to ?? 48,
    6 + 42,
  );
  const bigFrom = bigCue ? bigCue.from : (clips.length > 0 ? 4 : 0);
  const bigTo = bigCue
    ? Math.max(bigFrom + 1, bigUntilCue?.from ?? scene.total - 8)
    : (clips.length > 0 ? titleEnd : Math.min(scene.total - 8, playEnd + DUR.in));
  const popping = laid && !!scene.bigtext && frame >= bigFrom && frame < bigFrom + DUR.in;
  const boards = subs.filter((w) => w.line.board);
  const live = boards.reduce((at, w, i) => (frame >= w.from ? i : at), -1);
  const shown = live < 0 ? [] : boards.slice(0, live + 1);
  const current = shown[shown.length - 1]?.line.board;
  const sticker = shown[shown.length - 1]?.line.sticker;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {schedule.map(({clip: c, from, holdTo}) => (
        <div key={c.key} style={{position: 'absolute', inset: 0, height:940, overflow:'hidden'}}>
          <div style={{height:'100%', transformOrigin:listen ? '52% 47%' : '12% 30%', transform:`scale(${1 + close * 0.22})`}}>
            <ClipBox clip={c} from={from} holdTo={holdTo} />
          </div>
        </div>
      ))}
      {schedule.map(({clip: c, from, holdTo}) => (
        <PairTag key={`tag-${c.key}`} clip={c} from={from} to={holdTo ?? scene.total} />
      ))}
      {boards.length > 0 && clips.length === 0 ? (
        <>
          <div style={{
            position: 'absolute', left: 620, top: 72,
            fontFamily: FONT, fontWeight: 900, fontSize: 48, color: C.paper,
            textShadow: SHADOW, letterSpacing: '0.08em',
          }}>{scene.bigtext || '哈士奇的想法'}</div>
          <div style={{
            position: 'absolute', left: 620, top: 168, right: 64,
            display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center',
          }}>
            {shown.slice(0, -1).map((w) => (
              <div key={w.line.id} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: C.ink, border: `4px solid ${C.paper}`, padding: '6px 14px 6px 8px',
              }}>
                {w.line.sticker ? (
                  <Img src={staticFile(w.line.sticker)} style={{width: 48, height: 48, objectFit: 'cover'}} />
                ) : null}
                <div style={{
                  fontFamily: FONT, fontWeight: 900, fontSize: 32, color: C.paper, textShadow: SHADOW,
                }}>{w.line.board}</div>
              </div>
            ))}
          </div>
          {current ? (
            <div style={{
              position: 'absolute', left: 540, right: 48, top: 470, height: 430,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28,
            }}>
              {sticker ? (
                <Img src={staticFile(sticker)} style={{width: 300, height: 300, objectFit: 'cover', border: `6px solid ${C.paper}`, boxShadow: SHADOW}} />
              ) : null}
              <div style={{
                fontFamily: FONT, fontWeight: 900, fontSize: 108, lineHeight: 1,
                color: C.orange, textShadow: SHADOW, whiteSpace: 'nowrap',
              }}>{current}</div>
            </div>
          ) : null}
        </>
      ) : null}
      {scene.bigtext && clips.length > 0 ? (
        <BigText
          text={scene.bigtext}
          cx={laid ? 1580 : 1300}
          cy={laid ? 108 : 195}
          size={laid ? 72 : 92}
          color={C.pink}
          hard={laid}
          from={bigFrom}
          to={bigTo}
        />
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
      <div style={{position:'absolute', inset:0, transform:listen != null ? `translateX(${-550 * close}px)` : undefined}}>
      <Puppet emo={scene.emo ?? 'normal'} enter={laid ? 'none' : 'whipIn'} enterAt={0} size={laid ? 640 : 420} x={laid ? 64 : 20} down={laid ? 80 : 180} calm={laid} hold={popping} />
      </div>
      {subs.map((w) => <Sub key={w.line.id} text={w.line.text} from={w.from} to={w.to} />)}
    </AbsoluteFill>
  );
};
