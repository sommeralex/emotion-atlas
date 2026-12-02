// F5: Stabile Zustände. Die Achsen wirken nach Regeln aus der Literatur aufeinander; Gefühle
// wären dann die stabilen Zustände (Attraktoren) dieser Bewegung (Lewis 2005).
//
// Festgeschrieben vor jeder Auswertung (PLAN.md, „F5: Regeln und Vorhersagen“). Was hier steht,
// wird nach dem Rechnen nicht mehr angepasst; eine geänderte Fassung wäre eine neue Vorregistrierung.
//
// Form (DynAffect, Kuppens, Oravecz & Tuerlinckx 2010): Jede Achse hat eine Ruhelage und wird von
// ihr angezogen; dazu kommt der Antrieb aus den anderen Achsen:
//   du/dt = (Ruhelage − u) + tanh(g · f(u))
// u ist die Lage auf −1 … 1 (Mitte der Achsenspanne = 0). f ist der gewichtete Mittelwert der
// Regelterme einer Achse. g (Verstärkung) liefert die Literatur nicht; es wird über einen Bereich
// gerechnet. Die Literatur liefert nur Richtungen, keine Stärken: Alle Gewichte sind 1 und werden
// in der Auswertung variiert.
//
// Gruppen (PLAN.md, „Gruppen statt einzelner Achsen“): Kern (V, E), Lage (H, T, B, C),
// Vermögen (M), Antwort (A). In Variante „Lage fest“ sind die Lage und die Valenz (als Bewertung,
// ob es gut oder schlecht für mich steht) Eingaben der Situation; Energie, Macht und Richtung
// stellen sich ein. In Variante „alles frei“ bewegen sich alle acht Achsen.
//
// Kein Zufall: Das Modell ist deterministisch.

import { AXIS_KEYS, NEUTRAL, RANGE, type AxisCoords, type AxisKey } from './model';
import type { Capacity } from './bearer';

export type U = Record<AxisKey, number>;

const mid = (k: AxisKey) => (RANGE[k].max + RANGE[k].min) / 2;
const half = (k: AxisKey) => (RANGE[k].max - RANGE[k].min) / 2;

export const toU = (c: AxisCoords): U => Object.fromEntries(AXIS_KEYS.map((k) => [k, (c[k] - mid(k)) / half(k)])) as U;
export const fromU = (u: U): AxisCoords => Object.fromEntries(AXIS_KEYS.map((k) => [k, mid(k) + u[k] * half(k)])) as AxisCoords;

const pos = (x: number) => Math.max(0, x);

/** Ein Regelterm: Name, Achse, auf die er wirkt, Quelle und Wert (−1 … 1). */
export interface Rule {
  id: string;
  axis: AxisKey;
  source: string;
  term: (u: U, ctx: { kLoss: number }) => number;
}

// Kurzschreibweisen: neg = wie unangenehm, mlow = wie ohnmächtig
const neg = (u: U) => pos(-u.V);

