# 哈士奇拆游 · 唯一标准书（V3 · Remotion 管线）

## §00 开工速查

| 项 | 值 |
|---|---|
| 逻辑画布 | 1920×1080 → `--scale=1.3333333333333333` → 2560×1440（`1.3333` 会报错） |
| 帧率 | 30fps |
| 舞台 STAGE_H | 0–940 贴顶全宽；Backdrop 永远垫底 |
| 字幕带 | 940–1080（140px）纯黑；单行 nowrap；48/42/36；文案 ≤26 字 |
| 标题 | 900 字重；米白字 + 5px 黑硬影。开场是竖着的一句，站在 0–940 画面正中：上句 118 / cy276，数字 190 / cy466，下句 92 / cy676 |
| 色板 v2 | ink #111110 · paper #F6F1E7 · orange #F28C28 · denim #2E5E8C · red #D93A2B · muted #8A8577 · line #2A2A26 · bili #FB7299 |
| 配色纪律 | 一屏 ≤3 色；橙色只标记哈士奇在指的那一件；versus 左 denim 右 red；bili 粉只给结尾「一键三连」 |
| 立绘 | 4 情绪 + 开口/闭口；新期 size 640 / x 64 / down 80，进场不甩入；说话就张嘴，happy 也张。洗泥猪同步使用新版布局 |
| 时长 | 60–100s；total = max(手填, 语音+留白, 60)；reaction/escalation 用 rate 快进 |
| 音频 | 游戏原声 0.9 / TTS 1.0 / BGM ≤0.1 / whoosh .35 · pop .3 · ding .4 / −18 LUFS |
| 门禁 | `scripts/lint.mjs` + `scripts/hook-report.mjs`，lint FAIL 不交付；踩坑见 §15 |

## §01 人设（摘要）
《拆游日记》按[账号策略](account-strategy.md)选乱玩、拆游、算账之一。自封试玩员；承诺「替你玩一遍，把怪的地方拆给你看」；
反应链：好奇 → 上手 → 上头 → 被坑 → 嘴硬 → 拆穿 → 得意/自嘲；
口癖 5 句；三爱好（拆/闻/吃狗粮）· 两怕（洗澡/剪指甲/巧克力）· 两脾气（嘴硬/手贱）；
评论区 = 点菜台；《拆游日记》第 N 篇；角标 `哈士奇拆游 · 日本怪游戏 NN/??`。

## §02 拆的三刀 + 六段
三刀：拆规则（「就这？」）/ 拆反应（「它凭什么？」）/ 拆后劲（「我为什么还想再来一次？」）
六段：钩子 0–5s → 立卡 5–20s → 上手 20–40s → 怪点 40–70s → 后劲 70–90s → 收尾 90–100s

## §03 视觉
色板见 §00。字重：标题 900 / 字幕 600。形状：圆角 0、硬影 0 5px 0 #000、描边 5px；手绘描边只属于立绘层。封面另见 `docs/cover-spec.md`。洗泥猪也使用以下规则。

1. 录屏是主角。游戏自己已经在显示数字、结果、标题时，我们不加字。玩的时候，名字沉到右下；结算卡整页不出现我们的字。
2. 一屏只有一句配得上色块。引子没有衬底，重点才上橙色，旁白更小、更晚，不跟重点叠成三块同样的芯片。
3. 装饰要么是游戏自己的画面，要么是一眼能叫出名字的符号。不画假的游戏物件。浅色的画面和米白字错开，不占同一列。
4. 印记有远近：近大远小，左右交替，只待在自己那块色上，用米色不用黑色。
5. 开场标题站在 0–940 的正中，字幕黑带不算海报。数字或那个最怪的词最大。闪帧先给成功，再给失败。
6. 狗固定在左下。大字弹出时狗稳住。开口帧不按情绪豁免。

## §04 组件与分层（自下而上）
Backdrop → Clip（rate/holdTo）→ BigText/Stamp/WeirdMeter/Steps/Versus/Card/Evidence → Puppet → Sub → Sfx/Voice

