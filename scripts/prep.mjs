import {requireTopic} from './topics.mjs';
// 用法：node scripts/prep.mjs 02-dogfood
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const slug = process.argv[2];
requireTopic(slug);
const dir = path.join('public/episodes', slug);
const clipsDir = path.join(dir, 'clips');
fs.mkdirSync(path.join(dir, 'frames'), {recursive: true});

for (const f of fs.readdirSync(clipsDir).filter((x) => x.endsWith('.mp4'))) {
  const p = path.join(clipsDir, f);
  const out = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=duration', '-of', 'json', p]).toString());
  const dur = Number(out.streams[0].duration);
  const frames = Math.round(dur * 30);
  const name = f.replace('.mp4', '');
  console.log(`${name}  ${dur.toFixed(2)}s  frames:${frames}`);
  execFileSync('ffmpeg', ['-y', '-ss', String(Math.min(0.2, dur / 2)), '-i', p,
    '-frames:v', '1', '-q:v', '2', path.join(dir, 'frames', `${name}.jpg`)]);
}