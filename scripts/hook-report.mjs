import {requireTopic} from './topics.mjs';
// 用法：node scripts/hook-report.mjs 02-wariwari
import fs from 'node:fs';

const slug = process.argv[2] || '02-wariwari';
requireTopic(slug);
const src = fs.readFileSync(`src/episodes/${slug}/episode.ts`, 'utf8');
const timingsSrc = fs.existsSync(`src/episodes/${slug}/timings.ts`)
  ? fs.readFileSync(`src/episodes/${slug}/timings.ts`, 'utf8') : '';
// 未配音的幕也计入草剪时长，实测值覆盖对应的估时。
const draft = src.match(/timings:\s*\{([^}]*)\}/)?.[1] ?? '';
const durations = [draft, timingsSrc].join('\n');
const timings = Object.fromEntries([...durations.matchAll(/['"]([\w-]+)['"]:\s*([\d.]+)/g)].map((m) => [m[1], Number(m[2])]));

const BAN = ['猎奇', '恶心', '精神污染', '家人们', '宝子们', '教你', '一起进步', '太离谱了'];
const TONES = ['curious','challenging','teasing','amused','deadpan','annoyed','mock-shocked','proud','excited','smug'];
const grab = (k) => (src.match(new RegExp(`${k}:\\s*'((?:[^'\\\\]|\\\\.)*)'`)) || [])[1] || '';
const fails = [], warns = [];

// 四字段
for (const k of ['hook', 'killer', 'next']) if (!grab(k) || grab(k).length < 4) fails.push(`四字段缺：${k}`);
const score = Number((src.match(/score:\s*(\d)/) || [])[1]);
if (![1,2,3,4,5].includes(score)) fails.push(`score=${score}（要 1–5）`);

// 逐幕逐句
const scenes = [...src.matchAll(/id:\s*'([\w-]+)'/g)].map((m) => ({id: m[1], idx: m.index}));
let n = 0, chars = 0, voice = 0;
for (let i = 0; i < scenes.length; i++) {
  const end = i + 1 < scenes.length ? scenes[i + 1].idx : src.length;
  const block = src.slice(scenes[i].idx, end);
  const re = /id:\s*(\d+),\s*\n?\s*text:\s*'((?:[^'\\]|\\.)*)'(?:,[\s\S]{0,120}?tone:\s*'([^']*)')?/g;
  let sceneVoice = 6 + 12;
  for (const m of block.matchAll(re)) {
    n++;
    const text = m[2];
    chars += [...text].length;
    sceneVoice += Math.round((timings[`${scenes[i].id}-${m[1]}`] ?? 0) * 30) + 6;
    if ([...text].length > 26) fails.push(`字幕超 26 字：${scenes[i].id}-${m[1]}  ${text}`);
    for (const w of BAN) if (text.includes(w)) fails.push(`禁用词「${w}」：${scenes[i].id}-${m[1]}`);
    if (m[3] && !m[3].split(',').every((x) => TONES.includes(x.trim()))) fails.push(`tone 越界：${scenes[i].id}-${m[1]}  ${m[3]}`);
  }
  voice += Math.max(sceneVoice, 60);
}
const sec = voice / 30;
if (sec > 150) fails.push(`总时长 ${sec.toFixed(0)}s > 150s`);
else if (sec > 120) warns.push(`总时长 ${sec.toFixed(0)}s > 120s`);
else if (sec < 60) warns.push(`总时长 ${sec.toFixed(0)}s < 60s`);

// 人设签名
const all = src;
if (!/评论区|点名/.test(all)) fails.push('缺「评论区点名」');
if (!/下期/.test(all)) fails.push('缺「下期预告」');
if (!/作为一只狗|狗视角|狗都/.test(all)) warns.push('没有狗视角吐槽');
if (!/哈士奇/.test(all)) warns.push('没出现口癖/自称');

// 密度
const dense = chars / Math.max(1, sec);
if (dense < 2.5) warns.push(`字数密度偏低 ${dense.toFixed(1)} 字/s`);
if (dense > 9) warns.push(`字数密度偏高 ${dense.toFixed(1)} 字/s`);

console.log(`—— hook-report · ${slug} ——`);
console.log(`句数 ${n} ｜ 语音估算总长 ${sec.toFixed(0)}s ｜ 密度 ${dense.toFixed(1)} 字/s`);
warns.forEach((w) => console.log('WARN', w));
fails.forEach((f) => console.log('FAIL', f));
if (!fails.length) console.log('✓ PASS');
process.exit(fails.length ? 1 : 0);