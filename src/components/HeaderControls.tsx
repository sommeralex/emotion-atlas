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

export function LanguageSwitch({ lang, dict }: { lang: string; dict: Dictionary }) {
  return (
    <nav aria-label={dict.language.label} className="flex rounded-xl border border-line bg-sunken p-1">
      {LOCALES.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}`}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === lang ? 'page' : undefined}
          title={dict.language.names[locale]}
          className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2 text-xs font-bold uppercase ${
            locale === lang ? 'bg-accent-soft text-accent-ink' : 'text-muted hover:text-ink'
          }`}
        >
          {locale}
        </Link>
      ))}
    </nav>
  );
}
