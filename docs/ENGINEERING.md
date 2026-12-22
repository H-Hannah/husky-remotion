# 哈士奇拆游 · 工程使用手册

> 入口是 `AGENTS.md`。配套：`docs/persona-guide.md`（人设/编导）、`husky-guide.html`（视觉标准）。
> 工程根目录：`husky-remotion/`
>
> 2026-12-22：`01-mudpig` 保留。`02-wariwari` 成片 `out/02-wariwari.mp4`。`03-hanakakusen` 成片 `out/03-hanakakusen.mp4`、封面 `out/cover-03-hanakakusen.png`。踩坑已写入 `husky-standard.md` §15。

---

## 0. 环境（一次）

- Node **22 LTS**（`node -v`）
- npm 用镜像：`npm config set registry https://registry.npmmirror.com`
- 装依赖：`npm install`（npm 报 `reading 'matches'` → 用 `pnpm install`）
- 起预览：`npx remotion studio`

---

## 1. 目录结构

```
husky-remotion/
├─ docs/                       husky-standard.md / cover-spec.md / persona-guide.md / husky-guide.html / episode-input.md / ENGINEERING.md
├─ scripts/
│  ├─ prep.mjs                 量 clip 时长、抽静帧
│  ├─ tts.mjs                  fish.audio 批量配音
│  └─ timings.mjs              量 tts 时长 → 写 timings.ts
├─ src/
│  ├─ theme.ts                 画布/色板/字体常量
│  ├─ types.ts                 数据结构
│  ├─ assertEpisode.ts         启动校验
│  ├─ Episode.tsx              单期渲染核心（resolve / CueCtx / TalkCtx）
│  ├─ Cover.tsx                封面
│  ├─ Root.tsx                 注册所有期（Composition / Still）
│  ├─ kit/                     Clip / Puppet / Sub / BigText / Stamp / WeirdMeter / Backdrop / Voice / Sfx / CueCtx / lineWindows
│  ├─ scenes/                  OpeningHook / Reaction / Versus / Escalation / Steps / Final / Card / Evidence
│  └─ episodes/
│     ├─ index.ts              episodes 注册 + assert
│     ├─ 01-mudpig/            洗泥猪，保留
│     ├─ 02-wariwari/          掰筷子，已成片
│     └─ 03-hanakakusen/       帮同事祛黑头，已成片
└─ public/
   ├─ common/
   │  ├─ puppet/{normal,think,angry,happy}.png 及对应 -open.png
   │  ├─ stickers/*.png
   │  ├─ sfx/{whoosh,pop,ding}.wav
   │  └─ bgm/main-01.mp3（全系列一条，音量 ≤0.1）
   └─ episodes/<slug>/{clips/, frames/, tts/, bg/, shots/}
```

---

## 2. 新一期：7 步

```bash
cd husky-remotion

# ① 建目录
mkdir -p public/episodes/<slug>/{clips,frames,tts,bg,shots}

# ② 录屏进 clips/（H.264 / yuv420p / 30fps，文件名 = cls，如 V1.mp4）
#    录完量一下：
node scripts/prep.mjs <slug>

# ③ 写 episode.ts（见 §4 指令模板）→ 注册到 src/episodes/index.ts

# ④ 配音（密钥只放 .env 或环境变量，不要写进文件）
node scripts/tts.mjs <slug> <reference_id>

# ⑤ 量时长 → timings.ts
node scripts/timings.mjs <slug>

# ⑥ 预览 / 渲染。scale 必须写满，1.3333 会因高度不是整数而失败。
npx remotion studio
npx remotion render ep-<slug> out/<slug>.mp4 --scale=1.3333333333333333 --codec=h264 --crf=18
npx remotion still  cover-<slug> out/cover-<slug>.png --scale=1.3333333333333333
```

---

## 3. 脚本速查

### `scripts/prep.mjs <slug>`
- 扫 `public/episodes/<slug>/clips/*.mp4`，`ffprobe` 量时长 → 打印 `V1  14.32s  frames:430`
- 顺手抽静帧到 `episodes/<slug>/frames/<cls>.jpg`
- **把打印的 frames 填回 episode.ts 里 `clip('v1','V1', 14)` 的秒数**

### `scripts/tts.mjs <slug> <voice_id> [--only=<前缀>] [--force]`
- 读 `src/episodes/<slug>/episode.ts`，抽每句 `id` + `say`
- 调 fish.audio `POST /v1/tts`（默认 `model: s3-pro-free`，可用 `FISH_MODEL` 改；`prosody.speed: 1.3`）
- 存 `public/episodes/<slug>/tts/<sceneId>-<lineId>.mp3`（例 `s04-run1-2.mp3`）
- 自动剥掉 `<stress>/<slow>/<emphasis>` 标签
- 已存在的文件跳过；`--force` 重配；`--only=s05-run2` 只配这一幕
- 环境变量：`FISH_API_KEY`（必填）、`FISH_VOICE_ID`（或作第 2 参数）

