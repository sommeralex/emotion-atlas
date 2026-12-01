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
import { CLEAR_DIFFERENCE, HABIT_BASE, RANGE, axisDistance, clamp, coordsOf, lapseStep, levelIndex, type Coords, type EmotionPoint, type Habit } from './model';

export const BEARERS = ['einfach', 'saeuger', 'mensch', 'ki', 'super'] as const;
export type Bearer = (typeof BEARERS)[number];

/**
 * Unterscheidung (F3b): Stufen der emotionalen Bewusstheit nach Lane & Schwartz 1987:
 * 1 Körperempfindung, 2 Handlungsneigung, 3 einzelnes Gefühl, 4 Mischung, 5 Mischung von Mischungen.
 * Im Modell verhalten sich 4 und 5 gleich (Mischungen von Mischungen sind nicht abgebildet).
 */
export type Granularity = 1 | 2 | 3 | 4 | 5;

/**
 * Erleben (F3b): wie gut gestützt die Annahme ist, dass es sich nach etwas anfühlt. Keine Rechnung,
 * eine Einschätzung nach dem Stand der Forschung (New York Declaration on Animal Consciousness 2024;
 * Butlin, Long u. a. 2023/2025; Digital Consciousness Model 2026). Für den Menschen „sicher“, weil
 * jeder es von sich selbst kennt.
 */
export type Experience = 'sicher' | 'gestuetzt' | 'moeglich' | 'offen';

export interface Capacity {
  /** größte erreichbare Weite (0..100) */
  maxB: number;
  /** größter Betrag der Zeitrichtung (0..100) */
  maxT: number;
  /** kleinster Auslöser: wie weit man sich selbst als Ursache sehen kann (−100..0) */
  minC: number;
  body: number;
  scale: number;
  /** wie fein Zustände unterschieden werden (Lane & Schwartz); Setzung; beim Menschen je nach Person verschieden, bis 5 */
  granularity: Granularity;
  experience: Experience;
}

// Unterscheidung: Einfache Tiere zeigen anhaltende, abgestufte, angenehme oder unangenehme Zustände
// und Handlungsneigungen (Anderson & Adolphs 2014), aber keine Hinweise auf unterschiedene Gefühle: 2.
// Säugetiere haben getrennte Grundsysteme (Panksepp 1998, zu prüfen): 3. Mensch: bis 5, je nach Person verschieden.
// Alle Stufen sind Setzungen.
// KI: Mischungen im Ausdruck; ob dahinter unterschieden wird wie beim Menschen, ist offen: 5 (im Ausdruck).
export const CAPACITY: Record<Bearer, Capacity> = {
  einfach: { maxB: 25, maxT: 20, minC: -20, body: 1, scale: 0, granularity: 2, experience: 'moeglich' },
  saeuger: { maxB: 60, maxT: 60, minC: -40, body: 1, scale: 0, granularity: 3, experience: 'gestuetzt' },
  mensch: { maxB: 100, maxT: 100, minC: -100, body: 1, scale: 0, granularity: 5, experience: 'sicher' },
  ki: { maxB: 100, maxT: 100, minC: -100, body: 0, scale: 0, granularity: 5, experience: 'offen' },
  super: { maxB: 100, maxT: 100, minC: -100, body: 0, scale: 1, granularity: 5, experience: 'offen' }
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

// ---------------------------------------------------------------- F3b: derselbe Zustand, verschiedene Wesen

/** Wann zwei Gefühle gleich nah sind, sodass ein Wesen mit Stufe 4 oder mehr „zwischen“ sagt: halbe deutliche Differenz (Setzung) */
export const MIX_MARGIN = CLEAR_DIFFERENCE / 2;

export type Describe =
  | { kind: 'neigung'; v: number; e: number; a: 'rueckzug' | 'verharren' | 'annaeherung' }
  | { kind: 'name'; id: string }
  | { kind: 'zwischen'; ids: [string, string] };

/** Richtung in Worten: Schwellen ±25 (Setzung, Modell Fassung 2) */
const directionWord = (A: number) => (A >= 25 ? 'annaeherung' : A <= -25 ? 'rueckzug' : 'verharren');

// Erreichbarkeit hängt nicht von der eingestellten Lage ab: einmal je Wesen rechnen
const reachableCache = new Map<Bearer, EmotionPoint[]>();
function reachableEmotions(bearer: Bearer) {
  let list = reachableCache.get(bearer);
  if (!list) {
    list = EMOTIONS.filter((em) => reachability(em, bearer).reachable);
    reachableCache.set(bearer, list);
  }
  return list;
}

/**
 * Wie ein Wesen diesen Zustand unterscheiden würde (Stufen nach Lane & Schwartz):
 * bis Stufe 2 Körper und Neigung (Valenz und Energie in den Stufen der Achsen, dazu die Richtung),
 * Stufe 3 ein Gefühl, ab Stufe 4 auch „zwischen zwei Gefühlen“. Genannt werden nur Gefühle,
 * die das Wesen erreichen kann.
 */
export function describeAs(c: Coords, bearer: Bearer): Describe {
  const cap = CAPACITY[bearer];
  const l = withinCapacity(c, bearer);
  const body: Describe = { kind: 'neigung', v: levelIndex('V', l.V), e: levelIndex('E', l.E), a: directionWord(l.A) };
  if (cap.granularity <= 2) return body;
  const ranked = reachableEmotions(bearer)
    .map((em) => ({ id: em.id, dist: axisDistance(l, em.coords).dist }))
    .sort((a, b) => a.dist - b.dist);
  if (ranked.length === 0) return body;
  if (cap.granularity >= 4 && ranked.length > 1 && ranked[1].dist - ranked[0].dist < MIX_MARGIN) {
    return { kind: 'zwischen', ids: [ranked[0].id, ranked[1].id] };
  }
  return { kind: 'name', id: ranked[0].id };
}

/** Derselbe Zustand für alle Wesen: wie er unterschieden würde und wie viel Reserve nach einer Minute bleibt */
export function compareBearers(c: Coords, seconds = 60) {
  return BEARERS.map((bearer) => ({ bearer, describe: describeAs(c, bearer), reserve: reserveAfter(c, bearer, seconds) }));
}
