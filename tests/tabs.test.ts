import { describe, expect, it } from 'vitest';
import { nextTabIndex } from '@/components/tabKeys';

describe('Reiter: Tastatur nach WAI-ARIA', () => {
  it('Pfeiltasten gehen weiter und laufen an den Rändern herum', () => {
    expect(nextTabIndex('ArrowRight', 0, 6)).toBe(1);
    expect(nextTabIndex('ArrowRight', 5, 6)).toBe(0);
    expect(nextTabIndex('ArrowLeft', 0, 6)).toBe(5);
  });
  it('Pos1 und Ende springen an die Ränder', () => {
    expect(nextTabIndex('Home', 4, 6)).toBe(0);
    expect(nextTabIndex('End', 1, 6)).toBe(5);
  });
  it('andere Tasten lassen die Reiter in Ruhe', () => {
    expect(nextTabIndex('Enter', 1, 6)).toBeNull();
    // Die Leiste ist waagrecht; hoch und runter scrollen die Seite
    expect(nextTabIndex('ArrowDown', 1, 6)).toBeNull();
    expect(nextTabIndex('ArrowUp', 1, 6)).toBeNull();
    expect(nextTabIndex('a', 1, 6)).toBeNull();
    expect(nextTabIndex('ArrowRight', 0, 0)).toBeNull();
  });
});
