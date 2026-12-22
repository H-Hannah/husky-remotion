// 用法：node scripts/dump-lines.mjs 02-wariwari
import fs from 'node:fs';

const slug = process.argv[2];
const src = fs.readFileSync(`src/episodes/${slug}/episode.ts`, 'utf8');

const scenes = [...src.matchAll(/id:\s*'([\w-]+)'/g)].map((m) => ({ id: m[1], idx: m.index }));
const out = [];
scenes.forEach((s, i) => {
  const end = i + 1 < scenes.length ? scenes[i + 1].idx : src.length;
  const block = src.slice(s.idx, end);
  const re = /id:\s*(\d+),\s*\n?\s*text:\s*'((?:[^'\\]|\\.)*)',\s*\n?\s*say:\s*'((?:[^'\\]|\\.)*)'/g;
  for (const m of block.matchAll(re)) {
    const un = (t) => t.replace(/\\'/g, "'").replace(/\\\\/g, '\\');
    out.push({ id: `${s.id}-${m[1]}`, text: un(m[2]), say: un(m[3]) });
  }
});
fs.writeFileSync(`scripts/${slug}.lines.json`, JSON.stringify(out, null, 2));
console.log(`${out.length} lines → scripts/${slug}.lines.json`);