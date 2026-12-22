# 哈士奇拆游

账号「哈士奇拆游」，栏目「拆游日记」。Remotion 工程，逻辑画布 1920×1080，导出 2560×1440、30fps。

怎么开工、硬约束和当前进度看 `AGENTS.md`。怎么跑命令看 `docs/ENGINEERING.md`。人设看 `docs/persona-guide.md`。

```bash
npm install
npx remotion studio
npx remotion render ep-<slug> out/<slug>.mp4 --scale=1.3333333333333333 --codec=h264 --crf=18
npx remotion still cover-<slug> out/cover-<slug>.png --scale=1.3333333333333333
```

`--scale` 必须写满 `1.3333333333333333`。写成 `1.3333` 时高度不是整数，渲染会报错。

已有期次：`01-mudpig` 洗泥猪（保留），`02-wariwari` 掰筷子（成片在 `out/`）。下一期是《帮同事祛黑头》。
