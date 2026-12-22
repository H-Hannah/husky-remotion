import React, {useContext} from 'react';
import {AbsoluteFill, Img, staticFile, Sequence, interpolate, useCurrentFrame} from 'remotion';
import type {Clip, Scene} from '../types';
import {ClipBox, SlugCtx} from '../kit/Clip';
import {BigText} from '../kit/BigText';
import {BigNum} from '../kit/BigNum';
import {Stamp} from '../kit/Stamp';
import {Sub} from '../kit/Sub';
import {Puppet} from '../kit/Puppet';
import {Sfx} from '../kit/Sfx';
import {useCues} from '../kit/CueCtx';
import {STAGE_H, isLaidLayout} from '../theme';

export const OpeningHook: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const laid = isLaidLayout(useContext(SlugCtx));
  const clip = scene.clips?.[0];
  const flashes = scene.flashes ?? [];
  const flashFrames = flashes.reduce((a, f) => a + f.frames, 0);

  const lead = clip ? flashFrames + 45 : scene.total;                                   // 闪切完 → 1.5s 标题+数字 → 录屏
  const played = clip ? Math.max(1, Math.round(clip.frames / (clip.rate ?? 1))) : 0;
  const clipEnd = clip ? lead + played : lead;
  const subs = useCues(scene);

  const punch = interpolate(frame, [0, 5, 17], [1, 1.08, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  let acc = 0;

  return (
    <AbsoluteFill>
      {flashes.map((f, i) => {
        const from = acc;
        acc += f.frames;
        return (
          <Sequence key={i} from={from} durationInFrames={f.frames}>
            {f.image ? (
              <div style={{height:STAGE_H, overflow:'hidden'}}>
                <Img src={staticFile(f.image)} style={{width:'100%', transformOrigin:'47% 45%',
                  transform:`scale(${2.65 - (frame - from) / 60})`}} />
              </div>
            ) : <ClipBox clip={{key: `fl${i}`, cls: f.cls, frames: f.frames, rate: 1} as Clip} from={0} />}
            <Sfx src="common/sfx/whoosh.wav" at={0} volume={0.35} dur={20} />
          </Sequence>
        );
      })}

      <div style={{position: 'absolute', inset: 0, transform: `scale(${punch})`}}>
        {scene.titles?.map((t, i) => (
          <BigText key={i} text={t} cx={1325}
            cy={laid ? (i === 0 ? 276 : 676) : (i === 0 ? 188 : 330)}
            size={laid && i > 0 ? 92 : 118}
            from={flashFrames + 4} to={lead} />
        ))}
        {scene.num ? (
          <BigNum value={scene.num.value} decimals={scene.num.decimals ?? 2} suffix={scene.num.suffix ?? ''}
            cx={1325} cy={laid ? 466 : 430} from={flashFrames + 8} to={lead} size={190} />
        ) : null}
      </div>

      {/* 录屏从 lead 开始；始终挂树，由 Sequence 控时，禁止按帧条件挂载 */}
      {clip ? <ClipBox clip={clip} from={lead} /> : null}

      {/* 有才显示 */}
      {scene.bigtext ? (
        <BigText text={scene.bigtext} cx={1260} cy={430} size={118} from={clipEnd} to={scene.total - 8} />
      ) : null}
      {scene.stamp ? (
        <Stamp text={scene.stamp} cx={1320} cy={645} from={clipEnd + 30} to={scene.total - 8} />
      ) : null}

      <Puppet emo={scene.emo ?? 'think'} enter={laid ? 'none' : 'faceIn'} enterAt={flashFrames + 6} size={laid ? 640 : 420} x={laid ? 64 : 48} down={laid ? 80 : 112} />
      {subs.map((w) => <Sub key={w.line.id} text={w.line.text} from={w.from} to={w.to} />)}
    </AbsoluteFill>
  );
};