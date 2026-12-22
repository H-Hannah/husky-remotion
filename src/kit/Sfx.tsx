import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';

export const Sfx: React.FC<{src: string; at?: number; volume?: number; dur?: number}> = ({
  src, at = 0, volume = 0.5, dur = 30,
}) => (
  <Sequence from={at} durationInFrames={dur}>
    <Audio src={staticFile(src)} volume={volume} />
  </Sequence>
);