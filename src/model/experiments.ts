// Geführte Übergänge und Zeitraffer-Szenarien. Texte stehen in den Sprachdateien.
// Start- und Zielgefühle kommen direkt aus emotions.ts, damit keine Koordinaten doppelt gepflegt werden.
import { emotionCoords } from './emotions';
import { withContext, type Coords } from './model';

export interface ExperimentDef {
  id: string;
  durationMs: number;
  steps: Array<{ progress: number; coords: Coords }>;
}

const WUT = emotionCoords('wut');
const AGAPE = emotionCoords('agape');
const LIEBE_GELEBT = emotionCoords('liebe_gelebt');

export const EXPERIMENTS: ExperimentDef[] = [
  {
    id: 'exp_a',
    durationMs: 11000,
    steps: [
      { progress: 0, coords: WUT },
      { progress: 0.45, coords: withContext({ V: -75, E: 60, M: 45, H: 35, A: 0, T: -30, B: 25, C: 50 }) },
      { progress: 1, coords: emotionCoords('trauer') }
    ]
  },
  {
    id: 'exp_b',
    durationMs: 11000,
    steps: [
      { progress: 0, coords: emotionCoords('panik') },
      { progress: 0.5, coords: withContext({ V: -10, E: 80, M: 5, H: 94, A: -60, T: 10, B: 55, C: 30 }) },
      { progress: 1, coords: emotionCoords('ehrfurcht') }
    ]
  },
  {
    id: 'exp_c',
    durationMs: 11000,
    steps: [
      { progress: 0, coords: WUT },
      { progress: 0.5, coords: emotionCoords('frustration') },
      { progress: 1, coords: emotionCoords('schuld') }
    ]
  },
  {
    id: 'exp_r',
    durationMs: 13000,
    steps: [
      { progress: 0, coords: AGAPE },
      { progress: 0.5, coords: { ...AGAPE, V: 90, H: 30, A: 20, R: 55 } },
      { progress: 1, coords: { ...AGAPE, V: 80, M: 45, H: 60, A: 40, R: 10 } }
    ]
  }
];

export const LAPSE_SCENARIOS: Array<{ id: 'voll' | 'halb' | 'wut'; coords: Coords }> = [
  { id: 'voll', coords: { ...LIEBE_GELEBT, K: 100 } },
  { id: 'halb', coords: { ...LIEBE_GELEBT, K: 50 } },
  { id: 'wut', coords: { ...WUT, R: 70 } }
];
