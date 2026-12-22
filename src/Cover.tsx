// Cover.tsx
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {facePath, roles} from './kit/acting';
import type {Episode} from './types';
import {C, FONT, SHADOW, SP, isLaidLayout} from './theme';

/** 爪印：米白，只落在橙色上 */
const Paw: React.FC<{x: number; y: number; s: number; r: number; flip?: boolean}> = ({
  x, y, s, r, flip = false,
}) => (
  <svg
    viewBox="0 0 80 104"
    width={s}
    height={s * 1.3}
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `rotate(${r}deg) scaleX(${flip ? -1 : 1})`,
    }}
  >
    <ellipse cx="16" cy="34" rx="9" ry="13" fill={C.paper} transform="rotate(-28 16 34)" />
    <ellipse cx="32" cy="18" rx="9" ry="14" fill={C.paper} transform="rotate(-8 32 18)" />
    <ellipse cx="50" cy="16" rx="9" ry="14" fill={C.paper} transform="rotate(8 50 16)" />
    <ellipse cx="66" cy="32" rx="9" ry="13" fill={C.paper} transform="rotate(26 66 32)" />
    <path d="M24 58c-10 6-16 20-12 34 4 12 16 18 28 18s24-6 28-18c4-14-2-28-12-34-6-4-12-2-16 2-4-4-10-6-16-2z" fill={C.paper} />
  </svg>
);

/**
 * 右侧品牌角：竖轨 + 顶横条成 L，爪印沿轨上行。
 * 替代旧版旋转大楔形，面积更小、边更干净。
 */
const BrandCorner: React.FC = () => (
  <>
    {/* 右缘竖轨 */}
    <div style={{
      position: 'absolute', right: 0, top: 0, bottom: 0, width: 112,
      background: C.orange, overflow: 'hidden',
    }}>
      {[
        {x: 18, y: 920, s: 72, r: -8, flip: false},
        {x: 28, y: 740, s: 64, r: 12, flip: true},
        {x: 14, y: 570, s: 56, r: -6, flip: false},
        {x: 30, y: 420, s: 48, r: 14, flip: true},
        {x: 22, y: 290, s: 40, r: -10, flip: false},
        {x: 32, y: 180, s: 32, r: 8, flip: true},
        {x: 26, y: 90, s: 24, r: -4, flip: false},
      ].map((p) => (
        <Paw key={p.y} {...p} />
      ))}
    </div>
    {/* 顶横条：和竖轨咬成 L，不抢字 */}
    <div style={{
      position: 'absolute', right: 0, top: 0, width: 360, height: 56,
      background: C.orange,
    }} />
  </>
);

