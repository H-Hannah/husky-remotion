import type {Episode} from '../../types';
import {timings} from './timings';

const F = 30;
const clip = (key: string, cls: string, sec: number) => ({ key, cls, frames: Math.round(sec * F) });

const V1 = {...clip('v1', 'V1', 13.1), forLines: [1, 2]};
const V2 = {...clip('v2', 'V2', 11.8), forLines: [3, 4, 5]};
const V3 = {...clip('v3', 'V3', 12.07), forLines: [1, 2, 3, 4]};
const V4 = {...clip('v4', 'V4', 19.47), forLines: [1, 2, 3], marks: [
  {at: 0, name: '吸引器 · 强力极粗'},
  {at: 8, name: '罐子开始堆'},
]};
const V5 = {...clip('v5', 'V5', 11.9), forLines: [4, 5, 6], marks: [
  {at: 0, name: '还在吸'},
]};
const V6 = {...clip('v6', 'V6', 9.37), forLines: [1, 2, 3, 4]};
const V7 = {...clip('v7', 'V7', 7.4), forLines: [1, 2]};
const V8 = {...clip('v8', 'V8', 10.53), forLines: [3, 4]};
const V9 = {...clip('v9', 'V9', 6.1), forLines: [1, 2]};
const V10 = {...clip('v10', 'V10', 2.47), forLines: [3, 4]};
const V11 = {...clip('v11', 'V11', 6.03), forLines: [1]};       // 选白头
const V12 = {...clip('v12', 'V12', 6.57), forLines: [2]};       // 选杂毛
const V13 = {...clip('v13', 'V13', 7.83), forLines: [3]};       // 选粉瘤
const V14 = {...clip('v14', 'V14', 7.6), forLines: [4, 5]};    // 开始游戏
const V15 = {...clip('v15', 'V15', 9.3), forLines: [1, 2]}; // 镊子
const V16 = {...clip('v16', 'V16', 8.8), forLines: [3, 4]}; // 湿纸巾
const V17 = {...clip('v17', 'V17', 10.37), forLines: [5, 6]}; // 刮板
const V18 = {...clip('v18', 'V18', 12.07), forLines: [1]};      // 擦脏东西
const V19 = {...clip('v19', 'V19', 5.27), forLines: [2]};    // 擦掉
const V20 = {...clip('v20', 'V20', 6.23), forLines: [3]};    // 药膏纱布
const V21 = {...clip('v21', 'V21', 10.5), forLines: [4, 5]};    // 第一次保养
const V22 = {...clip('v22', 'V22', 16.73), forLines: [1, 2, 3, 4]}; // 吸到剩 0
const V23 = {...clip('v23', 'V23', 6.43), forLines: [2]};       // 贴布粘胡子
const V24 = {...clip('v24', 'V24', 8.83), forLines: [1]};       // 拔鼻毛再来
const V25 = {...clip('v25', 'V25', 8.77), forLines: [3]};       // 拔胡子
const V26 = {...clip('v26', 'V26', 10.23), forLines: [4, 5]};    // 拔眉毛杂毛
const V27 = {...clip('v27', 'V27', 8.07), forLines: [1, 2]};    // 缝伤口
const V28 = {...clip('v28', 'V28', 7.77), forLines: [3, 4, 5]}; // 敷面膜

