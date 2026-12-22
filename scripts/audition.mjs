// 用法：
//   FISH_API_KEY=xxx 
//   node scripts/audition.mjs <voice_id[,voice_id2,...]> "<text>" \
//        [--speed=1.08] [--tone="teasing, amused"] [--model=s3-pro] [--lang=zh-CN] [--out=名字]
//
// 例：
//   node scripts/audition.mjs 9e928f... "第五双——咔嚓。" --speed=1.15
//   node scripts/audition.mjs 9e928f... "第五双——咔嚓。" --tone="teasing, amused"
//   node scripts/audition.mjs idA,idB,idC "别学，我替你拆过了。"

import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
const flags = Object.fromEntries(
  argv.filter((a) => a.startsWith('--')).map((a) => {
    const [k, ...v] = a.replace(/^--/, '').split('=');
    return [k, v.length ? v.join('=') : true];
  }),
);
const pos = argv.filter((a) => !a.startsWith('--'));
const voiceArg = pos[0];
const text = pos[1];

if (!voiceArg || !text) {
  console.error('用法: node scripts/audition.mjs <voice_id[,voice_id2]> "<text>" [--speed=1.08] [--tone="teasing, amused"] [--out=name]');
  process.exit(1);
}

const voices = String(voiceArg).split(',').map((s) => s.trim()).filter(Boolean);
const speed = Number(flags.speed ?? 1.08);
const tone = flags.tone ? String(flags.tone) : '';
const model = String(flags.model ?? 's3-pro-free');
const lang = String(flags.lang ?? 'zh-CN');
const outDir = 'tmp/audition';
fs.mkdirSync(outDir, { recursive: true });

// 情绪提示：s3-pro 支持 [bracket] 自然语言指令；读不出来就把 --tone 去掉
const bodyText = tone ? `[${tone}] ${text}` : text;

let i = 0;
for (const v of voices) {
  i++;
  const tag = [
    v.slice(0, 6),
    `x${speed}`,
    tone ? tone.replace(/\s+/g, '_') : 'plain',
  ].join('-');
  const name = flags.out ? `${flags.out}${voices.length > 1 ? '-' + i : ''}` : tag;
  const out = path.join(outDir, `${name}.mp3`);

  const res = await fetch('https://api.fish.audio/v1/tts', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.FISH_API_KEY}`,
      'Content-Type': 'application/json',
      model,
    },
    body: JSON.stringify({
      text: bodyText,
      reference_id: v,
      format: 'mp3',
      language: lang,
      prosody: { speed },
    }),
  });
  if (!res.ok) {
    console.error('✗', v, res.status, await res.text());
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(out, buf);
  console.log('✓', out, `${buf.length} bytes`);
}

// T1='哈士奇今天又拆了一个怪游戏。'
// T2='这游戏叫《わりわり割り箸》，575 万人在玩。'
// T3='第五双——咔嚓。'
// T4='别学，我替你拆过了。'

// node scripts/audition.mjs <voiceA> "$T2"
// node scripts/audition.mjs <voiceB> "$T2"
// node scripts/audition.mjs <voiceC> "$T2"
// open tmp/audition

// 相同音色，不同速度
// T='这游戏叫《わりわり割り箸》，575 万人在玩。'
// for s in 0.95 1.05 1.15 1.25; do
//   node scripts/audition.mjs <voice_id> "$T" --speed=$s --out=sp-$s
// done
// open tmp/audition

// 相同音色，不同情绪
// for t in "teasing, amused" "deadpan" "mock-shocked"; do
//   node scripts/audition.mjs <voice_id> "第五双——咔嚓。" --tone="$t" --out=tone-$(echo $t | tr ' ' '_')
// done
// open tmp/audition

// 不同音色，相同文本
// node scripts/audition.mjs idA,idB,idC "别学，我替你拆过了。"