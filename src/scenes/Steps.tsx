import React, {useContext} from 'react';
import {
  AbsoluteFill, Img, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import type {Scene, StepItem} from '../types';
import {ClipBox, SlugCtx} from '../kit/Clip';
import {BigText} from '../kit/BigText';
import {Puppet} from '../kit/Puppet';
import {Sub} from '../kit/Sub';
import {Sfx} from '../kit/Sfx';
import {useCues} from '../kit/CueCtx';
import {C, FONT, MOTION, SHADOW, isLaidLayout} from '../theme';

const DELAY = 8;
const STAGGER = 14;

const normalize = (steps: Scene['steps']): StepItem[] =>
  (steps ?? []).map((s) => (typeof s === 'string' ? {text: s} : s));

export const Steps: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const laid = isLaidLayout(useContext(SlugCtx));
  const {fps} = useVideoConfig();
  const subs = useCues(scene);
  const items = normalize(scene.steps);
  const lined = subs.length > 0 && items.length > 0;

  const appearAt = (i: number) =>
    lined ? (subs[Math.min(i, subs.length - 1)]?.from ?? DELAY + i * STAGGER) : DELAY + i * STAGGER;

  const live = items.reduce((at, _, i) => (frame >= appearAt(i) ? i : at), -1);
  const current = live >= 0 ? items[live] : undefined;

  // 带录屏的规则幕：全景持续播放，规则沿右侧跟口播逐条出现。
  const clip = scene.clips?.[0];
  if (clip) {
    return (
      <AbsoluteFill>
        <ClipBox clip={clip} from={0} holdTo={scene.total} />
        <div style={{position: 'absolute', right: 56, top: 132, fontFamily: FONT,
          fontWeight: 900, display: 'grid', gap: 18, justifyItems: 'end'}}>
          <div style={{background: C.ink, color: C.paper, fontSize: 38,
            padding: '8px 22px', boxShadow: SHADOW}}>第一刀 · 拆规则</div>
          {items.map((item, i) => {
            const progress = interpolate(frame - appearAt(i), [0, MOTION.chipPop.in + MOTION.chipPop.settle],
              [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            return (
              <div key={i} style={{background: live === i ? C.orange : C.paper,
                color: C.ink, fontSize: 52, padding: '12px 18px', boxShadow: SHADOW,
                opacity: progress, transform: `translateX(${(1 - progress) * 70}px)`}}>
                {item.text}
              </div>
            );
          })}
        </div>
        <Puppet emo={scene.emo ?? 'think'} size={640} x={64} down={80} calm />
        {subs.map((w) => <Sub key={w.line.id} text={w.line.text} from={w.from} to={w.to} />)}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill>
      {/* 顶栏：拆规则刀口 */}
      <div style={{
        position: 'absolute', left: 560, top: 36,
        display: 'flex', alignItems: 'center', gap: 16,
      }}>
        <div style={{
          fontFamily: FONT, fontWeight: 900, fontSize: 28, letterSpacing: '0.12em',
          color: C.paper, background: C.denim, padding: '6px 14px', boxShadow: SHADOW,
        }}>第一刀 · 拆规则</div>
        {scene.bigtext ? (
          <div style={{
            fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.orange,
            textShadow: SHADOW, transform: 'rotate(-3deg)',
          }}>{scene.bigtext}</div>
        ) : (
          <div style={{
            fontFamily: FONT, fontWeight: 900, fontSize: 42, color: C.orange,
            textShadow: SHADOW, transform: 'rotate(-3deg)',
          }}>就这？</div>
        )}
      </div>

      {/* 左侧时间轴 + 步骤卡 */}
      <div style={{position: 'absolute', left: 560, top: 120, width: 900}}>
        {/* 竖轨 */}
        <div style={{
          position: 'absolute', left: 28, top: 12, bottom: 12, width: 6, background: C.paper, opacity: 0.35,
        }} />

        <div style={{display: 'grid', gap: 18}}>
          {items.map((item, i) => {
            const from = appearAt(i);
            const p = spring({
              frame: frame - from,
              fps,
              config: {damping: 16, stiffness: 120, mass: 0.9},
            });
            const shown = frame >= from;
            const hot = i === live;
            const punch = !!item.punch;
            const border = !shown ? C.line : hot && punch ? C.red : hot ? C.orange : C.paper;
            const fill = shown && punch && hot ? C.red : C.ink;
            const numColor = hot && punch ? C.paper : hot ? C.orange : shown ? C.paper : C.muted;

            return (
              <div key={i} style={{
                position: 'relative',
                display: 'flex', alignItems: 'center', gap: 18,
                background: fill,
                border: `5px solid ${border}`,
                boxShadow: SHADOW,
                padding: hot ? '14px 22px 14px 16px' : '12px 20px 12px 14px',
                opacity: shown ? interpolate(p, [0, 1], [0, 1]) : 0.25,
                transform: shown
                  ? `translateX(${interpolate(p, [0, 1], [-36, 0])}px) scale(${hot ? 1.03 : 0.96})`
                  : 'scale(0.96)',
                transformOrigin: 'left center',
                minHeight: hot ? 100 : 88,
              }}>
                <div style={{
                  position: 'absolute', left: -6, top: '50%',
                  width: 18, height: 18, transform: 'translate(-50%, -50%)',
                  background: hot ? (punch ? C.red : C.orange) : C.paper,
                  border: `4px solid ${C.ink}`,
                  boxShadow: hot ? `0 0 0 3px ${punch ? C.red : C.orange}` : undefined,
                }} />

                <span style={{
                  fontFamily: FONT, fontWeight: 900, fontSize: hot ? 48 : 36,
                  color: numColor, width: 64, flex: '0 0 64px', lineHeight: 1,
                }}>{String(i + 1).padStart(2, '0')}</span>

                {item.sticker ? (
                  <Img src={staticFile(item.sticker)} style={{
                    width: hot ? 72 : 56, height: hot ? 72 : 56, objectFit: 'cover',
                    border: `4px solid ${C.paper}`, flex: '0 0 auto',
                    opacity: shown ? 1 : 0.35,
                  }} />
                ) : null}

                <div style={{flex: 1, minWidth: 0}}>
                  {item.tag ? (
                    <div style={{
                      display: 'inline-block',
                      fontFamily: FONT, fontWeight: 900, fontSize: 22,
                      color: hot && punch ? C.red : C.ink,
                      background: hot && punch ? C.paper : hot ? C.orange : C.paper,
                      padding: '2px 10px', marginBottom: 4,
                    }}>{item.tag}</div>
                  ) : null}
                  <div style={{
                    fontFamily: FONT, fontWeight: 900,
                    fontSize: hot ? 42 : 34, color: C.paper, lineHeight: 1.15,
                  }}>{item.text}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 右侧：当前步大贴图 */}
      {current?.sticker && live >= 0 ? (
        <div style={{
          position: 'absolute', right: 48, top: 160, width: 360,
          transform: `rotate(${live % 2 === 0 ? 3 : -3}deg)`,
        }}>
          {(() => {
            const from = appearAt(live);
            const p = spring({frame: frame - from, fps, config: {damping: 14, stiffness: 180}});
            const punch = !!current.punch;
            return (
              <>
                <Img src={staticFile(current.sticker!)} style={{
                  width: 360, height: 360, objectFit: 'cover',
                  border: `8px solid ${punch ? C.red : C.paper}`,
                  boxShadow: '14px 14px 0 #000',
                  opacity: p,
                  transform: `scale(${interpolate(p, [0, 1], [0.7, 1])})`,
                }} />
                <div style={{
                  marginTop: 14, textAlign: 'center',
                  fontFamily: FONT, fontWeight: 900, fontSize: 36,
                  color: punch ? C.red : C.orange, textShadow: SHADOW,
                  opacity: p,
                }}>{current.tag ?? `步骤 ${String(live + 1).padStart(2, '0')}`}</div>
              </>
            );
          })()}
        </div>
      ) : scene.bigtext ? (
        <BigText text={scene.bigtext} cx={1180} cy={110} size={92} color={C.orange}
          from={0} to={scene.total - 8} />
      ) : null}

      {items.map((_, i) => (
        <Sfx key={`step-pop-${i}`} src="common/sfx/pop.wav" at={appearAt(i)} volume={0.28} dur={10} />
      ))}

      <Puppet
        emo={scene.emo ?? 'think'}
        enter={laid ? 'none' : 'faceIn'}
        enterAt={0}
        size={laid ? 640 : 420}
        x={laid ? 64 : 48}
        down={laid ? 80 : 112}
        calm={laid}
        hold={live >= 0 && frame < appearAt(live) + 10}
      />

      {subs.map((w) => (
        <Sub key={w.line.id} text={w.line.text} from={w.from} to={w.to} />
      ))}
    </AbsoluteFill>
  );
};
