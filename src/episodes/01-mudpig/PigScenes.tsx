import React, {useContext} from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {ClipBox} from '../../kit/Clip';
import {TalkCtx} from '../../kit/CueCtx';
import {Puppet} from '../../kit/Puppet';
import {Sub} from '../../kit/Sub';
import {DogFood} from '../../kit/DogFood';
import {Sfx} from '../../kit/Sfx';
import {C, FONT, MOTION, SHADOW, STAGE_H, W} from '../../theme';
import type {Scene} from '../../types';
import type {Cut} from './cut';
import {Punchline} from './Punchline';

const M = MOTION.pig;
const ease = (age: number, dur: number) => M.ease(Math.max(0, Math.min(1, age / dur)));
const type: React.CSSProperties = {fontFamily: FONT, fontWeight: 900, color: C.paper, whiteSpace: 'nowrap'};
const stage: React.CSSProperties = {position: 'absolute', width: W, height: STAGE_H, overflow: 'hidden'};

// 只给上层做遮罩，底层保持不透明。交叠时没有黑场，也不复制任何音视频节点。
export const PigTransition: React.FC<
  React.PropsWithChildren<{cut?: Cut; rackOut: boolean; total: number}>
> = ({cut, rackOut, total, children}) => {
  const f = useCurrentFrame();
  if (!cut) return <>{children}</>;
  const p = ease(f, M[cut] - 1);
  // 角度不同的猪不能叠化。用一条带泡沫的水线分开两个视角。
  const rack = cut === 'focus';
  const incoming = rack ? 1 - ease(f - M.focus / 2, M.focus / 2) : 0;
  const outgoing = rackOut ? ease(f - total + M.focus, M.focus / 2) : 0;
  const soft = Math.max(incoming, outgoing);
  const alpha = rack ? ease(f - M.focus / 3, M.focus / 3) : p;
  const wipe = cut === 'wash';
  const dx = M.slope * STAGE_H;
  const x = (W + dx + M.foam * 4) * p - M.foam * 2;
  const edge = `polygon(0 0, ${x}px 0, ${x - M.slope * 1080}px 100%, 0 100%)`;
  return (
    <>
      <AbsoluteFill
        style={{
          background: C.black,
          opacity: wipe ? 1 : alpha,
          filter: soft ? `blur(${M.blur * soft}px)` : undefined,
          transform: soft ? `scale(${1 + soft * M.closeup})` : undefined,
          clipPath: wipe && p < 1 ? edge : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
      {wipe && <Sfx src="common/sfx/whoosh.wav" at={0} volume={0.16} dur={M.wash} />}
      {wipe && p > 0 && p < 1 && (
        <svg viewBox={`0 0 ${W} ${STAGE_H}`} style={stage}>
          <g transform={`translate(${x} 0) skewX(${(-Math.atan(M.slope) * 180) / Math.PI})`}>
            <rect x={-M.foam} width={M.foam} height={STAGE_H} fill={C.denim} opacity={0.35} />
            <rect x={-18} width={36} height={STAGE_H} fill={C.paper} />
            {[80, 254, 360, 572, 710, 894].map((y, i) => (
              <g
                key={y}
                transform={`translate(${i % 2 ? -68 : 44} ${y - 78 * p}) scale(${i % 3 ? 0.63 : 1})`}
              >
                <circle r={29} fill={C.denim} fillOpacity={0.44} stroke={C.paper} strokeWidth={6} />
                <path d="M-17 0 Q-17 -16 -2 -17" stroke={C.paper} strokeWidth={6} fill="none" />
                <circle cx={-36} cy={-44} r={9} fill={C.paper} />
              </g>
            ))}
          </g>
        </svg>
      )}
    </>
  );
};

const Captions: React.FC = () => {
  const cues = useContext(TalkCtx);
  return (
    <>
      {cues.map((w) => (
        <Sub key={w.line.id} text={w.line.text} from={w.from} to={w.to} />
      ))}
    </>
  );
};

// 先让怕水的狗占据近景，回头抢枪时拉回全景。心形只露局部，留给后面的告白。
const Opening: React.FC<{scene: Scene}> = ({scene}) => {
  const f = useCurrentFrame();
  const [, grab] = useContext(TalkCtx);
  const turn = ease(f - grab.from + M.card, M.card * 2);
  const pull = ease(f, scene.total);
  const exit = ease(scene.total - f - M.chapter, M.look);
  return (
    <>
      <div style={stage}>
        <Img
          src={staticFile('episodes/01-mudpig/frames/V1.jpg')}
          style={{
            width: W,
            transformOrigin: 'center top',
            transform: `translateY(-6%) scale(${1.28 - pull * 0.2})`,
          }}
        />
        <Img
          src={staticFile('episodes/01-mudpig/shots/iloveu.jpg')}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: W,
            opacity: 1 - turn,
            transformOrigin: '37% 46%',
            transform: `scale(${2.55 - 0.4 * turn - 0.12 * pull})`,
          }}
        />
        <AbsoluteFill style={{background: C.ink, opacity: 0.42 - turn * 0.21}} />
        {scene.titles?.map((t, i) => (
          <div
            key={t}
            style={{
              ...type,
              position: 'absolute',
              top: i ? 98 : 290,
              left: i ? 850 : 940,
              fontSize: i ? 106 : 124,
              textShadow: SHADOW,
              opacity: exit * (i ? Math.max(0, 2 * turn - 1) : Math.max(0, 1 - 2 * turn)),
              transform: `translateY(${(i - turn) * 56}px)`,
            }}
          >
            {t}
          </div>
        ))}
        <div
          style={{
            ...type,
            position: 'absolute',
            top: 608,
            left: 1110,
            fontSize: 106,
            color: C.ink,
            background: C.orange,
            padding: '0 30px 10px',
            boxShadow: SHADOW,
            opacity: exit * ease(f - grab.from - M.look, M.card),
            transform: `rotate(-4deg) translateY(${(1 - ease(f - grab.from - M.look, M.card)) * 40}px)`,
          }}
        >
          枪给我！
        </div>
      </div>
      <Puppet emo="normal" size={Math.round(860 - turn * 220)} x={64} down={80} calm />
      <Captions />
    </>
  );
};

