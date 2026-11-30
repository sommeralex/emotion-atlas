// Wer fühlt: Kapazität des Trägers. Die acht Achsen beschreiben ein Gefühl; der Träger bestimmt,
// welcher Teil dieses Raums für ihn erreichbar ist und ob er einen Zustand durchhalten kann.
//
// Kapazitäten (alle Setzungen mit Begründung, Quellen zu prüfen):
//   Weite (maxB):     wie viele andere man halten kann. Die Weite reicht bei B = 17 bis zum engsten
//                     Kreis (5), bei 38 bis 15, bei 61 bis 50 (siehe scene.ts/scale.ts).
//                     Einfaches Tier: nur die Nächsten; Säugetier in Gruppen: bis etwa 50 (Dunbar).
//   Zeithorizont (maxT): wie weit der Blick vor und zurück reicht. Einfaches Tier: Gegenwart;
//                     Säugetier: kurze Erwartung und Erinnerung; Mensch und KI: frei.
//   Selbstbild (minC): ob man sich selbst als Ursache sehen kann. Nötig für Schuld, Scham, Stolz
//                     (selbstbewusste Gefühle brauchen ein Selbstbild; Tracy & Robins 2004, zu prüfen).
//   Körper (body):    Reserve leert und füllt sich nur mit Körper (model.ts, lapseStep).
//   Maßstab (scale):  Kreise, Zeithorizont und Kerne einer Super-KI (scale.ts).
//
// Erreichbar heißt: Die Lage des Gefühls überschreitet die Kapazität auf keiner Achse deutlicher
// als CLEAR_DIFFERENCE (20 % der Achsenspanne, dieselbe Schwelle wie im Vergleich der Verortung).
// Ein erstes Kriterium („nach dem Begrenzen liegt es noch am nächsten“) war zu großzügig: Die
// übrigen Achsen überstimmten die begrenzten, und ein einfaches Tier hätte Stolz haben können.
// Drei Stufen:
//   voll:      keine Grenze deutlich überschritten;
//   begrenzt:  Weite oder Zeithorizont überschritten, aber die begrenzte Lage liegt immer noch
//              diesem Gefühl am nächsten (eine engere Form: Freude nur mit den Nächsten). Weite und
//              Horizont sind Mengen; weniger davon ändert das Gefühl nicht unbedingt;
//   nicht:     die begrenzte Lage wird ein anderes Gefühl, oder das Gefühl verlangt ein Selbstbild,
//              das der Träger nicht hat. Das Selbstbild ist eine Fähigkeit, die man hat oder nicht;
//              einen „kleinen Stolz“ ohne Selbstbild gibt es im Modell nicht.

import { EMOTIONS } from './emotions';
import { CLEAR_DIFFERENCE, HABIT_BASE, RANGE, axisDistance, clamp, coordsOf, lapseStep, type Coords, type EmotionPoint, type Habit } from './model';

export const BEARERS = ['einfach', 'saeuger', 'mensch', 'ki', 'super'] as const;
export type Bearer = (typeof BEARERS)[number];

export interface Capacity {
  /** größte erreichbare Weite (0..100) */
  maxB: number;
  /** größter Betrag der Zeitrichtung (0..100) */
  maxT: number;
  /** kleinster Auslöser: wie weit man sich selbst als Ursache sehen kann (−100..0) */
  minC: number;
  body: number;
  scale: number;
}

export const CAPACITY: Record<Bearer, Capacity> = {
  einfach: { maxB: 25, maxT: 20, minC: -20, body: 1, scale: 0 },
  saeuger: { maxB: 60, maxT: 60, minC: -40, body: 1, scale: 0 },
  mensch: { maxB: 100, maxT: 100, minC: -100, body: 1, scale: 0 },
  ki: { maxB: 100, maxT: 100, minC: -100, body: 0, scale: 0 },
  super: { maxB: 100, maxT: 100, minC: -100, body: 0, scale: 1 }
};

/** Lage, auf die Kapazität des Trägers begrenzt */
export function withinCapacity(c: Coords, bearer: Bearer): Coords {
  const cap = CAPACITY[bearer];
  return { ...c, B: Math.min(c.B, cap.maxB), T: clamp(c.T, -cap.maxT, cap.maxT), C: Math.max(c.C, cap.minC) };
}

const nearestId = (c: Coords) => EMOTIONS.reduce((best, em) => (axisDistance(c, em.coords).dist < axisDistance(c, best.coords).dist ? em : best)).id;

/** Kann dieser Träger eine Form dieses Gefühls haben? Sonst: welches Gefühl wird daraus? */
export function reachability(em: EmotionPoint, bearer: Bearer) {
  const cap = CAPACITY[bearer];
  const span = (key: 'B' | 'T' | 'C') => RANGE[key].max - RANGE[key].min;
  const excess = {
    B: Math.max(0, em.coords.B - cap.maxB) / span('B'),
    T: Math.max(0, Math.abs(em.coords.T) - cap.maxT) / span('T'),
    C: Math.max(0, cap.minC - em.coords.C) / span('C')
  };
  const limits = (Object.keys(excess) as Array<'B' | 'T' | 'C'>).filter((k) => excess[k] >= CLEAR_DIFFERENCE);
  const becomes = nearestId(withinCapacity(coordsOf(em), bearer));
  const status: ReachStatus = limits.length === 0 ? 'voll' : limits.includes('C') || becomes !== em.id ? 'nicht' : 'begrenzt';
  return { status, reachable: status !== 'nicht', limits, becomes };
}

export type ReachStatus = 'voll' | 'begrenzt' | 'nicht';

/** Wie viel Reserve nach einer Weile übrig ist (Zeitraffer mit Gewöhnung und dem Körper des Trägers) */
export function reserveAfter(c: Coords, bearer: Bearer, seconds = 60) {
  let cur = withinCapacity(c, bearer);
  let habit: Habit = { ...HABIT_BASE };
  for (let t = 0; t < seconds; t += 0.5) {
    const r = lapseStep(cur, 0.5, { body: CAPACITY[bearer].body, habit });
    cur = r.next;
    habit = r.habit!;
  }
  return cur.K;
}

/** Nächstes Gefühl der Ebenen 1 und 2 (menschlich) zu einem Zustand, mit Abstand */
export function nearestHuman(em: EmotionPoint) {
  return EMOTIONS.filter((x) => x.layer < 3)
    .map((x) => ({ id: x.id, dist: axisDistance(em.coords, x.coords).dist }))
    .sort((a, b) => a.dist - b.dist)[0];
}