### `scripts/timings.mjs <slug>`
- `ffprobe` 每段 mp3 → 写 `src/episodes/<slug>/timings.ts`（`Record<string, number>`，key = `sceneId-lineId`）
- 每次改了文案/重配了音频，都要重跑

### 校验 `assertEpisode`
- `src/episodes/index.ts` 里 `episodes.forEach(assertEpisode)`，Studio 启动即查
- 检查：hook/killer/score/next 是否齐、字幕 ≤26 字、say 与 text 是否同文、标签是否超 1 个

---

## 4. 指令模板（复制即用）

### 4.1 写新一期
```
按 docs/persona-guide.md 写第 NN 期《<游戏>》的 src/episodes/<slug>/episode.ts。

先读：docs/persona-guide.md、husky-guide.html、docs/episode-input.md（本期输入包）、
以及上一期 episode.ts 作为结构示例。

硬要求：
- 六段结构（钩子→立卡→上手→怪点→后劲→收尾）；三刀齐全（拆规则/拆反应/拆后劲）
- 每句 text ≤26 字；say 与 text 同文，每句 ≤1 个 <stress> + ≤1 个 <slow>
- ≥2 句 killer；≥1 句狗视角吐槽；tone 用白名单
- 必填：hook / killer / score(1–5) / next
- 禁用词：猎奇、恶心、精神污染、家人们、宝子们、教你、一起进步、太离谱了
- scene type 只用 opening-hook / reaction / versus / escalation / steps / final
- 不改 husky-guide 的视觉参数
只输出 episode.ts 全文 + 一句 30 字内的“本期一句话前提”。
```

### 4.2 按人设重做本期
```
按 docs/persona-guide.md 重写本期 episode.ts 的文案与结构。
[六段结构 / 三刀 / ≤26 字 / say 规则 / killer / 狗视角 / hook,killer,score,next 必填 / 保留 slug,tts,timings,bg,cover,publish]
输出：episode.ts 全文 + 改动清单 + 需要重配的音频文件名。
```

### 4.3 改几句文案
```
只改 src/episodes/<slug>/episode.ts（别的文件别动），保持 scene id / line id 不变。
本次改：<逐条列>。
约束：text ≤26 字；say 去掉标签 === text；每句 ≤1 stress + ≤1 slow；tone 白名单。
只输出被改的那几行。
```
改完：
```bash
node scripts/tts.mjs <slug> <voice_id> --only=<sceneId> --force
node scripts/timings.mjs <slug>
```

### 4.4 改画面/节奏
```
只改 <slug>/episode.ts：
- s02 的 total 改 300（total 只是下限，只能加大；真时长=max(total,语音,片段)）
- s08 的 emo 改 angry；给 s10 加 bg: 'episodes/<slug>/bg/lv7.png'
- s04 的 clips 加 key 前缀……
不改别的文件。
```

---

## 5. 命令速查

| 要干什么 | 命令 |
|---|---|
| 预览 | `npx remotion studio` |
| 渲成片 | `npx remotion render ep-<slug> out/<slug>.mp4 --scale=1.3333333333333333 --codec=h264 --crf=18` |
| 渲封面 | `npx remotion still cover-<slug> out/cover-<slug>.png --scale=1.3333333333333333` |
| 量 clip 时长 + 抽静帧 | `node scripts/prep.mjs <slug>` |
| 批量配音 | `node scripts/tts.mjs <slug> <voice_id>` |
| 只重配某幕 | `node scripts/tts.mjs <slug> <voice_id> --only=s05-run2 --force` |
| 生成时长表 | `node scripts/timings.mjs <slug>` |
| 查 tts 数量 | `ls public/episodes/<slug>/tts | wc -l` |
| 查某音频时长 | `ffprobe -v error -show_entries format=duration -of csv=p=0 文件` |
| 查视频编码 | `ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,pix_fmt -of csv=p=0 文件` |
| .mov 转 .mp4（不重编码） | `ffmpeg -y -i in.mov -c:v copy -c:a aac -b:a 160k -movflags +faststart out.mp4` |
| 切一段 | `ffmpeg -y -ss 起点 -i src.mp4 -t 时长 -c:v libx264 -pix_fmt yuv420p -crf 18 -preset fast -an -movflags +faststart out.mp4` |
| 重编码（格式不对时） | `ffmpeg -y -i in -c:v libx264 -pix_fmt yuv420p -r 30 -an -movflags +faststart out.mp4` |

