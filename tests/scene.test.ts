import { describe, expect, it } from 'vitest';
import { AXIS_KEYS, NEUTRAL, RANGE, type AxisKey, type Coords } from '@/model/model';
import { nodeRank, sceneDisplayColors, sceneParams, streamTrails, trailBounds, trailLean, type SceneParams } from '@/model/scene';

// Jede Achse hat genau ein Element im Bild. Erlaubt ist zusätzlich der Haushalt (wie viel),
// und Valenz und Energie teilen sich den Farbton (Lage auf dem Rad).
const OWN: Record<AxisKey, Array<keyof SceneParams>> = {
  V: ['licht', 'farbe'],
  E: ['takt', 'farbe'],
  M: ['gewicht'],
  H: ['unschaerfe'],
  A: ['stroemung'],
  T: ['zeit'],
  B: ['grenze'],
  C: ['ziel']
};

const changedGroups = (a: SceneParams, b: SceneParams) =>
  (Object.keys(a) as Array<keyof SceneParams>).filter((g) => JSON.stringify(a[g]) !== JSON.stringify(b[g]));

describe('Bildsprache: eine Achse, ein Element', () => {
  const base = sceneParams(NEUTRAL);
  for (const axis of AXIS_KEYS) {
    for (const pole of ['min', 'max'] as const) {
      it(`${axis} am Pol ${pole} bewegt nur sein Element und den Haushalt`, () => {
        const c: Coords = { ...NEUTRAL, [axis]: RANGE[axis][pole] };
        const changed = changedGroups(base, sceneParams(c));
        expect(changed).toEqual(expect.arrayContaining([OWN[axis][0]]));
        for (const g of changed) expect([...OWN[axis], 'haushalt']).toContain(g);
      });
    }
  }

  it('Umfeld und Reserve wirken nur als Kontext (Reserve dämpft dazu die Energie)', () => {
    const r = changedGroups(base, sceneParams({ ...NEUTRAL, R: 0 }));
    for (const g of r) expect(['kontext', 'haushalt']).toContain(g);
    const k = changedGroups(base, sceneParams({ ...NEUTRAL, K: 20 }));
    for (const g of k) expect(['kontext', 'haushalt', 'takt', 'farbe']).toContain(g);
  });

  it('Körper und Maßstab berühren keine Achse', () => {
    const changed = changedGroups(base, sceneParams(NEUTRAL, { body: 0, scale: 1 }));
    expect(changed).toEqual(['kontext']);
  });
});

describe('Spur der Richtung', () => {
  const base = { a: 0.8, cz: 0, e: 0.6, avail: 0.6, flow: 0.3 };
  const trails = (p: Partial<typeof base>) => streamTrails({ ...base, ...p }, 20, 120, 0);
  const awayFromFocus = (angle: number) => Math.abs(angle - 2 * Math.PI * Math.round(angle / (2 * Math.PI)));
  const spread = (p: Partial<typeof base>) => trails(p).reduce((s, t) => s + awayFromFocus(t.angle), 0) / 7;

  it('Verharren hinterlässt keine Spur', () => {
    expect(trails({ a: 0 })).toEqual([]);
  });

  it('Annäherung zeigt hinaus, Rückzug herein, immer im freien Raum', () => {
    for (let flow = 0; flow < 1; flow += 0.1) {
      for (const t of trails({ flow })) expect(t.head).toBeGreaterThan(t.tail);
      for (const t of trails({ a: -0.8, flow: -flow })) expect(t.head).toBeLessThan(t.tail);
      for (const t of [...trails({ flow }), ...trails({ a: -0.8, flow })]) {
        for (const r of [t.head, t.tail]) {
          expect(r).toBeGreaterThanOrEqual(20 - 1e-9);
          expect(r).toBeLessThanOrEqual(120 + 1e-9);
        }
      }
    }
  });

  it('Ein Auslöser beim anderen bündelt die Spur auf das Gegenüber, in beiden Richtungen', () => {
    expect(spread({ cz: 1 })).toBeLessThan(spread({}) / 4);
    expect(spread({ cz: 1, a: -0.8 })).toBeLessThan(spread({ a: -0.8 }) / 4);
  });

  it('Die Spur bleibt innerhalb der eigenen Grenze, auch bei enger Weite und verschobenem Kern', () => {
    const U = 400;
    for (const reach of [0.17 * U, 0.3 * U, 0.6 * U, 1.3 * U]) {
      for (const rc of [5, 20, 60]) {
        // der Kern ist je nach Valenz bis 0,07 · U senkrecht verschoben, die Grenze liegt um die Mitte
        for (const off of [0, 0.07 * U, -0.07 * U]) {
          const { inner, outer } = trailBounds(rc, reach, U, off);
          expect(outer + Math.abs(off)).toBeLessThan(reach);
          expect(inner).toBeLessThanOrEqual(outer);
          for (const t of streamTrails({ ...base, a: 1 }, inner, outer, 0)) {
            expect(Math.max(t.head, t.tail)).toBeLessThanOrEqual(outer + 1e-9);
          }
        }
      }
    }
  });

  it('Der Schein neigt sich nur bei klarer Richtung und Auslöser beim anderen', () => {
    expect(trailLean(0, 1, 0.6, 0.6)).toBe(0);
    expect(trailLean(0.8, 0, 0.6, 0.6)).toBe(0);
    expect(trailLean(0.8, -1, 0.6, 0.6)).toBe(0);
    expect(trailLean(0.8, 1, 0.6, 0.6)).toBeGreaterThan(0.3);
    expect(trailLean(-0.8, 1, 0.6, 0.6)).toBe(trailLean(0.8, 1, 0.6, 0.6));
  });
});

