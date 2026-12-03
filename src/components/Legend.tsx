'use client';

// Legende „Was du siehst“: jedes gezeichnete Element mit Symbol, Bedeutung, aktuellem Wert und
// Grundlage. Die Liste kommt aus src/model/legend.ts; ein Test prüft, dass sie alles abdeckt,
// was die Szene zeichnet.

import type { ReactNode } from 'react';
import { ScanEye } from 'lucide-react';
import { LEGEND_GROUPS, legendEntries, type LegendValue } from '@/model/legend';
import type { Coords } from '@/model/model';
import type { SceneElement, SceneOptions } from '@/model/scene';
import { fmt } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';

/** Schlichte Symbole in der Textfarbe; die echten Farben im Bild hängen vom Gefühl ab */
const GLYPHS: Record<SceneElement, ReactNode> = {
  kern: (
    <>
      <circle cx="10" cy="10" r="7" fill="currentColor" opacity="0.25" />
      <circle cx="10" cy="10" r="3.5" fill="currentColor" />
    </>
  ),
  ring: (
    <>
      <circle cx="10" cy="10" r="2.5" fill="currentColor" />
      <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
      <path d="M10 3 A7 7 0 1 1 3.5 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </>
  ),
  strom: (
    <>
      <line x1="3" y1="14" x2="12" y2="8" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle cx="13.5" cy="7" r="2.2" fill="currentColor" />
    </>
  ),
  zeit: (
    <>
      <path d="M2 10 L13 8 L13 12 Z" fill="currentColor" opacity="0.35" />
      <circle cx="14.5" cy="10" r="2.5" fill="currentColor" />
    </>
  ),
  moeglichkeiten: (
    <>
      <circle cx="4" cy="10" r="2.2" fill="currentColor" />
      {[-0.5, 0, 0.5].map((a) => (
        <g key={a}>
          <line x1="6" y1="10" x2={6 + 11 * Math.cos(a)} y2={10 + 11 * Math.sin(a)} stroke="currentColor" strokeDasharray="2.5 2" strokeWidth="1.1" />
          <circle cx={6 + 11 * Math.cos(a)} cy={10 + 11 * Math.sin(a)} r="1.5" fill="currentColor" />
        </g>
      ))}
    </>
  ),
  ziel: (
    <>
      <circle cx="6" cy="10" r="2.2" fill="currentColor" />
      <line x1="8" y1="10" x2="13" y2="10" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="15" cy="10" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </>
  ),
  huelle: <circle cx="10" cy="10" r="7" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.4" />,
  panzer: (
    <>
      <circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeOpacity="0.55" />
      <circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" />
    </>
  ),
  kampf: <path d="M3 13 L6 6 L9 12 L12 5 L15 12 L17 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="miter" />,
  nebel: (
    <>
      <circle cx="8" cy="9" r="5.5" fill="currentColor" opacity="0.22" />
      <circle cx="12.5" cy="11.5" r="4.5" fill="currentColor" opacity="0.18" />
    </>
  ),
  asche: (
    <>
      <circle cx="6" cy="5" r="1.6" fill="currentColor" />
      <circle cx="11" cy="9" r="1.4" fill="currentColor" opacity="0.7" />
      <circle cx="8" cy="14" r="1.2" fill="currentColor" opacity="0.45" />
      <circle cx="14" cy="16" r="1" fill="currentColor" opacity="0.3" />
    </>
  ),
  offen: <circle cx="10" cy="10" r="4.5" fill="currentColor" />,
  verschlossen: <rect x="6" y="6" width="8" height="8" transform="rotate(45 10 10)" fill="currentColor" fillOpacity="0.45" stroke="currentColor" />,
  kreise: (
    <>
      <circle cx="10" cy="10" r="3" fill="none" stroke="currentColor" strokeDasharray="1 2" />
      <circle cx="10" cy="10" r="5.8" fill="none" stroke="currentColor" strokeOpacity="0.65" strokeDasharray="1 2" />
      <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="1 2" />
    </>
  ),
  faeden: (
    <>
      <line x1="3" y1="15" x2="16" y2="5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="9" cy="10.4" r="1.6" fill="currentColor" />
      <circle cx="16" cy="5" r="2" fill="currentColor" />
    </>
  ),
  rueckfluss: (
    <>
      <line x1="3" y1="15" x2="16" y2="5" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
      <circle cx="8" cy="11" r="2.8" fill="currentColor" />
    </>
  ),
  netz: (
    <>
      <path d="M4 15 L10 4 L16 15 Z" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="4" cy="15" r="2" fill="currentColor" />
      <circle cx="10" cy="4" r="2" fill="currentColor" />
      <circle cx="16" cy="15" r="2" fill="currentColor" />
    </>
  ),
  zugleinen: (
    <>
      <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
      <circle cx="8" cy="10" r="2.6" fill="currentColor" />
      <circle cx="17" cy="10" r="1.6" fill="currentColor" fillOpacity="0.6" />
    </>
  ),
  kerne: (
    <>
      <circle cx="10" cy="10" r="2" fill="currentColor" />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <circle key={k} cx={10 + 6 * Math.cos((k * Math.PI) / 3)} cy={10 + 6 * Math.sin((k * Math.PI) / 3)} r="1.6" fill="currentColor" />
      ))}
    </>
  )
};

