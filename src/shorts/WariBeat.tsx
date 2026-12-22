import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Freeze,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {C, FONT, SHADOW, SP} from '../theme';

/** Mixkit Trap Electro Vibes · ~187.5 BPM · drop at bar 10 */
const BEAT = 0.32;
const BAR = BEAT * 4; // 1.28s
const DROP = 0.215 + 10 * BAR; // 13.015s into the track
const CLIP = 'episodes/02-wariwari/clips';
const GAME_URL = 'caen.games/zh-hans/wariwari-waribashi';

type Hit = {
  src: number;
  file: string;
  name?: string;
  fail?: string;
  len?: number;
  hard?: boolean;
};

const HITS: Hit[] = [
  {file: 'F3.mp4', src: 0, len: 0.8, name: '第一双 便利店筷子'},
  {file: 'V2.mp4', src: 14.2, name: '第二双 斜纹筷子'},
  {file: 'V2.mp4', src: 21.8, name: '第三双 受潮的筷子'},
  {file: 'V2.mp4', src: 27.8, name: '第四双 满是木节的筷子', fail: '可惜，咔嚓'},
  {file: 'V4.mp4', src: 6.6, hard: true, name: '第四双 满是木节的筷子'},
  {file: 'V4.mp4', src: 14.8, name: '第五双 毛刺MAX'},
  {file: 'V4.mp4', src: 21.4, name: '第六双 超便宜百双装筷子', fail: '差一点，断了'},
  {file: 'F2.mp4', src: 0, len: 0.8},
];

const END_HOLD_S = 3.4;
const CTA_HOLD_S = 3.6;

const PairName: React.FC<{name: string; frame: number; fps: number}> = ({name, frame, fps}) => {
  const pop = spring({frame, fps, config: {damping: 14, stiffness: 220, mass: 0.55}});
  const [head, ...rest] = name.split(/\s+/);
  const tail = rest.join('');
  return (
    <div
      style={{
        position: 'absolute',
        top: 720,
        left: 1080,
        width: 700,
        zIndex: 6,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        textAlign: 'right',
        fontFamily: FONT,
        fontWeight: 900,
        color: C.orange,
        textShadow: SHADOW,
        opacity: pop,
        transform: `translateY(${interpolate(pop, [0, 1], [28, 0])}px) scale(${interpolate(pop, [0, 1], [1.12, 1])})`,
        transformOrigin: '100% 50%',
      }}
    >
      <div style={{fontSize: 68, lineHeight: 1.05, whiteSpace: 'nowrap'}}>{head}</div>
      {tail ? (
        <div style={{fontSize: 80, lineHeight: 1.1, marginTop: 12, whiteSpace: 'nowrap'}}>{tail}</div>
      ) : null}
    </div>
  );
};

const FailStamp: React.FC<{text: string; frame: number; fps: number}> = ({text, frame, fps}) => {
  const pop = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: {damping: 12, stiffness: 260, mass: 0.5},
  });
  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: 220,
        zIndex: 7,
        transform: `translate(-50%, -50%) rotate(-8deg) scale(${interpolate(pop, [0, 1], [1.8, 1])})`,
        opacity: pop,
        border: `10px solid ${C.red}`,
        background: C.ink,
        color: C.red,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: 72,
        padding: '14px 36px',
        whiteSpace: 'nowrap',
        lineHeight: 1,
        boxShadow: SHADOW,
      }}
    >
      {text}
    </div>
  );
};

