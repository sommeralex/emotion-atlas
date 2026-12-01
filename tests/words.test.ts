import { describe, expect, it } from 'vitest';
import { AXIS_KEYS, RANGE } from '@/model/model';
import { EMOTION_IDS } from '@/model/emotions';
import {
  WORDS,
  WORD_KINDS,
  WHEEL_FAMILIES,
  SAME_POINT,
  closePairs,
  crossFamilyNeighbours,
  densityByKind,
  gaps,
  isCorner,
  familyCohesion,
  filterWords,
  medianNearest,
  nearestCatalog,
  uniformPoints,
  wordLevel
} from '@/model/words';
import { de } from '@/i18n/de';
import { en } from '@/i18n/en';

/** FNV-1a über alle Koordinaten, nach id geordnet */
function coordinateChecksum() {
  const text = [...WORDS]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((w) => `${w.id}:${AXIS_KEYS.map((k) => w.coords[k]).join(',')}`)
    .join(';');
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16);
}

describe('Wörter: Daten', () => {
  it('Koordinaten sind für Fassung 2 festgeschrieben (Fassung 1 unter Commit 43d8006 war a8fc1629). Wer hier ändert, begründet es im Plan.', () => {
    expect(coordinateChecksum()).toBe('878eb5e7');
  });

  it('ids sind eindeutig, Koordinaten liegen im Bereich der Achsen', () => {
    expect(new Set(WORDS.map((w) => w.id)).size).toBe(WORDS.length);
    for (const w of WORDS) for (const k of AXIS_KEYS) {
      expect(w.coords[k]).toBeGreaterThanOrEqual(RANGE[k].min);
      expect(w.coords[k]).toBeLessThanOrEqual(RANGE[k].max);
    }
  });

  it('das Rad ist vollständig: 104 Plätze, sechs Kerne, je sechs Wörter in der Mitte', () => {
    const places = WORDS.flatMap((w) => w.wheel ?? []);
    expect(places).toHaveLength(104);
    for (const family of WHEEL_FAMILIES) {
      expect(places.filter((p) => p.family === family && p.ring === 0)).toHaveLength(1);
      expect(places.filter((p) => p.family === family && p.ring === 1)).toHaveLength(6);
    }
  });

  it('Wörter aus einzelnen Sprachen haben eine Sprache und keinen Platz im Rad', () => {
    for (const w of WORDS) expect(Boolean(w.lang)).toBe(!w.wheel?.length);
  });

  it('Wörter mit Katalog-Bezug verweisen auf vorhandene Gefühle und haben deren Lage', () => {
    for (const w of WORDS.filter((x) => x.catalog)) {
      expect(EMOTION_IDS).toContain(w.catalog);
      expect(nearestCatalog(w)).toEqual({ id: w.catalog, dist: 0 });
    }
  });

  it('Urteile über andere sind gekennzeichnet', () => {
    const urteile = WORDS.filter((w) => w.kind === 'urteil').map((w) => w.id);
    for (const id of ['beleidigt', 'vernachlaessigt', 'ignoriert', 'vergessen', 'ausgeschlossen', 'abgelehnt', 'bedroht', 'verlassen']) expect(urteile).toContain(id);
  });

  it('Texte sind in beiden Sprachen vollständig', () => {
    for (const dict of [de, en]) {
      expect(Object.keys(dict.words.items).sort()).toEqual(WORDS.map((w) => w.id).sort());
      for (const t of Object.values(dict.words.items)) {
        expect(t.name.length).toBeGreaterThan(0);
        expect(t.gloss.length).toBeGreaterThan(0);
        expect(t.note.length).toBeGreaterThan(0);
      }
      // sichtbare Namen eindeutig, damit getrennte Einträge (aufgeregt, überwältigt) unterscheidbar bleiben
      const names = Object.values(dict.words.items).map((t) => t.name.toLowerCase());
      expect(new Set(names).size).toBe(names.length);
    }
  });
});