## §05 时长与音画同步
voiceFrames = 6 + Σ(round(语音秒×30)+6) + 12
total = max(total, voiceFrames, 60)
reaction/escalation: rate = clamp(clipFrames/(total-12), 0.5, 2.5); total = max(total, ceil(clipFrames/rate)+12)
opening-hook 不吃 rate。
**末截必须 `holdTo = scene.total`**，禁止录屏播完露空 Backdrop。
大字跟口播：用 `bigtextLine` / `bigtextUntilLine`，禁止靠幕长百分比瞎切。
结尾 ClosingBeat：下期揭秘 / 爪印打字机跟对应口播句窗起，**禁止** `scene.total * 0.52`（含 `tail` 会拖到最后几秒才蹦出来）。

## §06 幕型
opening-hook / reaction / versus / escalation / steps / final / card / evidence

## §07 固定道具
狗粮评分 1–5 ｜ 拆游档案卡 6 格 ｜ 结尾三问 ｜ 角标 NN/??

## §08 音频
见 §00 表。成片 −18.0 LUFS；同刻 ≤1 个音效；音效不叠口播；TTS 前剥 <stress>/<slow>。

## §09 文案
一行一意 ≤26 字；数字/动作优先；梗 = 具体+反差+承认；每期 ≥1 句狗视角、2 句 killer；
禁用词：猎奇、恶心、精神污染、家人们、宝子们、教你、一起进步、太离谱了。

## §10 流程
prep → 写 episode.ts → tts → timings → lint → hook-report → studio → render → still

## §11 禁忌
色板越界 · 一屏 >3 色 · 橙色拿去装饰 · versus 配色反 · 圆角/渐变/发光 · 字幕换行/超 26 字 ·
盖住游戏自己的数字 · 三行等重色块 · 假画游戏物件 · 黑色印记 · 无 Backdrop 黑屏 · 截断录屏 · 红灯选题 · 跳过门禁 · 提交密钥

## §12 验收 12 条
见 docs/persona-guide.md §7（同名 12 条）+ 技术项：四字段齐、门禁 exit 0、无黑屏、无截断。

## §13 选题三色灯
绿灯：荒诞可爱/反差/离谱操作 → 正常做
黄灯：轻微恶心/身体部位非特写 → 标题钩子+极短画面+全程吐槽
红灯：生理特写/排泄/伤口/呕吐/性暗示/恐怖 jump scare → 绝不做

## §14 输入包
每期填 `docs/episode-input.md` 再开工。

## §15 踩坑清单（03 祛黑头实战 · 下次先查）

来源：`03-hanakakusen` 成片过程。工程细节见 `docs/ENGINEERING.md` §6。

### A. Studio 报 `removeChild`（ scrub / HMR 必炸）
根因：React 拆掉节点时，Remotion 已把 `<Audio>` / `OffthreadVideo` 挪走过。
- **禁止**按帧 `return null` 拆掉挂着 `Sfx`/`Audio` 的组件；Sfx 始终挂树，画面用 `opacity`。
- **禁止** `{frame >= lead && <ClipBox />}`；ClipBox 始终挂，用 `Sequence from=` 控时。
- **禁止** play / Freeze 两段 `Sequence` 各挂一个 `OffthreadVideo`；单树 + `<Freeze active={holding}>`。
- **禁止**在 `Sfx` 外包一层短 `Sequence`（Sfx 自己已有）。
- `remotion.config.ts`：`Config.setNumberOfSharedAudioTags(0)`（共享 audio 池 scrub 易打架）。
- 改完 config 必须**重启** Studio，HMR 不够。

### B. 录屏取景 / 空幕
- 录屏默认 `objectPosition: center top` + 轻微上移放大；脸/操作面别沉到字幕带。
- Backdrop 禁止手写 `translate` 把图顶歪。
- reaction / escalation **最后一截** `holdTo = scene.total`，中间截按口播窗，禁止中间露黑。

