import 'server-only';
import type { Locale } from './config';
import type { Dictionary } from './types';

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  de: () => import('./de').then((mod) => mod.de),
  en: () => import('./en').then((mod) => mod.en)
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
