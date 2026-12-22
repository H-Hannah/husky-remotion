import React, {useContext} from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Line, Scene} from '../types';
import {SlugCtx} from '../kit/Clip';
import {BigText} from '../kit/BigText';
import {Stamp} from '../kit/Stamp';
import {Sub} from '../kit/Sub';
import {Puppet} from '../kit/Puppet';
import {Sfx} from '../kit/Sfx';
import {DogFood} from '../kit/DogFood';
import {useCues} from '../kit/CueCtx';
import {C, DUR, FONT, SHADOW, isLaidLayout} from '../theme';

const ICONS: Record<string, string> = {
  like: 'M2 21h4V9H2v12zm20-11c0-1.1-.9-2-2-2h-6.3l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L13.17 1 7.59 6.59C7.22 6.95 7 7.45 7 8v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z',
  comment: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z',
  star: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
};

const TRI = [
  {label: '点赞', icon: 'like'},
  {label: '评论', icon: 'comment'},
  {label: '收藏', icon: 'star'},
];

type Win = {line: Line; from: number; to: number};

/** 后半段：下期提示 → 游戏名 → 爪印打字机；起止跟口播句窗走，不按幕长百分比瞎切 */
const ClosingBeat: React.FC<{
  kicker: string; hero: string; paw: string;
  second: number; subs: Win[]; heroLine?: number;
}> = ({kicker, hero, paw, second, subs, heroLine}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const chars = [...paw];
  const nextLine = subs.find((w) => /下一期|下期|水枪|泥猪/.test(w.line.text)) ?? subs[2];
  const pawLine = subs.find((w) => /评论区|点名|爪印/.test(w.line.text)) ?? subs[3];
  // 揭秘下期 = 口播说到下期那句；爪印 = 口播说到评论区那句
  const kFrom = nextLine?.from ?? second;
  const reveal = subs.find((w) => w.line.id === heroLine);
  const hFrom = reveal?.from ?? kFrom + 8;
  const pFrom = reveal ? Math.min(reveal.to, reveal.from + 18) : pawLine?.from ?? Math.max(hFrom + 16, (nextLine?.to ?? second) + 4);
  const typeSpeed = 2;
  const typeFrames = chars.length * typeSpeed;
  const rawTyped = Math.floor((frame - pFrom) / typeSpeed);
  const forceDone = frame >= pFrom + typeFrames;
  const typed = forceDone
    ? chars.length
    : Math.max(0, Math.min(chars.length, rawTyped));
  const pawDone = typed >= chars.length;
  const heroP = spring({frame: Math.max(0, frame - hFrom), fps, config: {damping: 14, stiffness: 160}});
  const pawP = spring({frame: Math.max(0, frame - pFrom), fps, config: {damping: 14, stiffness: 180}});

  return (
    <>
      <div style={{
        position: 'absolute', left: 1040, top: 200, width: 760,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
        opacity: frame >= kFrom ? 1 : 0,
        pointerEvents: 'none',
      }}>
        <div style={{width: 72, height: 6, background: C.denim}} />
        <div style={{
          fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C.paper,
          letterSpacing: '0.18em',
        }}>{kicker}</div>
      </div>
      <div style={{
        position: 'absolute', left: 1040, top: 360, width: 760,
        display: 'flex', justifyContent: 'center',
        opacity: frame >= hFrom ? 1 : 0,
        transform: `scale(${frame >= hFrom ? Math.max(0, heroP) : 0})`,
        pointerEvents: 'none',
      }}>
        <div style={{
          fontFamily: FONT, fontWeight: 900, fontSize: 84, color: C.ink,
          background: C.orange, padding: '22px 48px', boxShadow: SHADOW,
          whiteSpace: 'nowrap',
        }}>{hero}</div>
      </div>
      <div style={{
        position: 'absolute', right: 48, top: 700,
        fontFamily: `${FONT}, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`,
        fontWeight: 700, fontSize: 40, color: C.ink, textAlign: 'right',
        background: C.paper, padding: '10px 18px', boxShadow: SHADOW,
        whiteSpace: 'nowrap',
        opacity: frame >= pFrom ? 1 : 0,
        transform: `scale(${frame >= pFrom ? Math.max(0.85, pawP) : 0.85})`,
        transformOrigin: 'right center',
        zIndex: 5,
        pointerEvents: 'none',
      }}>
        {chars.slice(0, frame >= pFrom ? typed : 0).join('')}
        <span style={{
          display: 'inline-block', width: 16, height: 34, marginLeft: 4,
          background: C.orange, verticalAlign: 'text-bottom',
          opacity: frame >= pFrom && !pawDone ? (frame % 16 < 8 ? 1 : 0) : 0,
        }} />
      </div>
    </>
  );
};

