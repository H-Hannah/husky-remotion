# 哈士奇拆游
全平台运营先读 [最新运营背景](docs/operations.md) 和 [IP 设计状态](docs/ip-concepts.md)。

账号「哈士奇拆游」，栏目「拆游日记」。Remotion 工程，逻辑画布 1920×1080，导出 2560×1440、30fps。

怎么开工、硬约束和当前进度看 `AGENTS.md`。怎么跑命令看 `docs/ENGINEERING.md`。人设看 `docs/persona-guide.md`。

```bash
npm install
npx remotion studio
npx remotion render ep-<slug> out/<slug>.mp4 --scale=1.3333333333333333 --codec=h264 --crf=18
npx remotion still cover-<slug> out/cover-<slug>.png --scale=1.3333333333333333
```

`--scale` 必须写满 `1.3333333333333333`。写成 `1.3333` 时高度不是整数，渲染会报错。

## 创作入口

[账号策略与三个栏目](docs/account-strategy.md) · [首轮 20 个选题](docs/topics.md) · [人设](docs/persona-guide.md) · [每期输入包](docs/episode-input.md)

## 在制 · 第 03 期《洗泥猪》

保留原目录 `01-mudpig`。旧项目祛黑头也使用过 03，渲染请认准合成 ID。录屏、截图和公共素材已纳入 Git 的 `public/`，包含 `episodes/01-mudpig/shots/{before,after,iloveu}.jpg`。第 10、11、13、14 幕使用 `-v5`（9 句），前面 18 句沿用旧录音，配音脚本会跳过已有文件。本次重剪沿用全部 27 句配音，无需重新合成。无新版配音时，按草剪估值预览约 89.8 秒。

镜头节奏在 `src/episodes/01-mudpig/cut.ts`。转场的交叠帧只计一次，口播按本地 `timings.ts` 排序，清洗录屏最高 1.55 倍速。

### 无旁白预览

运行 `npm run dev` 选择 `preview-01-mudpig`，保留游戏声、音乐、音效和新版字幕。仓库中的旧旁白与新稿不匹配。导出预览可执行

```bash
npx remotion render preview-01-mudpig out/03-mudpig-preview.mp4 --scale=0.5 --crf=20
```

### 正式配音与输出

首次配音时，在项目根目录执行 `cp -n .env.example .env`（macOS / Linux），或在 Cursor 中复制模板并命名为 `.env`。已有文件请保留。填写 Fish Audio 的 `FISH_API_KEY` 和之前使用的音色 ID `FISH_VOICE_ID`，可选的 `FISH_MODEL` 可以留空。Git 会忽略 `.env`。

设置 Fish 环境变量并安装 ffprobe 后，从根目录执行以下步骤。确认 27 条新版口播全部生成后再重算句窗，避免覆盖草剪估值。

```bash
node --env-file=.env scripts/tts.mjs 01-mudpig
node scripts/timings.mjs 01-mudpig
node scripts/lint.mjs 01-mudpig
node scripts/hook-report.mjs 01-mudpig
npx remotion studio
```

选择 `ep-01-mudpig`，核对三秒纯水声、转身道谢后两张对照图同时入场、I ♥ U 先于口播出现，以及末尾自嘲和互动两拍。确认后执行：

```bash
npx remotion render ep-01-mudpig out/03-mudpig.mp4 --scale=1.3333333333333333 --codec=h264 --crf=18
```

## 角色表演

见[哈士奇表演与表情包](docs/husky-acting.md)。在 Studio 选择 `husky-stickers`，运行 `node scripts/stickers.mjs` 导出透明 PNG 和循环 WebP。
