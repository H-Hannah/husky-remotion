import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {EvidenceMark, Scene} from '../types';
import {Sub} from '../kit/Sub';
import {Puppet} from '../kit/Puppet';
import {Sfx} from '../kit/Sfx';
import {useCues} from '../kit/CueCtx';
import {AUDIO, C, FONT, MOTION, SHADOW} from '../theme';

const FactChip: React.FC<{text: string; from: number; hot: boolean}> = ({text, from, hot}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const visible = frame >= from;
  const p = spring({frame: Math.max(0, frame - from), fps, config: {damping: 14, stiffness: 200}});
  return (
    <>
      <Sfx src="common/sfx/pop.wav" at={from} volume={AUDIO.pop} dur={10} />
      <div style={{
        fontFamily: FONT, fontWeight: 900, fontSize: hot ? 40 : 36,
        color: hot ? C.orange : C.ink,
        background: C.paper,
        padding: hot ? '8px 18px' : '6px 16px',
        boxShadow: SHADOW,
        border: hot ? `5px solid ${C.orange}` : '5px solid transparent',
        opacity: visible ? 1 : 0,
        transform: `scale(${visible ? interpolate(p, [0, 1], [0.7, 1]) : 0.7})`,
        transformOrigin: 'center bottom',
      }}>{text}</div>
    </>
  );
};

