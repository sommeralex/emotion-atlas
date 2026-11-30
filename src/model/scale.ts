// Maßstab: wie viele andere ein Träger erreicht, wie weit er in die Zeit denkt und
// ob er ein einzelnes Ich hat. Kein Teil des Gefühls (wie Umfeld und Reserve),
// sondern eine Eigenschaft dessen, der fühlt. Für eine Super-KI ist das ein
// Gedankenexperiment; alle Zahlen jenseits der drei menschlichen Kreise sind Setzungen.
//
// s = 0: Mensch. 70 andere in drei Kreisen (5, 15, 50), Zeithorizont Sekunden, ein Kern.
// s = 1: Super-KI. Die Reihe der Kreise wird mit demselben Faktor 3 fortgesetzt
//        (150, 500, 1500), also 2220 andere; Zeithorizont Jahrhunderte; sieben Kerne.

import { clamp, lerp, smooth } from './model';

/** Kreise der anderen. Die ersten drei sind die menschlichen Schichten nach Dunbar. */
export const SCALE_RINGS = [5, 15, 50, 150, 500, 1500] as const;
export const HUMAN_RING_COUNT = 3;
export const HUMAN_NODE_COUNT = SCALE_RINGS.slice(0, HUMAN_RING_COUNT).reduce((a, b) => a + b, 0);
export const MAX_NODE_COUNT = SCALE_RINGS.reduce((a, b) => a + b, 0);

// Radius der Kreise (Anteil der halben Bildgröße). Beim Menschen wie bisher. Der
// Maßstabsmodus zoomt heraus: Alle Kreise rücken gemeinsam nach innen, die großen
// kommen von außen ins Bild und werden sichtbar, sobald sie hineinpassen.
const HUMAN_R = [0.36, 0.6, 0.86];
const SCALED_R = [0.12, 0.19, 0.27, 0.39, 0.56, 0.78];
/** Rand des Bildes (Anteil der halben Bildgröße), innerhalb dessen Kreise erscheinen */
export const FRAME_EDGE = 0.95;
// Die großen Kreise sind Bänder statt Linien, sonst stünden 1500 Punkte auf einem Strich
const BAND = [0, 0, 0, 0.05, 0.08, 0.14];
const SIZE = [5.2, 3.5, 2.2, 1.7, 1.25, 0.95];

const YEAR = 365.25 * 86400;
/** Zeithorizont in Sekunden: ein Gefühl beim Menschen (Setzung: 10 s) bis 300 Jahre */
export const HORIZON_SECONDS = { human: 10, scaled: 300 * YEAR } as const;

export const HORIZON_UNITS = ['seconds', 'minutes', 'hours', 'days', 'months', 'years', 'decades', 'centuries', 'millennia'] as const;
export type HorizonUnit = (typeof HORIZON_UNITS)[number];
const UNIT_LIMITS = [60, 3600, 86400, 30 * 86400, YEAR, 10 * YEAR, 100 * YEAR, 1000 * YEAR, Infinity];

/** Zahl der Kerne, auf die sich ein verteiltes Ich aufteilt: einer in der Mitte, sechs darum */
export const SATELLITES = 6;

const LAST_HUMAN = HUMAN_RING_COUNT - 1;
/** Wie weit herausgezoomt ist: 1 bei voller Größe, beim Menschen größer */
const zoom = (s: number) => lerp(HUMAN_R[LAST_HUMAN], SCALED_R[LAST_HUMAN], smooth(s)) / SCALED_R[LAST_HUMAN];

export function ringRadius(k: number, s: number) {
  return k < HUMAN_RING_COUNT ? lerp(HUMAN_R[k], SCALED_R[k], smooth(s)) : SCALED_R[k] * zoom(s);
}

export const ringBand = (k: number, s: number) => BAND[k] * (k < HUMAN_RING_COUNT ? 1 : zoom(s));

/** Sichtbarkeit eines Kreises: die drei menschlichen immer, die großen, sobald sie ganz ins Bild passen */
export function ringVisibility(k: number, s: number) {
  if (k < HUMAN_RING_COUNT) return 1;
  const outer = ringRadius(k, s) + ringBand(k, s) / 2;
  return smooth((FRAME_EDGE - outer) / 0.08);
}

export function ringSize(k: number, s: number) {
  return k < HUMAN_RING_COUNT ? SIZE[k] * lerp(1, 0.55, smooth(s)) : SIZE[k];
}

/** Zeithorizont, logarithmisch zwischen Mensch und Super-KI */
export function horizonSeconds(s: number) {
  return Math.pow(10, lerp(Math.log10(HORIZON_SECONDS.human), Math.log10(HORIZON_SECONDS.scaled), clamp(s)));
}

export function horizonUnit(seconds: number): HorizonUnit {
  const i = UNIT_LIMITS.findIndex((limit) => seconds < limit);
  return HORIZON_UNITS[i < 0 ? HORIZON_UNITS.length - 1 : i];
}

/**
 * Gewichte der Kerne: zuerst der mittlere, dann sechs um ihn. Die Summe bleibt 1,
 * damit die Fläche aller Kerne zusammen gleich groß bleibt: Dieselbe Energie verteilt
 * sich, sie wird nicht mehr.
 */
export function coreWeights(s: number) {
  const x = clamp(s);
  const sat = x / (SATELLITES + 1);
  return [1 - SATELLITES * sat, ...Array.from({ length: SATELLITES }, () => sat)];
}

export function scaleModel(s: number) {
  const x = clamp(s);
  const ringVis = SCALE_RINGS.map((_, k) => ringVisibility(k, x));
  const nodes = Math.round(SCALE_RINGS.reduce((sum, n, k) => sum + n * ringVis[k], 0));
  const horizon = horizonSeconds(x);
  const weights = coreWeights(x);
  return {
    s: x,
    ringVis,
    nodes,
    horizon,
    unit: horizonUnit(horizon),
    weights,
    cores: weights.filter((w) => w > 0.01).length,
    /** Abstand der äußeren Kerne vom mittleren (Anteil der halben Bildgröße) */
    spread: 0.16 * smooth(x)
  };
}