describe('Wörter: Detailstufen', () => {
  it('Stufe 1 enthält genau die sechs Kerne des Rads', () => {
    const core = filterWords(1);
    expect(core).toHaveLength(6);
    expect(core.every((w) => w.wheel?.some((p) => p.ring === 0))).toBe(true);
  });
  it('jede Stufe enthält die vorige, Stufe 4 alle Wörter', () => {
    for (const level of [1, 2, 3] as const) {
      const ids = new Set(filterWords((level + 1) as 2 | 3 | 4).map((w) => w.id));
      for (const w of filterWords(level)) expect(ids.has(w.id)).toBe(true);
    }
    expect(filterWords(4)).toHaveLength(WORDS.length);
    expect(WORDS.filter((w) => w.lang).every((w) => wordLevel(w) === 4)).toBe(true);
  });
  it('die Art lässt sich ausblenden', () => {
    expect(filterWords(4, ['gefuehl']).every((w) => w.kind === 'gefuehl')).toBe(true);
    const all = WORD_KINDS.map((k) => filterWords(4, [k]).length).reduce((a, b) => a + b, 0);
    expect(all).toBe(WORDS.length);
  });
});

describe('Wörter: Aussagen der Ansicht (dict.words.findings)', () => {
  it('die Wörter liegen enger als gleichmäßig verteilte Punkte', () => {
    expect(medianNearest(WORDS.map((w) => w.coords))).toBeLessThan(medianNearest(uniformPoints(WORDS.length)));
  });
  it('Urteile über andere liegen dichter als Gefühle; am häufigsten liegt ihnen die Einsamkeit am nächsten', () => {
    const d = densityByKind();
    expect(d.urteil).toBeGreaterThan(d.gefuehl);
    const urteile = WORDS.filter((w) => w.kind === 'urteil');
    const counts: Record<string, number> = {};
    for (const w of urteile) counts[nearestCatalog(w).id] = (counts[nearestCatalog(w).id] ?? 0) + 1;
    const topCount = Math.max(...Object.values(counts));
    expect(counts.einsamkeit).toBe(topCount);
  });
  it('alle Familien liegen enger beieinander als zu den anderen; die Überraschung am lockersten', () => {
    const fam = familyCohesion();
    expect(fam.every((f) => f.ratio < 1)).toBe(true);
    const loosest = [...fam].sort((a, b) => b.ratio - a.ratio)[0];
    expect(loosest.family).toBe('ueberraschung');
  });
  it('kaum zwei Wörter fallen auf denselben Punkt', () => {
    expect(closePairs(WORDS, SAME_POINT).length).toBeLessThanOrEqual(2);
  });
  it('keine Familie ist abgegrenzt: in jeder hat mindestens ein Wort den nächsten Nachbarn in einer anderen; am häufigsten bei Traurigkeit und Angst', () => {
    const cross = crossFamilyNeighbours();
    expect(cross.every((c) => c.crossing >= 1)).toBe(true);
    const most = [...cross].sort((a, b) => b.crossing / b.words - a.crossing / a.words)[0];
    expect(['traurigkeit', 'angst']).toContain(most.family);
  });
  it('die Überraschung enthält angenehme und unangenehme Wörter', () => {
    const surprise = WORDS.filter((w) => w.wheel?.some((p) => p.family === 'ueberraschung'));
    expect(surprise.some((w) => w.coords.V > 0)).toBe(true);
    expect(surprise.some((w) => w.coords.V < 0)).toBe(true);
  });
  it('die fünf größten Lücken liegen in Ecken des Raums', () => {
    expect(gaps(WORDS, 5).every((g) => isCorner(g.coords))).toBe(true);
  });
  it('Paare sind nach Abstand geordnet und deterministisch', () => {
    const pairs = closePairs(WORDS, 0.15);
    expect(pairs.length).toBeGreaterThan(0);
    for (let i = 1; i < pairs.length; i++) expect(pairs[i].dist).toBeGreaterThanOrEqual(pairs[i - 1].dist);
    expect(closePairs(WORDS, 0.15)).toEqual(pairs);
  });
});