export const RULES: Rule[] = [
  // Valenz (Kern)
  { id: 'V+M', axis: 'V', source: 'Lazarus & Folkman 1984: Bewältigungspotenzial mildert das Unangenehme', term: (u) => u.M },
  { id: 'V-H', axis: 'V', source: 'Hirsh, Mar & Peterson 2012: Ungewissheit ist aversiv (psychologische Entropie)', term: (u) => -u.H },
  // Energie (Kern)
  { id: 'E+|V|', axis: 'E', source: 'Frijda 1988: Stärke der Bewertung bestimmt die Stärke des Gefühls', term: (u) => Math.abs(u.V) },
  { id: 'E+H', axis: 'E', source: 'Berlyne 1960: Neuheit und Ungewissheit aktivieren', term: (u) => u.H },
  { id: 'E+A', axis: 'E', source: 'Frijda 1986: Handlungsbereitschaft mobilisiert, Rückzug demobilisiert (Klinger 1975)', term: (u) => u.A },
  { id: 'E-ohnmacht', axis: 'E', source: 'Seligman 1975: Ohnmacht bei Unangenehmem senkt die Aktivierung', term: (u) => -neg(u) * pos(-u.M) },
  // Macht (Vermögen)
  { id: 'M+V', axis: 'M', source: 'Alloy & Abramson 1979; Lerner & Keltner 2001: angenehme Stimmung erhöht erlebte Kontrolle', term: (u) => u.V },
  { id: 'M-H', axis: 'M', source: 'Smith & Ellsworth 1985: Gewissheit und Kontrolle gehen zusammen', term: (u) => -u.H },
  { id: 'M+A', axis: 'M', source: 'Lerner & Keltner 2001: Handeln (Wut) stärkt das Kontrollerleben', term: (u) => u.A },
  { id: 'M-Verlust', axis: 'M', source: 'Hobfoll 1989: Verlust an Ressourcen wiegt schwerer als Gewinn', term: (_u, ctx) => ctx.kLoss },
  // Richtung (Antwort; Fassung 2: Rückzug / verharren / Annäherung)
  { id: 'A-Bewältigung', axis: 'A', source: 'Schneirla 1959; Lazarus & Folkman 1984: bei Unangenehmem Annäherung ans Hindernis mit Macht, Rückzug ohne Macht', term: (u) => neg(u) * u.M },
  { id: 'A-Verursacher', axis: 'A', source: 'Frijda 1986; Lerner & Keltner 2001: Unangenehmes durch andere richtet Annäherung gegen sie', term: (u) => neg(u) * pos(u.C) },
  { id: 'A-Ziel', axis: 'A', source: 'Carver & Scheier 1998; Gable & Harmon-Jones 2008: Angenehmes in der Zukunft zieht an', term: (u) => pos(u.V) * pos(u.T) },
  // Ungewissheit (Lage)
  { id: 'H-M', axis: 'H', source: 'Smith & Ellsworth 1985: Kontrolle macht vorhersehbar', term: (u) => -u.M },
  { id: 'H+T', axis: 'H', source: 'Ortony, Clore & Collins 1988: Zukunft ist offen, Geschehenes steht fest', term: (u) => u.T },
  // Zeitrichtung (Lage)
  { id: 'T+H', axis: 'T', source: 'Barlow 2002: Ungewissheit richtet den Blick nach vorn (Sorge)', term: (u) => u.H },
  { id: 'T-Zuschreibung', axis: 'T', source: 'Ortony, Clore & Collins 1988: Zuschreibung betrifft geschehene Handlungen', term: (u) => -Math.abs(u.C) },
  { id: 'T-Grübeln', axis: 'T', source: 'Nolen-Hoeksema 1991: Grübeln bei Unangenehmem und Ohnmacht', term: (u) => -neg(u) * pos(-u.M) },
  // Weite (Lage)
  { id: 'B+V', axis: 'B', source: 'Fredrickson 2001; Waugh & Fredrickson 2006: Angenehmes erweitert, auch die Nähe zu anderen', term: (u) => u.V },
  { id: 'B-Bedrohung', axis: 'B', source: 'Easterbrook 1959: Bedrohung verengt', term: (u) => -neg(u) * pos(u.H) },
  // Auslöser (Lage)
  { id: 'C-selbstwertdienlich', axis: 'C', source: 'Mezulis u. a. 2004: Gutes sich selbst, Schlechtes anderen zuschreiben', term: (u) => -u.V },
  { id: 'C-Ohnmacht', axis: 'C', source: 'Abramson, Seligman & Teasdale 1978: Ohnmacht führt zur Selbstzuschreibung', term: (u) => -neg(u) * pos(-u.M) }
];

// ---------------------------------------------------------------- Fassung 3 der Regeln (02.12.2026)
// ERGEBNIS (F5-v3, PLAN.md): NICHT BESTANDEN. Standard bleibt Fassung 2 (RULES); rulesV3() nur zum Nachrechnen.
// Vorab festgeschrieben vor jeder Rechnung mit ihr (PLAN.md, „F5-v3: Regeln und Vorhersagen“).
// Zwei Regeln ändern sich, die übrigen 20 bleiben wie in Fassung 1/2:
// 1. A-Verursacher braucht die Macht: Unangenehmes durch andere heißt „gegen“ (Annäherung), wenn man
//    gewachsen ist, und „weg“ (Rückzug), wenn nicht (Frijda 1986; Lazarus & Folkman 1984). Angeregt durch
//    den Fehler bei Furcht und Entsetzen in F5-v2; deshalb erst gültig, wenn sie an fremden Daten besteht.
// 2. V-H als umgekehrtes U: wenig Ungewissheit ist neutral, mäßige angenehm, viel unangenehm (Berlyne 1971,
//    zu prüfen; Witek u. a. 2014; Cheung u. a. 2019). Form f(h) = a·h − b·h² mit h = H/100, f(0) = 0,
//    Gipfel bei h = p, f(1) = −1. Setzung: p = 0,3; geprüft wird auch p = 0,2 und 0,4.

