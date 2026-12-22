export const W = 1920;
export const H = 1080;
export const FPS = 30;

export const STAGE_H = 940;
export const SUB_TOP = 940;

export const C = {
  ink: '#111110', paper: '#F6F1E7', orange: '#F28C28', denim: '#2E5E8C',
  red: '#D93A2B', muted: '#8A8577', black: '#000000', line: '#2A2A26',
  bili: '#FB7299',
  // 兼容旧键
  white: '#F6F1E7', yellow: '#F28C28', cyan: '#2E5E8C', pink: '#D93A2B', gray: '#8A8577',
} as const;

export const FONT = '"Noto Sans SC","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';

/** 动效参数唯一源（改手感只改这里） */
export const MOTION = {
  acting: {keys: [0, 5, 10, 16, 29, 39], strength: [0, 1, 0.65, 0.85, 0.78, 0]},
  pig: {
    // 30fps，按下一幕的入场时长交叠。相近景别叠化，换轴顺水枪方向擦过。
    match: 12, focus: 18, wash: 18, chapter: 20, slope: 0.31, foam: 94,
    pause: 11, settle: 6, endHold: 41, look: 16, card: 12,
    maxRate: 1.55, resultRate: 1.46,
    closeup: 0.13, blur: 15, glide: 32, ease: (t: number) => t * t * (3 - 2 * t),
  },
  subPop: {frames: 3, y0: 8},
  chipPop: {in: 4, settle: 3, over: 1.08},
  punchCam: {in: 5, hold: 12, out: 6, to: 1.08},
  stamp: {frames: 4, fromScale: 2.1},
  bigNum: {frames: 4, count: 8, fromScale: 1.9},
  puppet: {
    mouthStep: 3, openProb: 0.65,
    breathPeriod: 44, breathAmp: 0,
    swayPeriod: 120, swayDeg: 0.35,
    speakBob: 0, speakScale: 0,
    bouncePeriod: 22, bounceDeg: 1.4,
    angryJitterPx: 1.2, thinkTiltDeg: 3.5,
    shadowDx: 10, shadowDy: 6, shadowAlpha: 0.72,
  },
} as const;

/** 间距/描边/阴影 token（美术规范 §04B 用） */
export const SP = {xs: 8, sm: 16, md: 24, lg: 32, xl: 48, xxl: 64, xxxl: 96};
export const STROKE = 5;
export const SHADOW = '0 5px 0 #000';
export const RADIUS = 0;

/** 新画面（立绘 640 / 开场竖排 / 结尾三连 / 封面楔形）。洗泥猪也使用新画面。 */
export const isLaidLayout = (_slug: string) => {
  void _slug; // 保留按 slug 选择布局的调用接口
  return true;
};
export const DUR = {in: 10, out: 4, zoom: 42};

/** 音量唯一源（标准书：游戏原声 0.9 / TTS 1.0 / BGM ≤0.1） */
export const AUDIO = {
  game: 0.9,
  voice: 1,
  bgm: 0.1,
  whoosh: 0.35,
  pop: 0.3,
  ding: 0.4,
} as const;
