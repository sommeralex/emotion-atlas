export const LOCALES = ['de', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
/** Für Besucher, deren Browser weder Deutsch noch Englisch bevorzugt */
export const DEFAULT_LOCALE: Locale = 'en';

export const hasLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

/** Einfache Platzhalter: fmt('Hallo {name}', { name: 'Welt' }) */
export const fmt = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