---

## 6. 常见故障

| 症状 | 原因 | 处理 |
|---|---|---|
| 视频只有 22 秒 | `Root.tsx` 用 `totalFrames()`（手填的 total）算合成时长 | 用 `episodeFrames(ep)`（resolve 后） |
| 纯黑 / 空白 | 场景组件 `<AbsoluteFill style={{background: C.ink}}>` 盖住了 Backdrop | 删掉这层的 background；Backdrop 永远垫底 |
| 录屏播完露 Backdrop / 空一截 | 末截没 `holdTo=scene.total`；或 OpeningHook 按帧才挂 ClipBox | 末截 hold 到幕尾；ClipBox 始终挂树 |
| 背景图不显示 | `episode.ts` 里 `bg:` 路径后缀/文件名不对 | 核对 `public/episodes/<slug>/bg/`，路径不以 `/` 开头 |
| 字幕被截 / 不准 | `timings` 没接上（key 对不上）或没重跑 | `node scripts/timings.mjs <slug>`；核对 key = `sceneId-lineId` |
| 时长不够、音画不同步 | 录屏太长没被压缩 | 确认 `type` 是 reaction/escalation（才吃 rate）；rate 上限 2.5 → 再剪短文案或加长 total |
| 红色大字砸错拍 | 用了幕百分比或默认开场窗 | `bigtextLine` / `bigtextUntilLine` 对齐口播 |
| 结尾下期字/爪印最后几秒才出 | ClosingBeat 用了 `total*0.52` 或 `forceDone@total-hold` | 跟「下期」「评论区」口播句窗起；见标准 §15 D |
| Studio：`removeChild` on Node | 按帧拆 Audio/OffthreadVideo；共享 audio 池 | 见标准 §15 A；`setNumberOfSharedAudioTags(0)` 后**重启** Studio |
| 片段播完是黑 | 没设 `holdTo` 且 Backdrop 没垫底 | `ClipBox ... holdTo={scene.total}` 或确保 Backdrop 渲染 |
| `Code 4 · Format error` | MOV 改名成 mp4 / HEVC / 10bit | 重新 `-c:v libx264 -pix_fmt yuv420p` 转一遍 |
| 渲染报高度不是整数 | `--scale=1.3333` 得到的高不是整数 | 改成 `--scale=1.3333333333333333` |
| `Sfx is not defined` | 漏 import / 返回多个节点没包 `<>` | `import {Sfx}` + 用 Fragment |
| `plan is not defined` | Episode.tsx 改坏，`const plan` 被删 | 用完整版 Episode.tsx 覆盖 |
| Fish TTS ECONNRESET | 网络闪断 | 重跑 `tts.mjs`；必要时 `--only=` + 全网权限 |
| npm ECONNRESET | 源被重置 | `npm config set registry https://registry.npmmirror.com` |
| npm `reading 'matches'` | npm 11 的 arborist bug | 用 pnpm，或 `npm i -g npm@10` |
| 模板要 Node ≥18.18 | 版本太低 | `brew install node@22` |

---

## 7. 关键约定（别忘）

- **文件名**：clip = `V1.mp4`（= `cls`）；tts = `<sceneId>-<lineId>.mp3`；静帧 = `frames/<cls>.jpg`；背景 = `bg/game.png`
- **字幕文本 `text`** 永远 = `say` 去掉 `<stress>/<slow>`；字幕读 text，TTS 读 say
- **`total` 是下限**，真时长 = max(total, 语音+留白, 60)
- **录屏不截断**：reaction/escalation 用 `rate` 快进；opening-hook 保持 1×
- **`tts: true`** 打开才会读 mp3；mp3 齐之前别打开
- **色板**：橙只给哈士奇；versus 左 `denim`「我以为」、右 `red`「实际」
- **改色/改版式只动 `src/theme.ts`**（W/H/FPS/STAGE_H/SUB_TOP/C/FONT）
- **每期只改 `episode.ts`**，kit / scenes / theme 是引擎，不动（修引擎级 bug 如 removeChild / ClosingBeat 除外，改完写回 §15）
- **改 `remotion.config.ts` 必须重启 Studio**

---------------------

三份文档的分工：
`persona-guide.md` = 怎么写；
`husky-guide.html` = 长什么样；
`ENGINEERING.md` = 怎么跑；
`husky-standard.md` §15 = 上期踩坑，开工先扫一眼。

以后每期开工前把这三份 + `episode-input.md` + §15 一起甩给 agent 就行。