const Wash: React.FC<{scene: Scene}> = ({scene}) => {
  const f = useCurrentFrame();
  const cues = useContext(TalkCtx);
  const listen = scene.listenFrames;
  const focus = listen ? cues[1].to : cues.find((w) => w.line.act === 'inspect')?.from;
  const push = focus == null ? 0 : ease(f - focus + M.look, M.glide) * ease(scene.total - f, M.glide);
  const slide = listen
    ? ease(f - cues[1].to + M.look, M.look + M.settle)
    : scene.id.startsWith('s04')
      ? 1 - ease(f, M.glide)
      : 0;
  const tag = cues.find((w) => w.line.board) ?? (scene.bigtext ? cues[0] : undefined);
  const show = tag ? ease(f - tag.from, M.card) * ease(tag.to + M.settle - f, M.card) : 0;
  return (
    <>
      <div style={stage}>
        <div
          style={{
            height: STAGE_H,
            transformOrigin: listen ? '53% 47%' : '44% 48%',
            transform: `scale(${1 + push * M.closeup})`,
          }}
        >
          <ClipBox clip={scene.clips![0]} holdTo={scene.total} />
        </div>
        {tag && (
          <div
            style={{
              ...type,
              position: 'absolute',
              top: 80,
              left: 64,
              padding: '6px 22px',
              background: C.ink,
              boxShadow: SHADOW,
              opacity: show,
              fontSize: 54,
              transform: `translateY(${(1 - show) * 24}px) rotate(-3deg)`,
            }}
          >
            {tag.line.board ?? scene.bigtext}
          </div>
        )}
      </div>
      <AbsoluteFill style={{transform: `translateX(${-560 * slide}px)`}}>
        <Puppet emo={scene.emo ?? 'normal'} size={640} x={64} down={80} calm />
      </AbsoluteFill>
      <Punchline id={scene.id} />
      <Captions />
    </>
  );
};

// 保持同一背景和视线轴。评分收走才讲洗碗，自嘲讲完再问观众。
const Outro: React.FC<{scene: Scene}> = ({scene}) => {
  const f = useCurrentFrame();
  const [score, joke, ask] = useContext(TalkCtx);
  const [, kicker, hero, paw] = scene.bigtexts!;
  const scoreP = ease(f - score.from, M.look) * ease(joke.from - f, M.look);
  const jokeP = ease(f - joke.from, M.card) * ease(ask.from - f, M.look);
  const reply = ease(f - ask.from, M.look);
  const typed = Math.max(0, Math.floor((f - Math.max(ask.from + M.look, ask.to - M.glide)) / 2));
  return (
    <>
      <AbsoluteFill
        style={{
          opacity: scoreP,
          transformOrigin: '1190px 460px',
          transform: `translateY(${(1 - scoreP) * 30}px) scale(1.3)`,
        }}
      >
        <DogFood from={score.from} to={joke.from} value={scene.score!} cx={1190} cy={460} />
      </AbsoluteFill>
      <Sfx src="common/bgm/dog-barking-twice.mp3" at={score.from} volume={scene.barkVolume} dur={50} />
      <div
        style={{
          ...type,
          position: 'absolute',
          top: 270,
          left: 650,
          width: 1060,
          textAlign: 'center',
          textShadow: SHADOW,
          opacity: jokeP,
          fontSize: 78,
        }}
      >
        家里的碗还泡着
        <div style={{fontSize: 104, marginTop: 28, opacity: ease(f - (joke.from + joke.to) / 2, M.card)}}>
          网上的猪<span style={{color: C.orange}}>已经洗完了</span>
        </div>
      </div>
      <div
        style={{
          ...type,
          position: 'absolute',
          left: 650,
          width: 1060,
          top: 210,
          textAlign: 'center',
          opacity: reply,
          transform: `translateY(${(1 - reply) * 30}px)`,
        }}
      >
        <div style={{fontSize: 62, textShadow: SHADOW}}>{kicker}</div>
        <div
          style={{
            display: 'inline-block',
            marginTop: 38,
            background: C.orange,
            boxShadow: SHADOW,
            padding: '10px 38px 24px',
            color: C.ink,
            fontSize: 116,
          }}
        >
          {hero}
        </div>
        <div style={{fontSize: 46, marginTop: 76, textShadow: SHADOW}}>
          {[...paw].slice(0, typed).join('')}
        </div>
      </div>
      <Puppet emo="happy" size={640} x={64} down={80} calm />
      <Captions />
    </>
  );
};

export const PigScenes: React.FC<React.PropsWithChildren<{scene: Scene}>> = ({scene, children}) => {
  if (scene.type === 'opening-hook') return <Opening scene={scene} />;
  if (scene.type === 'final') return <Outro scene={scene} />;
  if ((scene.type === 'reaction' || scene.type === 'escalation') && scene.clips?.[0].waterTrack) {
    return <Wash scene={scene} />;
  }
  return <>{children}</>;
};
