import type {Line} from '../types';

export const lineWindows = (
  lines: Line[] | undefined,
  total: number,
  startAt = 6,
  endPad = 12,
  sceneId?: string,
  timings?: Record<string, number>,
) => {
  if (!lines || lines.length === 0) return [];

  const hasAudio =
    !!timings && !!sceneId && lines.every((l) => (timings[`${sceneId}-${l.id}`] ?? 0) > 0);

  if (hasAudio) {
    const out = [];
    let cur = startAt;
    for (const line of lines) {
      const f = Math.round(timings![`${sceneId}-${line.id}`] * 30);
      out.push({line, from: cur, to: Math.min(total - endPad, cur + f)});
      cur += f + 6;                                   // 句间 6 帧
    }
    return out;
  }

  // 兜底：没音频时仍按字数分
  const span = total - startAt - endPad;
  const w = lines.map((l) => Math.max(4, l.text.length));
  const sum = w.reduce((a, b) => a + b, 0);
  let cur = startAt;
  return lines.map((line, i) => {
    const dur = Math.round((span * w[i]) / sum);
    const win = {line, from: cur, to: cur + dur};
    cur += dur;
    return win;
  });
};