/** Umgekehrtes U der Ungewissheit mit Gipfel bei p (0 < p < 0,5) */
export function invertedU(p: number) {
  const b = 1 / (1 - 2 * p);
  const a = 2 * p * b;
  return (u: U) => {
    const h = (u.H + 1) / 2;
    return a * h - b * h * h;
  };
}

export const UNCERTAINTY_PEAK = 0.3;

export function rulesV3(peak = UNCERTAINTY_PEAK): Rule[] {
  return RULES.map((r) => {
    if (r.id === 'A-Verursacher') {
      return {
        id: r.id,
        axis: r.axis,
        source: 'Frijda 1986; Lazarus & Folkman 1984: Unangenehmes durch andere heißt „gegen“ mit Macht, „weg“ ohne (Fassung 3)',
        term: (u: U) => neg(u) * pos(u.C) * u.M
      };
    }
    if (r.id === 'V-H') {
      return {
        id: r.id,
        axis: r.axis,
        source: 'Berlyne 1971; Witek u. a. 2014; Cheung u. a. 2019: mäßige Ungewissheit angenehm, viel unangenehm (Fassung 3)',
        term: invertedU(peak)
      };
    }
    return r;
  });
}

export const RULES_V3: Rule[] = rulesV3();

export const GROUPS: Record<'kern' | 'lage' | 'vermoegen' | 'antwort', AxisKey[]> = {
  kern: ['V', 'E'],
  lage: ['H', 'T', 'B', 'C'],
  vermoegen: ['M'],
  antwort: ['A']
};

/** Variante „Lage fest“: Diese Achsen gibt die Situation vor; die übrigen stellen sich ein. */
export const SITUATION_AXES: AxisKey[] = ['V', 'H', 'T', 'B', 'C'];
export const RESPONSE_AXES: AxisKey[] = ['E', 'M', 'A'];

export interface StabilityOptions {
  /** Verstärkung g */
  gain: number;
  /** Gewicht je Regel (Standard 1) */
  weights?: Partial<Record<string, number>>;
  /** Achsen, die fest bleiben (Variante „Lage fest“) */
  fixed?: AxisKey[];
  /** Ruhelage; Standard: neutrale Lage; feste Achsen bleiben auf ihrem Startwert */
  home?: U;
  /** Reserve 0 … 100 (Kontext) */
  K?: number;
  /** Kapazität des Trägers; Standard: keine Grenze (Mensch) */
  capacity?: Capacity;
  /** Zusammenfassung der Regelterme: Mittelwert (vorregistriert) oder Summe (nach F5 ergänzt, nur erkundend) */
  aggregate?: 'mean' | 'sum';
  /** Regelsatz; Standard: Fassung 1/2 (RULES). Fassung 3: RULES_V3 */
  rules?: Rule[];
}

/** Antrieb jeder Achse: gewichteter Mittelwert ihrer Regelterme */
export function drive(u: U, opts: StabilityOptions): U {
  const kLoss = -pos((50 - (opts.K ?? 100)) / 50);
  const sum = Object.fromEntries(AXIS_KEYS.map((k) => [k, 0])) as U;
  const wsum = Object.fromEntries(AXIS_KEYS.map((k) => [k, 0])) as U;
  for (const r of opts.rules ?? RULES) {
    const w = opts.weights?.[r.id] ?? 1;
    sum[r.axis] += w * r.term(u, { kLoss });
    wsum[r.axis] += w;
  }
  if (opts.aggregate === 'sum') return sum;
  return Object.fromEntries(AXIS_KEYS.map((k) => [k, wsum[k] > 0 ? sum[k] / wsum[k] : 0])) as U;
}

const clampU = (x: number) => Math.max(-1, Math.min(1, x));

