// Das Modell: acht Achsen eines Gefühls, zwei Größen des Kontexts, und der
// Energiehaushalt, der daraus folgt. Alle Bildgrößen werden hier berechnet.
// Die Gewichte (0.5, 0.6, 0.8, 0.35, 0.15 usw.) sind Setzungen, keine Messwerte.

import { feelingColor, oklch, rgba } from './color';

/** Achsen des Gefühls */
export type AxisKey = 'V' | 'E' | 'M' | 'H' | 'A' | 'T' | 'B' | 'C';
/** Kontext: Umfeld (R) und Reserve (K). Beides ist kein Teil des Gefühls. */
export type ContextKey = 'R' | 'K';
export type Key = AxisKey | ContextKey;
export type AxisCoords = Record<AxisKey, number>;
export type Coords = Record<Key, number>;

export interface EmotionPoint {
  id: string;
  layer: 1 | 2 | 3;
  coords: AxisCoords;
  /** Umfeld, falls es zur Beschreibung gehört (z. B. Einsamkeit) */
  R?: number;
  /** Reserve, falls sie zur Beschreibung gehört (z. B. Apathie) */
  K?: number;
}

export const AXIS_KEYS: AxisKey[] = ['V', 'E', 'M', 'H', 'A', 'T', 'B', 'C'];
export const CONTEXT_KEYS: ContextKey[] = ['R', 'K'];
export const ALL_KEYS: Key[] = [...AXIS_KEYS, ...CONTEXT_KEYS];
/** Die vier Achsen, mit denen der Atlas startet: die drei stärksten Dimensionen der Forschung und die Weite */
export const CORE_AXES: AxisKey[] = ['V', 'E', 'M', 'B'];

export const RANGE: Record<Key, { min: number; max: number }> = {
  V: { min: -100, max: 100 },
  E: { min: 0, max: 100 },
  M: { min: 0, max: 100 },
  H: { min: 0, max: 100 },
  A: { min: -100, max: 100 },
  T: { min: -100, max: 100 },
  B: { min: 0, max: 100 },
  C: { min: -100, max: 100 },
  R: { min: 0, max: 100 },
  K: { min: 0, max: 100 }
};

/** Ab diesem Anteil der Achsenspanne gilt ein Unterschied als deutlich (Vergleich, Kapazität) */
export const CLEAR_DIFFERENCE = 0.2;

export const R_DEFAULT = 50;
export const K_DEFAULT = 100;

/** Ausgangspunkt der Seite: kein Gefühl vorgegeben */
export const NEUTRAL: Coords = { V: 0, E: 40, M: 50, H: 40, A: 0, T: 0, B: 40, C: 0, R: R_DEFAULT, K: K_DEFAULT };

export const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (x: number) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};
export const axisNorm = (key: Key, value: number) => clamp((value - RANGE[key].min) / (RANGE[key].max - RANGE[key].min));

export const withContext = (c: AxisCoords & Partial<Record<ContextKey, number>>): Coords => ({
  ...c,
  R: c.R ?? R_DEFAULT,
  K: c.K ?? K_DEFAULT
});

export const coordsOf = (em: EmotionPoint): Coords => ({ ...em.coords, R: em.R ?? R_DEFAULT, K: em.K ?? K_DEFAULT });

export type Model = ReturnType<typeof derive>;