### C. 红色大字 / 创意 UI 错位
- 幕标题 BigText 默认开场砸一下就收，**绝不**盖在操作高潮上。
- 要砸在某句口播上 → `bigtextLine`（起）+ `bigtextUntilLine`（收到下一句前）。
- Versus / Evidence / Steps 的弹出跟 `useCues` 句窗走；子节点用透明度，少做「列表越来越长」式挂载。

### D. 结尾五秒
- 「下期游戏名」跟口播含「下一期 / 水枪 / 泥猪」等句的 `from`。
- 「留下爪印」跟口播含「评论区 / 点名」句的 `from`，打字机 2 帧/字，打完定格。
- **禁止** `forceDone = frame >= total - holdAfter`（会在尾声突然灌满，看起来时机不对）。
- 前半评分 UI 收到「下期」口播前一帧，不要按整幕 48% 切。

### E. 封面
- 规范见 `docs/cover-spec.md`：右侧是 **L 品牌角**（竖轨+顶条），不是旋转大楔形。
- 脸部特写用 `bgScale` / `bgTop` / `bgObjectPosition` / `bgWidth`，对不齐只改取景，不改字位。
- 成片标题要有数+反差（例：`抠完2895根黑头，鼻毛还没拔｜哈士奇拆游03`）。

### F. 流程与门禁
- 改文案 → `tts --force`（或 `--only=`）→ `timings` → lint → hook-report → studio → render。
- Fish TTS `ECONNRESET`：重跑，必要时开网络权限；密钥只走 `.env`。
- 黄灯选题：短切+吐槽，不拖生理特写；`hook-report` 时长 >150s 可能 FAIL——长操作局先压口播密度，仍超则在交付说明里写明「已知黄灯长局」，不拿时长 FAIL 挡成片，但 **lint 必须 0**。
- 渲完核：末 5s 下期字与爪印是否跟口播同起；全程无空 Backdrop；Studio  scrub 无 `removeChild`。

## §16 编导剪辑验收（成片肉眼 · 03 复盘固化）

相对 `persona-guide` 12 条，下面是剪辑台额外必过。不通过只记进复盘，不挡黄灯长局上线，但**下期要还债**。

| # | 查什么 | 03 实况 | 下期默认 |
|---|---|---|---|
| 1 | 成片时长 vs 栏目 60–100s | 292s，约 3× | 目标 ≤150s；工具蒙太奇合并口播，作者彩蛋≤8s |
| 2 | 立卡是否在前 20s | 档案卡在 ~264s | 短立卡紧跟规则幕；详细卡可后置 |
| 3 | 开场音画预期一致 | 口播「接活」时画面已是吸头高潮 | 闪切可狠，闪切后主画面跟口播同一件事 |
| 4 | 怪点每 3–5s 有反应峰 | 中段工具轮换偏平 | 每组工具≤2 句口播 + 1 个 stamp/大字钉子 |
| 5 | 三问有没有显性答 | 评分有，三问弱 | final 或 versus 后用 3 句极短答完 |
| 6 | 疲劳区（后 1/3）有没有新信息 | s12 作者推特信息密度低 | 非核心取证可砍或并进卡 |
| 7 | 字幕贴边（>22 字） | 2 句贴边 | 优先拆句，勿顶满 26 |
| 8 | 抽帧：2s / 中段高潮 / 末 8s | 末 8s 下期字已对齐口播 | 交付前必抽这三帧 |

成片抽帧命令：
```bash
ffmpeg -y -ss 2 -i out/<slug>.mp4 -frames:v 1 /tmp/audit-2s.jpg
ffmpeg -y -ss $(($(ffprobe -v error -show_entries format=duration -of csv=p=0 out/<slug>.mp4 | cut -d. -f1) * 1 / 2)) -i out/<slug>.mp4 -frames:v 1 /tmp/audit-mid.jpg
ffmpeg -y -sseof -8 -i out/<slug>.mp4 -frames:v 1 /tmp/audit-end.jpg
```