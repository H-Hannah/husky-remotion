import {createContext, useContext} from 'react';
import type {Line, Scene} from '../types';
import {lineWindows} from './lineWindows';

export const CueCtx = createContext<{slug: string; timings?: Record<string, number>}>({slug: '', timings: undefined});
export type Cue = {line: Line; from: number; to: number};
export const TalkCtx = createContext<Cue[]>([]);

export const useCues = (scene: Scene) => {
  const {timings} = useContext(CueCtx);
  return lineWindows(scene.lines, scene.total, scene.voiceStart ?? 6, 12, scene.id, timings);
};