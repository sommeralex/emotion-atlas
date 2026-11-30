import { describe, expect, it } from 'vitest';
import { AXIS_KEYS, NEUTRAL, RANGE, type AxisKey, type Coords } from '@/model/model';
import { sceneParams, type SceneParams } from '@/model/scene';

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