function limit(u: U, capacity?: Capacity): U {
  if (!capacity) return u;
  const c = fromU(u);
  c.B = Math.min(c.B, capacity.maxB);
  c.T = Math.max(-capacity.maxT, Math.min(capacity.maxT, c.T));
  c.C = Math.max(c.C, capacity.minC);
  return toU(c);
}

export const NEUTRAL_U: U = toU(NEUTRAL);

/** Ein Schritt der Bewegung (Euler) */
export function step(u: U, opts: StabilityOptions, dt = 0.1): U {
  const f = drive(u, opts);
  const home = opts.home ?? NEUTRAL_U;
  const next = { ...u };
  for (const k of AXIS_KEYS) {
    if (opts.fixed?.includes(k)) continue;
    next[k] = clampU(u[k] + dt * (home[k] - u[k] + Math.tanh(opts.gain * f[k])));
  }
  return limit(next, opts.capacity);
}

/** Bewegung bis zur Ruhe; liefert den Endpunkt und ob er erreicht wurde */
export function settle(start: U, opts: StabilityOptions, maxSteps = 4000, tol = 1e-7) {
  let u = limit(start, opts.capacity);
  for (let i = 0; i < maxSteps; i++) {
    const next = step(u, opts);
    let d = 0;
    for (const k of AXIS_KEYS) d = Math.max(d, Math.abs(next[k] - u[k]));
    u = next;
    if (d < tol) return { u, converged: true, steps: i + 1 };
  }
  return { u, converged: false, steps: maxSteps };
}

/** Endpunkte zusammenfassen (Abstand im u-Raum unter tol = derselbe Attraktor) */
export function cluster(points: U[], tol = 0.02) {
  const found: { u: U; count: number }[] = [];
  for (const p of points) {
    const hit = found.find((f) => Math.max(...AXIS_KEYS.map((k) => Math.abs(f.u[k] - p[k]))) < tol);
    if (hit) hit.count++;
    else found.push({ u: p, count: 1 });
  }
  return found.sort((a, b) => b.count - a.count);
}

const GRID = [-0.8, 0, 0.8];

/** Variante „alles frei“: Attraktoren von einem festen Gitter aus (3^8 Startpunkte) */
export function attractorsFree(opts: StabilityOptions) {
  const ends: U[] = [];
  let failed = 0;
  const idx = new Array(8).fill(0);
  for (let n = 0; n < 3 ** 8; n++) {
    let r = n;
    for (let i = 0; i < 8; i++) { idx[i] = r % 3; r = Math.floor(r / 3); }
    const start = Object.fromEntries(AXIS_KEYS.map((k, i) => [k, GRID[idx[i]]])) as U;
    const s = settle(start, opts);
    if (s.converged) ends.push(s.u);
    else failed++;
  }
  return { attractors: cluster(ends), failed };
}

/** Variante „Lage fest“: Antworten (Energie, Macht, Richtung), die sich in einer Situation einstellen */
export function responses(situation: AxisCoords, opts: StabilityOptions) {
  const s = toU(situation);
  const home = { ...NEUTRAL_U };
  for (const k of SITUATION_AXES) home[k] = s[k];
  const o = { ...opts, fixed: SITUATION_AXES, home };
  const ends: U[] = [];
  for (const e of GRID) for (const m of GRID) for (const a of GRID) {
    const r = settle({ ...s, E: e, M: m, A: a }, o);
    if (r.converged) ends.push(r.u);
  }
  return cluster(ends);
}

/** Achsen der Lage ohne Valenz: Variante „Lage fest, Valenz frei“ (F5-v3) */
export const LAGE_AXES: AxisKey[] = ['H', 'T', 'B', 'C'];

/** Variante „Lage fest, Valenz frei“: Valenz, Energie, Macht und Richtung stellen sich ein (Ruhelage neutral) */
export function responsesFreeValence(situation: AxisCoords, opts: StabilityOptions) {
  const s = toU(situation);
  const home = { ...NEUTRAL_U };
  for (const k of LAGE_AXES) home[k] = s[k];
  const o = { ...opts, fixed: LAGE_AXES, home };
  const ends: U[] = [];
  for (const v of GRID) for (const e of GRID) for (const m of GRID) for (const a of GRID) {
    const r = settle({ ...s, V: v, E: e, M: m, A: a }, o);
    if (r.converged) ends.push(r.u);
  }
  return cluster(ends);
}
