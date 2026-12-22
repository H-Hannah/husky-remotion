import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme';
import {Accent, facePath, pose, poseMouth, roles, type Act} from './acting';

export const acts = Object.keys(roles) as Act[];
export const stickerProps = {names: acts, framesPerSticker: 40};
export const StickerPack: React.FC<typeof stickerProps> = ({names, framesPerSticker}) => {
  const frame = useCurrentFrame();
  const age = frame % framesPerSticker;
  const act = names[Math.floor(frame / framesPerSticker)];
  const [face,,,label] = roles[act];
  const open = poseMouth(face, age >= 5 && age < 24);
  return <AbsoluteFill style={{overflow:'hidden'}}>
    <Img src={staticFile(facePath(face, open))} style={{position:'absolute', left:118, bottom:56,
      height:400, width:276, objectFit:'contain', transformOrigin:'50% 100%', transform:pose(act,age,420)}}/>
    <Accent act={act} age={age} size={400} x={118} down={56}/>
    <div style={{position:'absolute', bottom:26, left:256, transform:'translateX(-50%) rotate(-4deg)',
      color:C.ink, background:C.orange, border:`7px solid ${C.ink}`, boxShadow:`0 7px 0 ${C.paper}`,
      fontFamily:FONT, fontWeight:900, fontSize:64, lineHeight:1.2, padding:'2px 20px 12px', whiteSpace:'nowrap'}}>
      {label}
    </div>
  </AbsoluteFill>;
};
