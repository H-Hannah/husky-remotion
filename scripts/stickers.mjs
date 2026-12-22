// 生成透明表情包。运行前需安装支持 libwebp_anim 的 ffmpeg。
import {execFileSync} from 'node:child_process';
import {copyFileSync, mkdirSync} from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderFrames, selectComposition} from '@remotion/renderer';
import path from 'node:path';

const outputDir = path.resolve('out/sticker-frames');
const dest = path.resolve('out/husky-stickers');
mkdirSync(dest, {recursive: true});
const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, browserExecutable, id:'husky-stickers'});
const {names, framesPerSticker} = composition.props;
if (names.length * framesPerSticker !== composition.durationInFrames) throw Error('表情数量和总帧数不匹配');
await renderFrames({
  composition, serveUrl, browserExecutable, outputDir, inputProps:{}, imageFormat:'png',
  concurrency: 3, onStart: () => console.log('Rendering', composition.durationInFrames),
  onFrameUpdate: () => {},
});
const digits = String(composition.durationInFrames - 1).length;
for (const [i, name] of names.entries()) {
  const start = i * framesPerSticker;
  const file = path.join(dest, String(i + 1).padStart(2, '0') + '-' + name);
  copyFileSync(path.join(outputDir, 'element-' + String(start + 16).padStart(digits, '0') + '.png'), file + '.png');
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(composition.fps),
    '-start_number', String(start), '-i', path.join(outputDir, 'element-%0' + digits + 'd.png'),
    '-frames:v', String(framesPerSticker), '-c:v', 'libwebp_anim', '-quality', '88', '-loop', '0', file + '.webp']);
  console.log(file);
}
