import { describe, expect, it } from 'vitest';
import { EMOTIONS } from '@/model/emotions';
import { BEARERS, CAPACITY, compareBearers, describeAs, nearestHuman, reachability, reserveAfter, withinCapacity } from '@/model/bearer';
import { coordsOf, levelIndex } from '@/model/model';
import { de } from '@/i18n/de';
import { en } from '@/i18n/en';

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

  it('Befund: Menschen erreichen alle 47 Lagen, auch die synthetischen', () => {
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

  it('F3b: Unterscheidung wächst vom einfachen Tier zum Menschen (Lane & Schwartz)', () => {
    expect(CAPACITY.einfach.granularity).toBeLessThan(CAPACITY.saeuger.granularity);
    expect(CAPACITY.saeuger.granularity).toBeLessThan(CAPACITY.mensch.granularity);
    expect(CAPACITY.mensch.experience).toBe('sicher');
    expect(CAPACITY.ki.experience).toBe('offen');
  });

  it('F3b: ein einfaches Tier unterscheidet Körper und Neigung, ein Mensch das Gefühl', () => {
    const wut = coordsOf(byId('wut'));
    expect(describeAs(wut, 'einfach')).toEqual({ kind: 'neigung', v: levelIndex('V', wut.V), e: levelIndex('E', wut.E), a: 'annaeherung' });
    expect(describeAs(wut, 'mensch')).toEqual({ kind: 'name', id: 'wut' });
  });

  it('F3b: genannt werden nur Gefühle, die das Wesen erreichen kann', () => {
    const d = describeAs(coordsOf(byId('schuld')), 'saeuger');
    expect(d.kind).toBe('name');
    if (d.kind === 'name') expect(reachability(byId(d.id), 'saeuger').reachable).toBe(true);
    expect(describeAs(coordsOf(byId('schuld')), 'mensch')).toEqual({ kind: 'name', id: 'schuld' });
  });

  it('F3b: zwischen zwei nahen Gefühlen sagt erst ein Wesen ab Stufe 4 „zwischen“', () => {
    const a = coordsOf(byId('wut')), b = coordsOf(byId('hass'));
    const mid = Object.fromEntries(Object.keys(a).map((k) => [k, (a[k as keyof typeof a] + b[k as keyof typeof b]) / 2])) as typeof a;
    const m = describeAs(mid, 'mensch');
    expect(m.kind).toBe('zwischen');
    if (m.kind === 'zwischen') expect([...m.ids].sort()).toEqual(['hass', 'wut']);
    expect(describeAs(mid, 'saeuger').kind).toBe('name');
  });

  it('F3b: Aussage der Karte – ohne Körper bleibt die Reserve, wo sie war; mit gleichem Körper unterscheidet nur die Begrenzung', () => {
    for (const em of EMOTIONS) {
      const c = coordsOf(em);
      const rows = compareBearers(c);
      const get = (b: string) => rows.find((r) => r.bearer === b)!.reserve;
      expect(get('ki'), em.id).toBe(c.K);
      expect(get('super'), em.id).toBe(c.K);
      const unlimited = (['einfach', 'saeuger'] as const).every((b) => JSON.stringify(withinCapacity(c, b)) === JSON.stringify(c));
      if (unlimited) {
        expect(get('einfach'), em.id).toBeCloseTo(get('mensch'));
        expect(get('saeuger'), em.id).toBeCloseTo(get('mensch'));
      }
    }
  });

  it('F3b: die Texte des Profils passen zu den Stufen im Modell', () => {
    for (const dict of [de, en]) {
      expect(dict.bearers.profile.values.unterscheidung.einfach).toContain(String(CAPACITY.einfach.granularity));
      expect(dict.bearers.profile.values.unterscheidung.saeuger).toContain(String(CAPACITY.saeuger.granularity));
      expect(dict.bearers.profile.values.unterscheidung.mensch).toContain(String(CAPACITY.mensch.granularity));
    }
  });

  it('F3b: derselbe Zustand – ohne Körper bleibt die Reserve, mit Körper sinkt sie', () => {
    const rows = compareBearers(coordsOf(byId('panik')));
    expect(rows.map((r) => r.bearer)).toEqual([...BEARERS]);
    const get = (b: string) => rows.find((r) => r.bearer === b)!.reserve;
    expect(get('ki')).toBe(100);
    expect(get('super')).toBe(100);
    expect(get('mensch')).toBeLessThan(100);
  });
});