export const episode03: Episode = {
  slug: '03-hanakakusen',
  episode: '03',
  title: '抠完2895根黑头，鼻毛还没拔｜哈士奇拆游03',
  series: '哈士奇拆游',

  hook: '给领导清黑头，清出2895根，忙活近一小时，最后发现鼻毛还没拔',
  killer: '最长一根45毫米，清完黑头还要拔鼻毛。密恐者慎入。',
  score: 5,
  next: '水枪洗泥猪',

  bgm: 'common/bgm/trap-bgm.mp3',
  tts: true,
  timings,
  bg: 'episodes/03-hanakakusen/bg/game.png',

  cover: {
    titleLines: ['清出2895根黑头', '忙活近一小时'],
    promise: '哈士奇拆游档案 02',
    badge: '哈士奇拆游 · 日本怪游戏 03',
    progress: '03',
    puppet: 'think',
    premise: '清出来',
    hero: '2895',
    tail: '根黑头',
    deed: '鼻毛还没拔完',
    archiveNo: '02',
    // 换用术后干净的「完成」画面：裁掉界面和黑头特写，只留清完的脸和纱布
    bg: 'episodes/03-hanakakusen/bg/cover-clean.png',
    bgLeft: 0,
    bgTop: 0,
    bgWidth: 1920,
    bgHeight: 1080,
    bgObjectPosition: '50% 50%',
    bgTranslate: '0px 0px',
    bgScale: 1,
  },
  publish: {
    title: '抠完2895根黑头，鼻毛还没拔｜哈士奇拆游03',
    tags: ['#怪游戏', '#日本小游戏', '#解压', '#抽象', '#试玩', '#哈士奇拆游'],
    desc: '日本网页怪游戏《鼻の黑头除去》：本来只是帮领导清个黑头，结果粉刺棒、镊子、刮板、吸引器轮番上阵，后面居然还要拔鼻毛、拔胡子、缝伤口。\n这局一共清出 2895 根，最长一根 45 毫米，哈士奇足足忙了 56 分 13 秒。\n游戏地址：oichikonnyaku.com/hanakakusen\n下期拆《水枪洗泥猪》。还想看哈士奇拆什么离谱游戏？评论区点名！',
    pinned: '下期拆《水枪洗泥猪》！还有什么离谱游戏想看哈士奇受罪？评论区点名。',
  },
  scenes: [
    {
      id: 's01-opening', type: 'opening-hook', total: 60, emo: 'normal',
      flashes: [
        {cls: 'F3', frames: 24},
        {cls: 'F1', frames: 24},
        {cls: 'F2', frames: 24},
      ],
      clips: [{key: 'hook0', cls: 'V4', frames: 255}],
      titles: ['清出了', '根黑头'],
      num: {value: 2895, decimals: 0, suffix: ''},
      lines: [
        {id: 1, text: '今天哈士奇接了个精细活，给领导清理鼻子。', say: '今天哈士奇接了个精细活，给领导清理鼻子。', tone: 'curious, amused'},
        {id: 2, text: '本来以为就是挤挤黑头，谁知道还得拔鼻毛。', say: '本来以为就是挤挤黑头，谁知道还得<stress>拔鼻毛</stress>。', tone: 'deadpan'},
        {id: 3, text: '最后一看计时器，我整整干了56分钟。', say: '最后一看计时器，我整整干了<slow>56分钟</slow>。', tone: 'amused, proud'},
      ],
    },
    {
      id: 's02-rule', type: 'steps', total: 60, emo: 'think',
      bigtext: '就这？',
      steps: [
        {text: '目标就一个：把黑头清干净', tag: '目标', sticker: 'episodes/03-hanakakusen/stickers/zero.png'},
        {text: '客人、难度、加戏，全自己勾', tag: '自选', sticker: 'episodes/03-hanakakusen/stickers/result.png'},
        {text: '勾多了别后悔，没有中场下班', tag: '加戏', sticker: 'episodes/03-hanakakusen/stickers/cyst.png', punch: true},
        {text: '棒镊刮吸轮着上，后面挨个见', tag: '工具', sticker: 'episodes/03-hanakakusen/stickers/pusher.png'},
      ],
      lines: [
        {id: 1, text: '规则很简单：黑头清干净，就算过关。', say: '规则很简单：黑头<stress>清干净</stress>，就算过关。', tone: 'challenging, deadpan'},
        {id: 2, text: '客人、粉刺量、加戏选项，全是自己点。', say: '客人、粉刺量、加戏选项，全是自己<stress>点</stress>。', tone: 'deadpan'},
        {id: 3, text: '点多了别后悔，这局没有中场下班。', say: '点多了别后悔，这局没有<stress>中场下班</stress>。', tone: 'teasing, amused'},
        {id: 4, text: '工具箱里有棒镊刮吸，后面挨个见。', say: '工具箱里有棒镊刮吸，后面<stress>挨个见</stress>。', tone: 'smug, amused'},
      ],
    },
    {
      id: 's03-setup', type: 'reaction', total: 60,
      clips: [V1, V2],
      bigtext: '粉刺量拉满', bigtextLine: 3, emo: 'normal',
      lines: [
        {id: 1, text: '客人列表挺多，今天照旧拿领导开刀。', say: '客人列表挺多，今天照旧拿领导<stress>开刀</stress>。', tone: 'curious, amused'},
        {id: 2, text: '脸选好了，下一步动粉刺量。', say: '脸选好了，下一步动<stress>粉刺量</stress>。', tone: 'deadpan'},
        {id: 3, text: '黑头数量直接拉到最大，主打一个不留余地。', say: '黑头数量直接拉到<stress>最大</stress>，主打一个不留余地。', tone: 'challenging'},
        {id: 4, text: '加戏开关先留着，下一秒挨个摁。', say: '加戏开关先留着，下一秒<stress>挨个摁</stress>。', tone: 'teasing, amused'},
        {id: 5, text: '设置拉满，这鼻子就别想轻松过关。', say: '设置拉满，这鼻子就别想<stress>轻松过关</stress>。', tone: 'smug, amused'},
      ],
    },
    {
      id: 's03b-options', type: 'reaction', total: 60,
      clips: [V11, V12, V13, V14],
      bigtext: '选项全勾上', bigtextLine: 3, bigtextUntilLine: 4, emo: 'happy',
      lines: [
        {id: 1, text: '白头粉刺？开。不留活口。', say: '白头粉刺？开。不留<stress>活口</stress>。', tone: 'challenging, amused'},
        {id: 2, text: '杂毛？开。鼻毛胡子眉毛全包。', say: '杂毛？开。鼻毛胡子眉毛<stress>全包</stress>。', tone: 'teasing, smug'},
        {id: 3, text: '粉瘤？开。脸上再挂个定时炸弹。', say: '粉瘤？开。脸上再挂个<stress>定时炸弹</stress>。', tone: 'mock-shocked, deadpan'},
        {id: 4, text: '点开始，热毛巾先捂脸上。', say: '点开始，热毛巾先捂<stress>脸上</stress>。', tone: 'curious'},
        {id: 5, text: '跟进桑拿房似的，领导脸上先蒸一轮。', say: '跟进桑拿房似的，领导脸上先<slow>蒸一轮</slow>。', tone: 'amused, deadpan'},
      ],
    },
    {
      id: 's04-pusher', type: 'reaction', total: 60,
      clips: [V3],
      bigtext: '第一件工具', bigtextLine: 1, bigtextUntilLine: 2, emo: 'normal',
      lines: [
        {id: 1, text: '先上粉刺棒，瞄准毛孔，一个一个往外推。', say: '先上粉刺棒，瞄准毛孔，一个一个往外<stress>推</stress>。', tone: 'curious'},
        {id: 2, text: '得对准了慢慢按，黑头才肯完整出来。', say: '得对准了慢慢按，黑头才肯<stress>完整出来</stress>。', tone: 'excited'},
        {id: 3, text: '我还以为几下就能收工，结果根本没完。', say: '我还以为几下就能收工，结果<stress>根本没完</stress>。', tone: 'deadpan'},
        {id: 4, text: '照这个速度，今天怕是要住在领导家了。', say: '照这个速度，今天怕是要<stress>住在领导家</stress>了。', tone: 'mock-shocked, deadpan'},
      ],
    },
    {
      id: 's04b-tools', type: 'reaction', total: 60,
      clips: [V15, V16, V17],
      bigtext: '工具箱开业', bigtextLine: 1, bigtextUntilLine: 2, emo: 'normal',
      lines: [
        {id: 1, text: '粉刺棒推不动的，再交给镊子逐根拔。', say: '粉刺棒推不动的，再交给镊子<stress>逐根拔</stress>。', tone: 'curious'},
        {id: 2, text: '手速还不能太快，不然黑头说断就断。', say: '手速还不能太快，不然黑头说<stress>断就断</stress>。', tone: 'teasing, annoyed'},
        {id: 3, text: '然后是湿纸巾，负责把刚才的战场收拾一下。', say: '然后是湿纸巾，负责把刚才的战场<stress>收拾一下</stress>。', tone: 'deadpan'},
        {id: 4, text: '擦完看着干净了，但这还只是中场休息。', say: '擦完看着干净了，但这还只是<stress>中场休息</stress>。', tone: 'amused'},
        {id: 5, text: '再换刮板，沿着皮肤慢慢刮过去。', say: '再换刮板，沿着皮肤<slow>慢慢刮过去</slow>。', tone: 'smug, amused'},
        {id: 6, text: '这一刮，藏着的东西又开始往外冒了。', say: '这一刮，藏着的东西又开始<stress>往外冒</stress>了。', tone: 'excited'},
      ],
    },
    {
      id: 's05-suction', type: 'escalation', total: 60,
      clips: [V4, V5],
      weirdMeter: 5, stamp: '家伙事全安排上', emo: 'angry',
      lines: [
        {id: 1, text: '手工清理太慢？那就请出吸引器。', say: '手工清理太慢？那就请出<stress>吸引器</stress>。', tone: 'curious, annoyed'},
        {id: 2, text: '吸头直接选最粗档，领导的鼻子要迎来大扫除。', say: '吸头直接选最粗档，领导的鼻子要迎来<stress>大扫除</stress>。', tone: 'deadpan'},
        {id: 3, text: '吸头贴上去，黑头一根根往管子里跑。', say: '吸头贴上去，黑头一根根往管子里<stress>跑</stress>。', tone: 'amused'},
        {id: 4, text: '吸着吸着，剩余数量已经掉到三十根。', say: '吸着吸着，剩余数量已经掉到<stress>三十根</stress>。', tone: 'annoyed, proud'},
        {id: 5, text: '等等，鼻子清完了，旁边居然还有？', say: '等等，鼻子清完了，旁边居然<stress>还有</stress>？', tone: 'annoyed, proud'},
        {id: 6, text: '嘴上说着离谱，手上却一点没停。', say: '嘴上说着离谱，手上却<stress>一点没停</stress>。', tone: 'smug, amused'},
      ],
    },
    {
      id: 's05b-zero', type: 'reaction', total: 60,
      clips: [V22],
      bigtext: '计数器归零', bigtextLine: 2, bigtextUntilLine: 3, emo: 'happy',
      lines: [
        {id: 1, text: '继续追着剩下的黑头吸，直到计数器归零。', say: '继续追着剩下的黑头吸，直到计数器<stress>归零</stress>。', tone: 'challenging, proud'},
        {id: 2, text: '最终清理数量：两千八百九十五根！', say: '最终清理数量：<stress>两千八百九十五根</stress>！', tone: 'excited'},
        {id: 3, text: '但先别庆祝，领导脸上的毛发还没处理。', say: '但先别庆祝，领导脸上的<stress>毛发还没处理</stress>。', tone: 'teasing, deadpan'},
        {id: 4, text: '粉刺终于下班，鼻毛和胡子开始加班。', say: '粉刺终于下班，鼻毛和胡子开始<stress>加班</stress>。', tone: 'smug, amused'},
      ],
    },
    {
      id: 's06-cyst', type: 'reaction', total: 60,
      clips: [V6],
      bigtext: '大粉瘤也要捅', bigtextLine: 1, bigtextUntilLine: 2, emo: 'think',
      lines: [
        {id: 1, text: '清理途中还发现一个特别显眼的大包。', say: '清理途中还发现一个特别显眼的<stress>大包</stress>。', tone: 'curious, annoyed'},
        {id: 2, text: '甚至掏出了打孔器，这已经不是普通护理了。', say: '甚至掏出了<stress>打孔器</stress>，这已经不是普通护理了。', tone: 'deadpan'},
        {id: 3, text: '看到这一步，哈士奇都想申请下班。', say: '看到这一步，哈士奇都想<stress>申请下班</stress>。', tone: 'amused, proud'},
        {id: 4, text: '领导还没喊疼，我的爪子已经先累了。', say: '领导还没喊疼，我的爪子已经<stress>先累了</stress>。', tone: 'teasing, amused'},
      ],
    },
    {
      id: 's06b-wipe', type: 'reaction', total: 60,
      clips: [V18, V19, V20, V21],
      bigtext: '善后开始', bigtextLine: 1, bigtextUntilLine: 2, emo: 'think',
      lines: [
        {id: 1, text: '大活干完，先把战场收拾成能交差的样子。', say: '大活干完，先把战场收拾成能<stress>交差</stress>的样子。', tone: 'annoyed, deadpan'},
        {id: 2, text: '这一擦，才有点护理店打烊的意思。', say: '这一擦，才有点护理店<stress>打烊</stress>的意思。', tone: 'amused'},
        {id: 3, text: '接着涂药膏、贴纱布，直接进入术后护理。', say: '接着涂药膏、贴纱布，直接进入<stress>术后护理</stress>。', tone: 'teasing, deadpan'},
        {id: 4, text: '再来一轮保养，领导的脸终于开始反光。', say: '再来一轮保养，领导的脸终于开始<stress>反光</stress>。', tone: 'curious, amused'},
        {id: 5, text: '好家伙，我这是从清洁工转职美容师了。', say: '好家伙，我这是从清洁工转职<slow>美容师</slow>了。', tone: 'smug, amused'},
      ],
    },
    {
      id: 's07-hair', type: 'reaction', total: 60,
      clips: [V7, V8],
      bigtext: '服务还没结束呢！', bigtextLine: 1, bigtextUntilLine: 2, emo: 'angry',
      lines: [
        {id: 1, text: '我以为终于结束了，结果下一项：毛发管理。', say: '我以为终于结束了，结果下一项：<stress>毛发管理</stress>。', tone: 'mock-shocked, deadpan'},
        {id: 2, text: '镊子又得往鼻孔里伸，这工作量没完了。', say: '镊子又得往鼻孔里伸，这工作量<stress>没完了</stress>。', tone: 'annoyed'},
        {id: 3, text: '然后上蜜蜡，胡子也得一起打包带走。', say: '然后上蜜蜡，胡子也得一起<stress>打包带走</stress>。', tone: 'teasing, amused'},
        {id: 4, text: '这哪是清黑头，分明是全脸承包责任制。', say: '这哪是清黑头，分明是全脸<stress>承包责任制</stress>。', tone: 'proud, amused'},
      ],
    },
    {
      id: 's07b-pluck', type: 'escalation', total: 60,
      clips: [V24, V23, V25, V26],
      weirdMeter: 4, stamp: '毛发歼灭战', emo: 'angry',
      lines: [
        {id: 1, text: '鼻毛还要再来几轮，哈士奇已经麻了。', say: '鼻毛还要再来几轮，哈士奇已经<stress>麻了</stress>。', tone: 'annoyed, deadpan'},
        {id: 2, text: '接着贴上粘布，压实，然后——撕！', say: '接着贴上粘布，压实，然后——<stress>撕</stress>！', tone: 'challenging'},
        {id: 3, text: '一整片胡茬被带下来，像在收割庄稼。', say: '一整片胡茬被带下来，像在<slow>收割庄稼</slow>。', tone: 'amused, smug'},
        {id: 4, text: '最后连眉毛边上的杂毛也不放过。', say: '最后连眉毛边上的<stress>杂毛</stress>也不放过。', tone: 'teasing, proud'},
        {id: 5, text: '这一套做完，领导都快认不出自己了。', say: '这一套做完，领导都快<stress>认不出自己</stress>了。', tone: 'smug, amused'},
      ],
    },
    {
      id: 's07c-finish', type: 'reaction', total: 60,
      clips: [V27, V28],
      bigtext: '最后两步', bigtextLine: 1, bigtextUntilLine: 2, emo: 'think',
      lines: [
        {id: 1, text: '等等，刚才处理的地方还要缝合？', say: '等等，刚才处理的地方还要<stress>缝合</stress>？', tone: 'deadpan'},
        {id: 2, text: '这针线活交给哈士奇，领导你真的放心吗？', say: '这针线活交给哈士奇，领导你真的<stress>放心吗</stress>？', tone: 'mock-shocked, amused'},
        {id: 3, text: '最后再敷张面膜，护理流程总算走完。', say: '最后再敷张面膜，护理流程总算<stress>走完</stress>。', tone: 'teasing'},
        {id: 4, text: '面膜揭下来，领导终于有了焕然一新的感觉。', say: '面膜揭下来，领导终于有了<slow>焕然一新</slow>的感觉。', tone: 'proud, amused'},
        {id: 5, text: '作为一只狗，我宣布：这单服务终于结束！', say: '作为一只狗，我宣布：这单服务<stress>终于结束</stress>！', tone: 'curious, amused'},
      ],
    },
    {
      id: 's08-versus', type: 'versus', total: 60, emo: 'think',
      versus: {
        left: {img: 'episodes/03-hanakakusen/shots/start.png', label: '我以为'},
        right: {img: 'episodes/03-hanakakusen/shots/result.png', label: '实际'},
        result: '56分钟 · 2895根',
        facts: ['才三分钟？', '一小时坐僵', '2895 根', '45mm 树根'],
      },
      lines: [
        {id: 1, text: '点开之前，我以为这就是个三分钟解压小游戏。', say: '点开之前，我以为这就是个三分钟<stress>解压小游戏</stress>。', tone: 'deadpan'},
        {id: 2, text: '结果一抬头，将近一小时过去了，腰都坐僵了。', say: '结果一抬头，将近一小时过去了，腰都<stress>坐僵了</stress>。', tone: 'annoyed, proud'},
        {id: 3, text: '一共清出2895根，离三千根就差一点。', say: '一共清出2895根，离三千根就差<stress>一点</stress>。', tone: 'excited'},
        {id: 4, text: '最长的一根足足45毫米，这已经不是黑头，是树根吧。', say: '最长的一根足足45毫米，这已经不是黑头，是<stress>树根</stress>吧。', tone: 'smug, amused'},
      ],
    },
    {
      id: 's09-thought', type: 'reaction', total: 60, clips: [],
      bigtext: '哈士奇复盘时间', emo: 'think',
      lines: [
        {id: 1, text: '回头一看，这游戏最会的就是加一道工序。', say: '回头一看，这游戏最会的就是<stress>加一道工序</stress>。', tone: 'deadpan', board: '又加工序', sticker: 'episodes/03-hanakakusen/stickers/pusher.png'},
        {id: 2, text: '你以为清完了，它又塞给你新工具。', say: '你以为清完了，它又塞给你<stress>新工具</stress>。', tone: 'curious', board: '清完还有', sticker: 'episodes/03-hanakakusen/stickers/suction.png'},
        {id: 3, text: '最离谱的是，每一步都让人想再清一点。', say: '最离谱的是，每一步都让人想<stress>再清一点</stress>。', tone: 'amused, deadpan', board: '越玩越上头', sticker: 'episodes/03-hanakakusen/stickers/tweezers.png'},
        {id: 4, text: '腰酸手麻，居然还觉得有点解压。', say: '腰酸手麻，居然还觉得有点<stress>解压</stress>。', tone: 'curious', board: '莫名解压', sticker: 'episodes/03-hanakakusen/stickers/cyst.png'},
        {id: 5, text: '大概是数字往下掉的时候，真的容易上头。', say: '大概是数字往下掉的时候，真的容易<stress>上头</stress>。', tone: 'smug, amused', board: '数字上头', sticker: 'episodes/03-hanakakusen/stickers/zero.png'},
        {id: 6, text: '再来一局？不了，领导该换人了。', say: '再来一局？不了，领导该<stress>换人</stress>了。', tone: 'proud, amused', board: '本狗下班', sticker: 'episodes/03-hanakakusen/stickers/result.png'},
      ],
    },
    {
      id: 's10-result', type: 'reaction', total: 60, emo: 'happy',
      clips: [V9, V10],
      bigtext: '结算卡到了', bigtextLine: 1, bigtextUntilLine: 2,
      lines: [
        {id: 1, text: '最后的结算页面，统计得比年终总结还认真。', say: '最后的结算页面，统计得比年终总结还<stress>认真</stress>。', tone: 'deadpan'},
        {id: 2, text: '光吸引器就清走了两千七百多根。', say: '光吸引器就清走了<stress>两千七百多根</stress>。', tone: 'proud, amused'},
        {id: 3, text: '刮板也贡献了一百多根，算是优秀员工。', say: '刮板也贡献了一百多根，算是<stress>优秀员工</stress>。', tone: 'teasing'},
        {id: 4, text: '连中途断掉的黑头都记进账本，细节控了。', say: '连中途断掉的黑头都记进账本，<stress>细节控</stress>了。', tone: 'amused, deadpan'},
      ],
    },
    {
      id: 's10b-sheet', type: 'evidence', total: 60, emo: 'normal',
      evidence: {
        img: 'episodes/03-hanakakusen/shots/result.png',
        label: '2895 根 · 45mm · 56分13秒',
        source: 'oichikonnyaku.com/hanakakusen',
        num: '01',
        ratio: '1 / 1',
        facts: ['2895 根', '之前→之后', '56分13秒'],
        marks: [
          {line: 1, box: [4, 50, 32, 38], label: '战利品', color: 'red'},
          {line: 1, box: [40, 50, 54, 12], label: '2895', color: 'orange'},
          {line: 2, box: [4, 14, 92, 34], label: '前后对比', color: 'denim'},
          {line: 3, box: [40, 78, 52, 8], label: '工时', color: 'red'},
        ],
      },
      lines: [
        {id: 1, text: '清出来的东西一摊，比结算页还直观。', say: '清出来的东西一摊，比结算页还<stress>直观</stress>。', tone: 'amused, deadpan', board: '战利品', sticker: 'episodes/03-hanakakusen/stickers/zero.png'},
        {id: 2, text: '前后对比一放，密恐的朋友可以先闭眼。', say: '前后对比一放，密恐的朋友可以先<stress>闭眼</stress>。', tone: 'teasing', board: '别睁眼', sticker: 'episodes/03-hanakakusen/stickers/cyst.png'},
        {id: 3, text: '这成果，够给领导做一整套工作汇报了。', say: '这成果，够给领导做一整套<stress>工作汇报</stress>了。', tone: 'proud, amused', board: '够写汇报', sticker: 'episodes/03-hanakakusen/stickers/result.png'},
      ],
    },
    {
      id: 's11-card', type: 'card', total: 60, emo: 'normal',
      card: {
        name: '鼻の黑头除去',
        author: '大市こんにゃく',
        price: '免注册 · 免登录 · 免费玩',
        length: '一局随便抠到天黑',
        how: '推拔刮吸清鼻子',
        weird: '还能拔毛缝纱布',
        no: '02',
        shot: 'episodes/03-hanakakusen/shots/mid-30.png',
      },
      lines: [
        {id: 1, text: '游戏名《鼻の黑头除去》，直译就是鼻部黑头清除。', say: '游戏名《鼻の黑头除去》，直译就是鼻部黑头清除。', tone: 'curious, amused'},
        {id: 2, text: '作者是日本创作者大市こんにゃく。', say: '作者是日本创作者<stress>大市こんにゃく</stress>。', tone: 'deadpan'},
        {id: 3, text: '网页直接打开就能玩，不需要专门下载安装。', say: '网页直接打开就能玩，不需要专门下载安装。', tone: 'excited'},
        {id: 4, text: '不过友情提醒，吃饭的时候，最好别点开。', say: '不过友情提醒，吃饭的时候，最好<stress>别点开</stress>。', tone: 'teasing, deadpan'},
      ],
    },
    {
      id: 's12-author', type: 'evidence', total: 60, emo: 'think',
      evidence: {
        img: 'episodes/03-hanakakusen/shots/author.png',
        label: '作者准备上线的新功能',
        source: 'x.com/oichi_konnyaku',
        num: '03',
        ratio: '1 / 1',
        facts: ['模拟护理类', '眉毛染色', '大市こんにゃく'],
        marks: [
          {line: 1, box: [4, 2, 58, 12], label: '作者', color: 'denim'},
          {line: 2, box: [5, 40, 90, 46], label: '眉毛染色', color: 'orange'},
          {line: 3, box: [5, 16, 82, 20], label: '脑洞预告', color: 'red'},
        ],
      },
      lines: [
        {id: 1, text: '作者还做过其他模拟护理类小游戏。', say: '作者还做过其他<stress>模拟护理类小游戏</stress>。', tone: 'curious', board: '同作者', sticker: 'episodes/03-hanakakusen/stickers/pusher.png'},
        {id: 2, text: '比如眉毛染色，是他准备上线的新功能。', say: '比如眉毛染色，是他准备上线的新<stress>功能</stress>。', tone: 'amused', board: '眉毛染色', sticker: 'episodes/03-hanakakusen/stickers/tweezers.png'},
        {id: 3, text: '只能说，这脑洞确实有点不走寻常路。', say: '只能说，这脑洞确实有点<stress>不走寻常路</stress>。', tone: 'amused, curious', board: '脑洞续杯', sticker: 'episodes/03-hanakakusen/stickers/suction.png'},
      ],
    },
    {
      id: 's13-final', type: 'final', total: 90, tail: 60, score: 5,
      bigtexts: ['领导护理任务完成', '下期继续拆怪游戏', '水枪洗泥猪', '评论区留下你的爪印🐾'],
      stamp: '评论区告诉我', emo: 'happy',
      lines: [
        {id: 1, text: '好了，这单鼻子护理，哈士奇交差了。', say: '好了，这单鼻子护理，哈士奇<stress>交差了</stress>。', tone: 'proud, amused'},
        {id: 2, text: '这游戏又怪又解压，哈士奇给它五根狗粮。', say: '这游戏又怪又解压，哈士奇给它<stress>五根狗粮</stress>。', tone: 'excited'},
        {id: 3, text: '下一期，咱们去玩《水枪洗泥猪》。', say: '下一期，咱们去玩<stress>《水枪洗泥猪》</stress>。', tone: 'excited, curious'},
        {id: 4, text: '还想看我拆什么奇怪游戏？评论区给我点名！', say: '还想看我拆什么奇怪游戏？<stress>评论区给我点名</stress>！', tone: 'excited, proud'},
      ],
    },
  ],
};
