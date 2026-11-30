import { describe, expect, it } from 'vitest';
import { emotionCoords } from '@/model/emotions';
import {
  HABIT,
  HABIT_BASE,
  NEUTRAL,
  adaptationGain,
  adaptationRate,
  felt,
  habitStep,
  habituation,
  lapseStep,
  type Coords,
  type Habit
} from '@/model/model';

/** Lage eine Weile halten; liefert Bezugspunkt und Verlauf des Empfundenen */
function hold(c: Coords, seconds: number, habit: Habit = HABIT_BASE, dt = 0.5) {
  const trace: number[] = [];
  for (let t = 0; t < seconds; t += dt) {
    habit = habitStep(c, habit, dt);
    trace.push(felt(c, habit).V);
  }
  return { habit, trace };
}

describe('Gewöhnung', () => {
  it('neu ist ungedämpft: ohne Erfahrung ist das Empfundene gleich der Lage', () => {
    const joy = emotionCoords('freude');
    expect(felt(joy)).toEqual(joy);
    expect(habituation(joy, HABIT_BASE)).toBe(0);
  });

  it('Anpassung: anhaltende Freude verblasst, aber nicht bis neutral', () => {
    const joy = emotionCoords('freude');
    const { habit, trace } = hold(joy, 200);
    for (let i = 1; i < trace.length; i++) expect(trace[i]).toBeLessThanOrEqual(trace[i - 1] + 1e-9);
    const end = trace[trace.length - 1];
    expect(end).toBeCloseTo(joy.V * (1 - HABIT.alphaV), 0);
    expect(end).toBeGreaterThan(20);
    expect(habituation(joy, habit)).toBeGreaterThan(0.95);
  });

  it('Gegenreaktion: endet die Freude, fühlt sich das Neutrale erst unangenehm an', () => {
    const { habit } = hold(emotionCoords('freude'), 200);
    expect(felt(NEUTRAL, habit).V).toBeLessThan(-30);
  });

  it('Rückweg: in der neuen Lage wandert der Bezugspunkt zurück, die Gegenreaktion klingt ab', () => {
    const { habit } = hold(emotionCoords('freude'), 200);
    const after = hold(NEUTRAL, 200, habit);
    expect(Math.abs(after.trace[after.trace.length - 1])).toBeLessThan(2);
  });

  it('Erleichterung als Gegenreaktion: endet lange Trauer, fühlt sich das Neutrale angenehm an', () => {
    const { habit } = hold(emotionCoords('trauer'), 200);
    expect(felt(NEUTRAL, habit).V).toBeGreaterThan(15);
  });

  it('Trauer lässt mit der Zeit nach; Panik (unvorhersehbar, nicht beeinflussbar) wird eher stärker', () => {
    expect(adaptationGain(emotionCoords('trauer'))).toBeGreaterThan(0.3);
    expect(adaptationGain(emotionCoords('freude'))).toBe(HABIT.alphaV);
    expect(adaptationGain(emotionCoords('panik'))).toBeLessThan(0);
    const grief = emotionCoords('trauer');
    const g = hold(grief, 200).trace;
    expect(g[g.length - 1]).toBeGreaterThan(grief.V);
  });

  it('Unvorhersehbares lernt man langsamer', () => {
    expect(adaptationRate({ ...NEUTRAL, H: 90 })).toBeLessThan(adaptationRate({ ...NEUTRAL, H: 10 }) / 2);
  });
});

describe('Energie über die Zeit', () => {
  const run = (c: Coords, seconds: number, opts: { body?: number; habit?: boolean }) => {
    let cur = c;
    let habit: Habit | undefined = opts.habit ? { ...HABIT_BASE } : undefined;
    for (let t = 0; t < seconds; t += 0.5) {
      const r = lapseStep(cur, 0.5, { body: opts.body, habit });
      cur = r.next;
      habit = r.habit;
    }
    return cur;
  };

  it('Gewöhnung schont die Reserve: Wer sich an die Wut gewöhnt, verbraucht weniger', () => {
    const wut = emotionCoords('wut');
    expect(run(wut, 30, { habit: true }).K).toBeGreaterThan(run(wut, 30, {}).K + 5);
  });

  it('ohne Körper erschöpft sich nichts: die Reserve bleibt', () => {
    const panik = emotionCoords('panik');
    expect(run(panik, 50, { body: 0 }).K).toBe(100);
    expect(run(panik, 50, { body: 1 }).K).toBeLessThan(5);
  });

  it('ohne Gewöhnungs-Angabe rechnet der Zeitraffer wie bisher', () => {
    const c = emotionCoords('liebe_gelebt');
    expect(lapseStep(c, 0.5).next).toEqual(lapseStep(c, 0.5, { body: 1 }).next);
    expect(lapseStep(c, 0.5).habit).toBeUndefined();
  });
});
