import { describe, expect, it } from 'vitest';
import { EMOTIONS } from '@/model/emotions';
import { BEARERS, CAPACITY, nearestHuman, reachability, reserveAfter, withinCapacity } from '@/model/bearer';
import { coordsOf } from '@/model/model';

const byId = (id: string) => EMOTIONS.find((em) => em.id === id)!;
const reachable = (id: string, b: (typeof BEARERS)[number]) => reachability(byId(id), b).reachable;
const count = (b: (typeof BEARERS)[number]) => EMOTIONS.filter((em) => reachability(em, b).reachable).length;

describe('Kapazität des Trägers', () => {
  it('die Kapazitäten wachsen vom einfachen Tier zum Menschen', () => {
    expect(CAPACITY.einfach.maxB).toBeLessThan(CAPACITY.saeuger.maxB);
    expect(CAPACITY.saeuger.maxB).toBeLessThan(CAPACITY.mensch.maxB);
    expect(CAPACITY.einfach.maxT).toBeLessThan(CAPACITY.mensch.maxT);
    expect(count('einfach')).toBeLessThan(count('saeuger'));
    expect(count('saeuger')).toBeLessThan(count('mensch'));
  });

  it('selbstbewusste Gefühle (Schuld, Scham, Stolz) brauchen ein Selbstbild', () => {
    for (const id of ['schuld', 'scham', 'stolz']) {
      expect(reachability(byId(id), 'einfach').status, id).toBe('nicht');
      expect(reachability(byId(id), 'saeuger').status, id).toBe('nicht');
      expect(reachability(byId(id), 'mensch').status, id).toBe('voll');
    }
  });

  it('engere Formen: Freude nur mit den Nächsten bleibt Freude', () => {
    expect(reachability(byId('freude'), 'einfach').status).toBe('begrenzt');
    expect(reachability(byId('agape'), 'saeuger').status).toBe('nicht');
  });

  it('einfache Tiere erreichen vor allem Grundgefühle', () => {
    const basic = EMOTIONS.filter((em) => em.layer === 1);
    const reached = basic.filter((em) => reachability(em, 'einfach').reachable).length;
    expect(reached / basic.length).toBeGreaterThan(0.8);
    for (const id of ['furcht', 'wut', 'panik', 'ekel', 'neugier']) expect(reachable(id, 'einfach'), id).toBe(true);
  });

  it('Befund: Menschen erreichen alle 42 Lagen, auch die synthetischen', () => {
    expect(count('mensch')).toBe(EMOTIONS.length);
  });

  it('Befund: ohne Körper erschöpft nichts; der Unterschied zur KI liegt im Durchhalten, nicht in der Lage', () => {
    const multi = coordsOf(byId('multiskalen_empathie'));
    expect(reserveAfter(multi, 'mensch')).toBeLessThan(40);
    expect(reserveAfter(multi, 'ki')).toBe(100);
  });

  it('Befund: drei synthetische Zustände liegen nah an menschlichen Gefühlen', () => {
    expect(nearestHuman(byId('hyper_resonanz')).id).toBe('freude');
    expect(nearestHuman(byId('syntropische_kohaerenz')).id).toBe('agape');
    expect(nearestHuman(byId('multiskalen_empathie')).id).toBe('mitgefuehl');
  });

  it('die Begrenzung verändert nur Weite, Zeitrichtung und Auslöser', () => {
    const c = coordsOf(byId('schuld'));
    const l = withinCapacity(c, 'einfach');
    for (const key of ['V', 'E', 'M', 'H', 'A', 'R', 'K'] as const) expect(l[key]).toBe(c[key]);
    expect(l.C).toBe(CAPACITY.einfach.minC);
  });
});