export function derive(c: Coords) {
  const v = c.V / 100;
  const eRaw = c.E / 100;
  const h = c.H / 100;
  const a = c.A / 100;
  const t = c.T / 100;
  const b = c.B / 100;
  const cz = c.C / 100;
  const pw = c.M / 100;
  const r = c.R / 100;
  const k = (c.K ?? K_DEFAULT) / 100;

  // Aktivierung braucht Reserve: Wer erschöpft ist, kann sie nicht aufrechterhalten
  const e = eRaw * (0.3 + 0.7 * k);

  // --- Energiehaushalt -----------------------------------------------------
  // Abwehr: eine enge Grenze kostet erst dann Panzerung, wenn Unlust oder Ungewissheit sie abriegeln muss
  const defenseNeed = clamp(0.12 + 0.88 * clamp(Math.max(0, -v) * 1.1 + h * 0.7 * (1 - 0.4 * Math.max(0, v))));
  const S = (1 - b) * defenseNeed;
  const U = h * (1 - 0.6 * b); // Ungewissheit kostet vor allem den, der allein kontrollieren muss
  // Kampf gegen das Unangenehme; er kostet mehr, wenn man sich der Lage nicht gewachsen fühlt
  const F = clamp(Math.max(0, -v) * (0.4 + 0.6 * Math.abs(a)) * (1.25 - 0.5 * pw));
  const wS = 0.5 * S;
  const wU = 0.5 * U;
  const wF = 0.6 * F;
  const keep = (1 - wS) * (1 - wU) * (1 - wF);
  const bound = 1 - keep;
  const wSum = wS + wU + wF || 1;
  const shell = (bound * wS) / wSum;
  const fog = (bound * wU) / wSum;
  const fight = (bound * wF) / wSum;

  const give = keep * b * b * 0.8; // was zu anderen fließt
  const leak = give * (1 - r); // trifft Verschlossene und kommt nicht zurück
  const gain = give * r * Math.max(0, v); // kommt von Offenen verstärkt zurück
  const avail = keep - leak;
  const net = gain - leak - 0.35 * bound + 0.15 * keep;

  // Intensität: wie weit der Zustand von der Ruhe entfernt ist. Tiefe Trauer ist
  // intensiv, obwohl sie wenig Energie hat; Apathie ist flach. (Setzung)
  const intensity = Math.sqrt((v * v + e * e + a * a + h * h) / 4);

  // --- Bildgrößen ----------------------------------------------------------
  const { L, Ch, hue } = feelingColor(v, e);
  const pulseHz = 0.1 + 1.7 * Math.pow(e, 1.5); // Atemtempo (0,1 Hz) bis schneller Puls (1,8 Hz)
  const K = Math.max(0, -v) * e * (0.4 + 0.6 * Math.max(0, a)); // Kantigkeit
  const sag = Math.max(0, -v) * (1 - e); // Absinken
  const trem = h * e * Math.max(0, -v); // Zittern

  return {
    v, e, eRaw, h, a, t, b, cz, r, pw, k,
    keep, bound, shell, fog, fight, give, leak, gain, avail, net, intensity,
    L, Ch, hue, pulseHz, K, sag, trem
  };
}

// --- Gewöhnung --------------------------------------------------------------
// Ein Gefühl ist eine Lage im Vergleich zu dem, was man erwartet; und die Erwartung
// lernt (vgl. Joffily & Coricelli 2013: Gefühle aus der Abweichung von der Erwartung).
// Wer lange in einer Lage bleibt, verschiebt seinen Bezugspunkt dorthin. Daraus folgt:
//   - Anpassung: Dieselbe Lage fühlt sich mit der Zeit schwächer an, aber nicht ganz
//     neutral (unvollständige Anpassung; Diener, Lucas & Scollon 2006).
//   - Gegenreaktion: Endet die Lage, kippt das Gefühl kurz ins Gegenteil, weil der
//     Bezugspunkt noch auf der alten Lage steht (Solomon & Corbit 1974).
//   - Rückweg: Der Bezugspunkt wandert zur neuen Lage; man kommt aus der Gewöhnung heraus.
//   - Sensibilisierung: Unangenehmes, das man weder vorhersehen noch beeinflussen kann,
//     wird mit der Zeit eher stärker als schwächer (Groves & Thompson 1970: Gewöhnung und
//     Sensibilisierung als zwei Gegenprozesse).
// Gewöhnung betrifft Valenz und Energie, den Kern des Empfindens. Die übrigen Achsen
// beschreiben den Aufbau der Lage und bleiben, wie sie sind. Alle Gewichte sind Setzungen.

/** Bezugspunkt, an den man sich gewöhnt hat (in Achseneinheiten). Zustandsgröße wie die Reserve. */
export interface Habit {
  V: number;
  E: number;
}
/** Ruhelage, zu der der Bezugspunkt ohne Erfahrung steht */
export const HABIT_BASE: Habit = { V: 0, E: 40 };
export const HABIT = {
  /** wie viel einer dauerhaften Lage man höchstens „wegerwartet“ (Valenz, Energie) */
  alphaV: 0.5,
  alphaE: 0.6,
  /** wie stark Sensibilisierung die Anpassung umkehren kann */
  beta: 0.3,
  /** Lerntempo des Bezugspunkts je Modellsekunde (Zeitkonstante 20 s) */
  rate: 0.05
};

/** Sensibilisierung: unangenehm, unvorhersehbar und nicht beeinflussbar zugleich (0..1) */
export function sensitization(c: Coords) {
  return clamp(Math.max(0, -c.V / 100) * (c.H / 100) * (1 - c.M / 100));
}

