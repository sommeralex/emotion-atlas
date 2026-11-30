import { describe, expect, it } from 'vitest';
import { ALL_KEYS, RANGE, derive } from '@/model/model';
import {
  HORIZON_SECONDS,
  HUMAN_NODE_COUNT,
  MAX_NODE_COUNT,
  SCALE_RINGS,
  coreWeights,
  horizonUnit,
  ringBand,
  ringRadius,
  ringSize,
  ringVisibility,
  scaleModel
} from '@/model/scale';
import { SCENE_NODE_COUNT } from '@/model/scene';
import { KIND_T, SURPRISE_KINDS, classify, kindAt, surpriseAt } from '@/model/surprise';
import { LAPSE_SECONDS, STORY, STORY_STEPS, nearestEmotions, runLapse, textStepCount } from '@/model/story';
import { de } from '@/i18n/de';
import { en } from '@/i18n/en';

describe('Maßstabsmodus', () => {
  it('Mensch: 70 andere in den Kreisen 5, 15, 50, ein Kern, Horizont Sekunden', () => {
    const m = scaleModel(0);
    expect(HUMAN_NODE_COUNT).toBe(70);
    expect(m.nodes).toBe(70);
    expect(m.cores).toBe(1);
    expect(m.weights[0]).toBe(1);
    expect(m.unit).toBe('seconds');
    expect(m.horizon).toBeCloseTo(HORIZON_SECONDS.human, 6);
  });

  it('Super-KI: Reihe mit Faktor 3 fortgesetzt, 2220 andere, sieben Kerne, Horizont Jahrhunderte', () => {
    expect([...SCALE_RINGS]).toEqual([5, 15, 50, 150, 500, 1500]);
    for (let k = 1; k < SCALE_RINGS.length; k++) expect(SCALE_RINGS[k] / SCALE_RINGS[k - 1]).toBeGreaterThanOrEqual(3);
    const m = scaleModel(1);
    expect(m.nodes).toBe(2220);
    expect(MAX_NODE_COUNT).toBe(2220);
    expect(SCENE_NODE_COUNT).toBe(2220);
    expect(m.cores).toBe(7);
    expect(m.unit).toBe('centuries');
    expect(m.horizon / (365.25 * 86400)).toBeCloseTo(300, 6);
  });

  it('die Fläche aller Kerne bleibt gleich: Gewichte summieren sich zu 1', () => {
    for (const s of [0, 0.1, 0.35, 0.5, 0.9, 1]) {
      const w = coreWeights(s);
      expect(w).toHaveLength(7);
      expect(w.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
      for (const x of w) expect(x).toBeGreaterThanOrEqual(0);
    }
  });

  it('wächst gleichmäßig: mehr andere, längerer Horizont, mehr Kerne', () => {
    let prev = scaleModel(0);
    for (let i = 1; i <= 20; i++) {
      const m = scaleModel(i / 20);
      expect(m.nodes).toBeGreaterThanOrEqual(prev.nodes);
      expect(m.horizon).toBeGreaterThan(prev.horizon);
      expect(m.cores).toBeGreaterThanOrEqual(prev.cores);
      prev = m;
    }
  });

  it('beim Menschen bleibt das Bild des Atlas unverändert', () => {
    expect([0, 1, 2].map((k) => ringRadius(k, 0))).toEqual([0.36, 0.6, 0.86]);
    expect([0, 1, 2].map((k) => ringSize(k, 0))).toEqual([5.2, 3.5, 2.2]);
    for (const k of [3, 4, 5]) expect(ringVisibility(k, 0)).toBe(0);
  });

  it('die Kreise liegen bei jedem Maßstab von innen nach außen und im Bild', () => {
    for (const s of [0, 0.25, 0.5, 0.75, 1]) {
      const all = [0, 1, 2, 3, 4, 5].map((k) => ringRadius(k, s));
      for (let i = 1; i < all.length; i++) expect(all[i]).toBeGreaterThan(all[i - 1]);
      for (const k of [3, 4, 5]) if (ringVisibility(k, s) > 0.01) expect(ringRadius(k, s) + ringBand(k, s) / 2).toBeLessThan(0.95);
    }
  });

  it('benennt Zeitspannen nach Größenordnung', () => {
    expect(horizonUnit(5)).toBe('seconds');
    expect(horizonUnit(600)).toBe('minutes');
    expect(horizonUnit(20 * 365.25 * 86400)).toBe('decades');
    expect(horizonUnit(5000 * 365.25 * 86400)).toBe('millennia');
  });
});

describe('Kapitel 3: sechs Gefühle aus einer Größe (Joffily & Coricelli 2013)', () => {
  it('ordnet die Vorzeichen wie im Original zu', () => {
    expect(classify(1, 1)).toBe('fear');
    expect(classify(1, -1)).toBe('unhappiness');
    expect(classify(-1, -1)).toBe('hope');
    expect(classify(-1, 1)).toBe('happiness');
    // Wechsel der ersten Ableitung: am Gipfel (d²F < 0) von + nach −, im Tal von − nach +
    expect(classify(0.01, -1)).toBe('relief');
    expect(classify(-0.01, 1)).toBe('disappointment');
  });

  it('jeder Schritt liegt mitten in seinem Fall, und die Kurve durchläuft alle sechs', () => {
    for (const kind of SURPRISE_KINDS) expect(kindAt(KIND_T[kind])).toBe(kind);
    const seen = new Set<string>();
    for (let i = 0; i <= 400; i++) seen.add(kindAt(i / 400));
    expect(seen.size).toBe(6);
  });

  it('Erleichterung nur auf dem Weg von unangenehm zu angenehm, Enttäuschung umgekehrt', () => {
    const order: string[] = [];
    for (let i = 0; i <= 400; i++) {
      const k = kindAt(i / 400);
      if (order[order.length - 1] !== k) order.push(k);
    }
    order.forEach((k, i) => {
      if (k === 'relief') expect([order[i - 1], order[i + 1]]).toEqual(['unhappiness', 'hope']);
      if (k === 'disappointment' && i > 0 && i < order.length - 1) expect([order[i - 1], order[i + 1]]).toEqual(['happiness', 'fear']);
    });
  });

  it('die Valenz (−dF) ist dort positiv, wo die Abweichung schrumpft', () => {
    expect(-surpriseAt(KIND_T.hope).dF).toBeGreaterThan(0);
    expect(-surpriseAt(KIND_T.fear).dF).toBeLessThan(0);
  });
});

describe('Story', () => {
  it('hat zehn Kapitel mit gültigen Zuständen', () => {
    expect(STORY).toHaveLength(10);
    for (const step of STORY_STEPS) {
      for (const key of ALL_KEYS) {
        expect(step.coords[key]).toBeGreaterThanOrEqual(RANGE[key].min);
        expect(step.coords[key]).toBeLessThanOrEqual(RANGE[key].max);
      }
      expect(step.body).toBeGreaterThanOrEqual(0);
      expect(step.body).toBeLessThanOrEqual(1);
    }
  });

  it('hat in beiden Sprachen für jeden Schritt einen Text und eindeutige Anker', () => {
    for (const dict of [de, en]) {
      expect(dict.story.chapters).toHaveLength(STORY.length);
      STORY.forEach((chapter, i) => {
        const t = dict.story.chapters[i];
        expect(t.steps, `${chapter.id}`).toHaveLength(textStepCount(chapter));
        expect(t.title.length).toBeGreaterThan(0);
        for (const s of t.steps) expect(s.text.length).toBeGreaterThan(0);
        expect(t.slug).toMatch(/^[a-z0-9-]+$/);
      });
      const slugs = dict.story.chapters.map((c) => c.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  // Die folgenden Tests sichern Aussagen der Texte gegen spätere Änderungen am Modell ab
  const near = (c: number, s: number) => nearestEmotions(STORY[c].steps[s].coords)[0].em.id;

  it('Kapitel 1: Gelassenheit, dann Furcht', () => {
    expect(near(1, 0)).toBe('gelassenheit');
    expect(near(1, 1)).toBe('furcht');
  });

  it('Kapitel 4: Panik leert die Reserve', () => {
    const end = runLapse(STORY[4].steps[1].coords, LAPSE_SECONDS);
    expect(end.K).toBeLessThan(5);
  });

  it('Kapitel 5: dieselbe Offenheit in verschlossenem Umfeld bleibt selbstlose Liebe, verliert aber Energie', () => {
    expect(near(5, 0)).toBe('agape');
    expect(near(5, 1)).toBe('agape');
    const open = STORY[5].steps[0].coords;
    const closed = STORY[5].steps[1].coords;
    expect(closed.B).toBe(open.B);
    expect(derive(closed).leak).toBeGreaterThan(0.5);
    expect(derive(closed).avail).toBeLessThan(derive(open).avail);
  });

  it('Kapitel 5: Vorleistung mit voller Reserve öffnet das Umfeld, mit halber Reserve nicht (mit Gewöhnung)', () => {
    const voll = runLapse(STORY[5].steps[2].coords, LAPSE_SECONDS);
    expect(voll.minK).toBeLessThan(80);
    expect(voll.K).toBeGreaterThan(voll.minK + 10);
    expect(voll.R).toBeGreaterThan(60);
    const halb = runLapse(STORY[5].steps[3].coords, LAPSE_SECONDS);
    expect(halb.K).toBeLessThan(5);
    expect(halb.R).toBeLessThan(50);
  });

  it('Kapitel 4 und 7: mehr Kreise im Maßstabsmodus, im Kapitel 7 alle 2220 andere', () => {
    expect(scaleModel(STORY[4].steps[2].scale).nodes).toBeGreaterThan(70);
    for (const step of STORY[7].steps) expect(scaleModel(step.scale).nodes).toBe(2220);
  });

  it('Kapitel 8: die Weite allein macht aus Fanatismus noch keine Agape', () => {
    expect(near(8, 0)).toBe('fanatismus');
    expect(near(8, 1)).toBe('fanatismus');
    expect(near(8, 2)).toBe('agape');
    const fan = STORY[8].steps[0].coords;
    const agape = STORY[8].steps[2].coords;
    expect((['V', 'E', 'M', 'H', 'A', 'T', 'B', 'C'] as const).filter((k) => fan[k] !== agape[k])).toHaveLength(7);
  });

  it('Kapitel 6 und 7: ohne Körper, Reserve voll', () => {
    for (const step of [...STORY[6].steps.slice(1), ...STORY[7].steps]) {
      expect(step.body).toBe(0);
      expect(step.coords.K).toBe(100);
    }
  });
});
