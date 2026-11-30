import { describe, expect, it } from 'vitest';
import { MAX_BRANCHES, fanEntropy, possibilityFan } from '@/model/possibility';

describe('Möglichkeitsfächer (Ungewissheit als Entropie)', () => {
  it('Gewissheit: ein einziger Zweig mit Wahrscheinlichkeit 1', () => {
    const f = possibilityFan(0, 0.8);
    expect(f.branches).toHaveLength(1);
    expect(f.branches[0].weight).toBe(1);
    expect(fanEntropy(f.branches)).toBe(0);
  });

  it('volle Ungewissheit: acht gleich wahrscheinliche Zweige, 3 bit', () => {
    const f = possibilityFan(1, 0.8);
    expect(f.branches).toHaveLength(MAX_BRANCHES);
    for (const b of f.branches) expect(b.weight).toBeCloseTo(1 / 8, 10);
    expect(fanEntropy(f.branches)).toBeCloseTo(3, 10);
  });

  it('bei ganzzahligen Bits entspricht die Entropie der Zweige genau der Ungewissheit', () => {
    for (const [h, bits] of [[0, 0], [1 / 3, 1], [2 / 3, 2], [1, 3]] as const) {
      expect(fanEntropy(possibilityFan(h, 0.5).branches)).toBeCloseTo(bits, 9);
    }
  });

  it('Wahrscheinlichkeiten ergeben immer 1, und die Zahl der Zweige wächst mit der Ungewissheit', () => {
    let prev = 0;
    for (let i = 0; i <= 20; i++) {
      const f = possibilityFan(i / 20, 0.5);
      expect(f.branches.reduce((a, b) => a + b.weight, 0)).toBeCloseTo(1, 10);
      expect(f.branches.length).toBeGreaterThanOrEqual(prev);
      prev = f.branches.length;
    }
  });

  it('Sichtweite sinkt mit der Ungewissheit', () => {
    expect(possibilityFan(0, 0.8).reach).toBeGreaterThan(possibilityFan(1, 0.8).reach * 2);
  });

  it('die Zeitrichtung bestimmt, wohin der Fächer zeigt', () => {
    const fut = possibilityFan(0.5, 0.8);
    const past = possibilityFan(0.5, -0.8);
    expect(fut.direction).toBe('future');
    expect(past.direction).toBe('past');
    for (const b of fut.branches) expect(Math.cos(b.angle)).toBeGreaterThan(0);
    for (const b of past.branches) expect(Math.cos(b.angle)).toBeLessThan(0);
    expect(possibilityFan(0.9, 0).direction).toBe('now');
  });

  it('im Jetzt und bei Gewissheit gibt es keinen Fächer', () => {
    expect(possibilityFan(0, 0).visible).toBe(false);
    expect(possibilityFan(0.9, 0).visible).toBe(true);
  });
});