/** Wirksamer Anpassungsanteil: positiv = Gewöhnung, negativ = Sensibilisierung */
export function adaptationGain(c: Coords, alpha = HABIT.alphaV) {
  return alpha - (alpha + HABIT.beta) * sensitization(c);
}

/** Wie schnell der Bezugspunkt nachzieht: Unvorhersehbares lernt man langsamer */
export const adaptationRate = (c: Coords) => HABIT.rate * (1 - 0.8 * (c.H / 100));

/** Was tatsächlich empfunden wird: die Lage im Vergleich zum Bezugspunkt */
export function felt(c: Coords, habit: Habit = HABIT_BASE): Coords {
  return {
    ...c,
    V: clamp(c.V - adaptationGain(c, HABIT.alphaV) * (habit.V - HABIT_BASE.V), RANGE.V.min, RANGE.V.max),
    E: clamp(c.E - adaptationGain(c, HABIT.alphaE) * (habit.E - HABIT_BASE.E), RANGE.E.min, RANGE.E.max)
  };
}

/** Der Bezugspunkt zieht der Lage nach */
export function habitStep(c: Coords, habit: Habit, dtSeconds: number): Habit {
  const k = 1 - Math.exp(-adaptationRate(c) * dtSeconds);
  return { V: habit.V + (c.V - habit.V) * k, E: habit.E + (c.E - habit.E) * k };
}

/** Wie weit man sich an die jetzige Lage gewöhnt hat (0 = neu, 1 = ganz) */
export function habituation(c: Coords, habit: Habit) {
  const dv = c.V - HABIT_BASE.V;
  const de = c.E - HABIT_BASE.E;
  const span = Math.hypot(dv, de);
  if (span < 1) return 0;
  return clamp(((habit.V - HABIT_BASE.V) * dv + (habit.E - HABIT_BASE.E) * de) / (span * span));
}

// Zeitraffer: Reserve, Umfeld und (wenn mitgeführt) Gewöhnung verändern sich (Modellannahme).
// Die Lage bleibt gleich; was sich ändert, sind Reserve, Umfeld und der Bezugspunkt.
// Gezählt wird das Empfundene: Wer sich gewöhnt hat, verbraucht weniger.
// Ohne Körper (body = 0) erschöpft und erholt sich nichts: Die Reserve bleibt, wie sie ist.
export const LAPSE = { kK: 0.16, kR: 0.3, threshold: 0.14, speed: 2.5 };

export interface LapseOptions {
  /** 1 = mit Körper (Reserve leert und füllt sich), 0 = ohne */
  body?: number;
  /** Bezugspunkt der Gewöhnung; ohne Angabe wird keine Gewöhnung gerechnet */
  habit?: Habit;
}

export function lapseStep(c: Coords, dtSeconds: number, options: LapseOptions = {}) {
  const body = clamp(options.body ?? 1);
  const m = derive(options.habit ? felt(c, options.habit) : c);
  const dK = body * LAPSE.kK * (m.e * m.net + 0.04 * (1 - m.e));
  const opening = Math.max(0, m.give * m.e * Math.max(0, m.v) - LAPSE.threshold) * (1 - m.r);
  const closing = 0.8 * (1 - m.b) * Math.max(0, -m.v) * m.e * Math.max(0, m.a) * m.r;
  const dR = LAPSE.kR * (opening - closing);
  const next: Coords = {
    ...c,
    K: clamp(c.K + dK * 100 * dtSeconds, 0, 100),
    R: clamp(c.R + dR * 100 * dtSeconds, 0, 100)
  };
  const habit = options.habit ? habitStep(c, options.habit, dtSeconds) : undefined;
  return { next, dK, dR, habit };
}

export function axisDistance(c1: AxisCoords, c2: AxisCoords) {
  let sum = 0;
  for (const key of AXIS_KEYS) {
    const d = (c1[key] - c2[key]) / (RANGE[key].max - RANGE[key].min);
    sum += d * d;
  }
  const dist = Math.sqrt(sum);
  return { dist, similarity: Math.round(clamp(1 - dist / 1.7) * 100) };
}

/** Farbe eines Gefühls für Punkte und Listen */
export function emotionColor(coords: AxisCoords, alpha = 1) {
  const m = derive(withContext(coords));
  return rgba(oklch(m.L, m.Ch, m.hue), alpha);
}

/** Stufe 0..4 einer Achse für die Beschreibung in Worten */
export const levelIndex = (key: Key, value: number) => Math.round(axisNorm(key, value) * 4);
