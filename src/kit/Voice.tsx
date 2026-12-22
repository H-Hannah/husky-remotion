import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {AUDIO} from '../theme';

export const Voice: React.FC<{src?: string; at: number; dur: number}> = ({src, at, dur}) => {
  if (!src) return null;
  return (
    <Sequence from={at} durationInFrames={Math.max(1, dur)}>
      <Audio src={staticFile(src)} volume={AUDIO.voice} />
    </Sequence>
  );
};