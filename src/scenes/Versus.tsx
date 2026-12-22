import React, {useContext} from 'react';
import {
  AbsoluteFill, Img, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import type {Scene} from '../types';
import {BigText} from '../kit/BigText';
import {Sub} from '../kit/Sub';
import {Puppet} from '../kit/Puppet';
import {Sfx} from '../kit/Sfx';
import {ClipBox, SlugCtx} from '../kit/Clip';
import {useCues} from '../kit/CueCtx';
import {AUDIO, C, FONT, MOTION, SHADOW, isLaidLayout} from '../theme';

const PopIn: React.FC<{
  from: number; children: React.ReactNode; style?: React.CSSProperties; sfx?: boolean;
}> = ({from, children, style, sfx = true}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const visible = frame >= from;
  const p = spring({frame: Math.max(0, frame - from), fps, config: {damping: 14, stiffness: 180}});
  return (
    <>
      {sfx ? <Sfx src="common/sfx/pop.wav" at={from} volume={AUDIO.pop} dur={10} /> : null}
      <div style={{
        ...style,
        opacity: visible ? interpolate(p, [0, 1], [0, 1]) : 0,
        transform: `${style?.transform ? `${style.transform} ` : ''}scale(${visible ? interpolate(p, [0, 1], [0.82, 1]) : 0.82})`,
        pointerEvents: 'none',
      }}>{children}</div>
    </>
  );
};

const Figure: React.FC<{
  img: string; label: string; cx: number; color: string; from: number; hot: boolean; sfx?: boolean; wide?: boolean;
}> = ({img, label, cx, color, from, hot, sfx, wide}) => (
  <PopIn from={from} sfx={sfx} style={{position: 'absolute', left: cx, top: 120, width: wide ? 704 : 560, transform: 'translateX(-50%)', transformOrigin: 'center top'}}>
    <div style={{
      textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 40,
      color: hot || wide ? C.paper : color,
      background: hot ? color : C.ink,
      border: `5px solid ${color}`,
      padding: '6px 18px', margin: '0 auto 12px',
      display: 'inline-block', boxShadow: SHADOW,
    }}>{label}</div>
    <Img src={staticFile(img)} style={{
      width: wide ? 704 : 560, height: wide ? 404 : 340, objectFit: 'cover', display: 'block',
      border: `6px solid ${color}`, boxShadow: hot ? `10px 10px 0 ${color}` : '10px 10px 0 #000',
    }} />
  </PopIn>
);

const Chip: React.FC<{text: string; from: number; color: string; x: number; y: number; rotate?: number}> = ({
  text, from, color, x, y, rotate = -4,
}) => (
  <PopIn from={from} style={{
    position: 'absolute', left: x, top: y,
    transform: `rotate(${rotate}deg)`,
    fontFamily: FONT, fontWeight: 900, fontSize: 36,
    color: C.paper, background: color, padding: '8px 16px', boxShadow: SHADOW,
    whiteSpace: 'nowrap',
  }}>
    {text}
  </PopIn>
);

export const Versus: React.FC<{scene: Scene}> = ({scene}) => {
  const v = scene.versus!;
  const frame = useCurrentFrame();
  const laid = isLaidLayout(useContext(SlugCtx));
  const subs = useCues(scene);
  const at = (id: number, fallback: number) =>
    subs.find((w) => w.line.id === id)?.from ?? fallback;
  const live = subs.reduce((a, w) => (frame >= w.from ? w.line.id : a), 0);

  const t1 = at(1, 6);
  const t2 = at(2, 40);
  const t3 = at(3, 70);
  const t4 = at(4, 100);

  const facts = v.facts ?? [];
  const finish = scene.clips?.[0];
  // 先给清洗完成的原片，再把两张定格照一同带进画面。
  const played = finish ? Math.round(finish.frames / (finish.rate ?? 1)) : 0;
  const {settle, look, chapter, card, ease} = MOTION.pig;
  const progress = (age: number, duration: number) =>
    finish ? ease(Math.max(0, Math.min(1, age / duration))) : 1;
  const dissolve = progress(frame - played + settle, look);
  const cardsOut = progress(scene.total - frame - look, card);
  const puppetOut = progress(scene.total - frame - chapter, look);
  const pairAt = finish ? played : t1;

  return (
    <AbsoluteFill>
      {finish && <AbsoluteFill style={{opacity:1 - dissolve}}>
        <ClipBox clip={finish} holdTo={scene.total}/>
      </AbsoluteFill>}
      <AbsoluteFill style={{opacity: dissolve * cardsOut}}>
        {/* 顶栏 */}
        <div style={{
          position: 'absolute', left: 520, top: 28,
          fontFamily: FONT, fontWeight: 900, fontSize: 28, letterSpacing: '0.1em',
          color: C.paper, background: C.denim, padding: '6px 14px', boxShadow: SHADOW,
        }}>{v.simultaneous ? '第二刀 · 为什么停不下来？' : '反差对照'}</div>

        <Figure
          img={v.left.img} label={v.left.label} wide={v.simultaneous} cx={v.simultaneous ? 536 : 520} color={C.denim}
          from={pairAt} hot={live === 1}
        />
        <Figure
          img={v.right.img} label={v.right.label} wide={v.simultaneous} cx={1380} color={C.red}
          from={v.simultaneous ? pairAt : t2} sfx={!v.simultaneous} hot={live >= 2}
        />

        <PopIn from={finish ? pairAt + MOTION.pig.card : t2} sfx={false} style={{
          position: 'absolute', left: 960, top: 300,
          transform: 'translate(-50%, -50%)',
          fontFamily: FONT, fontWeight: 900, fontSize: 110, color: C.red,
          textShadow: SHADOW,
        }}>▶</PopIn>

        {/* 口播句对应的筹码，依次砸上 */}
        {facts[0] ? <Chip text={facts[0]} from={t1} color={C.denim} x={200} y={520} rotate={-6} /> : null}
        {facts[1] ? <Chip text={facts[1]} from={t2} color={C.red} x={1480} y={520} rotate={5} /> : null}
        {facts[2] ? <Chip text={facts[2]} from={t3} color={C.orange} x={700} y={700} rotate={-3} /> : null}
        {facts[3] ? <Chip text={facts[3]} from={t4} color={C.red} x={1100} y={700} rotate={4} /> : null}

        <BigText
          text={v.result}
          cx={960} cy={v.simultaneous ? 720 : 640} size={88} color={v.simultaneous ? C.paper : C.red} hard={laid}
          from={t3} to={finish ? scene.total : scene.total - 8}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: puppetOut}}>
        <Puppet
          emo={scene.emo ?? 'think'}
          enter="none"
          size={v.simultaneous ? 394 : laid ? 560 : 420}
          x={laid ? 40 : 20}
          down={v.simultaneous ? 142 : laid ? 100 : 160}
        />
      </AbsoluteFill>
      {subs.map((w) => <Sub key={w.line.id} text={w.line.text} from={w.from} to={w.to} />)}
    </AbsoluteFill>
  );
};
