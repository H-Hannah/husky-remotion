import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import type {Scene} from '../types';
import {Sub} from '../kit/Sub';
import {Puppet} from '../kit/Puppet';
import {useCues} from '../kit/CueCtx';
import {C, FONT} from '../theme';

export const Card: React.FC<{scene: Scene}> = ({scene}) => {
  const d = scene.card!;
  const subs = useCues(scene);
  const rows: [string, string][] = [
    ['作者', d.author],
    ['价格', d.price],
    ['怎么玩', d.how],
    ['最怪', d.weird],
  ];

  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 96, top: 140, width: 820}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: d.name.length > 6 ? 84 : 118, color: C.paper, lineHeight: 1.05, textShadow: '0 5px 0 #000', whiteSpace: 'nowrap'}}>
          {d.name}
        </div>
        <div style={{
          display: 'inline-block', marginTop: 18,
          border: `8px solid ${C.orange}`, color: C.orange, background: C.ink,
          fontFamily: FONT, fontWeight: 900, fontSize: 48, padding: '4px 16px',
          transform: 'rotate(-6deg)',
        }}>取证 {d.no ?? '01'}</div>
      </div>

      <div style={{position: 'absolute', left: 980, top: 116, width: 860, display: 'flex', flexDirection: 'column', gap: 22}}>
        {d.shot ? (
          <div style={{
            width: '100%', height: 360,
            border: `6px solid ${C.paper}`, boxShadow: '14px 14px 0 #000', overflow: 'hidden', background: C.ink,
          }}>
            <Img src={staticFile(d.shot)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left center'}} />
          </div>
        ) : null}
        <div style={{display: 'grid', gap: 16}}>
          {rows.map(([k, v]) => (
            <div key={k} style={{display: 'flex', gap: 20, alignItems: 'baseline'}}>
              <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 30, color: C.orange, width: 104}}>{k}</div>
              <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C.paper,
                background: 'rgba(0,0,0,.45)', padding: '2px 14px'}}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      <Puppet emo={scene.emo ?? 'think'} enter="none" size={640} x={64} down={80} />
      {subs.map((w) => <Sub key={w.line.id} text={w.line.text} from={w.from} to={w.to} />)}
    </AbsoluteFill>
  );
};