// Geführte Übergänge und Zeitraffer-Szenarien. Texte stehen in den Sprachdateien.
import { withContext, type Coords } from './model';

export interface ExperimentDef {
  id: string;
  durationMs: number;
  steps: Array<{ progress: number; coords: Coords }>;
}

const WUT = withContext({ V: -75, E: 95, M: 80, H: 20, A: 95, T: 0, B: 20, C: 90 });

export const EXPERIMENTS: ExperimentDef[] = [
  {
    id: 'exp_a',
    durationMs: 11000,
    steps: [
      { progress: 0, coords: WUT },
      { progress: 0.45, coords: withContext({ V: -75, E: 60, M: 45, H: 35, A: 0, T: -30, B: 25, C: 50 }) },
      { progress: 1, coords: withContext({ V: -75, E: 20, M: 10, H: 20, A: -90, T: -80, B: 30, C: 10 }) }
    ]
  },
  {
    id: 'exp_b',
    durationMs: 11000,
    steps: [
      { progress: 0, coords: withContext({ V: -95, E: 100, M: 0, H: 98, A: -60, T: 20, B: 5, C: 20 }) },
      { progress: 0.5, coords: withContext({ V: -10, E: 80, M: 5, H: 94, A: -60, T: 10, B: 55, C: 30 }) },
      { progress: 1, coords: withContext({ V: 60, E: 65, M: 10, H: 90, A: -60, T: 0, B: 95, C: 40 }) }
    ]
  },
  {
    id: 'exp_c',
    durationMs: 11000,
    steps: [
      { progress: 0, coords: WUT },
      { progress: 0.5, coords: withContext({ V: -60, E: 70, M: 35, H: 35, A: 70, T: 0, B: 20, C: 0 }) },
      { progress: 1, coords: withContext({ V: -65, E: 55, M: 55, H: 25, A: 55, T: -75, B: 55, C: -90 }) }
    ]
  },
  {
    id: 'exp_r',
    durationMs: 13000,
    steps: [
      { progress: 0, coords: withContext({ V: 100, E: 60, M: 50, H: 5, A: 0, T: 0, B: 100, C: 0, R: 100 }) },
      { progress: 0.5, coords: withContext({ V: 90, E: 60, M: 50, H: 30, A: 20, T: 0, B: 100, C: 0, R: 55 }) },
      { progress: 1, coords: withContext({ V: 80, E: 60, M: 45, H: 60, A: 40, T: 0, B: 100, C: 0, R: 10 }) }
    ]
  }
];

const GOING_FIRST = { V: 60, E: 90, M: 60, H: 80, A: 85, T: 30, B: 100, C: 0 };

export const LAPSE_SCENARIOS: Array<{ id: 'voll' | 'halb' | 'wut'; coords: Coords }> = [
  { id: 'voll', coords: withContext({ ...GOING_FIRST, R: 15, K: 100 }) },
  { id: 'halb', coords: withContext({ ...GOING_FIRST, R: 15, K: 50 }) },
  { id: 'wut', coords: withContext({ V: -75, E: 95, M: 80, H: 20, A: 95, T: 0, B: 20, C: 90, R: 70 }) }
];
