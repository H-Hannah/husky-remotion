import type {Episode} from '../../types';
import {timings} from './timings';

const F = 30;
const clip = (key: string, cls: string, sec: number) => ({ key, cls, frames: Math.round(sec * F) });

const V2marks = [
  {at: 0, name: '第一双 便利店筷子'},
  {at: 8, name: '第二双 斜纹筷子'},
  {at: 15.5, name: '第三双 受潮的筷子'},
  {at: 24.8, name: '第四双 满是木节的筷子'},
];
const V4marks = [
  {at: 0, name: '第四双 满是木节的筷子'},
  {at: 8.6, name: '第五双 毛刺MAX'},
  {at: 15.8, name: '第六双 超便宜百双装筷子'},
];

const V2 = {...clip('v2', 'V2', 31), marks: V2marks, quiet: [[29.4, 40]] as [number, number][]};
const V3 = clip('v3', 'V3', 9);
const V4pair4 = {...clip('v4a', 'V4', 8.3), range: [0, 8.3] as [number, number], marks: [{at: 0, name: '第四双 满是木节的筷子'}]};
const V4 = {...clip('v4b', 'V4', 16.3), range: [8.3, 24.6] as [number, number], marks: V4marks.filter((m) => m.at >= 8.3), quiet: [[22.9, 40]] as [number, number][]};

