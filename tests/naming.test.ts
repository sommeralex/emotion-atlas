import { describe, expect, it } from 'vitest';
import { EMOTIONS } from '@/model/emotions';
import { AXIS_KEYS, NEUTRAL, type AxisCoords } from '@/model/model';
import { directionCosine, NAMING_THRESHOLDS, nameState, neutralDistance } from '@/model/naming';
import { WORDS } from '@/model/words';

const byId = (id: string) => EMOTIONS.find((em) => em.id === id)!;

describe('Ehrliche Benennung auf der Bühne (Name aus Richtung, Stärke aus Abstand)', () => {
  it('erkennt jeden Katalogpunkt eindeutig wieder mit Ausprägung 100 %', () => {
    for (const em of EMOTIONS) {
      const res = nameState(em.coords);
      expect(res.kind, em.id).toBe('match');
      expect(res.primary.id, em.id).toBe(em.id);
      if (res.kind === 'match') expect(res.strengthPct, em.id).toBe(100);
    }
  });

  it('Schadenfreude landet klar auf schadenfreude und nicht mehr auf Mitleid', () => {
    const exakt = WORDS.find((w) => w.id === 'schadenfreude')!.coords;
    const mild: AxisCoords = { V: 45, E: 45, M: 65, H: 15, A: 5, T: -15, B: 20, C: 75 };
    for (const c of [exakt, mild]) {
      const res = nameState(c);
      expect(res.kind).toBe('match');
      expect(res.primary.id).toBe('schadenfreude');
    }
  });

  it('erkennt milde Zustände ab NEUTRAL (15/15 Grundgefühle auf Strahlen 0.25, 0.40, 0.60)', () => {
    const basic = EMOTIONS.filter((em) => em.layer === 1);
    for (const scale of [0.25, 0.4, 0.6]) {
      for (const em of basic) {
        const mild = Object.fromEntries(
          AXIS_KEYS.map((k) => [k, NEUTRAL[k] + (em.coords[k] - NEUTRAL[k]) * scale])
        ) as AxisCoords;
        const cos = directionCosine(mild, em.coords);
        expect(cos).toBeCloseTo(1, 5);
        const res = nameState(mild);
        const expectedKind = neutralDistance(mild) < NAMING_THRESHOLDS.nearNeutral ? 'neutral' : 'match';
        expect(res.kind, `${em.id}@${scale}`).toBe(expectedKind);
        expect(res.primary.id, `${em.id}@${scale}`).toBe(em.id);
        if (res.kind === 'match') expect(res.strengthPct, `${em.id}@${scale}`).toBeLessThanOrEqual(65);
      }
    }
  });

  it('meldet „neutralnah“ um den Neutralpunkt, „zwischen“ bei Mischlagen und „Lücke“ weit abseits', () => {
    expect(nameState(NEUTRAL).kind).toBe('neutral');
    const nearlyNeutral: AxisCoords = { V: 5, E: 42, M: 52, H: 38, A: 4, T: 2, B: 42, C: 0 };
    expect(nameState(nearlyNeutral).kind).toBe('neutral');

    const midWutHass = Object.fromEntries(
      AXIS_KEYS.map((k) => [k, (byId('wut').coords[k] + byId('hass').coords[k]) / 2])
    ) as AxisCoords;
    const midRes = nameState(midWutHass);
    expect(midRes.kind).toBe('between');
    if (midRes.kind === 'between') expect([midRes.primary.id, midRes.secondary.id].sort()).toEqual(['hass', 'wut']);

    const unknownCorner: AxisCoords = { V: 95, E: 90, M: 5, H: 5, A: -80, T: 90, B: 5, C: -90 };
    expect(nameState(unknownCorner).kind).toBe('gap');
  });
});
