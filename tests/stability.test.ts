import { describe, expect, it } from 'vitest';
import { AXIS_KEYS, NEUTRAL } from '@/model/model';
import { NEUTRAL_U, RULES, SITUATION_AXES, drive, fromU, responses, settle, step, toU, type U } from '@/model/stability';
import { CAPACITY } from '@/model/bearer';

const opts = { gain: 1 };
const at = (patch: Partial<U>): U => ({ ...NEUTRAL_U, ...patch });

describe('F5: Regeln der stabilen Zustände', () => {
  it('jede Regel hat eine Quelle, jede Achse mindestens eine Regel', () => {
    for (const r of RULES) expect(r.source.length).toBeGreaterThan(10);
    for (const k of AXIS_KEYS) expect(RULES.some((r) => r.axis === k)).toBe(true);
    expect(new Set(RULES.map((r) => r.id)).size).toBe(RULES.length);
  });

  it('Umrechnung in den u-Raum ist umkehrbar', () => {
    const back = fromU(toU(NEUTRAL));
    for (const k of AXIS_KEYS) expect(back[k]).toBeCloseTo(NEUTRAL[k]);
  });

  it('die Richtungen der Regeln stimmen mit ihren Quellen überein', () => {
    // Macht mildert das Unangenehme; Ungewissheit ist aversiv
    expect(drive(at({ M: 0.8 }), opts).V).toBeGreaterThan(drive(at({ M: -0.8 }), opts).V);
    expect(drive(at({ H: 0.8 }), opts).V).toBeLessThan(drive(at({ H: -0.8 }), opts).V);
    // Unangenehmes mit Macht: Annäherung ans Hindernis; ohne Macht: Rückzug
    expect(drive(at({ V: -0.8, M: 0.8 }), opts).A).toBeGreaterThan(0);
    expect(drive(at({ V: -0.8, M: -0.8 }), opts).A).toBeLessThan(0);
    // Angenehmes erweitert; Schlechtes wird anderen zugeschrieben
    expect(drive(at({ V: 0.8 }), opts).B).toBeGreaterThan(0);
    expect(drive(at({ V: -0.8, M: 0.5 }), opts).C).toBeGreaterThan(0);
    // Ohnmacht bei Unangenehmem: Selbstzuschreibung und Blick zurück
    expect(drive(at({ V: -0.8, M: -0.8 }), opts).C).toBeLessThan(drive(at({ V: -0.8, M: 0.8 }), opts).C);
    expect(drive(at({ V: -0.8, M: -0.8 }), opts).T).toBeLessThan(drive(at({ V: -0.8, M: 0.8 }), opts).T);
    // Volle Reserve wirkt nicht, leere senkt die Macht
    expect(drive(NEUTRAL_U, { gain: 1, K: 100 }).M).toBeGreaterThan(drive(NEUTRAL_U, { gain: 1, K: 0 }).M);
  });

  it('bleibt im Raum und ist deterministisch', () => {
    const start = at({ V: 1, E: 1, M: -1, H: 1, A: 1, T: -1, B: 1, C: -1 });
    const a = settle(start, { gain: 3 });
    const b = settle(start, { gain: 3 });
    for (const k of AXIS_KEYS) {
      expect(Math.abs(a.u[k])).toBeLessThanOrEqual(1);
      expect(a.u[k]).toBe(b.u[k]);
    }
  });

  it('ein Endpunkt ist ein Ruhepunkt der Bewegung', () => {
    const s = settle(at({ V: -0.6, M: 0.6, C: 0.8 }), opts);
    expect(s.converged).toBe(true);
    const next = step(s.u, opts);
    for (const k of AXIS_KEYS) expect(Math.abs(next[k] - s.u[k])).toBeLessThan(1e-5);
  });

  it('in der Variante „Lage fest“ bewegen sich nur Energie, Macht und Richtung', () => {
    const situation = { V: -75, E: 40, M: 50, H: 20, A: 0, T: 0, B: 20, C: 90 };
    for (const r of responses(situation, opts)) {
      const c = fromU(r.u);
      for (const k of SITUATION_AXES) expect(c[k]).toBeCloseTo(situation[k]);
    }
  });

  it('die Kapazität des Trägers begrenzt die Bewegung', () => {
    const s = settle(at({ B: 1, T: 1, C: -1 }), { gain: 2, capacity: CAPACITY.einfach });
    const c = fromU(s.u);
    expect(c.B).toBeLessThanOrEqual(CAPACITY.einfach.maxB + 1e-9);
    expect(Math.abs(c.T)).toBeLessThanOrEqual(CAPACITY.einfach.maxT + 1e-9);
    expect(c.C).toBeGreaterThanOrEqual(CAPACITY.einfach.minC - 1e-9);
  });
});

describe('F5-v3: Regeln Fassung 3', () => {
  it('das umgekehrte U: neutral bei Gewissheit, Gipfel bei p, unangenehm bei voller Ungewissheit', async () => {
    const { invertedU } = await import('@/model/stability');
    const f = invertedU(0.3);
    const atH = (H: number) => f({ ...NEUTRAL_U, H: H / 50 - 1 });
    expect(atH(0)).toBeCloseTo(0);
    expect(atH(100)).toBeCloseTo(-1);
    expect(atH(30)).toBeGreaterThan(atH(20));
    expect(atH(30)).toBeGreaterThan(atH(40));
    expect(atH(60)).toBeCloseTo(0);
  });

  it('nur zwei Regeln ändern sich; Unangenehmes durch andere ohne Macht heißt Rückzug', async () => {
    const { rulesV3 } = await import('@/model/stability');
    const v3 = rulesV3();
    const changed = v3.filter((r, i) => r !== RULES[i]).map((r) => r.id);
    expect(changed.sort()).toEqual(['A-Verursacher', 'V-H']);
    const o3 = { gain: 1, rules: v3 };
    expect(drive(at({ V: -0.8, C: 0.9, M: -0.6 }), o3).A).toBeLessThan(drive(at({ V: -0.8, C: 0.9, M: -0.6 }), opts).A);
    expect(drive(at({ V: -0.8, C: 0.9, M: 0.6 }), o3).A).toBeGreaterThan(0);
  });
});
