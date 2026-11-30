import { describe, expect, it } from 'vitest';
import { emotionCoords } from '@/model/emotions';
import { LEGEND_GROUPS, LEGEND_ITEMS, legendCoversScene, legendEntries } from '@/model/legend';
import { NEUTRAL } from '@/model/model';
import { SCENE_ELEMENTS } from '@/model/scene';
import { de } from '@/i18n/de';
import { en } from '@/i18n/en';

const visible = (id: string, ...args: Parameters<typeof legendEntries>) => legendEntries(...args).find((x) => x.id === id)!.visible > 0;

describe('Legende', () => {
  it('deckt genau die Elemente ab, die die Szene zeichnet', () => {
    expect(legendCoversScene()).toBe(true);
    expect(new Set(LEGEND_ITEMS.map((x) => x.id)).size).toBe(SCENE_ELEMENTS.length);
  });

  it('hat für jedes Element und jede Gruppe Texte in beiden Sprachen', () => {
    for (const dict of [de, en]) {
      for (const id of SCENE_ELEMENTS) {
        const t = dict.legend.items[id];
        expect(t.name.length, id).toBeGreaterThan(0);
        expect(t.meaning.length, id).toBeGreaterThan(20);
        expect(t.basis.length, id).toBeGreaterThan(0);
      }
      for (const g of LEGEND_GROUPS) expect(dict.legend.groups[g].length).toBeGreaterThan(0);
    }
  });

  it('meldet, was bei typischen Gefühlen zu sehen ist', () => {
    const wut = emotionCoords('wut');
    expect(visible('kampf', wut)).toBe(true);
    expect(visible('ziel', wut)).toBe(true);
    expect(visible('zugleinen', wut)).toBe(true);
    expect(visible('panzer', wut)).toBe(true);
    expect(visible('kampf', emotionCoords('gelassenheit'))).toBe(false);
    const agape = emotionCoords('agape');
    expect(visible('huelle', agape)).toBe(false);
    expect(visible('netz', agape)).toBe(true);
    expect(visible('verschlossen', agape)).toBe(false);
    expect(visible('zugleinen', NEUTRAL)).toBe(false);
    expect(visible('zugleinen', emotionCoords('panik'))).toBe(true);
  });

  it('Ring nur mit angezapfter Reserve und mit Körper; mehrere Kerne nur im Maßstabsmodus', () => {
    expect(visible('ring', { ...NEUTRAL, K: 60 })).toBe(true);
    expect(visible('ring', { ...NEUTRAL, K: 60 }, { body: 0 })).toBe(false);
    expect(visible('ring', NEUTRAL)).toBe(false);
    expect(visible('kerne', NEUTRAL)).toBe(false);
    expect(visible('kerne', NEUTRAL, { scale: 1 })).toBe(true);
  });
});
