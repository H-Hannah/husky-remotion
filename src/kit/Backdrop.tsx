import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, FONT, SP, STAGE_H, W} from '../theme';

export const Backdrop: React.FC<{img?: string}> = ({img}) => {
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: STAGE_H, background: C.ink, overflow: 'hidden'}}>
      {img ? (
        <>
          <Img
            src={staticFile(img)}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
              opacity: 0.62,
            }}
          />
          <div style={{position: 'absolute', inset: 0, background: 'rgba(17,17,16,0.45)'}} />
        </>
      ) : (
        <div style={{position: 'absolute', right: -240, top: -200, width: 780, height: 1200,
          background: C.orange, transform: 'rotate(17deg)', opacity: 0.85}} />
      )}

      <div style={{position: 'absolute', left: SP.xxl, top: SP.xxl, display: 'flex', alignItems: 'center', gap: 10, color: C.cyan}}>
        <span style={{fontSize: 36, lineHeight: 1, fontFamily: '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'}}>🐶</span>
        <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 32, letterSpacing: '0.2em'}}>哈士奇拆游</span>
      </div>
    </div>
  );
};