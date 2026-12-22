export type Emo = 'normal' | 'think' | 'angry' | 'happy';
export type Face = Emo | 'question' | 'disdain' | 'shock' | 'cry' | 'smug' | 'meltdown';
export type SceneType = 'opening-hook' | 'reaction' | 'versus' | 'escalation' | 'steps' | 'final'  | 'card' | 'evidence';
export type Flash = {image?: string; cls: string; frames: number};

export type CardData = {
  name: string;      // 游戏名
  author: string;
  price: string;
  length: string;
  how: string;       // ≤12 字
  weird: string;     // ≤12 字
  no?: string;       // 拆游档案 第 N 号
  shot?: string;     // 档案旁的截图
};

/** 取证截图上的高亮框；口播到 line 才弹出 */
export type EvidenceMark = {
  line: number;
  box: [number, number, number, number];     // [x%, y%, w%, h%]
  label?: string;                            // 框旁角标，≤8 字
  color?: 'red' | 'denim' | 'orange';
};

export type EvidenceData = {
  img: string;                               // 'episodes/<slug>/shots/xxx.png'
  label: string;                             // ≤16 字
  source: string;                            // 'x.com/... · 2026-11-24'
  num?: string;
  mark?: [number, number, number, number];   // 高亮框 [x%, y%, w%, h%]（兼容；等价于跟第 1 句）
  marks?: EvidenceMark[];                    // 多框：按口播句依次出现
  pos?: string;
  /** 截图框宽高比，默认 '2560 / 1800'；方图用 '1 / 1' */
  ratio?: string;
  facts?: string[];                          // 截图上方筹码；第 i 条跟第 i 句口播一起出
};

/** steps 幕单条：短文案 + 角标 + 贴图 */
export type StepItem = {
  text: string;
  tag?: string;       // ≤4 字角标，如「选客」
  sticker?: string;   // public 相对路径
  /** 真正要砸红的那一步（默认不红；别再用「最后一条永远红」） */
  punch?: boolean;
};

export type ClipMark = {at: number; name: string}; // at = 录屏里第几秒换成这一关

export type Clip = {
  waterTrack?: string;
  waterFade?: [number, number]; // 与前后镜头交叠的帧数
  key: string; cls: string; frames: number; rate?: number; range?: [number, number];
  zoom?: number;        // 画面放大倍数（1 = 不放大）
  zoomOrigin?: string;  // 放大中心，默认 '50% 55%'
  marks?: ClipMark[];
  quiet?: [number, number][]; // 录屏时间：结算卡在画面上，不叠关名
  /** 这截录屏对齐哪些口播句（line id）；有则按句窗播，不再整幕匀速连播 */
  forLines?: number[];
  /** resolve 算好的播窗（帧）；有 forLines 且口播短于录屏时会拉长，避免截断 */
  cueFrom?: number;
  cueTo?: number;
};

export type Line = {
  id: number;
  text: string;
  say?: string;
  pauseAfter?: number; // 句间留白（帧）
  tone?: string;
  face?: Face;             // 这句口播时的表情；不写就用幕上的 emo
  act?: import('./kit/acting').Act;
  audio?: string;          // 可选：单句指定配音路径（一般不用，靠 tts 开关自动拼）
  board?: string;          // 这句口播时放大的关键词
  sticker?: string;        // 关键词旁边的贴画
};

export type Scene = {
  listenFrames?: number;
  voiceStart?: number;
  id: string;
  type: SceneType;
  total: number;
  bg?: string;   // 纯字幕背景图（相对 public/，可选）
  bgFrom?: number;
  bgTo?: number;
  fg?: string;   // 纯字幕前景图（相对 public/，可选）
  clips?: Clip[];
  tail?: number;   // 录屏播完后，定格最后一帧的额外帧数
  lines?: Line[];
  titles?: [string, string];
  bigtext?: string;
  /** 大字跟这句口播一起出；不填则录屏播完再砸（旧行为） */
  bigtextLine?: number;
  /** 大字收到这句开始前结束；不填则留到幕尾 */
  bigtextUntilLine?: number;
  bigtexts?: string[];
  closingHeroLine?: number; // 结尾反转跟哪句口播入场
  barkVolume?: number;
  stamp?: string;
  emo?: Emo;
  weirdMeter?: number;
  /** 结尾狗粮评分展示（1–5）；有则 Final 第一段亮出评分条 */
  score?: 1 | 2 | 3 | 4 | 5;
  /** 规则步骤：字符串或 {text,tag,sticker}；有口播时按句依次亮起 */
  steps?: Array<string | StepItem>;
  card?: CardData;
  evidence?: EvidenceData;
  flashes?: Flash[];
  num?: {value: number; decimals?: number; suffix?: string};
  versus?: {
    left: { img: string; label: string };
    right: { img: string; label: string };
    result: string;
    simultaneous?: boolean;
    /** 跟口播依次砸上的短筹码，最多 4 条 */
    facts?: string[];
  };
};

export type CoverSpec = {
  layout?: 'closeup';
  act?: import('./kit/acting').Act;
  titleLines: [string, string];
  promise: string;
  badge: string;
  progress: string;
  puppet: Emo;
  /** 新封面竖排（从 02 起）：前提 / 那个数 / 尾词 / 橙色块 / 档案号 */
  premise?: string;
  hero?: string;
  tail?: string;
  deed?: string;
  archiveNo?: string;
  /** 封面专用底图；不写则用 episode.bg */
  bg?: string;
  /** 底图取景（对不齐只改这里，不改字位） */
  bgLeft?: number;
  bgTop?: number;
  bgWidth?: number;
  bgHeight?: number | string;
  bgObjectPosition?: string;
  bgTranslate?: string;
  /** 底图放大；>1 裁掉四周（藏额头用） */
  bgScale?: number;
};

export type Episode = {
  slug: string;
  episode: string;
  title: string;
  series: string;
  hook: string;                 // 一句话前提：是什么 + 最怪的地方 + 我怎么被坑
  killer: string;               // 可截图传播的那一句
  score: 1 | 2 | 3 | 4 | 5;     // 狗粮评分
  next: string;                 // 下期游戏
  bgm?: string;
  tts?: boolean;
  timings?: Record<string, number>;
  bg?: string;
  cover: CoverSpec;
  publish: {title: string; tags: string[]; desc: string; pinned: string};
  scenes: Scene[];
};

export const totalFrames = (e: Episode) => e.scenes.reduce((a, s) => a + s.total, 0);