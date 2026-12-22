import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {AUDIO} from '../theme';

export const Voice: React.FC<{src?: string; gain?: number; at: number; dur: number}> = ({src, at, dur, gain = AUDIO.voice}) => {
  if (!src) return null;
  return (
    <Sequence from={at} durationInFrames={Math.max(1, dur)}>
      <Audio src={staticFile(src)} volume={gain} />
    </Sequence>
  );
};