function valueText(dict: Dictionary, lang: string, value: LegendValue) {
  switch (value.kind) {
    case 'pct':
      return fmt(dict.legend.pct, { p: value.p.toLocaleString(lang) });
    case 'level':
      return dict.axes[value.axis].levels[value.index];
    case 'count':
      return fmt(dict.legend.count, { n: value.n.toLocaleString(lang) });
    case 'cores':
      return fmt(dict.legend.cores, { n: value.n.toLocaleString(lang) });
  }
}

export function XrayToggle({ dict, on, onChange }: { dict: Dictionary; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={`flex min-h-11 items-center gap-1.5 rounded-xl border px-3 text-sm font-semibold ${
        on ? 'border-accent bg-accent-soft text-accent-ink' : 'border-line bg-sunken text-ink-2 hover:text-ink'
      }`}
    >
      <ScanEye className="h-4 w-4" aria-hidden />
      {dict.legend.xray}
    </button>
  );
}

export function Legend({
  dict,
  lang,
  coords,
  options,
  bearer = false,
  headingId
}: {
  dict: Dictionary;
  lang: string;
  coords: Coords;
  options?: SceneOptions;
  /** Gruppe „Wer fühlt“ zeigen (nur in der Geschichte, wo Körper und Maßstab vorkommen) */
  bearer?: boolean;
  headingId?: string;
}) {
  const entries = legendEntries(coords, options);
  return (
    <div>
      <p className="text-xs leading-relaxed text-muted">{dict.legend.intro}</p>
      <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
        {LEGEND_GROUPS.filter((g) => bearer || g !== 'traeger').map((group) => (
          <section key={group} aria-labelledby={headingId ? `${headingId}-${group}` : undefined} className="min-w-0">
            <h3 id={headingId ? `${headingId}-${group}` : undefined} className="text-[11px] font-semibold uppercase tracking-wider text-faint">
              {dict.legend.groups[group]}
            </h3>
            <ul className="mt-1.5 space-y-2.5">
              {entries
                .filter((entry) => entry.group === group)
                .map((entry) => {
                  const t = dict.legend.items[entry.id];
                  const shown = entry.visible > 0;
                  return (
                    <li key={entry.id} className={`flex gap-2.5 ${shown ? '' : 'opacity-55'}`}>
                      <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-ink-2" aria-hidden>
                        {GLYPHS[entry.id]}
                      </svg>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                          <span className="min-w-0 break-words text-sm font-semibold text-ink hyphens-auto">{t.name}</span>
                          <span className={`text-xs ${shown ? 'font-semibold text-accent-ink' : 'text-faint'}`}>
                            {shown ? valueText(dict, lang, entry.value) : dict.legend.hidden}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-ink-2">{t.meaning}</p>
                        <p className="text-[11px] leading-snug text-faint">{fmt(dict.format.labeled, { label: dict.legend.basisLabel, text: t.basis })}</p>
                      </div>
                    </li>
                  );
                })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

/** Beschriftungen für den Röntgenblick (Namen der Elemente) */
export const xrayLabels = (dict: Dictionary) =>
  Object.fromEntries(Object.entries(dict.legend.items).map(([id, t]) => [id, t.name])) as Record<SceneElement, string>;
