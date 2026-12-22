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
  waterTrack: cls !== 'V10' ? `episodes/01-mudpig/audio/${cls}.m4a` : undefined,
  frames: Math.round(sec * F),
});

const V2 = clip('v2', 'V2', 13.07);
const V3 = clip('v3', 'V3', 4.43);
const V4 = clip('v4', 'V4', 8.17);
const V5 = clip('v5', 'V5', 6.2);
const V6 = clip('v6', 'V6', 9.27);
const V7 = clip('v7', 'V7', 11.23);
const V8 = clip('v8', 'V8', 16.57);
const V9 = clip('v9', 'V9', 7.3);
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
    's01-opening-v4-1': 2.0,
    's01-opening-v4-2': 2.17,
    's02-rule-v4-1': 2.5,
    's02-rule-v4-2': 1.5,
    's03-first-side-v4-1': 1.83,
    's03-first-side-v4-2': 2.17,
    's05-other-side-v4-1': 2.33,
    's05-other-side-v4-2': 1.67,
    's06-head-v4-1': 2.5,
    's06-head-v4-2': 2.33,
    's07-back-v4-1': 2.5,
    's07-back-v4-2': 2.83,
    's08-underneath-v4-1': 2.83,
    's08-underneath-v4-2': 2.0,
    's09-hooves-ears-v4-1': 2.67,
    's09-hooves-ears-v4-2': 2.17,
    's09-hooves-ears-v4-3': 2.5,
    's10-clean-result-v5-1': 2.83,
    's10-clean-result-v5-2': 2.17,
    's10-clean-result-v5-3': 2.33,
    's11-finish-v5-1': 2.83,
    's11-finish-v5-2': 2.33,
    's13-review-v5-1': 1.83,
    's14-final-v5-1': 2.50,
    's14-final-v5-2': 3.00,
    's14-final-v5-3': 2.67,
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
    premise: '自己洗澡就跑',
    hero: '洗猪',
    tail: '抢着来！',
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
      id: 's01-opening-v4',
      type: 'opening-hook',
      total: 150,
      emo: 'normal',
      titles: ['给我洗澡？', '给猪洗澡？'],
      lines: [
        {id: 1, text: '想给我洗澡？先追上我吧！', say: '想给我洗澡？先追上我吧！', tone: 'curious, amused', act: 'refuse', pauseAfter: 16},
        {id: 2, text: '给猪冲澡吗？快把水枪给我！', say: '给猪冲澡吗？快把水枪给我！', tone: 'deadpan', act: 'cheer'},
      ],
    },
    {
      id: 's02-rule-v4',
      type: 'steps',
      total: 154,
      clips: [{key: 'hook0', cls: 'V1', frames: 154}],
      emo: 'happy',
      steps: ['💦 水枪冲泥', '🐷 转一圈找死角'],
      lines: [
        {id: 1, text: '今天玩个叫《泥猪清洗》的游戏。', say: '今天玩个叫《泥猪清洗》的游戏。', tone: 'deadpan', face: 'think'},
        {id: 2, text: '转着冲，别漏了啊！', say: '转着冲，别漏了啊！', tone: 'amused'},
      ],
    },
    {
      id: 's03-first-side-v4',
      type: 'reaction',
      total: 180,
      clips: [V2],
      listenFrames: 90,
      emo: 'happy',
      lines: [
        {id: 1, text: '我就随便冲两下试试啊。', say: '我就随便冲两下试试啊。', tone: 'curious', act: 'proud'},
        {id: 2, text: '哎呀，你原来是粉嘟嘟的呀！', say: '哎呀，你原来是粉嘟嘟的呀！', tone: 'amused', board: '🐽 原皮解锁', act: 'gasp'},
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
      id: 's05-other-side-v4',
      type: 'reaction',
      total: 138,
      clips: [V4],
      emo: 'happy',
      lines: [
        {id: 1, text: '好嘞，洗完这边我就能下班啦！', say: '好嘞，洗完这边我就能下班啦！', tone: 'deadpan', act: 'cheer', pauseAfter: 16},
        {id: 2, text: '哎，怎么还有一面呀？', say: '哎，怎么还有一面呀？', tone: 'teasing', act: 'panic'},
      ],
    },
    {
      id: 's06-head-v4',
      type: 'reaction',
      total: 120,
      clips: [V5],
      emo: 'happy',
      lines: [
        {id: 1, text: '乖，眼睛闭好，别让水进去了啊。', say: '乖，眼睛闭好，别让水进去了啊。', tone: 'amused'},
        {id: 2, text: '诶，我怎么跟我妈一个腔调了？', say: '诶，我怎么跟我妈一个腔调了？', tone: 'challenging, amused', act: 'doubt'},
      ],
    },
    {
      id: 's07-back-v4',
      type: 'reaction',
      total: 150,
      clips: [V6],
      emo: 'normal',
      lines: [
        {id: 1, text: '我家水槽里那俩碗，都泡一天了。', say: '我家水槽里那俩碗，都泡一天了。', tone: 'deadpan'},
        {id: 2, text: '这小猪身上有一粒泥，我都看不下去。', say: '这小猪身上有一粒泥，我都看不下去。', tone: 'amused', act: 'rage'},
      ],
    },
    {
      id: 's08-underneath-v4',
      type: 'escalation',
      total: 160,
      clips: [V7],
      bigtext: '死角排查',
      emo: 'think',
      lines: [
        {id: 1, text: '哎，等会儿，肚皮底下好像还有一块。', say: '哎，等会儿，肚皮底下好像还有一块。', tone: 'curious', act: 'inspect'},
        {id: 2, text: '我保证，冲完这块我就走！', say: '我保证，冲完这块我就走！', tone: 'deadpan'},
      ],
    },
    {
      id: 's09-hooves-ears-v4',
      type: 'reaction',
      total: 225,
      clips: [V8],
      emo: 'angry',
      lines: [
        {id: 1, text: '唉，干了六年测试，职业病又犯了。', say: '唉，干了六年测试，职业病又犯了。', tone: 'deadpan'},
        {id: 2, text: '蹄缝检查完了，耳朵后面呢？', say: '蹄缝检查完了，耳朵后面呢？', tone: 'teasing', act: 'inspect', pauseAfter: 18},
        {id: 3, text: '谁非要加这个班啊？哦，我自己。', say: '谁非要加这个班啊？哦，我自己。', tone: 'proud, amused', act: 'tears'},
      ],
    },
    {
      id: 's10-clean-result-v5',
      type: 'versus',
      clips: [V9],
      bg: 'episodes/01-mudpig/shots/after.jpg',
      total: 138,
      emo: 'happy',
      versus: {
        simultaneous: true,
        left: {img: 'episodes/01-mudpig/shots/before.jpg', label: '洗前 · 泥巴限定'},
        right: {img: 'episodes/01-mudpig/shots/after.jpg', label: '洗后 · 粉嫩原皮'},
        result: '冲一下，就见效！',
      },
      lines: [
        {id: 1, text: '我算是明白了，这游戏为啥这么上头。', say: '我算是明白了，这游戏为啥这么上头。', tone: 'proud', pauseAfter: 28},
        {id: 2, text: '水枪扫过哪儿，哪儿就干净。', say: '水枪扫过哪儿，哪儿就干净。', tone: 'amused'},
        {id: 3, text: '还剩多少活儿，一眼就看得见。', say: '还剩多少活儿，一眼就看得见。', tone: 'amused', act: 'proud'},
      ],
    },
    {
      id: 's11-finish-v5',
      type: 'reaction',
      total: 120,
      clips: [{...V10, zoom: 1.42, zoomOrigin: '50% 40%'}],
      emo: 'happy',
      lines: [
        {id: 1, text: '要是上班也能这么快看到成果就好了！', say: '要是上班也能这么快看到成果就好了！', tone: 'amused'},
        {id: 2, text: '诶，刚才我还偷偷洗了个图案。', say: '诶，刚才我还偷偷洗了个图案。', tone: 'deadpan', act: 'wait'},
      ],
    },
    {
      id: 's13-review-v5',
      type: 'evidence',
      bg: 'episodes/01-mudpig/shots/after.jpg',
      voiceStart: 62,
      total: 150,
      emo: 'think',
      evidence: {
        img: 'episodes/01-mudpig/shots/iloveu.jpg',
        label: '等等，放大看看！',
        source: 'keifurukawafunnych.com · 试玩截图',
        num: '03',
        ratio: '1994 / 940',
        marks: [
          {line: 1, box: [27.38, 24.26, 5.82, 30.53], label: 'I', color: 'denim'},
          {line: 1, box: [37.76, 26.38, 20.71, 36.49], label: '♥', color: 'red'},
          {line: 1, box: [61.74, 23.62, 15.0, 41.06], label: 'U', color: 'orange'},
        ],
      },
      lines: [
        {id: 1, text: '完了，还真洗出感情了！', say: '完了，还真洗出感情了！', tone: 'amused', act: 'blush'},
      ],
    },
    {
      id: 's14-final-v5',
      type: 'final',
      bg: 'episodes/01-mudpig/shots/after.jpg',
      total: 180,
      score: 4,
      barkVolume: 0.2,
      bigtexts: ['四根狗粮', '猪都洗完了', '你还在刷？', '下期拆什么？评论区点名🐾'],
      emo: 'happy',
      lines: [
        {id: 1, text: '作为一只狗，我愿意掏四根狗粮！', say: '作为一只狗，我愿意掏四根狗粮！', tone: 'proud, amused'},
        {id: 2, text: '家里的碗还泡着，网上的猪已经洗完了。', say: '家里的碗还泡着，网上的猪已经洗完了。', tone: 'amused', act: 'tears', pauseAfter: 18},
        {id: 3, text: '猪都洗完澡了，你怎么还在刷视频？', say: '猪都洗完澡了，你怎么还在刷视频？', tone: 'teasing', act: 'doubt'},
      ],
    },
  ],
};
