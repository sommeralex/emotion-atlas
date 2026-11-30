'use client';

import Link from 'next/link';
import { Monitor, Moon, Sun } from 'lucide-react';
import { LOCALES } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { setThemePref, useThemePref, type ThemePref } from './theme';

export function ThemeSwitch({ dict }: { dict: Dictionary }) {
  const pref = useThemePref();
  const options: Array<{ id: ThemePref; label: string; Icon: typeof Sun }> = [
    { id: 'light', label: dict.theme.light, Icon: Sun },
    { id: 'dark', label: dict.theme.dark, Icon: Moon },
    { id: 'auto', label: dict.theme.auto, Icon: Monitor }
  ];
  return (
    <div role="group" aria-label={dict.theme.label} className="flex rounded-xl border border-line bg-sunken p-1">
      {options.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          aria-pressed={pref === id}
          title={label}
          onClick={() => setThemePref(id)}
          className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg ${pref === id ? 'bg-accent-soft text-accent-ink' : 'text-muted hover:text-ink'}`}
        >
          <Icon className="h-4 w-4" aria-hidden />
          <span className="sr-only">{label}</span>
        </button>
      ))}
    </div>
  );
}

/**
 * Sprachschalter. Bewusst ein normaler Link statt next/link: Der Wechsel ändert das
 * Root-Layout (<html lang>) sauber beim Laden des Dokuments.
 * path: Zusatz nach der Sprache, z. B. '/atlas'; hrefs: ganzes Ziel je Sprache (überschreibt path)
 */
export function LanguageSwitch({
  lang,
  dict,
  path = '',
  hrefs
}: {
  lang: string;
  dict: Dictionary;
  path?: string;
  hrefs?: Partial<Record<string, string>>;
}) {
  return (
    <nav aria-label={dict.language.label} className="flex rounded-xl border border-line bg-sunken p-1">
      {LOCALES.map((locale) => (
        <a
          key={locale}
          href={hrefs?.[locale] ?? `/${locale}${path}`}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === lang ? 'page' : undefined}
          title={dict.language.names[locale]}
          aria-label={dict.language.names[locale]}
          className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2 text-xs font-bold uppercase ${
            locale === lang ? 'bg-accent-soft text-accent-ink' : 'text-muted hover:text-ink'
          }`}
        >
          {locale}
        </a>
      ))}
    </nav>
  );
}

/** Hauptnavigation zwischen Geschichte und Atlas */
export function SiteNav({ lang, dict, current }: { lang: string; dict: Dictionary; current: 'story' | 'atlas' }) {
  const items: Array<{ id: 'story' | 'atlas'; href: string; label: string }> = [
    { id: 'story', href: `/${lang}`, label: dict.nav.story },
    { id: 'atlas', href: `/${lang}/atlas`, label: dict.nav.atlas }
  ];
  return (
    <nav aria-label={dict.nav.label} className="flex rounded-xl border border-line bg-sunken p-1">
      {items.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          aria-current={item.id === current ? 'page' : undefined}
          className={`flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-semibold ${
            item.id === current ? 'bg-accent-soft text-accent-ink' : 'text-muted hover:text-ink'
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
