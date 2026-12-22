# 哈士奇表演与表情包

## 选动作

在 Studio 打开 `husky-stickers` 顺序看 12 个动作。每个 40 帧，20 fps，循环导出时每个 2 秒。正片按 30 fps 播放相同动作，节奏更短。角色的耳朵、蓝眼睛、护目镜、背带裤沿用现有原画。

| act | 表情包 | 表演 | 使用时机 |
|---|---|---|---|
| inspect | 让我看看 | 探身，举放大镜 | 新线索，查死角 |
| doubt | 你确定？ | 歪头，问号 | 反常规则 |
| refuse | 我不干！ | 摇头摆爪 | 提出无理要求 |
| gasp | 啊？还有？ | 惊跳，惊叹线 | 突然翻面 |
| panic | 救命啊！ | 抱头摇晃 | 老板发消息 |
| tears | 又加班… | 下沉，掉眼泪 | 自己挖坑 |
| proud | 拿捏了 | 歪头，闪光 | 嘴硬或验收成功 |
| cheer | 下班啦！ | 举爪跳起 | 以为要收工 |
| blush | 心动了 | 微微低头，飘心 | 告白彩蛋 |
| rage | 谁改的？ | 炸毛抖动 | 强迫症发作 |
| wait | 在吗？ | 前倾，省略号 | 等待回应 |
| again | 再来一局 | 偷笑，飘心 | 打脸收尾 |

## 正片使用

在 `episode.ts` 的口播句末添加字段，保留 id、text、say、tone 的顺序。

```ts
{id: 2, text: '完了，洗出感情了。', say: '完了，洗出感情了。', tone: 'amused', act: 'blush'},
```

- 一句只放一个主反应。反转留到揭晓那句，安静段落让录屏自己说话。
- 优先级为 act、face、幕上的 emo。表情延续到下一句，动作只触发一次。用 face 可单独指定表情。疑惑、震惊和抱头固定嘴型，避免异构原画交替造成闪跳。
- 两套原画位于 `public/common/puppet` 与 `public/common/stickers`。新增组合改 `src/kit/acting.tsx` 的 roles，公用动效参数改 `src/theme.ts`。旧编号保持顺序，新动作追加到末尾。
- 封面特写版支持 `cover.act` 选同款角色表情。检查 320×180 缩略图中五官、动作词及游戏主体。

## 生成与复用

安装项目依赖和带 libwebp_anim 编码器的 FFmpeg，在根目录执行 `node scripts/stickers.mjs`。自备 Chromium 时可以通过环境变量 `REMOTION_BROWSER_EXECUTABLE` 指定可执行文件。

导出到 `out/husky-stickers/`，每款含 512×512 透明 PNG 和循环 WebP。中间帧位于 `out/sticker-frames/`，再次运行会更新同名输出。输出目录不入 Git。正片直接读取原画和动作配置，无需预先导出贴纸。