const HitShot: React.FC<{hit: Hit; barFrames: number}> = ({hit, barFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const play = Math.min(barFrames, Math.round((hit.len ?? BAR) * fps));
  const local = frame;
  const punch = spring({
    frame: local,
    fps,
    config: {damping: 14, stiffness: hit.hard ? 280 : 220, mass: 0.55},
  });
  const scale = interpolate(punch, [0, 1], [hit.hard ? 1.22 : 1.14, 1]);
  const shake =
    local < 6
      ? Math.sin(local * 2.4) * interpolate(local, [0, 6], [hit.hard ? 14 : 8, 0])
      : 0;
  const flash = interpolate(local, [0, 3, 10], [0.55, 0.18, 0], {
    extrapolateRight: 'clamp',
  });

  const trimBefore = Math.round(hit.src * fps);
  const body = (
    <OffthreadVideo
      src={staticFile(`${CLIP}/${hit.file}`)}
      muted
      trimBefore={trimBefore}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center center',
        transform: `translateX(${shake}px) scale(${scale})`,
        transformOrigin: '50% 45%',
      }}
    />
  );

  return (
    <AbsoluteFill style={{background: C.ink, overflow: 'hidden'}}>
      {local < play ? body : <Freeze frame={play - 1}>{body}</Freeze>}
      <AbsoluteFill
        style={{
          background: hit.hard ? C.orange : C.paper,
          opacity: flash,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
        }}
      />
      {hit.hard ? (
        <AbsoluteFill
          style={{
            boxShadow: `inset 0 0 ${interpolate(punch, [0, 1], [120, 0])}px ${C.orange}`,
            pointerEvents: 'none',
          }}
        />
      ) : null}
      {hit.name ? <PairName name={hit.name} frame={local} fps={fps} /> : null}
      {hit.fail ? <FailStamp text={hit.fail} frame={local} fps={fps} /> : null}
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const inS = spring({frame, fps, config: {damping: 14, stiffness: 200, mass: 0.6}});
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          background: C.orange,
          color: C.ink,
          boxShadow: SHADOW,
          padding: '36px 56px',
          textAlign: 'center',
          lineHeight: 1.15,
          transform: `scale(${interpolate(inS, [0, 1], [1.45, 1])})`,
          opacity: inS,
        }}
      >
        <div style={{fontSize: 56, letterSpacing: '0.06em'}}>七双筷子全部掰开的概率</div>
        <div style={{fontSize: 148, letterSpacing: '0.04em', marginTop: 8}}>0.05%</div>
      </div>
    </AbsoluteFill>
  );
};

/** 哈士奇喊你也来试试 + 游戏链接 */
const CtaCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dog = spring({frame, fps, config: {damping: 14, stiffness: 160}});
  const line = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {damping: 16, stiffness: 180},
  });
  const link = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: {damping: 18, stiffness: 160},
  });

  return (
    <AbsoluteFill style={{background: C.ink}}>
      <div
        style={{
          position: 'absolute',
          right: -160,
          top: -120,
          width: 620,
          height: 820,
          background: C.orange,
          transform: 'rotate(17deg)',
        }}
      />
      <Img
        src={staticFile('common/puppet/happy.png')}
        style={{
          position: 'absolute',
          left: SP.xxl,
          bottom: 0,
          height: 820,
          opacity: dog,
          transform: `translateY(${interpolate(dog, [0, 1], [80, 0])}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 860,
          top: 280,
          width: 960,
          fontFamily: FONT,
          fontWeight: 900,
          color: C.paper,
          textShadow: SHADOW,
          opacity: line,
          transform: `translateY(${interpolate(line, [0, 1], [36, 0])}px)`,
        }}
      >
        <div style={{fontSize: 48, letterSpacing: '0.12em', marginBottom: 18, color: C.orange}}>哈士奇喊你</div>
        <div style={{fontSize: 108, lineHeight: 1.05, letterSpacing: '0.04em'}}>也来试试</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 860,
          top: 560,
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 36,
          color: C.ink,
          background: C.paper,
          padding: '16px 28px',
          boxShadow: SHADOW,
          opacity: link,
          transform: `translateY(${interpolate(link, [0, 1], [24, 0])}px)`,
          letterSpacing: '0.02em',
        }}
      >
        {GAME_URL}
      </div>
    </AbsoluteFill>
  );
};

export const WariBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const barFrames = Math.round(BAR * fps);
  const endHold = Math.round(END_HOLD_S * fps);
  const ctaHold = Math.round(CTA_HOLD_S * fps);
  const bodyFrames = barFrames * (HITS.length - 1);
  let from = 0;

  const bgmVol = interpolate(
    frame,
    [bodyFrames - 12, bodyFrames + 10],
    [0.95, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Audio
        src={staticFile('common/bgm/trap-electro.mp3')}
        startFrom={Math.round(DROP * fps)}
        volume={bgmVol}
      />
      {HITS.map((hit, i) => {
        const isLast = i === HITS.length - 1;
        const dur = isLast ? endHold : barFrames;
        const seq = (
          <Sequence key={`${hit.file}-${hit.src}-${i}`} from={from} durationInFrames={dur}>
            <HitShot hit={hit} barFrames={dur} />
            {isLast ? (
              <>
                <EndCard />
                <Audio src={staticFile('common/sfx/game-fail.wav')} volume={1} />
              </>
            ) : null}
          </Sequence>
        );
        from += dur;
        return seq;
      })}
      <Sequence from={from} durationInFrames={ctaHold}>
        <CtaCard />
      </Sequence>
    </AbsoluteFill>
  );
};

export const wariBeatFrames = () => {
  const fps = 30;
  const barFrames = Math.round(BAR * fps);
  const endHold = Math.round(END_HOLD_S * fps);
  const ctaHold = Math.round(CTA_HOLD_S * fps);
  return barFrames * (HITS.length - 1) + endHold + ctaHold;
};
