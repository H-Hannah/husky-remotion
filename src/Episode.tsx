import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import type {Episode as Ep, Scene} from './types';
import {PigEffects} from './episodes/01-mudpig/PigEffects';
import {PigScenes, PigTransition} from './episodes/01-mudpig/PigScenes';
import {pigTimeline, type Shot} from './episodes/01-mudpig/cut';
import {OpeningHook} from './scenes/OpeningHook';
import {Reaction} from './scenes/Reaction';
import {Versus} from './scenes/Versus';
import {Escalation} from './scenes/Escalation';
import {Steps} from './scenes/Steps';
import {Final} from './scenes/Final';
import {SlugCtx} from './kit/Clip';
import {Sfx} from './kit/Sfx';
import {Voice} from './kit/Voice';
import {lineWindows} from './kit/lineWindows';
import {CueCtx, TalkCtx} from './kit/CueCtx';
import {Backdrop} from './kit/Backdrop';
import {Card} from './scenes/Card';
import {Evidence} from './scenes/Evidence';
import {AUDIO, MOTION} from './theme';

const SceneSwitch: React.FC<{scene: Scene}> = ({scene}) => {
  switch (scene.type) {
    case 'opening-hook': return <OpeningHook scene={scene} />;
    case 'reaction':     return <Reaction scene={scene} />;
    case 'versus':       return <Versus scene={scene} />;
    case 'escalation':   return <Escalation scene={scene} />;
    case 'steps':        return <Steps scene={scene} />;
    case 'final':        return <Final scene={scene} />;
    case 'card':     return <Card scene={scene} />;
    case 'evidence': return <Evidence scene={scene} />;
    default:             return null;
  }
};

// 幕时长 = max(手填 total 下限, 语音总长, 60)；
// reaction / escalation 的录屏按 rate 快进塞进这个时长（不剪）。
const resolve = (ep: Ep) => {
  const F = 30;
  return ep.scenes.map((s) => {
    const voice =
      (s.voiceStart ?? 6) +
      (s.lines ?? []).reduce(
        (a, l) => a + Math.round((ep.timings?.[`${s.id}-${l.id}`] ?? 0) * F) + 6,
        0,
      ) +
      12;

    let total = Math.max(s.total ?? 0, voice + (s.listenFrames ?? 0), 60);
    const clips = s.clips ?? [];
    const clipFrames = clips.reduce((a, c) => a + c.frames, 0);
    const lined = clips.length > 0 && clips.every((c) => (c.forLines?.length ?? 0) > 0);

    // 按口播句窗对齐的录屏：口播窗不够就拉长播窗 + 整幕；rate 卡在 0.5–2.5，绝不截断
    if (lined && (s.type === 'reaction' || s.type === 'escalation')) {
      const wins = lineWindows(s.lines, Math.max(total, 10_000), 6, 12, s.id, ep.timings);
      let cursor = 0;
      const mapped = clips.map((c, i) => {
        const span = wins.filter((w) => c.forLines!.includes(w.line.id));
        const naturalFrom = span.length ? span[0].from : cursor;
        const voEnd = span.length ? Math.max(...span.map((w) => w.to)) : naturalFrom;
        // 首截从 0 起播，避免幕头几帧只剩 Backdrop
        const from = i === 0 ? 0 : Math.max(naturalFrom, cursor);
        let playDur = Math.max(1, voEnd - from);
        let rate = c.frames / playDur;
        if (rate > 2.5) {
          playDur = Math.ceil(c.frames / 2.5);
          rate = c.frames / playDur;
        } else if (rate < 0.5) {
          rate = 0.5;
          playDur = Math.ceil(c.frames / 0.5);
        }
        const played = Math.max(1, Math.round(c.frames / rate));
        const cueTo = Math.max(from + played, voEnd);
        cursor = from + played;
        return {...c, rate, cueFrom: from, cueTo};
      });
      // 末截会定格到幕尾；只需给盖章 / 大字留出弹出时间，不再垫出空白 Backdrop
      const pad = s.stamp || s.weirdMeter ? 48 : s.bigtext && s.bigtextLine == null ? 18 : 12;
      total = Math.max(total, cursor + pad);
      return {...s, total: total + (s.tail ?? 0), clips: mapped};
    }

    let rate = 1;
    if (clipFrames > 0 && (s.type === 'reaction' || s.type === 'escalation')) {
      rate = Math.min(2.5, Math.max(0.5, clipFrames / Math.max(1, total - 12)));
      total = Math.max(total, Math.ceil(clipFrames / rate) + 12);
    } else if (clipFrames > 0) {
      total = Math.max(total, clipFrames + 12);
    }
    // 结尾爪印：跟末句口播同步打字(2帧/字)，打完再定格；不要只靠百分比尾巴
    if (s.type === 'final' && (s.bigtexts?.length ?? 0) > 3) {
      const pawLen = [...(s.bigtexts![3] ?? '')].length;
      const pawNeed = pawLen * 2 + 36;
      total = Math.max(total, voice + pawNeed);
    }
    total += s.tail ?? 0;

    return {
      ...s,
      total,
      clips: s.clips?.map((c) => ({...c, rate})),
    };
  });
};

