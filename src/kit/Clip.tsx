import React, {createContext, useContext} from 'react';
import {Audio, Freeze, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Clip} from '../types';
import {W, STAGE_H, AUDIO} from '../theme';

export const SlugCtx = createContext('01-mudpig');

/**
 * 单树 OffthreadVideo：播完用 Freeze.active 冻末帧。
 * 禁止 play/Freeze 两段 Sequence 拆装，Studio scrub 会 removeChild。
 */
const ClipVideo: React.FC<{clip: Clip; played: number}> = ({clip, played}) => {
  const slug = useContext(SlugCtx);
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame();
  const holding = frame >= played;
  const [fadeIn, fadeOut] = clip.waterFade ?? [3, 3];

  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: STAGE_H,
      background: '#000', overflow: 'hidden'}}>
      {clip.waterTrack && <Sequence durationInFrames={played}>
        <Audio src={staticFile(clip.waterTrack)} playbackRate={clip.rate ?? 1}
          volume={(f) => Math.sqrt(Math.max(0, Math.min(1, f / fadeIn, (played - 1 - f) / fadeOut)))} />
      </Sequence>}
      <Freeze frame={played - 1} active={holding}>
        <OffthreadVideo
          src={staticFile(`episodes/${slug}/clips/${clip.cls}.mp4`)}
          muted={Boolean(clip.waterTrack)}
          volume={AUDIO.game}
          useWebAudioApi={false}
          playbackRate={clip.rate ?? 1}
          trimBefore={clip.range ? Math.round(clip.range[0] * fps) : undefined}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            transform: [
              'translateY(-6%) scale(1.08)',
              clip.zoom && clip.zoom !== 1 ? `scale(${clip.zoom})` : '',
            ].filter(Boolean).join(' '),
            transformOrigin: clip.zoomOrigin ?? 'center top',
          }}
        />
      </Freeze>
    </div>
  );
};

export const ClipBox: React.FC<{clip: Clip; from?: number; holdTo?: number}> = ({clip, from = 0, holdTo}) => {
  const rate = clip.rate ?? 1;
  const played = Math.max(1, Math.round(clip.frames / rate));
  const dur = holdTo != null ? Math.max(played, holdTo - from) : played;

  return (
    <Sequence from={from} durationInFrames={Math.max(1, dur)} name={`clip-${clip.key}`}>
      <ClipVideo clip={clip} played={played} />
    </Sequence>
  );
};
