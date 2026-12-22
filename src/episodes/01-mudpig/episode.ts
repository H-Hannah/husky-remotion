import type {Episode} from '../../types';
import {timings} from './timings';

const F = 30;

/**
 * 01-mudpig 素材映射（按用户提供的文件夹截图顺序）
 * v1  1全面展示泥猪
 * v2  2清洗右侧
 * v3  3清洗屁股
 * v4  4清洗左侧
 * v5  5清洗猪头
 * v6  6清洗背部
 * v7  7清洗下方
 * v8  8清洗猪蹄和猪耳朵
 * v9  9清洗完成
 * v10 10完结页面
 *
 * frames 已按 prep.mjs 实测的录屏时长回填。
 */
const clip = (key: string, cls: string, sec: number) => ({
  key,
  cls,
  frames: Math.round(sec * F),
});

const V2 = clip('v2', 'V2', 13.07);
const V3 = clip('v3', 'V3', 4.43);
const V4 = clip('v4', 'V4', 8.17);
const V5 = clip('v5', 'V5', 6.2);
const V6 = clip('v6', 'V6', 9.27);
const V7 = clip('v7', 'V7', 11.23);
const V8 = clip('v8', 'V8', 16.57);
const V10 = clip('v10', 'V10', 6);

export const episode01: Episode = {
  slug: '01-mudpig',
  episode: '03',
  title: '把一只泥猪洗到发光',
  series: '哈士奇拆游',

  hook: '自己洗澡得追三条街，给猪洗澡我抢着来。',
  killer: '说好只冲两下，结果连耳背都验收了。',
  score: 4,
  next: '敬请期待下一只怪游戏',

  bgm: 'common/bgm/trap-bgm.mp3',
  tts: true,
  // 本地重算配音前用草剪句窗，实测时长优先。保留旧幕名对应的音频供其他段落复用。
  timings: {
    's05-other-side-v3-1': 1.2, 's05-other-side-v3-2': 1.8,
    's06-head-v3-1': 1.3, 's06-head-v3-2': 1.9,
    's07-back-v3-1': 1.8, 's07-back-v3-2': 2,
    's09-hooves-ears-v3-1': 2.2, 's09-hooves-ears-v3-2': 1.8, 's09-hooves-ears-v3-3': 2.1,
    's14-final-v3-1': 1.7, 's14-final-v3-2': 1.4, 's14-final-v3-3': 1, 's14-final-v3-4': 1.4,
    ...timings,
  },
  bg: 'episodes/01-mudpig/bg/game.png',

  cover: {
    layout: 'closeup',
    bg: 'episodes/01-mudpig/frames/V5.jpg',
    bgWidth: 3050,
    bgLeft: -780,
    bgTop: -117,
    titleLines: ['自己洗澡就跑', '给猪洗澡抢着来'],
    promise: '哈士奇拆游档案 03',
    badge: '哈士奇拆游 · 日本怪游戏 03',
    progress: '03',
    puppet: 'happy',
    act: 'gasp',
    premise: '怕洗澡的狗',
    hero: '洗猪',
    tail: '上头了！',
    deed: '连耳背都验收了',
    archiveNo: '03',
  },

  publish: {
    title: '最怕洗澡的狗，怎么给猪洗上头了？｜哈士奇拆游03',
    tags: ['#哈士奇拆游', '#泥んこ豚洗い', '#日本小游戏', '#解压游戏', '#洗猪模拟器', '#网页游戏'],
    desc: '今天哈士奇接了个清洁大单：把一只从头到脚裹满泥巴的猪洗干净。\\n看起来拿水枪冲一冲就完事，真上手才发现，侧面、屁股、背部、肚子底下、猪蹄和耳朵边，一个死角都不能漏。\\n游戏《泥んこ豚洗い》：https://keifurukawafunnych.com/games/mud-pig-wash/\\n没有复杂规则，也没有时间压力，主打一个看着泥巴一点点消失的解压感。你觉得最难洗的是哪个位置？评论区告诉哈士奇。',
    pinned: '说好再刷一条就去洗澡，你现在刷到第几条了？下期拆什么，评论区点名！',
  },

  scenes: [
    {
      id: 's01-opening-v2',
      type: 'opening-hook',
      total: 18 * 3 + 45, // 闪切和标题，口播结束后直接进入 V1
      emo: 'normal',
      flashes: [
        {cls: 'F3', frames: 18},
        {cls: 'F1', frames: 18},
        {cls: 'F2', frames: 18},
      ],
      titles: ['最怕洗澡的狗', '给猪洗澡？'],
      lines: [
        {id: 1, text: '作为一只狗，叫我洗澡？先追上我。', say: '作为一只狗，叫我洗澡？先追上我。', tone: 'curious, amused'},
        {id: 2, text: '给猪洗澡？枪给我！', say: '给猪洗澡？枪给我！', tone: 'deadpan', act: 'cheer'},
      ],
    },
    {
      id: 's02-rule-v2',
      type: 'steps',
      total: 154,
      clips: [{key: 'hook0', cls: 'V1', frames: 154}],
      emo: 'think',
      steps: ['💦 水枪冲泥', '🐷 转一圈找死角'],
      lines: [
        {id: 1, text: '《泥猪清洗》，拿水枪把泥冲干净。', say: '《泥猪清洗》，拿水枪把泥冲干净。', tone: 'deadpan'},
        {id: 2, text: '转一圈，别漏了。', say: '转一圈，别漏了。', tone: 'amused'},
      ],
    },
    {
      id: 's03-first-side-v2',
      type: 'reaction',
      total: 180,
      clips: [V2],
      emo: 'normal',
      lines: [
        {id: 1, text: '我就冲两下。', say: '我就冲两下。', tone: 'curious', act: 'proud'},
        {id: 2, text: '诶？你是粉的？', say: '诶？你是粉的？', tone: 'amused', board: '🐽 原皮解锁', act: 'gasp'},
      ],
    },
    {
      id: 's04-backside-v2',
      type: 'reaction',
      total: 95,
      clips: [V3],
      emo: 'think',
      lines: [
        {id: 1, text: '这位客人，您倒也不用这么配合。', say: '这位客人，您倒也不用这么配合。', tone: 'deadpan', board: '🙈 非礼勿视', act: 'doubt'},
      ],
    },
    {
      id: 's05-other-side-v3',
      type: 'reaction',
      total: 138,
      clips: [V4],
      emo: 'normal',
      lines: [
        {id: 1, text: '到点，关电脑！', say: '到点，关电脑！', tone: 'deadpan', act: 'cheer'},
        {id: 2, text: '叮！老板问，在吗？', say: '叮！老板问，在吗？', tone: 'teasing', act: 'panic'},
      ],
    },
    {
      id: 's06-head-v3',
      type: 'reaction',
      total: 120,
      clips: [V5],
      emo: 'happy',
      lines: [
        {id: 1, text: '闭眼！水进眼睛了！', say: '闭眼！水进眼睛了！', tone: 'amused'},
        {id: 2, text: '完了，我怎么跟我妈一个腔？', say: '完了，我怎么跟我妈一个腔？', tone: 'challenging, amused', act: 'doubt'},
      ],
    },
    {
      id: 's07-back-v3',
      type: 'reaction',
      total: 150,
      clips: [V6],
      emo: 'normal',
      lines: [
        {id: 1, text: '水槽里俩碗，泡了一天。', say: '水槽里俩碗，泡了一天。', tone: 'deadpan'},
        {id: 2, text: '这猪多一粒泥我都忍不了。', say: '这猪多一粒泥我都忍不了。', tone: 'amused', act: 'rage'},
      ],
    },
    {
      id: 's08-underneath-v2',
      type: 'escalation',
      total: 160,
      clips: [V7],
      weirdMeter: 3,
      stamp: '死角排查',
      emo: 'think',
      lines: [
        {id: 1, text: '等一下，翻过来。', say: '等一下，翻过来。', tone: 'curious', act: 'inspect'},
        {id: 2, text: '跟我家床底下一样，外头可干净了。', say: '跟我家床底下一样，外头可干净了。', tone: 'deadpan'},
      ],
    },
    {
      id: 's09-hooves-ears-v3',
      type: 'reaction',
      total: 225,
      clips: [V8],
      emo: 'angry',
      lines: [
        {id: 1, text: '干了六年测试，职业病犯了。', say: '干了六年测试，职业病犯了。', tone: 'deadpan'},
        {id: 2, text: '蹄缝，过。耳朵后面……', say: '蹄缝，过。耳朵后面……', tone: 'teasing', act: 'inspect'},
        {id: 3, text: '是谁提的加班？哦，我自己。', say: '是谁提的加班？哦，我自己。', tone: 'proud, amused', act: 'tears'},
      ],
    },
    {
      id: 's10-clean-result-v2',
      type: 'versus',
      total: 138,
      emo: 'happy',
      versus: {
        simultaneous: true,
        left: {img: 'episodes/01-mudpig/shots/before.jpg', label: '洗前 · 泥巴限定'},
        right: {img: 'episodes/01-mudpig/shots/after.jpg', label: '洗后 · 粉嫩原皮'},
        result: '同一头猪！',
      },
      lines: [
        {id: 1, text: '左边是接单照。', say: '左边是接单照。', tone: 'proud'},
        {id: 2, text: '右边是交付照。', say: '右边是交付照。', tone: 'amused'},
        {id: 3, text: '同一头猪，没掉包。', say: '同一头猪，没掉包。', tone: 'amused', act: 'proud'},
      ],
    },
    {
      id: 's11-finish-v2',
      type: 'reaction',
      total: 120,
      clips: [V10],
      emo: 'happy',
      lines: [
        {id: 1, text: '说好只冲两下，结果连耳背都验收了。', say: '说好只冲两下，结果连耳背都验收了。', tone: 'amused'},
        {id: 2, text: '还多洗出一样东西。', say: '还多洗出一样东西。', tone: 'deadpan'},
      ],
    },
    {
      id: 's13-review-v2',
      type: 'evidence',
      total: 150,
      emo: 'think',
      evidence: {
        img: 'episodes/01-mudpig/shots/iloveu.jpg',
        label: '哈士奇的验收单',
        source: 'keifurukawafunnych.com · 试玩截图',
        num: '03',
        ratio: '1994 / 940',
        marks: [
          {line: 2, box: [27.38, 24.26, 5.82, 30.53], label: 'I', color: 'denim'},
          {line: 2, box: [37.76, 26.38, 20.71, 36.49], label: '♥', color: 'red'},
          {line: 2, box: [61.74, 23.62, 15.0, 41.06], label: 'U', color: 'orange'},
        ],
      },
      lines: [
        {id: 1, text: '你看我洗出了啥？', say: '你看我洗出了啥？', tone: 'deadpan'},
        {id: 2, text: '完了，洗出感情了。', say: '完了，洗出感情了。', tone: 'amused', act: 'blush'},
      ],
    },
    {
      id: 's14-final-v3',
      type: 'final',
      total: 180,
      score: 4,
      closingHeroLine: 4,
      bigtexts: ['四根狗粮', '说好马上洗', '再刷一条…', '下期拆什么？评论区点名🐾'],
      stamp: '评论区告诉我',
      emo: 'happy',
      lines: [
        {id: 1, text: '四根狗粮。猪洗完了。', say: '四根狗粮。猪洗完了。', tone: 'proud, amused'},
        {id: 2, text: '我妈问，那你呢？', say: '我妈问，那你呢？', tone: 'amused', act: 'gasp'},
        {id: 3, text: '我？马上洗！', say: '我？马上洗！', tone: 'curious'},
        {id: 4, text: '等我再刷一条。', say: '等我再刷一条。', tone: 'excited', act: 'again'},
      ],
    },
  ],
};