export const episode02: Episode = {
  slug: '02-wariwari',
  episode: '02',
  title: '掰筷子',
  series: '哈士奇拆游',

  hook: '同力硬拉，七双连过 0.05%',
  killer: '0.05% 不是门槛，是脾气。',
  score: 4,
  next: '帮同事祛黑头',

  bgm: 'common/bgm/main-01.mp3',
  tts: true,
  timings,
  bg: 'episodes/02-wariwari/bg/game.png',

  cover: {
    titleLines: ['成功率只有 0.05%', '掰完 7 双筷子'],
    promise: '哈士奇拆游档案 01',
    badge: '哈士奇拆游 · 日本怪游戏 02/??',
    progress: '02/??',
    puppet: 'think',
    premise: '成功率只有',
    hero: '0.05%',
    tail: '的游戏',
    deed: '掰完 7 双筷子',
    archiveNo: '01',
  },
  publish: {
    title: '七双连过0.05%｜哈士奇拆游02',
    tags: ['#怪游戏', '#日本小游戏', '#解压', '#抽象', '#试玩', '#哈士奇拆游'],
    desc: '日本网页小游戏《わりわり割り箸》：把一次性筷子掰成 50:50，七双连过才算制覇。\n同力硬拉，七双连过 0.05%；会看缝调力的，能到 98%。\n第 6 双「百元店大包装」中间没有槽，同力硬拉 4.2%。\n链接：caen.games/zh-hans/wariwari-waribashi\n下期拆《帮同事祛黑头》——你想让哈士奇拆哪个？评论区点名。',
    pinned: '下期拆：帮同事祛黑头。你被哪个怪游戏卡过？评论区点名，哈士奇去吃。',
  },
  scenes: [
    {
      id: 's01-opening', type: 'opening-hook', total: 60, emo: 'normal',
      flashes: [
        {cls: 'F3', frames: 24},
        {cls: 'F1', frames: 24},
        {cls: 'F2', frames: 24},
      ],
      clips: [{key: 'hook0', cls: 'V2', frames: 255}],
      titles: ['成功率只有', '的游戏'],
      num: {value: 0.05, decimals: 2, suffix: '%'},
      lines: [
        {id: 1, text: '小日子过得不错的日本人，做了个怪游戏。', say: '小日子过得不错的<slow>日本人</slow>，做了个怪游戏。', tone: 'curious, amused'},
        {id: 2, text: '就干一件事：掰一次性筷子。', say: '就干一件事：<stress>掰一次性筷子</stress>。', tone: 'deadpan'},
        {id: 3, text: '您猜怎么着？我掰一晚上没过去。', say: '您猜怎么着？我<stress>掰一晚上</stress>没过去。', tone: 'amused, proud'},
      ],
    },
    {
      id: 's02-rule', type: 'steps', total: 60, emo: 'think',
      steps: [
        '按住鼠标，筷子两边往外拉 😉',
        '哪边劲儿大，缝隙往哪边跑 🤔',
        '缝一跑出边，啪，从头再来 😡',
        '拉满超过七秒，手就开始抖了 😭',
      ],
      lines: [
        {id: 1, text: '规则一句话：掰开了能使。', say: '规则一句话：掰开了<stress>能使</stress>。', tone: 'challenging, deadpan'},
        {id: 2, text: '哪边劲儿大，就往哪边跑。', say: '哪边劲儿大，就往<stress>哪边</stress>跑。', tone: 'deadpan'},
        {id: 3, text: '中间有道槽，专把它往回拽。', say: '中间有道<stress>槽</stress>，专把它往回拽。', tone: 'deadpan'},
        {id: 4, text: '只要一出边，啪，从头再来。', say: '只要一出边，<stress>啪</stress>，从头再来。', tone: 'mock-shocked, deadpan'},
      ],
    },
    {
      id: 's03-run1', type: 'reaction', total: 60,
      clips: [V2], bigtext: '第一到第四双', emo: 'normal',
      lines: [
        {id: 1, text: '第一双，便利店筷子，槽最深。', say: '<slow>第一双</slow>，便利店筷子，槽最深。', tone: 'curious, amused'},
        {id: 2, text: '它最听话，一掰就开。', say: '它最听话，<stress>一掰就开</stress>。', tone: 'proud'},
        {id: 3, text: '49.8 比 50.2，就这么过了。', say: '<stress>49.8</stress> 比 50.2，就这么过了。', tone: 'excited'},
        {id: 4, text: '第二双，木纹走到一半会拐弯。', say: '第二双，木纹走到一半<stress>会拐弯</stress>。', tone: 'curious'},
        {id: 5, text: '您这手也得跟着拐。', say: '您这手也得<slow>跟着拐</slow>。', tone: 'deadpan'},
        {id: 6, text: '不拐？它指定断给您看。', say: '不拐？它指定<stress>断给您看</stress>。', tone: 'teasing, deadpan'},
        {id: 7, text: '第二双，也是简简单单。', say: '第二双，也是<stress>简简单单</stress>。', tone: 'mock-shocked, deadpan'},
        {id: 8, text: '第三双，筷子受潮了，一裂一大条。', say: '第三双，筷子受潮了，<stress>一裂一大条</stress>。', tone: 'curious, annoyed'},
        {id: 9, text: '跟您家放三年的饼干一个脾气。', say: '跟您家放三年的<slow>饼干</slow>一个脾气。', tone: 'teasing, amused'},
        {id: 10, text: '它裂它的，我掰我的。', say: '它裂它的，我<stress>掰我的</stress>。', tone: 'deadpan'},
        {id: 11, text: '第四双，筷子身上三个节。', say: '第四双，筷子身上<stress>三个节</stress>。', tone: 'curious'},
        {id: 12, text: '这缝一到节，准拐弯。', say: '这缝一到节，<stress>准拐弯</stress>。', tone: 'deadpan'},
        {id: 13, text: '跟过路口似的，还得打转向灯。', say: '跟过路口似的，还得<slow>打转向灯</slow>。', tone: 'teasing, amused'},
        {id: 14, text: '我是拐慢了吗，这咋断了。', say: '我是拐慢了吗，这咋<stress>断了</stress>。', tone: 'mock-shocked, deadpan'},
      ],
    },
    {
      id: 's03b-ad', type: 'reaction', total: 60,
      clips: [V3], emo: 'angry',
      lines: [
        {id: 1, text: '得，还能复活。', say: '得，还能<stress>复活</stress>。', tone: 'teasing, amused'},
        {id: 2, text: '看个广告，从第四双开始。', say: '看个<slow>广告</slow>，从第四双开始。', tone: 'deadpan'},
      ],
    },
    {
      id: 's03c-pair4', type: 'reaction', total: 270, emo: 'normal',
      clips: [V4pair4],
      lines: [
        {id: 1, text: '第四双，接着掰。', say: '<slow>第四双</slow>，接着掰。', tone: 'deadpan'},
        {id: 2, text: '节还在，手得跟着拐。', say: '节还在，手得<stress>跟着拐</stress>。', tone: 'annoyed'},
        {id: 3, text: '缝一到节，又要拐。', say: '缝一到节，<stress>又要拐</stress>。', tone: 'deadpan'},
        {id: 4, text: '46.2 比 53.8，第四双过了。', say: '<stress>46.2</stress> 比 53.8，第四双过了。', tone: 'proud, excited'},
      ],
    },
    {
      id: 's04-run2', type: 'escalation', total: 60,
      clips: [V4],
      weirdMeter: 5, stamp: '这游戏是给正常人玩的吗', emo: 'normal',
      lines: [
        {id: 1, text: '第五双，起毛刺儿的筷子。', say: '第五双，<slow>起毛刺儿</slow>的筷子。', tone: 'curious, annoyed'},
        {id: 2, text: '缝在里头左右乱晃。', say: '缝在里头<stress>左右乱晃</stress>。', tone: 'deadpan'},
        {id: 3, text: '它晃它的，我抖我的。', say: '它晃它的，我<stress>抖我的</stress>。', tone: 'teasing, amused'},
        {id: 4, text: '谁也别嫌谁。', say: '谁也别<slow>嫌谁</slow>。', tone: 'smug, amused'},
        {id: 5, text: '第五双，也过了。', say: '第五双，也<stress>过了</stress>。', tone: 'proud, excited'},
        {id: 6, text: '第六双，十元店大包装筷子。', say: '第六双，<slow>十元店大包装</slow>筷子。', tone: 'curious, annoyed'},
        {id: 7, text: '中间没槽，这咋拽它回来。', say: '中间<stress>没槽</stress>，这咋拽它回来。', tone: 'deadpan'},
        {id: 8, text: '听说成功率只有 4.2%。', say: '听说成功率只有 <stress>4.2%</stress>。', tone: 'challenging, deadpan'},
        {id: 9, text: '我掰了三回，三回都断。', say: '我掰了<slow>三回</slow>，三回都断。', tone: 'annoyed, deadpan'},
        {id: 10, text: '得，前几轮全交代在这儿了。', say: '得，<stress>前几轮</stress>全交代在这儿了。', tone: 'annoyed, proud'},
      ],
    },
    {
      id: 's10-thought', type: 'reaction', total: 60, clips: [],
      bigtext: '哈士奇开始蛐蛐蝈蝈', emo: 'think',
      lines: [
        {id: 1, text: '掰之前，我以为在测手劲呢。', say: '掰之前，我以为在测<slow>手劲</slow>呢。', tone: 'deadpan', board: '测手劲', sticker: 'episodes/02-wariwari/stickers/grip.png'},
        {id: 2, text: '掰完发现，它在磨我心态。', say: '掰完发现，它在磨我<stress>心态</stress>。', tone: 'deadpan', board: '磨心态', sticker: 'episodes/02-wariwari/stickers/grind.png'},
        {id: 3, text: '有人 34.9 秒，七双全过。', say: '有人 <stress>34.9 秒</stress>，七双全过。', tone: 'amused, deadpan', board: '34.9秒', sticker: 'episodes/02-wariwari/stickers/watch.png'},
        {id: 4, text: '我到现在，还搁在第六双。', say: '我到现在，还搁在<stress>第六双</stress>。', tone: 'annoyed, proud', board: '卡在第六双', sticker: 'episodes/02-wariwari/stickers/stuck.png'},
        {id: 5, text: '0.05% 巨大的门槛，脾气都上来了。', say: '<stress>0.05%</stress> 巨大的门槛，<slow>脾气</slow>都上来了。', tone: 'smug, amused', board: '0.05%', sticker: 'episodes/02-wariwari/stickers/gate.png'},
        {id: 6, text: '第七双是抽屉里放了十年的老筷子，丫够硬的。', say: '第七双是抽屉里放了十年的老筷子，<stress>丫够硬的</stress>。', tone: 'deadpan', board: '十年老筷子', sticker: 'episodes/02-wariwari/stickers/old.png'},
        {id: 7, text: '作为一只狗，我本来都不用筷子。', say: '作为一只狗，我本来<stress>都不用筷子</stress>。', tone: 'amused, proud', board: '狗不用筷', sticker: 'episodes/02-wariwari/stickers/bowl.png'},
        {id: 8, text: '现在好了，狗也上头了。', say: '现在好了，<stress>狗也上头了</stress>。', tone: 'amused, deadpan', board: '狗也上头', sticker: 'episodes/02-wariwari/stickers/daze.png'},
        {id: 9, text: '明天点个罐头外卖奖励自己。', say: '明天点个罐头外卖<stress>奖励自己</stress>。', tone: 'amused, deadpan', board: '罐头外卖', sticker: 'episodes/02-wariwari/stickers/can.png'},
      ],
    },
    {
      id: 's09-link', type: 'evidence', total: 60, emo: 'normal',
      evidence: {
        img: 'episodes/02-wariwari/shots/game-page.png',
        label: '免注册 · 免登录 · 免费玩',
        source: 'https://caen.games/zh-hans/wariwari-waribashi',
        num: '01',
        mark: [4, 8, 34, 26],
      },
      lines: [
        {id: 1, text: '想试试的，搜 caen.games。', say: '想试试的，搜 <stress>caen.games</stress>。', tone: 'excited'},
        {id: 3, text: '免注册、免登录，手机电脑都能玩。', say: '免注册、免登录，手机电脑<stress>都能玩</stress>。', tone: 'deadpan'},
        {id: 4, text: '不过我劝您——别轻易开始，开始了手别抖。', say: '不过我劝您——别轻易开始，开始了<slow>手别抖</slow>。', tone: 'teasing, deadpan'},
      ],
    },
    {
      id: 's10b-evidence', type: 'evidence', total: 60, emo: 'normal',
      evidence: {
        img: 'episodes/02-wariwari/shots/rate-table.png',
        label: '同一个力度 0.05% · 会调力度 98%',
        source: 'flamelitt.com · 400 次/双',
        num: '02',
        facts: ['同力 0.05%', '会调 98%', '便宜双 4%'],
      },
      lines: [
        {id: 1, text: '不是我瞎说，有人拿程序跑了 400 次。', say: '不是我瞎说，有人拿程序跑了 <stress>400 次</stress>。', tone: 'deadpan'},
        {id: 2, text: '会看缝然后调力度的，能到 98% 成功率。', say: '会看缝然后调力度的，能到 <stress>98%</stress> 成功率。', tone: 'proud, amused'},
      ],
    },
    {
      id: 's11-card', type: 'card', total: 60, emo: 'normal',
      card: {
        name: 'わりわり割り箸',
        author: '大森翔吾',
        price: '免注册 · 免登录 · 免费玩',
        length: '一局 2–5 分钟',
        how: '左右拉，掰成 50:50',
        weird: '崩一次，就从头重来',
        no: '03',
        shot: 'episodes/02-wariwari/shots/plays.png',
      },
      lines: [
        {id: 1, text: '它叫《わりわり割り箸》。', say: '它叫<slow>《わりわり割り箸》</slow>。', tone: 'curious, amused'},
        {id: 2, text: '作者，大森翔吾，东京一独行侠。', say: '作者，<stress>大森翔吾</stress>，东京一独行侠。', tone: 'deadpan'},
        {id: 3, text: '12月6号发布，第二天已玩过258万次。', say: '12月6号发布，第二天已玩过<stress>258万</stress>次。', tone: 'curious'},
        {id: 4, text: '到现在，快 600 万人玩过这个游戏。', say: '到现在，快 <stress>600 万</stress>人玩过这个游戏。', tone: 'curious'},
        {id: 5, text: '人类世界还是太疯狂了。', say: '人类世界还是太<stress>疯狂了</stress>。', tone: 'curious'},
      ],
    },
    {
      id: 's12-author', type: 'evidence', total: 60, emo: 'think',
      evidence: {
        img: 'episodes/02-wariwari/shots/game-page.png',
        label: '同站还有这些怪游戏',
        source: 'caen.games',
        num: '04',
        mark: [68, 8, 30, 84],
        facts: ['从今天起你就是', '化身调酒师', '最强汉堡'],
      },
      lines: [
        {id: 1, text: '网站叫 CAEN Games。', say: '网站叫 <stress>CAEN Games</stress>。', tone: 'curious'},
        {id: 2, text: '独行侠一个人做起来的。', say: '独行侠<stress>一个人</stress>做起来的。', tone: 'teasing'},
        {id: 3, text: '整站加起来，他开发的游戏被玩过5299万次。', say: '整站加起来，他开发的游戏被玩过<stress>5299万</stress>次。', tone: 'curious'},
        {id: 4, text: '比如《今日からお前は》，写名就改名。', say: '比如《今日からお前は》，<stress>写名就改名</stress>。', tone: 'amused'},
        {id: 5, text: '还有那个拔白头发的，也是他。', say: '还有那个<slow>拔白头发的</slow>，也是他。', tone: 'amused, curious'},
        {id: 6, text: '又是被小日子创意攻击的一天。', say: '又是被小日子创意<stress>攻击</stress>的一天。', tone: 'amused, curious'},
      ],
    },
    {
      id: 's13-final', type: 'final', total: 60,
      bigtexts: ['哈士奇又掰废了', '下期要拆的游戏', '帮同事祛黑头', '来评论区留下你的爪印🐾'],
      stamp: '评论区告诉我', emo: 'happy',
      lines: [
        {id: 1, text: '本期游戏，就掰扯到这。', say: '本期游戏，就<stress>掰扯到这</stress>。', tone: 'proud, amused'},
        {id: 2, text: '您要是一把过了，回来吱一声。', say: '您要是一把过了，回来<stress>吱一声</stress>。', tone: 'excited'},
        {id: 3, text: '下期拆的游戏，帮同事祛黑头。', say: '下期拆的游戏，<stress>帮同事祛黑头</stress>。', tone: 'excited, curious'},
        {id: 4, text: '您被哪个奇怪游戏打倒过？来评论区点名吧。', say: '您被哪个奇怪游戏打倒过？来<stress>评论区点名</stress>吧。', tone: 'excited, proud'},
      ],
    },
  ],
};