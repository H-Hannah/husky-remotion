import fs from 'node:fs';
const slug = process.argv[2] || '02-wariwari';
const src = fs.readFileSync(`src/episodes/${slug}/episode.ts`, 'utf8');
const tSrc = fs.readFileSync(`src/episodes/${slug}/timings.ts`, 'utf8');
const timings = Object.fromEntries([...tSrc.matchAll(/"([\w-]+)":\s*([\d.]+)/g)].map(m => [m[1], Number(m[2])]));
const defs = Object.fromEntries([...src.matchAll(/const (L\d+|V\d+) = clip\('[^']+', '[^']+', ([\d.]+)\)/g)].map(m => [m[1], Math.round(Number(m[2]) * 30)]));

const scenes = [...src.matchAll(/id:\s*'([\w-]+)',\s*type:\s*'([\w-]+)'/g)].map(m => ({id: m[1], type: m[2], idx: m.index}));
scenes.forEach((s, i) => {
  const end = i + 1 < scenes.length ? scenes[i + 1].idx : src.length;
  const b = src.slice(s.idx, end);
  let voice = 18;
  for (const m of b.matchAll(/id:\s*(\d+),\s*\n?\s*text:/g)) voice += Math.round((timings[`${s.id}-${m[1]}`] ?? 0) * 30) + 6;
  let cf = 0;
  const c = b.match(/clips:\s*\[([^\]]*)\]/);
  if (c) for (const m of c[1].matchAll(/\b(L\d+|V\d+)\b/g)) cf += defs[m[1]] ?? 0;
  for (const m of b.matchAll(/cls:\s*'[^']+'[^}]*?frames:\s*(\d+)/g)) cf += Number(m[1]);
  const total = Math.max(60, voice);
  const rate = cf && ['reaction', 'escalation'].includes(s.type) ? Math.min(2.5, Math.max(0.5, cf / Math.max(1, total - 12))) : 1;
  const played = cf ? Math.round(cf / rate) : 0;
  const flag = cf && total - 12 > played + 12 ? '冻帧' : rate < 0.8 ? '慢放' : '正常';
  console.log(`${s.id.padEnd(16)} ${s.type.padEnd(13)} 语音${(voice/30).toFixed(1)}s 片段${(cf/30).toFixed(1)}s rate=${rate.toFixed(2)} 播完${(played/30).toFixed(1)}s ${flag}`);
});
