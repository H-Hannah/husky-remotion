import type {Episode} from './types';

export const assertEpisode = (ep: Episode) => {
  const errs: string[] = [];
  if (!ep.slug) errs.push('slug 缺');
  if (!ep.hook || ep.hook.length < 4) errs.push('hook 缺/太短');
  if (!ep.killer || ep.killer.length < 4) errs.push('killer 缺/太短');
  if (![1, 2, 3, 4, 5].includes(ep.score as number)) errs.push('score 必须是 1–5 的整数');
  if (!ep.next) errs.push('next 缺');

  for (const s of ep.scenes) {
    if (!s.id || !s.type || !s.total) errs.push(`scene ${s.id ?? '?'} 字段不全`);
    for (const l of s.lines ?? []) {
      if ([...l.text].length > 26) errs.push(`${s.id}-${l.id} 字幕 ${[...l.text].length} 字 > 26`);
      if (l.say) {
        const n = (l.say.match(/<stress>/g) ?? []).length;
        const m = (l.say.match(/<slow>/g) ?? []).length;
        if (n > 1 || m > 1) errs.push(`${s.id}-${l.id} stress/slow 超 1 个`);
        if (l.say.replace(/<\/?(stress|slow|emphasis)>/g, '') !== l.text)
          errs.push(`${s.id}-${l.id} say 去掉标签后要和 text 完全一致`);
      }
    }
  }
  if (errs.length) throw new Error('episode 检查失败：\n' + errs.join('\n'));
};