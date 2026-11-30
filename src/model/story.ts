// Die Scroll-Story: zehn Kapitel, jedes eine Folge von Zielzuständen für das Bild.
// Die Zustände stammen aus den Gefühlen (emotions.ts) und den Übergängen
// (experiments.ts); Texte stehen in den Sprachdateien (dict.story.chapters).

import { EMOTIONS, emotionCoords as em } from './emotions';
import { EXPERIMENTS, LAPSE_SCENARIOS } from './experiments';
import { HABIT_BASE, NEUTRAL, RANGE, axisDistance, felt, lapseStep, type AxisKey, type Coords, type Habit } from './model';
import { KIND_T, surpriseCoords } from './surprise';

export interface StoryStep {
  /** Zielzustand des Bildes */
  coords: Coords;
  /** 1 = mit Körper, 0 = ohne (Kapitel 6 und 7) */
  body: number;
  /** 0 = Mensch, 1 = Maßstab einer Super-KI (Kapitel 7) */
  scale: number;
  /** Kapitel 2: welche Achse dieser Schritt dreht; der Text kommt dann aus dict.axes */
  axis?: AxisKey;
  /** Zeitraffer ab coords, so viele Modellsekunden lang */
  lapseSeconds?: number;
  /** Kapitel 3: Stelle auf der Kurve der Überraschung (0..1) */
  surprise?: number;
  /** Kapitel 3: hier lässt sich die Stelle selbst verschieben */
  slider?: boolean;
  /** Kein „am nächsten“ anzeigen: Der Zustand ist bewusst neutral, kein bestimmtes Gefühl */
  neutral?: boolean;
}

export type ChapterId = 'intro' | 'human' | 'axes' | 'derive' | 'limit' | 'love' | 'ai' | 'super' | 'we' | 'you';

export interface StoryChapter {
  id: ChapterId;
  /** Gedankenexperiment: wird in der Oberfläche als spekulativ markiert */
  speculative: boolean;
  steps: StoryStep[];
}

const exp = (id: string, step: number) => ({ ...EXPERIMENTS.find((e) => e.id === id)!.steps[step].coords });
const lapse = (id: 'voll' | 'halb' | 'wut') => ({ ...LAPSE_SCENARIOS.find((s) => s.id === id)!.coords });

/** Kapitel 2: Ausgangspunkt ist der neutrale Zustand; jeder Schritt stellt eine Achse an einen Pol */
export const axisPole = (axis: AxisKey, pole: 'left' | 'right'): Coords => ({
  ...NEUTRAL,
  [axis]: pole === 'left' ? RANGE[axis].min : RANGE[axis].max
});
const AXIS_ORDER: AxisKey[] = ['V', 'E', 'M', 'H', 'A', 'T', 'B', 'C'];

/** Ruhiger Atem: neutral, mit wenig Energie (Puls etwa 0,25 Hz) */
const CALM: Coords = { ...NEUTRAL, E: 20 };
const FANATISMUS = em('fanatismus');
const human = (coords: Coords, extra: Partial<StoryStep> = {}): StoryStep => ({ coords, body: 1, scale: 0, ...extra });
const machine = (coords: Coords, scale: number, extra: Partial<StoryStep> = {}): StoryStep => ({
  // Ohne Körper gibt es keine Erschöpfung: Reserve voll, damit sie die Aktivierung nicht dämpft
  coords: { ...coords, K: 100 },
  body: 0,
  scale,
  ...extra
});
const surprise = (t: number, extra: Partial<StoryStep> = {}): StoryStep => human(surpriseCoords(t), { surprise: t, ...extra });

/** Dauer eines Zeitraffers in Modellsekunden; danach steht das Bild still */
export const LAPSE_SECONDS = 50;
/** Modellsekunden je Zehntelsekunde: doppelt so schnell wie im Atlas, damit ein Schritt nicht zu lang wird */
export const LAPSE_TICK = 0.5;

export const STORY: StoryChapter[] = [
  { id: 'intro', speculative: false, steps: [human(CALM, { neutral: true })] },
  { id: 'human', speculative: false, steps: [human(em('gelassenheit')), human(em('furcht'))] },
  {
    id: 'axes',
    speculative: false,
    steps: [human(NEUTRAL, { neutral: true }), ...AXIS_ORDER.map((axis) => human(axisPole(axis, 'right'), { axis }))]
  },
  {
    id: 'derive',
    speculative: false,
    steps: [
      surprise(KIND_T.fear),
      surprise(KIND_T.unhappiness),
      surprise(KIND_T.hope),
      surprise(KIND_T.disappointment),
      surprise(KIND_T.relief, { slider: true })
    ]
  },
  {
    id: 'limit',
    speculative: false,
    steps: [
      human(em('panik')),
      human(em('panik'), { lapseSeconds: LAPSE_SECONDS }),
      machine(em('panik'), 0.6)
    ]
  },
  {
    id: 'love',
    speculative: false,
    steps: [
      human(exp('exp_r', 0)),
      // Dieselbe Offenheit, nur das Umfeld schließt sich (exp_r ändert nebenbei weitere Achsen)
      human({ ...exp('exp_r', 0), R: 10 }),
      human(lapse('voll'), { lapseSeconds: LAPSE_SECONDS }),
      human(lapse('halb'), { lapseSeconds: LAPSE_SECONDS })
    ]
  },
  {
    id: 'ai',
    speculative: false,
    // Eine angezapfte Reserve, damit ihr Ring sichtbar ist, bevor er mit dem Körper verschwindet
    steps: [human({ ...em('neugier'), K: 80 }), machine(em('neugier'), 0), machine(em('neugier'), 0)]
  },
  {
    id: 'super',
    speculative: true,
    steps: [machine(em('multiskalen_empathie'), 1), machine(em('tiefzeit_spannung'), 1), machine(em('ontologischer_schwindel'), 1)]
  },
  {
    id: 'we',
    speculative: false,
    steps: [
      human(FANATISMUS),
      human({ ...FANATISMUS, B: 100 }),
      human(em('agape')),
      human({ ...em('agape'), R: 10 })
    ]
  },
  { id: 'you', speculative: false, steps: [human(NEUTRAL, { neutral: true })] }
];

/** Alle Schritte in einer Reihe, wie sie beim Scrollen nacheinander kommen */
export const STORY_STEPS = STORY.flatMap((chapter, c) => chapter.steps.map((step, s) => ({ chapter: c, step: s, ...step })));

/** Wie viele Textabsätze ein Kapitel in den Sprachdateien braucht (Achsenschritte nehmen ihren Text aus dict.axes) */
export const textStepCount = (chapter: StoryChapter) => chapter.steps.filter((s) => !s.axis).length;

export function nearestEmotions(coords: Coords) {
  return EMOTIONS.map((e) => ({ em: e, ...axisDistance(coords, e.coords) })).sort((a, b) => a.dist - b.dist);
}

/**
 * Zeitraffer mit dem vollständigen Modell: Reserve (nur mit Körper), Umfeld und Gewöhnung.
 * Liefert die Lage, den Bezugspunkt der Gewöhnung und das Empfundene.
 */
export function runLapse(start: Coords, seconds: number, dt = LAPSE_TICK, body = 1) {
  let c = start;
  let habit: Habit = { ...HABIT_BASE };
  let minK = c.K;
  for (let t = 0; t < seconds; t += dt) {
    const r = lapseStep(c, dt, { body, habit });
    c = r.next;
    habit = r.habit!;
    minK = Math.min(minK, c.K);
  }
  return { ...c, habit, felt: felt(c, habit), minK };
}