const ShotMark: React.FC<{mark: EvidenceMark; from: number; hot: boolean}> = ({mark, from, hot}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const visible = frame >= from;
  const p = spring({frame: Math.max(0, frame - from), fps, config: {damping: 12, stiffness: 220}});
  const color = mark.color === 'denim' ? C.denim : mark.color === 'orange' ? C.orange : C.red;
  const [x, y, w, h] = mark.box;
  return (
    <>
      <div style={{
        position: 'absolute',
        left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`,
        border: `${hot ? 8 : 5}px solid ${color}`,
        boxSizing: 'border-box',
        boxShadow: hot ? `0 0 0 3px ${C.ink}` : undefined,
        opacity: visible ? interpolate(p, [0, 1], [0, 1]) : 0,
        transform: `scale(${visible ? interpolate(p, [0, 1], [1.12, 1]) : 1})`,
        transformOrigin: 'center',
        pointerEvents: 'none',
      }} />
      {mark.label ? (
        <div style={{
          position: 'absolute',
          left: `${Math.min(88, x + Math.max(w - 2, 0))}%`,
          top: `${Math.max(1, y)}%`,
          opacity: visible ? 1 : 0,
          transform: `translateY(-110%) rotate(-4deg) scale(${visible ? interpolate(p, [0, 1], [0.6, 1]) : 0.6})`,
          fontFamily: FONT, fontWeight: 900, fontSize: 28,
          color: C.paper, background: color,
          padding: '4px 12px', boxShadow: SHADOW, whiteSpace: 'nowrap',
          pointerEvents: 'none',
        }}>{mark.label}</div>
      ) : null}
    </>
  );
};

/** 贴图角标：叠在截图框右缘，不挡狗 */
const Callout: React.FC<{
  text: string; sticker?: string; from: number; i: number; hot: boolean;
}> = ({text, sticker, from, i, hot}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const visible = frame >= from;
  const p = spring({frame: Math.max(0, frame - from), fps, config: {damping: 13, stiffness: 190}});
  const top = 200 + i * 128;
  return (
    <div style={{
      position: 'absolute',
      right: 36,
      top,
      display: 'flex', alignItems: 'center', gap: 10, flexDirection: 'row-reverse',
      transform: `scale(${visible ? interpolate(p, [0, 1], [0.75, 1]) : 0.75}) rotate(4deg)`,
      transformOrigin: 'right center',
      opacity: visible ? interpolate(p, [0, 1], [0, 1]) : 0,
      zIndex: 4,
      pointerEvents: 'none',
    }}>
      {sticker ? (
        <Img src={staticFile(sticker)} style={{
          width: hot ? 88 : 68, height: hot ? 88 : 68, objectFit: 'cover',
          border: `5px solid ${C.paper}`, boxShadow: SHADOW,
        }} />
      ) : null}
      <div style={{
        fontFamily: FONT, fontWeight: 900, fontSize: hot ? 34 : 26,
        color: hot ? C.orange : C.paper,
        background: C.ink,
        border: `5px solid ${hot ? C.orange : C.paper}`,
        padding: '6px 14px', boxShadow: SHADOW, whiteSpace: 'nowrap',
      }}>{text}</div>
    </div>
  );
};

export const Evidence: React.FC<{scene: Scene}> = ({scene}) => {
  const e = scene.evidence!;
  const frame = useCurrentFrame();
  const subs = useCues(scene);
  const hasFacts = !!e.facts?.length;

  // 口播第 i 句 → 第 i 条 fact；多出来的 fact 跟最后一句
  const factFrom = (i: number) => {
    const w = subs[Math.min(i, Math.max(0, subs.length - 1))];
    return w?.from ?? 6;
  };
  const liveLine = subs.reduce((at, w) => (frame >= w.from ? w.line.id : at), -1);

  const marks: EvidenceMark[] = [
    ...(e.marks ?? []),
    ...(e.mark ? [{line: subs[0]?.line.id ?? 1, box: e.mark}] : []),
  ];

  const boards = subs.filter((w) => w.line.board);
  const liveBoard = boards.reduce((at, w, i) => (frame >= w.from ? i : at), -1);

  return (
    <AbsoluteFill>
      <div style={{
        position: 'absolute', left: 540, top: 24, width: 1320, textAlign: 'center',
        fontFamily: FONT, fontWeight: 900, fontSize: 64, color: C.paper,
        textShadow: SHADOW, whiteSpace: 'nowrap',
      }}>{e.label}</div>

      {hasFacts ? (
        <div style={{
          position: 'absolute', left: 540, top: 108, width: 1320,
          display: 'flex', gap: 16, justifyContent: 'center', alignItems: 'flex-end',
        }}>
          {e.facts!.map((f, i) => (
            <FactChip
              key={f}
              text={f}
              from={factFrom(i)}
              hot={subs[i] ? liveLine === subs[i].line.id : i === e.facts!.length - 1 && liveLine === subs[subs.length - 1]?.line.id}
            />
          ))}
        </div>
      ) : null}

      <div style={{
        position: 'absolute', left: 540, top: hasFacts ? 176 : scene.voiceStart ? 146 : 116, width: 1320, height: hasFacts ? 670 : scene.voiceStart ? 690 : 730,
        transform: scene.voiceStart
          ? `rotate(-1.5deg) scale(${1 + 0.04 * MOTION.pig.ease(Math.min(1,frame / scene.voiceStart))})`
          : 'rotate(-1.5deg)', transformOrigin: '50% 50%',
        border: `6px solid ${C.paper}`, boxShadow: '14px 14px 0 #000',
        overflow: 'hidden', background: C.ink,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{position: 'relative', height: '100%', aspectRatio: e.ratio ?? '2560 / 1800'}}>
          <Img src={staticFile(e.img)}
            style={{width: '100%', height: '100%', objectFit: 'contain', objectPosition: e.pos ?? 'center'}} />
          {marks.map((m, i) => {
            const win = subs.find((w) => w.line.id === m.line) ?? subs[0];
            const from = scene.voiceStart ? MOTION.pig.chapter + i * MOTION.pig.pause : win?.from ?? 6;
            return (
              <ShotMark
                key={`${m.line}-${m.box.join('-')}`}
                mark={m}
                from={from}
                hot={liveLine === m.line}
              />
            );
          })}
        </div>
      </div>

      {boards.map((w, i) => (
        <Callout
          key={w.line.id}
          text={w.line.board!}
          sticker={w.line.sticker}
          from={w.from}
          i={i}
          hot={i === liveBoard}
        />
      ))}

      <div style={{
        position: 'absolute', left: 120, top: 120, transform: 'rotate(-6deg)',
        border: `8px solid ${C.orange}`, color: C.orange, background: C.ink,
        fontFamily: FONT, fontWeight: 900, fontSize: 56, padding: '6px 18px',
        zIndex: 5,
      }}>取证{e.num ? ` ${e.num}` : ''}</div>

      <div style={{
        position: 'absolute', right: 80, top: 862, fontFamily: FONT, fontWeight: 700,
        fontSize: 26, color: C.denim,
      }}>来源：{e.source}</div>

      <Puppet emo={scene.emo ?? 'think'} enter="none" size={640} x={64} down={80} />
      {subs.map((w) => <Sub key={w.line.id} text={w.line.text} from={w.from} to={w.to} />)}
    </AbsoluteFill>
  );
};