export const Final: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const laid = isLaidLayout(useContext(SlugCtx));
  const subs = useCues(scene);
  const bt = scene.bigtexts ?? [];
  const nextLine = subs.find((w) => /下一期|下期|水枪|泥猪/.test(w.line.text)) ?? subs[2];
  // 前半（评分）收到「下期」口播前；后半跟口播起，不拿整幕百分比（含 tail 会拖到最后几秒）
  const half = nextLine ? Math.max(48, nextLine.from - 4) : Math.round(scene.total * 0.48);
  const second = nextLine?.from ?? Math.round(scene.total * 0.52);
  const stampFrom = Math.round(scene.total * 0.6);
  const {fps} = useVideoConfig();
  const cheer = subs.find((w) => w.line.text.includes('吱一声'));
  const scoreLine = subs.find((w) => w.line.text.includes('狗粮'));
  const scoreFrom = scoreLine?.from ?? 10;
  const scoreTo = Math.min(half - 4, (scoreLine?.to ?? half) + 18);
  const showClosing = laid && bt.length > 2;
  const popping = laid && (
    (frame >= 4 && frame < 4 + DUR.in)
    || (frame >= scoreFrom && frame < scoreFrom + DUR.in)
    || (frame >= second && frame < second + DUR.in)
    || (frame >= stampFrom && frame < stampFrom + DUR.in)
  );

  return (
    <AbsoluteFill>
      <BigText text={bt[0] ?? ''} cx={1250} cy={laid && scene.score ? 280 : 432} size={laid && scene.score ? 96 : 130} hard={laid} from={4} to={half} />
      {scene.score ? (
        <DogFood from={scoreFrom} to={scoreTo} value={scene.score} cx={1280} cy={620} />
      ) : null}
      {/* 狗叫始终挂树，用 Sequence 控时，避免条件卸载 */}
      {scene.score ? (
        <Sfx src="common/bgm/dog-barking-twice.mp3" at={scoreFrom} volume={scene.barkVolume ?? 0.85} dur={50} />
      ) : null}
      {cheer ? (
        <div style={{
          position: 'absolute', left: 860, top: 620, width: 780,
          display: frame >= cheer.from && frame < half ? 'flex' : 'none',
          flexDirection: 'column', alignItems: 'center', gap: 56,
        }}>
          <div style={{display: 'flex', gap: 56}}>
            {TRI.map((btn, i) => {
              const p = spring({frame: Math.max(0, frame - cheer.from - i * 5), fps, config: {damping: 12, stiffness: 180}});
              return (
                <div key={btn.label} style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
                  transform: `scale(${Math.max(0, p)})`,
                }}>
                  <div style={{
                    width: 92, height: 92, borderRadius: '50%', background: C.bili,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <svg width={48} height={48} viewBox="0 0 24 24" aria-hidden>
                      <path d={ICONS[btn.icon]} fill={C.paper} />
                    </svg>
                  </div>
                  <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.bili}}>{btn.label}</div>
                </div>
              );
            })}
          </div>
          <div style={{
            fontFamily: FONT, fontWeight: 700, fontSize: 34, color: C.bili, letterSpacing: '0.18em',
            opacity: frame >= cheer.from + 16 ? 1 : 0,
          }}>一键三连</div>
        </div>
      ) : null}
      {showClosing ? (
        <ClosingBeat
          kicker={bt[1] ?? ''}
          hero={bt[2] ?? ''}
          paw={bt[3] ?? ''}
          heroLine={scene.closingHeroLine}
          second={second}
          subs={subs}
        />
      ) : (
        <BigText text={bt[1] ?? ''} cx={1250} cy={368} size={laid ? 92 : 88} hard={laid} from={second} to={scene.total - 10} />
      )}
      {!showClosing ? (
        <Stamp text={scene.stamp ?? ''} cx={1340} cy={608} from={stampFrom} to={scene.total - 10} />
      ) : null}
      <Puppet hold={popping} emo={scene.emo ?? 'happy'} enter={laid ? 'none' : 'dropIn'} enterAt={0} size={laid ? 640 : 420} x={laid ? 64 : 90} down={laid ? 80 : 130} />
      {subs.map((w) => <Sub key={w.line.id} text={w.line.text} from={w.from} to={w.to} />)}
    </AbsoluteFill>
  );
};