export const Cover: React.FC<{ep: Episode}> = ({ep}) => {
  const cv = ep.cover;
  const laid = isLaidLayout(ep.slug);
  const premise = cv.premise ?? cv.titleLines[0];
  const hero = cv.hero ?? '';
  const tail = cv.tail ?? '';
  const deed = cv.deed ?? cv.titleLines[1];
  const archiveNo = cv.archiveNo ?? ep.episode;
  if (cv.layout === 'closeup' && cv.bg) {
    const portrait = cv.act ? roles[cv.act][0] : cv.puppet;
    return (
      <AbsoluteFill style={{background: C.ink, fontFamily: FONT, fontWeight: 900,
        color: C.paper, whiteSpace: 'nowrap', overflow: 'hidden'}}>
        <Img src={staticFile(cv.bg)} style={{position: 'absolute', width: cv.bgWidth,
          left: cv.bgLeft, top: cv.bgTop}} />
        <div style={{position: 'absolute', inset: 0, background: C.paper,
          clipPath: 'polygon(57.3% 0, 100% 0, 100% 100%, 49.3% 100%)'}} />
        <div style={{position: 'absolute', inset: 0, background: C.ink,
          clipPath: 'polygon(58% 0, 100% 0, 100% 100%, 50% 100%)'}} />
        <div style={{position: 'absolute', left: 50, top: 48, background: C.ink,
          fontSize: 42, padding: '5px 22px 9px', letterSpacing: 3}}>
          {ep.series} <span style={{color: C.orange}}> / {archiveNo}</span>
        </div>
        <Img src={staticFile(facePath(portrait, Boolean(cv.act)))} style={{
          position: 'absolute', height: 894, left: -58, bottom: -310,
          transform: 'rotate(12deg)', filter: `drop-shadow(10px 5px 0 ${C.paper}) drop-shadow(4px 8px 0 ${C.ink})`,
        }} />
        <svg viewBox="0 0 150 106" style={{position:'absolute', left:48, top:350, width:148}}
          stroke={C.ink} strokeWidth={6} strokeLinejoin="round" fill={C.orange}>
          <path d="M75 91L7 67L21 45Z M93 79L50 13L80 5Z M115 72L114 18L138 25Z"/>
        </svg>
        {/* 水花沿着水枪方向越过分栏，留出猪脸和标题的轮廓。 */}
        <svg viewBox="0 0 200 200" style={{position:'absolute', left:897, top:748, width:192}}
          fill={C.paper} stroke={C.ink} strokeWidth={5} strokeLinejoin="round">
          <path d="M106 121 Q25 102 22 70 C20 37 64 40 106 121Z"/>
          <path d="M119 106 Q80 21 115 13 C154 9 130 77 119 106Z"/>
          <path d="M98 138 Q27 167 26 141 C24 117 66 124 98 138Z"/>
          <circle cx={60} cy={25} r={11}/>
        </svg>
        <div style={{position: 'absolute', top: 164, left: 1076, width: 680,
          textAlign: 'center', transform: 'rotate(-5deg)', lineHeight: 1}}>
          <div style={{fontSize: 78, letterSpacing: 6, WebkitTextStroke: `2px ${C.paper}`}}>{premise}</div>
          <svg viewBox="0 0 530 34" style={{display:'block', width:530, margin:'14px auto 24px'}}>
            <path d="M0 22 Q212 -5 530 17 Q308 12 24 33Z" fill={C.orange}/>
          </svg>
          <div style={{fontSize: 308, marginBottom: 62, WebkitTextStroke: `8px ${C.paper}`,
            textShadow: `0 15px 0 ${C.black}`}}>{hero}</div>
          <div style={{display: 'inline-block', color: C.ink, background: C.orange,
            transform:'rotate(3deg)', boxShadow:`12px 14px 0 ${C.black}`,
            fontSize: 148, padding: '20px 0 30px 32px', WebkitTextStroke: `4px ${C.ink}`}}>{tail}</div>
        </div>
        <BrandCorner />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: C.ink}}>
      {laid && (cv.bg ?? ep.bg) ? (
        <Img
          src={staticFile(cv.bg ?? ep.bg!)}
          style={{
            position: 'absolute',
            left: cv.bgLeft ?? -460,
            top: cv.bgTop ?? 0,
            width: cv.bgWidth ?? 2360,
            height: cv.bgHeight ?? '100%',
            objectFit: 'cover',
            objectPosition: cv.bgObjectPosition ?? 'center center',
            translate: cv.bgTranslate ?? '97px -4px',
            scale: cv.bgScale ?? 1,
          }}
        />
      ) : null}

      {laid ? <BrandCorner /> : (
        <div style={{position: 'absolute', right: -160, top: -120, width: 620, height: 820, background: C.orange, transform: 'rotate(17deg)'}} />
      )}

      <Img src={staticFile(`common/puppet/${cv.puppet}.png`)} style={{position: 'absolute', left: laid ? SP.xxl : 90, bottom: 0, height: 820}} />
      {laid ? (
        <>
          <div style={{position: 'absolute', left: 960, top: 128, fontFamily: FONT, fontWeight: 900, fontSize: 52, color: C.paper, letterSpacing: '0.12em', textShadow: SHADOW}}>{premise}</div>
          <div style={{position: 'absolute', left: 960, top: 196, fontFamily: FONT, fontWeight: 900, fontSize: 168, lineHeight: 0.9, color: C.paper, textShadow: SHADOW}}>{hero}</div>
          <div style={{position: 'absolute', left: 960, top: 372, fontFamily: FONT, fontWeight: 900, fontSize: 48, color: C.paper, letterSpacing: '0.2em', textShadow: SHADOW}}>{tail}</div>
          <div style={{position: 'absolute', left: 960, top: 470, fontFamily: FONT, fontWeight: 900, fontSize: 72, color: C.ink, background: C.orange, padding: '16px 36px', boxShadow: SHADOW}}>{deed}</div>
          <div style={{
            position: 'absolute', left: 960, top: 760,
            display: 'flex', alignItems: 'baseline', gap: 14,
            background: C.paper, padding: '12px 22px', boxShadow: SHADOW,
            fontFamily: FONT, fontWeight: 900,
          }}>
            <span style={{fontSize: 36, color: C.ink, letterSpacing: '0.06em'}}>哈士奇拆游档案</span>
            <span style={{fontSize: 44, color: C.orange}}>{archiveNo}</span>
          </div>
          {[
            {e: '🔨', x: 48, y: 36, s: 112, r: -18},
            {e: '🪛', x: 250, y: 18, s: 68, r: 24},
            {e: '🪚', x: 470, y: 120, s: 128, r: 12},
            {e: '🔧', x: 8, y: 460, s: 92, r: -26},
            {e: '🔩', x: 560, y: 620, s: 108, r: 16},
            {e: '🛠️', x: 36, y: 860, s: 136, r: -8},
            {e: '⛏️', x: 690, y: 250, s: 86, r: -22},
            {e: '🪓', x: 660, y: 800, s: 108, r: 18},
            {e: '🗜️', x: 150, y: 190, s: 64, r: -28},
          ].map((t) => (
            <div key={t.e} style={{
              position: 'absolute', left: t.x, top: t.y, fontSize: t.s, lineHeight: 1,
              transform: `rotate(${t.r}deg)`,
              fontFamily: '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif',
            }}>{t.e}</div>
          ))}
        </>
      ) : (
        <>
          <div style={{position: 'absolute', left: 1300, top: 230, width: 1100, fontFamily: FONT, fontWeight: 900, fontSize: 112, lineHeight: 1.05, color: C.white, textShadow: SHADOW}}>
            {cv.titleLines[0]}<br />{cv.titleLines[1]}
          </div>
          <div style={{position: 'absolute', left: 1300, top: 660, fontFamily: FONT, fontWeight: 900, fontSize: 72, color: C.pink}}>{cv.promise}</div>
          <div style={{position: 'absolute', left: 1300, top: 770, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.cyan}}>{cv.badge}</div>
        </>
      )}
    </AbsoluteFill>
  );
};
