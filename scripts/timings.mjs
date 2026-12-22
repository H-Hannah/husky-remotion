// 用法：node scripts/timings.mjs 02-wariwari
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const slug = process.argv[2];
const dir = `public/episodes/${slug}/tts`;
const map = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mp3'))) {
  const d = Number(execFileSync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${dir}/${f}`,
  ]).toString().trim());
  map[f.replace('.mp3', '')] = Math.round(d * 1000) / 1000;
}
fs.writeFileSync(
  `src/episodes/${slug}/timings.ts`,
  `// auto-generated: node scripts/timings.mjs ${slug}\nexport const timings: Record<string, number> = ${JSON.stringify(map, null, 2)};\n`,
);
console.log(Object.keys(map).length, 'durations →', `src/episodes/${slug}/timings.ts`);