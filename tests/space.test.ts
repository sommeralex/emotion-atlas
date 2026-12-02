import { describe, expect, it } from 'vitest';
import { EMOTIONS } from '@/model/emotions';
import { AXIS_KEYS, NEUTRAL, RANGE, type AxisKey, type Coords } from '@/model/model';
import { spaceScene, type SpaceScene } from '@/model/space';

const CHANNELS: Array<keyof SpaceScene> = [
  'lightColor',
  'rhythm',
  'mass',
  'fan',
  'stream',
  'time',
  'horizon',
  'source',
  'budget',
  'context'
];

const OWN: Record<AxisKey, Array<keyof SpaceScene>> = {
  V: ['lightColor'],
  E: ['rhythm', 'lightColor'],
  M: ['mass'],
  H: ['fan'],
  A: ['stream'],
  T: ['time'],
  B: ['horizon'],
  C: ['source']
};

const changedChannels = (a: SpaceScene, b: SpaceScene) =>
  CHANNELS.filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]));

const byId = (id: string) => EMOTIONS.find((e) => e.id === id)!;

describe('Option D Stufe 1: Räumliches Szenenmodell', () => {
  const base = spaceScene(NEUTRAL);

  for (const axis of AXIS_KEYS) {
    for (const pole of ['min', 'max'] as const) {
      it(`ein Kanal, eine Achse: ${axis} am Pol ${pole} verändert nur seinen Kanal und den Haushalt`, () => {
        const c: Coords = { ...NEUTRAL, [axis]: RANGE[axis][pole] };
        const changed = changedChannels(base, spaceScene(c));
        expect(changed).toContain(OWN[axis][0]);
        for (const ch of changed) {
          expect([...OWN[axis], 'budget']).toContain(ch);
        }
      });
    }
  }

  it('Umfeld (R), Reserve (K), Körper und Maßstab halten ihre Kanalgrenzen ein', () => {
    for (const ch of changedChannels(base, spaceScene({ ...NEUTRAL, R: 0 }))) {
      expect(['context', 'budget']).toContain(ch);
    }
    for (const ch of changedChannels(base, spaceScene({ ...NEUTRAL, K: 15 }))) {
      expect(['context', 'budget', 'rhythm', 'lightColor']).toContain(ch);
    }
    expect(changedChannels(base, spaceScene(NEUTRAL, { body: 0, scale: 1 }))).toEqual(['context']);
  });

  it('Pollick-Regel: Valenz hebt oder senkt den Kern, berührt aber keinen Takt (keine Bewegungsharmonie)', () => {
    const joy = spaceScene({ ...NEUTRAL, V: 100 });
    const grief = spaceScene({ ...NEUTRAL, V: -100 });
    expect(joy.lightColor.elevation).toBeGreaterThan(0.5);
    expect(grief.lightColor.elevation).toBeLessThan(-0.5);
    expect(joy.lightColor.motionHarmony).toBe(false);
    expect(grief.lightColor.motionHarmony).toBe(false);
    expect(joy.rhythm).toEqual(base.rhythm);
    expect(grief.rhythm).toEqual(base.rhythm);
  });

  it('Spurpflicht im Standbild: Richtung, Energie und Zeit zeichnen sichtbare Spuren', () => {
    const pullIn = spaceScene({ ...NEUTRAL, A: -100 });
    const pushOut = spaceScene({ ...NEUTRAL, A: 100 });
    const hold = spaceScene({ ...NEUTRAL, A: 0 });
    expect(pullIn.stream.traces.length).toBeGreaterThanOrEqual(6);
    expect(pushOut.stream.traces.length).toBeGreaterThanOrEqual(6);
    for (const tr of pullIn.stream.traces) {
      expect(tr.arrowDir).toBe(-1);
      expect(tr.fromFactor - tr.toFactor).toBeGreaterThan(0.2);
    }
    for (const tr of pushOut.stream.traces) {
      expect(tr.arrowDir).toBe(1);
      expect(tr.toFactor - tr.fromFactor).toBeGreaterThan(0.2);
    }
    for (const tr of hold.stream.traces) {
      expect(tr.arrowDir).toBe(0);
      expect(tr.sweepDeg).toBeGreaterThan(0);
    }

    const highE = spaceScene({ ...NEUTRAL, E: 100 });
    const lowE = spaceScene({ ...NEUTRAL, E: 0 });
    expect(highE.rhythm.glowRings.length).toBeGreaterThanOrEqual(4);
    expect(lowE.rhythm.glowRings.length).toBe(1);
    expect(highE.rhythm.jerk).toBeGreaterThan(0.7);
    expect(lowE.rhythm.jerk).toBe(0);

    const past = spaceScene({ ...NEUTRAL, T: -100 });
    const fut = spaceScene({ ...NEUTRAL, T: 100 });
    expect(past.time.traceArcs).toHaveLength(3);
    expect(fut.time.traceArcs).toHaveLength(3);
    for (const arc of past.time.traceArcs) expect(arc.offsetX).toBeLessThan(0);
    for (const arc of fut.time.traceArcs) expect(arc.offsetX).toBeGreaterThan(0);
  });

  it('Susskind-Regel: Furcht öffnet den Fächer weit, Ekel schließt ihn', () => {
    const furcht = spaceScene({ ...byId('furcht').coords, R: 60, K: 80 });
    const ekel = spaceScene({ ...byId('ekel').coords, R: 60, K: 80 });
    expect(furcht.fan.openDeg).toBeGreaterThan(ekel.fan.openDeg * 2);
    expect(furcht.stream.mode).toBe('withdrawal');
    expect(ekel.stream.mode).toBe('withdrawal');
  });

  it('Darwin-Prüfregel: alle 8 Polpaare bilden erkennbare Form-Gegenteile', () => {
    const pair = (k: AxisKey) => [
      spaceScene({ ...NEUTRAL, [k]: RANGE[k].min }),
      spaceScene({ ...NEUTRAL, [k]: RANGE[k].max })
    ] as const;

    const [vMin, vMax] = pair('V');
    expect(vMin.lightColor.elevation).toBeLessThan(-0.5);
    expect(vMax.lightColor.elevation).toBeGreaterThan(0.5);
    expect(vMax.lightColor.L - vMin.lightColor.L).toBeGreaterThan(0.35);

    const [eMin, eMax] = pair('E');
    expect(eMin.rhythm.mode).toBe('calm');
    expect(eMax.rhythm.mode).toBe('charged');

    const [mMin, mMax] = pair('M');
    expect(mMin.mass.polarity).toBe('yield');
    expect(mMin.mass.ownWellDepth).toBeLessThan(-0.5);
    expect(mMin.mass.otherRidge).toBeGreaterThan(0.5);
    expect(mMax.mass.polarity).toBe('dominate');
    expect(mMax.mass.ownWellDepth).toBeGreaterThan(0.5);
    expect(mMax.mass.otherRidge).toBeLessThan(-0.5);

    const [hMin, hMax] = pair('H');
    expect(hMin.fan.mode).toBe('narrow');
    expect(hMin.fan.branches).toHaveLength(1);
    expect(hMax.fan.mode).toBe('wide');
    expect(hMax.fan.branches.length).toBeGreaterThanOrEqual(6);

    const [aMin, aMax] = pair('A');
    expect(aMin.stream.mode).toBe('withdrawal');
    expect(aMin.stream.crossingDir).toBe(-1);
    expect(aMax.stream.mode).toBe('approach');
    expect(aMax.stream.crossingDir).toBe(1);

    const [tMin, tMax] = pair('T');
    expect(tMin.time.direction).toBe('past');
    expect(tMax.time.direction).toBe('future');

    const [bMin, bMax] = pair('B');
    expect(bMin.horizon.polarity).toBe('tight');
    expect(bMin.horizon.wallStyle).toBe('enclosing');
    expect(bMax.horizon.polarity).toBe('wide');
    expect(bMax.horizon.wallStyle).toBe('open');

    const [cMin, cMax] = pair('C');
    expect(cMin.source.polarity).toBe('self');
    expect(cMin.source.selfLoop).toBeGreaterThan(0.7);
    expect(cMin.source.otherFocus).toBe(0);
    expect(cMax.source.polarity).toBe('other');
    expect(cMax.source.otherFocus).toBeGreaterThan(0.7);
    expect(cMax.source.selfLoop).toBe(0);
  });

  it('Aviezer-Sättigungsbremse, Grob-vor-fein-Reihenfolge und Determinismus gelten', () => {
    const s1 = spaceScene({ ...NEUTRAL, V: 80, E: 100 });
    const s2 = spaceScene({ ...NEUTRAL, V: 80, E: 100 });
    expect(s1).toEqual(s2);
    expect(s1.lightColor.peakGuard).toBeLessThan(1);
    expect(spaceScene({ ...NEUTRAL, V: 80, E: 70 }).lightColor.peakGuard).toBe(1);
    expect(s1.coarseToFine.coreAndDirection.delay).toBeLessThan(s1.coarseToFine.powerAndBoundary.delay);
    expect(s1.coarseToFine.powerAndBoundary.delay).toBeLessThan(s1.coarseToFine.situationAndBudget.delay);
  });
});