describe('Gewicht: Größenverhältnis', () => {
  const ratio = (M: number) => {
    const g = sceneParams({ ...NEUTRAL, M }).gewicht;
    return g.coreScale / g.nearScale;
  };

  it('Mehr Macht heißt ein größerer Kern gegenüber den nahen anderen', () => {
    for (let M = 0; M < 100; M += 10) expect(ratio(M + 10)).toBeGreaterThan(ratio(M));
  });

  it('Ausgeliefert sind die nahen anderen größer als der Kern, überlegen kleiner, deutlich', () => {
    expect(ratio(0)).toBeLessThan(0.3);
    expect(ratio(100)).toBeGreaterThan(3);
  });
});

describe('Rangfolge der anderen', () => {
  it('Wer näher ist, ist deutlicher gezeichnet, auch im Maßstabsmodus', () => {
    for (const U of [150, 250, 400, 600]) {
      for (let ring = 0; ring < 5; ring++) expect(nodeRank(ring + 1, U)).toBeLessThan(nodeRank(ring, U));
    }
  });

  it('Nur der Schleier hängt an der Bühnengröße, die nahen Kreise nicht', () => {
    expect(nodeRank(0, 150)).toBe(nodeRank(0, 600));
    expect(nodeRank(1, 150)).toBe(nodeRank(1, 600));
    expect(nodeRank(2, 150)).toBeLessThan(nodeRank(2, 600));
  });
});


describe('Zeichenpalette auf Weiß', () => {
  const contrastOnWhite = (rgb: number[]) => {
    const linear = rgb.map((value) => {
      const c = value / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 1.05 / (0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2] + 0.05);
  };

  it('hält Kern und Kanten auf Weiß sichtbar, ohne Modellwerte zu ändern', () => {
    for (const V of [RANGE.V.min, NEUTRAL.V, RANGE.V.max]) {
      for (const E of [RANGE.E.min, NEUTRAL.E, RANGE.E.max]) {
        const coords = { ...NEUTRAL, V, E };
        const before = sceneParams(coords);
        const snapshot = JSON.stringify(before);
        const onWhite = sceneDisplayColors(before, 'light');
        expect(contrastOnWhite(onWhite.main)).toBeGreaterThanOrEqual(3);
        expect(contrastOnWhite(onWhite.edge)).toBeGreaterThanOrEqual(3);
        expect(sceneDisplayColors(before, 'dark')).not.toEqual(onWhite);
        expect(JSON.stringify(before)).toBe(snapshot);
      }
    }
  });
});
