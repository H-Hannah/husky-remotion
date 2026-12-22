import {requireTopic} from './topics.mjs';
// 用法：FISH_API_KEY=xxx node scripts/tts.mjs 02-wariwari <reference_id>
import fs from 'node:fs';
import path from 'node:path';

const slug  = process.argv[2] || '02-wariwari';
requireTopic(slug);
const FORCE = process.argv.includes('--force');
const only  = (process.argv.find((a) => a.startsWith('--only=')) || '').split('=')[1];
const VOICE = process.argv[3] || process.env.FISH_VOICE_ID;
const MODEL = process.env.FISH_MODEL || 's3-pro-free';   // 想白嫖可设 s3-pro-free
const OUT   = `public/episodes/${slug}/tts`;

if (!process.env.FISH_API_KEY) { console.error('缺少 FISH_API_KEY'); process.exit(1); }
if (!VOICE) { console.error('缺少 reference_id（第 2 个参数或 FISH_VOICE_ID）'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });

// 从 episode.ts 抽 (sceneId, lineId, say)
const src = fs.readFileSync(`src/episodes/${slug}/episode.ts`, 'utf8');
const scenes = [...src.matchAll(/id:\s*'([\w-]+)'/g)].map((m) => ({ id: m[1], idx: m.index }));
const items = [];
scenes.forEach((s, i) => {
  const end = i + 1 < scenes.length ? scenes[i + 1].idx : src.length;
  const block = src.slice(s.idx, end);
  const re = /id:\s*(\d+),\s*\n?\s*text:\s*'((?:[^'\\]|\\.)*)',\s*\n?\s*say:\s*'((?:[^'\\]|\\.)*)'/g;
  for (const m of block.matchAll(re)) {
    items.push({ name: `${s.id}-${m[1]}`, say: m[3].replace(/\\(.)/g, '$1') });
  }
});
console.log(items.length, 'lines');

for (const it of items) {
  const out = path.join(OUT, `${it.name}.mp3`);
  if (only && !it.name.startsWith(only)) continue;
  if (fs.existsSync(out) && !FORCE) continue;                       // 断点续跑
  const text = it.say.replace(/<\/?(stress|slow|emphasis)>/g, '');
  const res = await fetch('https://api.fish.audio/v1/tts', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.FISH_API_KEY}`,
      'Content-Type': 'application/json',
      model: MODEL,
    },
    body: JSON.stringify({
      text,
      reference_id: VOICE,
      format: 'mp3',
      language: 'zh-CN',
      prosody: { speed: 1.3 },
    }),
  });
  if (!res.ok) {
    console.error('✗', it.name, res.status, await res.text());
    process.exit(1);
  }
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
  console.log('✓', out);
}