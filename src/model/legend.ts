// Legende: jedes Element, das die Szene zeichnet, mit Gruppe, Sichtbarkeit und aktuellem Wert.
// Regel: Was gezeichnet wird, steht hier. Ein Test vergleicht diese Liste mit SCENE_ELEMENTS
// in scene.ts. Texte (Name, Bedeutung, Grundlage) stehen in dict.legend.items.

import { clamp, levelIndex, type Coords, type Key } from './model';
import { SCENE_ELEMENTS, sceneParams, type SceneElement, type SceneOptions } from './scene';
import { scaleModel } from './scale';
import { possibilityFan } from './possibility';

export const LEGEND_GROUPS = ['ich', 'grenze', 'verbrauch', 'andere', 'traeger'] as const;
export type LegendGroup = (typeof LEGEND_GROUPS)[number];

export const LEGEND_ITEMS: Array<{ id: SceneElement; group: LegendGroup }> = [
  { id: 'kern', group: 'ich' },
  { id: 'ring', group: 'ich' },
  { id: 'strom', group: 'ich' },
  { id: 'zeit', group: 'ich' },
  { id: 'moeglichkeiten', group: 'ich' },
  { id: 'ziel', group: 'ich' },
  { id: 'huelle', group: 'grenze' },
  { id: 'panzer', group: 'grenze' },
  { id: 'kampf', group: 'verbrauch' },
  { id: 'nebel', group: 'verbrauch' },
  { id: 'asche', group: 'verbrauch' },
  { id: 'offen', group: 'andere' },
  { id: 'verschlossen', group: 'andere' },
  { id: 'kreise', group: 'andere' },
  { id: 'faeden', group: 'andere' },
  { id: 'rueckfluss', group: 'andere' },
  { id: 'netz', group: 'andere' },
  { id: 'zugleinen', group: 'andere' },
  { id: 'kerne', group: 'traeger' }
];

/** Aktueller Wert eines Elements: ein Anteil des Haushalts, eine Stufe einer Achse oder eine Anzahl */
export type LegendValue =
  | { kind: 'pct'; p: number }
  | { kind: 'level'; axis: Key; index: number }
  | { kind: 'count'; n: number }
  | { kind: 'cores'; n: number };

export interface LegendEntry {
  id: SceneElement;
  group: LegendGroup;
  /** 0 = gerade nicht zu sehen, 1 = deutlich zu sehen (dieselben Schwellen wie beim Zeichnen) */
  visible: number;
  value: LegendValue;
}

const pct = (x: number): LegendValue => ({ kind: 'pct', p: Math.round(clamp(x) * 100) });
const level = (axis: Key, c: Coords): LegendValue => ({ kind: 'level', axis, index: levelIndex(axis, c[axis]) });
const on = (cond: boolean) => (cond ? 1 : 0);

export function legendEntries(c: Coords, options: SceneOptions = {}): LegendEntry[] {
  const P = sceneParams(c, options);
  const H = P.haushalt;
  const e = P.takt.e;
  const sm = scaleModel(P.kontext.scale);
  const pullOrDrain = Math.max(P.gewicht.pull * (0.55 + 0.45 * e), P.gewicht.drain * (0.28 + 0.72 * Math.sqrt(e)));
  const state: Record<SceneElement, { visible: number; value: LegendValue }> = {
    kern: { visible: 1, value: pct(H.avail) },
    ring: { visible: on(P.kontext.k < 0.99 && P.kontext.body > 0.01), value: level('K', c) },
    strom: { visible: on(e * H.avail > 0.005), value: level('A', c) },
    zeit: { visible: on(P.zeit.t < -0.08), value: level('T', c) },
    moeglichkeiten: { visible: on(possibilityFan(P.unschaerfe.h, P.zeit.t, P.kontext.scale).visible), value: level('H', c) },
    ziel: { visible: on(Math.abs(P.ziel.cz) > 0.2), value: level('C', c) },
    huelle: { visible: on(P.grenze.b < 0.97), value: level('B', c) },
    panzer: { visible: on(H.shell > 0.08 && P.grenze.b < 0.97), value: pct(H.shell) },
    kampf: { visible: on(e * H.fight * 120 >= 1), value: pct(H.fight) },
    nebel: { visible: on(e * H.fog * 130 >= 1), value: pct(H.fog) },
    asche: { visible: on(e * H.bound * 80 >= 1), value: pct(H.bound) },
    offen: { visible: on(c.R > 3), value: level('R', c) },
    verschlossen: { visible: on(c.R < 97), value: level('R', c) },
    kreise: { visible: 1, value: { kind: 'count', n: sm.nodes } },
    faeden: { visible: on(H.give * e * 1.6 > 0.01), value: pct(H.leak) },
    rueckfluss: { visible: on(H.gain > 0.005 && H.give * e * 1.6 > 0.01), value: pct(H.gain) },
    netz: { visible: on(H.gain * e * 2.2 > 0.01), value: pct(H.gain) },
    zugleinen: { visible: on(pullOrDrain > 0.05), value: level('M', c) },
    kerne: { visible: on(sm.cores > 1), value: { kind: 'cores', n: sm.cores } }
  };
  return LEGEND_ITEMS.map((item) => ({ ...item, ...state[item.id] }));
}

/** Für den Test: deckt die Legende genau die gezeichneten Elemente ab? */
export const legendCoversScene = () =>
  LEGEND_ITEMS.length === SCENE_ELEMENTS.length && SCENE_ELEMENTS.every((id) => LEGEND_ITEMS.some((item) => item.id === id));
