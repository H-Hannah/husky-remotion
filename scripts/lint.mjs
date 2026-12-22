import {requireTopic} from './topics.mjs';
// 用法：node scripts/lint.mjs 02-wariwari
import fs from 'node:fs';

const slug = process.argv[2] || '02-wariwari';
requireTopic(slug);
const src = fs.readFileSync(`src/episodes/${slug}/episode.ts`, 'utf8');
let bad = 0;
const fail = (m) => { bad++; console.log('✗', m); };

// 顶层字段
const grab = (k) => (src.match(new RegExp(`${k}:\\s*'((?:[^'\\\\]|\\\\.)*)'`)) || [])[1];
const hook = grab('hook'), killer = grab('killer'), next = grab('next');
const score = Number((src.match(/score:\s*(\d)/) || [])[1]);
if (!hook || hook.length < 4) fail('hook 缺/太短');
if (!killer || killer.length < 4) fail('killer 缺/太短');
if (![1, 2, 3, 4, 5].includes(score)) fail(`score = ${score}（要 1–5 的整数）`);
if (!next) fail('next 缺');

// 每句（say 可选）
const scenes = [...src.matchAll(/id:\s*'([\w-]+)'/g)].map((m) => ({id: m[1], idx: m.index}));
let n = 0;
scenes.forEach((s, i) => {
  const end = i + 1 < scenes.length ? scenes[i + 1].idx : src.length;
  const block = src.slice(s.idx, end);
  const re = /id:\s*(\d+),\s*\n?\s*text:\s*'((?:[^'\\]|\\.)*)'(?:,\s*\n?\s*say:\s*'((?:[^'\\]|\\.)*)')?/g;
  for (const m of block.matchAll(re)) {
    n++;
    const id = `${s.id}-${m[1]}`;
    const text = m[2].replace(/\\(.)/g, '$1');
    const say = (m[3] ?? '').replace(/\\(.)/g, '$1');
    if ([...text].length > 26) fail(`${id}  ${[...text].length} 字  ${text}`);
    if (say) {
      const st = say.replace(/<\/?(stress|slow|emphasis)>/g, '');
      if (st !== text) fail(`${id} say≠text  text=${text}  say=${st}`);
      if ((say.match(/<stress>/g) || []).length > 1) fail(`${id} stress >1`);
      if ((say.match(/<slow>/g) || []).length > 1) fail(`${id} slow >1`);
    }
  }
});
console.log(`共 ${n} 句，问题 ${bad} 处`);