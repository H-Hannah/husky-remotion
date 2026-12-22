import type {Episode} from '../types';
import {episode01} from './01-mudpig/episode';
import {episode02} from './02-wariwari/episode';
import {episode03} from './03-hanakakusen/episode';
import {assertEpisode} from '../assertEpisode';

export const episodes: Episode[] = [episode01, episode02, episode03];
episodes.forEach(assertEpisode);
