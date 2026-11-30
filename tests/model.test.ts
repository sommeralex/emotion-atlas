import { describe, expect, it } from 'vitest';
import { EMOTIONS } from '@/model/emotions';
import { LAPSE_SCENARIOS } from '@/model/experiments';
import { AXIS_KEYS, RANGE, coordsOf, derive, lapseStep, withContext, type Coords } from '@/model/model';
import { feelingHue } from '@/model/color';
import { powerNodeRadius } from '@/model/scene';
import { de } from '@/i18n/de';
import { en } from '@/i18n/en';

const byId = (id: string) => EMOTIONS.find((em) => em.id === id)!;
const run = (start: Coords, seconds: number) => {
  let c = start;
  for (let i = 0; i < seconds * 10; i++) c = lapseStep(c, 0.25).next;
  return c;
};

describe('Daten', () => {
  it('hat 42 Gefühle mit gültigen Koordinaten', () => {
    expect(EMOTIONS).toHaveLength(42);
    for (const em of EMOTIONS) {
      for (const key of AXIS_KEYS) {
        expect(em.coords[key]).toBeGreaterThanOrEqual(RANGE[key].min);
        expect(em.coords[key]).toBeLessThanOrEqual(RANGE[key].max);
      }
    }
  });

  it('hat für jedes Gefühl deutsche und englische Texte', () => {
    for (const em of EMOTIONS) {
      for (const dict of [de, en]) {
        const t = dict.emotions[em.id];
        expect(t, `${em.id}`).toBeDefined();
        for (const field of ['name', 'tag', 'feeling', 'fn', 'lever'] as const) expect(t[field].length).toBeGreaterThan(0);
      }
    }
  });
});

describe('Modell', () => {
  it('Energiehaushalt summiert sich zu 1', () => {
    for (const em of EMOTIONS) {
      const m = derive(coordsOf(em));
      expect(m.shell + m.fog + m.fight + m.leak + m.avail).toBeCloseTo(1, 6);
    }
  });

  it('Intensität: Trauer stärker als Apathie, Panik am stärksten', () => {
    const i = (id: string) => derive(coordsOf(byId(id))).intensity;
    expect(i('trauer')).toBeGreaterThan(i('apathie'));
    expect(i('panik')).toBeGreaterThan(i('wut'));
    expect(i('wut')).toBeGreaterThan(i('gelassenheit'));
  });

  it('Farbe: Mut und Wut haben verschiedene Farbtöne, Wut ist rot, Trauer blau', () => {
    const hue = (id: string) => derive(coordsOf(byId(id))).hue;
    expect(Math.abs(hue('mut') - hue('wut'))).toBeGreaterThan(25);
    expect(hue('wut')).toBeLessThan(40);
    expect(hue('trauer')).toBeGreaterThan(240);
    expect(hue('trauer')).toBeLessThan(290);
    expect(feelingHue(1, 0.5)).toBeCloseTo(100, 0);
  });

  it('wenig Reserve dämpft die Aktivierung', () => {
    const full = derive(withContext({ ...byId('wut').coords, K: 100 }));
    const empty = derive(withContext({ ...byId('wut').coords, K: 0 }));
    expect(empty.e).toBeLessThan(full.e * 0.5);
  });
});

describe('Zeitraffer', () => {
  const scenario = (id: string) => LAPSE_SCENARIOS.find((s) => s.id === id)!.coords;

  it('Vorleistung mit voller Reserve öffnet das Umfeld und füllt die Reserve', () => {
    const end = run(scenario('voll'), 24);
    expect(end.R).toBeGreaterThan(80);
    expect(end.K).toBeGreaterThan(90);
  });

  it('Vorleistung mit halber Reserve brennt aus', () => {
    const end = run(scenario('halb'), 24);
    expect(end.K).toBeLessThan(10);
    expect(end.R).toBeLessThan(50);
  });

  it('Wut verschließt ein offenes Umfeld', () => {
    const end = run(scenario('wut'), 24);
    expect(end.R).toBeLessThan(10);
  });
});

describe('Macht im Umfeld', () => {
  it('auf Augenhöhe (M = 50) gibt es keine erzwungene Verschiebung', () => {
    const m = derive(withContext({ ...byId('agape').coords, M: 50 }));
    expect(powerNodeRadius(0.36, 0, 0, m, 0).shift).toBe(0);
    expect(powerNodeRadius(0.6, 1.2, 1, m, 0).shift).toBe(0);
  });

  it('hohe Macht zieht äußere Knoten nach innen – verschlossene stärker als offene', () => {
    const m = derive(withContext({ ...byId('wut').coords, M: 95 }));
    const closed = powerNodeRadius(0.36, 0, 0, m, 0);
    const open = powerNodeRadius(0.36, 0, 1, m, 0);
    const scaledInner = powerNodeRadius(0.12, 0, 0, m, 0);
    expect(closed.shift).toBeLessThan(-0.1);
    expect(Math.abs(closed.shift)).toBeGreaterThan(Math.abs(open.shift) * 2);
    expect(scaledInner.normR).toBeGreaterThan(0.04);
  });

  it('Auslöser „der andere“ bündelt den Einzug auf den Fokuswinkel', () => {
    const m = derive(withContext({ ...byId('wut').coords, M: 90, C: 95 }));
    const front = powerNodeRadius(0.36, 0, 0, m, 0);
    const back = powerNodeRadius(0.36, Math.PI, 0, m, 0);
    expect(Math.abs(front.shift)).toBeGreaterThan(Math.abs(back.shift) * 2);
  });

  it('ausgelieferte Macht (M < 50) zieht keine fremden Knoten ein sondern saugt Substanz nach außen ab', () => {
    const m = derive(withContext({ ...byId('panik').coords, M: 0 }));
    expect(powerNodeRadius(0.36, 0, 0, m, 0).shift).toBe(0);
    expect(powerNodeRadius(0.12, 0, 0, m, 0).shift).toBe(0);
  });

  it('Macht-Verschiebung hängt nicht von der Kraft-Richtung (A) ab', () => {
    const inward = derive(withContext({ ...byId('stolz').coords, M: 90, A: -80 }));
    const outward = derive(withContext({ ...byId('stolz').coords, M: 90, A: 80 }));
    expect(powerNodeRadius(0.36, 0, 0, inward, 0).shift).toBeCloseTo(powerNodeRadius(0.36, 0, 0, outward, 0).shift, 10);
  });
});

describe('Abwehrkosten bei enger Weite (B)', () => {
  it('ruhige, angenehme Enge braucht kaum Panzer; Unlust oder Ungewissheit schon', () => {
    const calmNarrow = derive(withContext({ ...byId('gelassenheit').coords, B: 15 }));
    const panik = derive(withContext(byId('panik').coords));
    const ekel = derive(withContext(byId('ekel').coords));
    const wut = derive(withContext(byId('wut').coords));
    expect(calmNarrow.shell).toBeLessThan(0.08);
    expect(panik.shell).toBeGreaterThan(0.2);
    expect(ekel.shell).toBeGreaterThan(0.25);
    expect(wut.shell).toBeGreaterThan(0.15);
  });
});
