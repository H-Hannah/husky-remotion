import type {Episode, Scene} from '../../types';
import {lineWindows} from '../../kit/lineWindows';
import {MOTION} from '../../theme';

const M = MOTION.pig;
export type Cut = 'match' | 'wash' | 'chapter' | 'focus';
const cuts: Partial<Record<string, Cut>> = {
  s02: 'chapter',
  s03: 'match',
  s04: 'wash',
  s05: 'focus',
  s06: 'focus',
  s07: 'wash',
  s08: 'focus',
  s09: 'focus',
  s10: 'wash',
  s11: 'chapter',
  s13: 'wash',
  s14: 'chapter',
};
export type Shot = {scene: Scene; from: number; cut?: Cut};
const cutFor = (scene?: Scene) => scene && cuts[scene.id.slice(0, 3)];

// 每个转场只计一次。前幕说完再过渡，后幕入场后才开口，水声随实拍交叠。
export const pigTimeline = (ep: Episode): Shot[] => {
  let cursor = 0;
  return ep.scenes.map((s, i) => {
    const cut = i ? cutFor(s) : undefined;
    const next = cutFor(ep.scenes[i + 1]);
    const enter = cut ? M[cut] : 0;
    const exit = next ? M[next] : 0;
    const voiceStart = s.voiceStart ?? enter + M.settle;
    const lines = s.lines?.map((l) => ({pauseAfter: M.pause, ...l}));
    const wins = lineWindows(lines, Math.max(s.total, 10_000), voiceStart, 0, s.id, ep.timings);
    const tail = next ? exit + M.settle : M.endHold;
    const spoken = wins.at(-1)?.to ?? voiceStart;
    const result = s.type === 'versus';
    const limit = result ? M.resultRate : s.type === 'steps' ? 1 : M.maxRate;
    const minPlay = Math.ceil((s.clips?.[0]?.frames ?? 0) / limit);
    const needed = spoken + tail + (s.listenFrames ?? 0);
    const total = Math.max(s.total, minPlay, needed + (result ? Math.max(0, minPlay - wins[1].from) : 0));

    // 短配音多出的时间留在动作之间，避免字幕说完还在快放。V9 道谢后再讲对照图。
    if (lines && lines.length > 1) {
      const extra = total - needed;
      const gaps = result ? 1 : lines.length - 1;
      for (let j = 0; j < gaps; j++) {
        lines[j].pauseAfter += Math.floor(extra / gaps) + (j < extra % gaps ? 1 : 0);
      }
    }
    const clips = s.clips?.map((c) => {
      const play = result ? wins[1].from + total - needed : total;
      const rate = Math.max(0.5, c.frames / play);
      const waterFade: [number, number] = [enter || M.settle, result ? M.glide : exit || M.settle];
      return {...c, rate, waterFade};
    });
    const from = cursor;
    cursor += total - exit;
    return {scene: {...s, voiceStart, total, lines, clips}, from, cut};
  });
};
