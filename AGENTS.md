# 哈士奇拆游 · agent 工作约定（入口）
运营与人设更新见 docs/operations.md 和 docs/ip-concepts.md，优先于旧版设定。

第 04 期起先按 docs/topics.md 登记评分，执行 `node scripts/topics.mjs <slug>`。未评完或低于 85 分不得试玩、录制、写稿或制作。

> 账号「哈士奇拆游」· 栏目「拆游日记」· Remotion 工程。
> Cursor 会自动读本文件；每期指令只需写「按 AGENTS.md 写第 NN 期」。

## 0. Rule Zero —— 只读唯一标准书

1. 动工前先读 `docs/husky-standard.md`（§00 → §06 + **§15 踩坑** + **§16 编导验收**）。
2. 选题先读 `docs/account-strategy.md`、`docs/topics.md`。写稿前读 `docs/persona-guide.md`，用 `docs/episode-input.md` 确认主栏目、反差和素材。全平台共用一条母版。
3. 交付前必跑：
   - `node scripts/lint.mjs <slug>`（数据/字幕/字段）
   - `node scripts/hook-report.mjs <slug>`（内容/节奏）
   - 检查通过后直接推送，用户在本地预览、验收和导出。除非用户明确要求，不启动 Studio、不渲染预览或抽帧。
4. 动效/色板数值唯一源：`src/theme.ts`；不许在组件里手写曲线/色值。

## 1. 硬约束

- 逻辑 1920×1080 → `--scale=1.3333333333333333` → 2560×1440，30fps。写成 `1.3333` 高度不是整数，渲染直接报错。
- `STAGE_H = 940`：录屏贴顶全宽；`940–1080` 纯黑字幕带；**Backdrop 永远垫底**（绝不黑屏）。
- 色板 v2 铁律：一屏 ≤3 色；**橙色只给哈士奇**；`versus` 左 `denim`「我以为」、右 `red`「实际」。
- 字幕：单行 `nowrap`，**≤26 字**，48/42/36 自适应，字重 600。
- **先保语音，再保录屏**：录屏 `rate` 0.5–2.5 快进，**绝不截断**；`total` 手填只是下限。
- 形状：圆角 0、硬影 `0 5px 0 #000`；禁毛刺/锯齿/星纹/渐变发光。
- 内容：四字段 `hook/killer/score/next` 必填；禁词：猎奇、恶心、精神污染、家人们、宝子们、教你、一起进步、太离谱了。
- 只改 `src/episodes/<slug>/episode.ts`；`kit/`、`scenes/`、`theme.ts` 是引擎，任务没要求就不动。

## 2. 资产地图

| 资产 | 路径 |
|---|---|
| 唯一标准（文本） | `docs/husky-standard.md` |
| 封面规范 | `docs/cover-spec.md` |
| 视觉标准（给人看） | `docs/husky-guide.html` |
| 人设 / 编导 | `docs/persona-guide.md` |
| 角色表演 / 逐句 act / 表情包导出 | `docs/husky-acting.md` |
| 每期输入包 | `docs/episode-input.md` |
| 本期数据 | `src/episodes/<slug>/episode.ts` + `timings.ts` |
| 组件 | `src/kit/*`（Clip/Puppet/Sub/BigText/Stamp/WeirdMeter/Backdrop/Voice/Sfx/CueCtx/lineWindows） |
| 幕型 | `src/scenes/*`（OpeningHook/Reaction/Versus/Escalation/Steps/Final/Card/Evidence） |
| 脚本 | `scripts/{prep,tts,timings,lint,hook-report}.mjs` |
| 素材 | `public/common/{puppet,sfx,bgm}` · `public/episodes/<slug>/{clips,frames,tts,bg,shots}` |

## 3. 密钥

只走 `.env` 或环境变量：`FISH_API_KEY`、`FISH_VOICE_ID`。不写入仓库、不贴进对话。

## 4. 现在做到哪（2026-12-22）

- `01-mudpig` 洗泥猪是第 03 期，在制。保留素材目录和合成 ID。v2 句窗为估时，需要新配音后重算。
- `02-wariwari` 掰筷子：成片 `out/02-wariwari.mp4`，封面 `out/cover-02-wariwari.png`。
- 旧工程同样标 03，按 slug 区分，不自动重排其他期次。`03-hanakakusen` 帮同事祛黑头：成片 `out/03-hanakakusen.mp4`，封面 `out/cover-03-hanakakusen.png`。黄灯选题。踩坑已入 `husky-standard.md` §15。
- 画面开关：`isLaidLayout(slug)`（当前全开）。封面四行字走 `cover.premise/hero/tail/deed/archiveNo`；右侧品牌角为 L 竖轨（非旋转楔形）。