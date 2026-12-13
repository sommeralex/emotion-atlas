'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { LOCALES, hasLocale } from '@/i18n/config';
import { reflection } from '@/i18n/reflection';
import type { Dictionary } from '@/i18n/types';
import { setThemePref, useThemePref, type ThemePref } from './theme';

export function ThemeSwitch({ dict }: { dict: Pick<Dictionary, 'theme'> }) {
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
  dict: Pick<Dictionary, 'language'>;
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
    <nav aria-label={dict.nav.label} className="flex flex-wrap rounded-xl border border-line bg-sunken p-1">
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
      {hasLocale(lang) && <Link href={`/${lang}/reflection`} className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-muted hover:text-ink">{reflection[lang].nav}</Link>}
    </nav>
  );
}

/** Auf dem Handy eine aufklappbare Leiste, auf dem Desktop dieselben Bedienelemente direkt sichtbar. */
export function ResponsiveHeaderControls({ lang, dict, current, hrefs, children }: {
  lang: string;
  dict: Dictionary;
  current: 'story' | 'atlas';
  hrefs?: Partial<Record<string, string>>;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      if (!desktop.matches) button.current?.focus();
    };
    const onResize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('keydown', onEscape);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('keydown', onEscape);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <div ref={root} className="relative shrink-0">
      <button ref={button} type="button" aria-expanded={open} aria-controls={panelId}
        onClick={() => setOpen(value => !value)}
        className="flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-surface px-2.5 text-sm font-semibold text-ink lg:hidden">
        {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
        {dict.nav.menu}
      </button>
      <div id={panelId}
        className={`${open ? 'grid' : 'hidden'} absolute right-0 top-full z-40 mt-2 max-h-[75svh] w-64 max-w-[calc(100vw-2rem)] gap-2 overflow-y-auto rounded-xl border border-line bg-surface p-3 shadow-lg lg:static lg:mt-0 lg:flex lg:max-h-none lg:w-auto lg:max-w-none lg:flex-wrap lg:items-center lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        onClick={(event) => {
          if (!open || !(event.target instanceof Element)) return;
          const clicked = event.target.closest('a, [data-menu-action]');
          if (clicked) {
            setOpen(false);
            if (clicked.localName !== 'a') button.current?.focus();
          }
        }}>
        <SiteNav lang={lang} dict={dict} current={current} />
        {children && <div className="flex flex-wrap gap-2">{children}</div>}
        <div className="flex flex-wrap items-center gap-2">
          <ThemeSwitch dict={dict} />
          <LanguageSwitch lang={lang} dict={dict} path={current === 'atlas' ? '/atlas' : ''} hrefs={hrefs} />
        </div>
      </div>
    </div>
  );
}