export const timeline = (ep: Ep): Shot[] => {
  if (ep.slug === '01-mudpig') return pigTimeline(ep);
  let cursor = 0;
  return resolve(ep).map(scene => {
    const from = cursor;
    cursor += scene.total;
    return {scene, from};
  });
};

const planLength = (plan: Shot[]) =>
  plan.reduce((end, s) => Math.max(end, s.from + s.scene.total), 0);

export const episodeFrames = (ep: Ep) => planLength(timeline(ep));

export const EpisodeComp: React.FC<{ep: Ep}> = ({ep}) => {
  const pig = ep.slug === '01-mudpig';
  const plan = React.useMemo(() => timeline(ep), [ep]);
  const duration = planLength(plan);

  // 旁白结束后留出三秒水声，彩蛋揭晓前让配乐停一拍。
  const rests = plan.flatMap(({scene, from}, i) => {
    const end = from + scene.total;
    if (scene.listenFrames) {
      const beforeCut = plan[i + 1]?.from ?? end;
      return [[beforeCut - scene.listenFrames, end]];
    }
    if (scene.type === 'evidence' && scene.voiceStart) return [[from, from + scene.voiceStart]];
    return [];
  });
  const music = (frame: number) => {
    const level = rests.reduce((gain, [start, end]) =>
      Math.min(gain, Math.max(0, start - frame, frame - end) / MOTION.pig.look), 1);
    const fade = Math.max(0, Math.min(1, (duration - 1 - frame) / MOTION.pig.glide));
    return level * fade * 0.055;
  };

  return (
    <CueCtx.Provider value={{slug: ep.slug, timings: ep.timings}}>
      <SlugCtx.Provider value={ep.slug}>
        <AbsoluteFill style={{background: '#0A0A0A'}}>
          {ep.bgm ? <Audio src={staticFile(ep.bgm)} loop loopVolumeCurveBehavior="extend" volume={pig ? music : AUDIO.bgm} /> : null}

          {plan.map(({scene, from, cut}, i) => {
            const wins = lineWindows(scene.lines, scene.total, scene.voiceStart ?? 6, 12, scene.id, ep.timings);
            return (
              <Sequence key={scene.id} from={from} durationInFrames={scene.total} name={scene.id}>

                {/* 转场音效 */}
                {i > 0 && !pig ? <Sfx src="common/sfx/whoosh.wav" at={0} volume={0.35} dur={20} /> : null}

                <PigTransition cut={cut} rackOut={plan[i + 1]?.cut === 'focus'} total={scene.total}>
                  {/* 品牌底：永远垫在最底层，只在 0–940 的舞台区，字幕条保持纯黑 */}
                  <Sequence
                    from={scene.bgFrom ?? 0}
                    durationInFrames={Math.max(1, (scene.bgTo ?? scene.total) - (scene.bgFrom ?? 0))}
                  >
                    <Backdrop img={scene.bg ?? ep.bg} />
                  </Sequence>

                  {/* 旁白：一句一个文件，窗口按音频时长 */}
                  {wins.map((w) => (
                    <Voice
                      key={`v-${scene.id}-${w.line.id}`}
                      src={ep.tts ? `episodes/${ep.slug}/tts/${scene.id}-${w.line.id}.mp3` : undefined}
                      gain={pig ? 0.58 : AUDIO.voice}
                      at={w.from}
                      dur={w.to - w.from}
                    />
                  ))}

                  {/* 场景内容（Puppet 靠 TalkCtx 判断在不在说话） */}
                  <TalkCtx.Provider value={wins}>
                    {pig ? <>
                      <PigScenes scene={scene}><SceneSwitch scene={scene} /></PigScenes>
                      <PigEffects scene={scene} />
                    </> : <SceneSwitch scene={scene} />}
                  </TalkCtx.Provider>
                </PigTransition>

              </Sequence>
            );
          })}
        </AbsoluteFill>
      </SlugCtx.Provider>
    </CueCtx.Provider>
  );
};