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
  episode: '04',
  title: '把一只泥猪洗到发光',
  series: '哈士奇拆游',

  hook: '这只猪像刚从泥石流里滚出来，哈士奇拿起水枪洗了半天，最难的居然不是背，是这些死角。',
  killer: '正面看着干净了？别急，屁股底下、猪蹄缝和耳朵边还可能藏着泥。',
  score: 4,
  next: '敬请期待下一只怪游戏',

  bgm: 'common/bgm/trap-bgm.mp3',
  tts: true,
  timings,
  bg: 'episodes/01-mudpig/bg/game.png',

  cover: {
    titleLines: ['把泥猪洗到发光', '死角一个都不放过'],
    promise: '哈士奇拆游档案 01',
    badge: '哈士奇拆游 · 日本怪游戏 04',
    progress: '04',
    puppet: 'think',
    premise: '洗干净',
    hero: '泥猪',
    tail: '全身泥浆',
    deed: '连屁股底下都不放过',
    archiveNo: '03',
  },

  publish: {
    title: '这只猪到底在泥里滚了几圈？｜哈士奇拆游04',
    tags: ['#哈士奇拆游', '#泥んこ豚洗い', '#日本小游戏', '#解压游戏', '#洗猪模拟器', '#网页游戏'],
    desc: '今天哈士奇接了个清洁大单：把一只从头到脚裹满泥巴的猪洗干净。\\n看起来拿水枪冲一冲就完事，真上手才发现，侧面、屁股、背部、肚子底下、猪蹄和耳朵边，一个死角都不能漏。\\n游戏《泥んこ豚洗い》：https://keifurukawafunnych.com/games/mud-pig-wash/\\n没有复杂规则，也没有时间压力，主打一个看着泥巴一点点消失的解压感。你觉得最难洗的是哪个位置？评论区告诉哈士奇。',
    pinned: '你觉得这只猪最难洗的地方是哪儿？屁股底下、猪蹄缝，还是耳朵后面？评论区给哈士奇出题！',
  },

  scenes: [
    {
      id: 's01-opening',
      type: 'opening-hook',
      total: 60,
      emo: 'normal',
      flashes: [
        {cls: 'F3', frames: 18},
        {cls: 'F1', frames: 18},
        {cls: 'F2', frames: 18},
      ],
      clips: [{key: 'hook0', cls: 'V1', frames: 154}],
      titles: ['这真的是', '一只猪？'],
      lines: [
        {id: 1, text: '今天哈士奇接到一个清洁委托。', say: '今天哈士奇接到一个清洁委托。', tone: 'curious, amused'},
        {id: 2, text: '客户不是沙发，不是地毯，是一整只泥猪。', say: '客户不是沙发，不是地毯，是一整只<stress>泥猪</stress>。', tone: 'deadpan'},
        {id: 3, text: '这身泥浆厚得，感觉刚参加完泥地越野。', say: '这身泥浆厚得，感觉刚参加完<stress>泥地越野</stress>。', tone: 'amused'},
      ],
    },
    {
      id: 's02-rule',
      type: 'steps',
      total: 60,
      emo: 'think',
      steps: [
        '拿起水枪，对准泥巴开冲 💦',
        '把猪转过来，侧面也不能漏 🐷',
        '屁股、肚子底下这些死角重点检查 🔍',
        '最后连猪蹄和耳朵都要洗到位 🧼',
      ],
      lines: [
        {id: 1, text: '玩法简单到离谱：拿水枪，把猪身上的泥冲掉。', say: '玩法简单到离谱：拿水枪，把猪身上的泥<stress>冲掉</stress>。', tone: 'deadpan'},
        {id: 2, text: '没有倒计时，也没有分数，洗干净就算赢。', say: '没有倒计时，也没有分数，洗干净就算赢。', tone: 'amused'},
        {id: 3, text: '听起来像摸鱼，实际上是给猪做全身清洁。', say: '听起来像摸鱼，实际上是给猪做<stress>全身清洁</stress>。', tone: 'teasing'},
      ],
    },
    {
      id: 's03-first-side',
      type: 'reaction',
      total: 60,
      clips: [V2],
      bigtext: '先从右边开工',
      emo: 'normal',
      lines: [
        {id: 1, text: '先从右侧开始，水枪一开，泥巴开始掉。', say: '先从右侧开始，水枪一开，泥巴开始掉。', tone: 'curious'},
        {id: 2, text: '棕色外壳一点点消失，粉色本体终于露头。', say: '棕色外壳一点点消失，粉色本体终于<stress>露头</stress>。', tone: 'amused', board: '🐽 粉皮露头！'},
        {id: 3, text: '这不是洗猪，这是给猪做脱泥换肤。', say: '这不是洗猪，这是给猪做<stress>脱泥换肤</stress>。', tone: 'amused', board: '🧼 脱泥换肤'},
      ],
    },
    {
      id: 's04-backside',
      type: 'reaction',
      total: 60,
      clips: [V3],
      bigtext: '重点部位来了',
      emo: 'think',
      lines: [
        {id: 1, text: '接下来轮到屁股。', say: '接下来轮到<slow>屁股</slow>。', tone: 'deadpan'},
        {id: 2, text: '别笑，清洁工作没有高低贵贱。', say: '别笑，清洁工作没有高低贵贱。', tone: 'deadpan, amused', board: '😤 清洁不分贵贱'},
        {id: 3, text: '哈士奇今天主打一个专业，绝不挑活。', say: '哈士奇今天主打一个专业，<stress>绝不挑活</stress>。', tone: 'proud, teasing', board: '💪 绝不挑活'},
      ],
    },
    {
      id: 's05-other-side',
      type: 'reaction',
      total: 60,
      clips: [V4],
      bigtext: '另一边也不能漏',
      emo: 'normal',
      lines: [
        {id: 1, text: '右边洗完还不算数，左边也得交代清楚。', say: '右边洗完还不算数，左边也得交代清楚。', tone: 'deadpan'},
        {id: 2, text: '这种游戏最怕的不是泥多，是你以为洗完了。', say: '这种游戏最怕的不是泥多，是你以为<stress>洗完了</stress>。', tone: 'teasing', board: '👀 你以为洗完了？'},
        {id: 3, text: '镜头一转，新的待清理区域又出现了。', say: '镜头一转，新的待清理区域又出现了。', tone: 'amused', board: '🔄 又一片待清理'},
      ],
    },
    {
      id: 's06-head',
      type: 'reaction',
      total: 60,
      clips: [V5],
      bigtext: '猪头重点护理',
      emo: 'happy',
      lines: [
        {id: 1, text: '现在来洗猪头，脸可是门面。', say: '现在来洗猪头，脸可是<stress>门面</stress>。', tone: 'amused'},
        {id: 2, text: '鼻子、脸颊、脑门，泥巴一块都别想赖账。', say: '鼻子、脸颊、脑门，泥巴一块都别想赖账。', tone: 'challenging, amused', board: '🧼 一块都别想赖'},
        {id: 3, text: '洗出粉粉嫩嫩的样子，颜值这不就回来了吗。', say: '洗出粉粉嫩嫩的样子，颜值这不就回来了吗。', tone: 'proud', board: '✨ 颜值回春'},
      ],
    },
    {
      id: 's07-back',
      type: 'reaction',
      total: 60,
      clips: [V6],
      bigtext: '背部继续冲',
      emo: 'normal',
      lines: [
        {id: 1, text: '背上这片面积可不小，继续慢慢冲。', say: '背上这片面积可不小，继续慢慢冲。', tone: 'deadpan'},
        {id: 2, text: '水枪扫过去，泥壳一片片退场。', say: '水枪扫过去，泥壳一片片退场。', tone: 'amused', board: '💦 泥壳成片退场'},
        {id: 3, text: '看着脏东西消失，确实有点停不下来。', say: '看着脏东西消失，确实有点<stress>停不下来</stress>。', tone: 'amused', board: '😌 越看越解压'},
      ],
    },
    {
      id: 's08-underneath',
      type: 'escalation',
      total: 60,
      tail: 54,
      clips: [V7],
      weirdMeter: 3,
      stamp: '死角排查',
      emo: 'think',
      lines: [
        {id: 1, text: '等等，下面还没检查。', say: '<slow>等等</slow>，下面还没检查。', tone: 'curious', board: '⚠️ 下面还没查'},
        {id: 2, text: '正面看着干净，不代表肚皮底下也干净。', say: '正面看着干净，不代表肚皮底下也干净。', tone: 'deadpan', board: '👀 别被正面骗了'},
        {id: 3, text: '这就像打扫房间，床底下永远有惊喜。', say: '这就像打扫房间，床底下永远有<stress>惊喜</stress>。', tone: 'teasing', board: '🛏️ 床底有惊喜'},
        {id: 4, text: '视角转过去，继续追捕漏网泥点。', say: '视角转过去，继续追捕<stress>漏网泥点</stress>。', tone: 'challenging', board: '🔍 追捕漏网泥点'},
      ],
    },
    {
      id: 's09-hooves-ears',
      type: 'reaction',
      total: 60,
      clips: [V8],
      bigtext: '边边角角也要洗',
      emo: 'angry',
      lines: [
        {id: 1, text: '最后检查猪蹄和猪耳朵。', say: '最后检查猪蹄和猪耳朵。', tone: 'deadpan'},
        {id: 2, text: '猪蹄缝、耳朵边，这些地方最容易藏泥。', say: '猪蹄缝、耳朵边，这些地方最容易<stress>藏泥</stress>。', tone: 'teasing', board: '🦶 蹄缝最爱藏泥'},
        {id: 3, text: '今天不把泥巴清零，哈士奇不下班。', say: '今天不把泥巴清零，哈士奇<stress>不下班</stress>。', tone: 'proud, amused', board: '🧼 不清零不下班'},
      ],
    },
    {
      id: 's10-clean-result',
      type: 'versus',
      total: 90,
      tail: 60,
      emo: 'happy',
      versus: {
        left: {img: 'episodes/01-mudpig/shots/before.jpg', label: '洗前 · 泥巴限定'},
        right: {img: 'episodes/01-mudpig/shots/after.jpg', label: '洗后 · 粉嫩原皮'},
        result: '洗前 vs 洗后',
      },
      lines: [
        {id: 1, text: '好了，终于把这只泥猪洗干净了。', say: '好了，终于把这只泥猪洗干净了。', tone: 'proud'},
        {id: 2, text: '从泥浆限定皮肤，变回粉嫩原皮。', say: '从泥浆限定皮肤，变回<stress>粉嫩原皮</stress>。', tone: 'amused'},
        {id: 3, text: '前后放一起看，这反差还真挺明显。', say: '前后放一起看，这反差还真挺明显。', tone: 'amused'},
      ],
    },
    {
      id: 's11-finish',
      type: 'reaction',
      total: 60,
      clips: [V10],
      bigtext: '清洁任务完成',
      emo: 'happy',
      lines: [
        {id: 1, text: '最后猪猪还给了个完成反馈。', say: '最后猪猪还给了个完成反馈。', tone: 'amused'},
        {id: 2, text: '这单没有计时压力，也没有失败惩罚。', say: '这单没有计时压力，也没有失败惩罚。', tone: 'deadpan', board: '⏱️ 没计时没惩罚'},
        {id: 3, text: '就是看着一身泥慢慢消失，莫名很治愈。', say: '就是看着一身泥慢慢消失，莫名<stress>很治愈</stress>。', tone: 'amused', board: '🫠 莫名很治愈'},
      ],
    },
    {
      id: 's12-game-info',
      type: 'reaction',
      total: 60,
      clips: [],
      bigtext: '游戏资料卡',
      emo: 'normal',
      lines: [
        {id: 1, text: '这款游戏叫《泥んこ豚洗い》，直译就是泥猪清洗。', say: '这款游戏叫《泥んこ豚洗い》，直译就是<stress>泥猪清洗</stress>。', tone: 'deadpan', board: '泥猪清洗'},
        {id: 2, text: '作者是日本开发者ふるかわけい。', say: '作者是日本开发者<stress>ふるかわけい</stress>。', tone: 'deadpan', board: 'ふるかわけい'},
        {id: 3, text: '不用下载，不用注册，打开网页就能玩。', say: '不用下载，不用注册，打开网页就能玩。', tone: 'amused', board: '打开网页就能玩'},
      ],
    },
    {
      id: 's13-review',
      type: 'evidence',
      total: 60,
      emo: 'think',
      evidence: {
        img: 'episodes/01-mudpig/shots/iloveu.jpg',
        label: '哈士奇的体验总结',
        source: 'keifurukawafunnych.com · 洗出的隐藏图案',
        num: '04',
        ratio: '1994 / 940',
        facts: ['没任务 · 没分数', '洗出 I LOVE U', '不刺激但停不下来'],
        marks: [
          {line: 2, box: [27.38, 24.26, 5.82, 30.53], label: 'I', color: 'denim'},
          {line: 2, box: [37.76, 26.38, 20.71, 36.49], label: '♥', color: 'red'},
          {line: 2, box: [61.74, 23.62, 15.0, 41.06], label: 'U', color: 'orange'},
        ],
      },
      lines: [
        {id: 1, text: '没任务没分数，全靠手搓。', say: '没任务没分数，全靠手搓。', tone: 'deadpan'},
        {id: 2, text: '洗着洗着，竟洗出个 I LOVE U。', say: '洗着洗着，竟洗出个 <stress>I LOVE U</stress>。', tone: 'amused'},
        {id: 3, text: '不刺激，但真的停不下来。', say: '不刺激，但真的<stress>停不下来</stress>。', tone: 'amused'},
      ],
    },
    {
      id: 's14-final',
      type: 'final',
      total: 60,
      tail: 60,
      score: 4,
      bigtexts: ['泥猪成功焕新', '这期狗粮我先干为敬', '下期拆什么怪游戏？', '评论区留下你的爪印🐾'],
      stamp: '评论区告诉我',
      emo: 'happy',
      lines: [
        {id: 1, text: '本期清洁任务，圆满收工。', say: '本期清洁任务，圆满收工。', tone: 'proud, amused'},
        {id: 2, text: '这游戏不刺激，但是真的挺解压。', say: '这游戏不刺激，但是真的挺解压。', tone: 'amused'},
        {id: 3, text: '你觉得猪身上哪个位置最难洗？', say: '你觉得猪身上哪个位置最难洗？', tone: 'curious'},
        {id: 4, text: '想看哈士奇拆什么，评论区点名！', say: '想看哈士奇拆什么，评论区点名！', tone: 'excited, proud'},
      ],
    },
  ],
};
