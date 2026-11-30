'use client';

import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import { nextTabIndex } from './tabKeys';

/**
 * Reiterleiste nach dem WAI-ARIA-Muster „Tabs“: Pfeiltasten wechseln (mit automatischer
 * Aktivierung), Pos1 und Ende springen an die Ränder, nur der gewählte Reiter liegt in der
 * Tab-Reihenfolge. Die Leiste hält keinen eigenen Zustand; den führt, wer sie benutzt.
 */

export const tabId = (base: string, id: string) => `${base}-tab-${id}`;
export const panelId = (base: string, id: string) => `${base}-panel-${id}`;

export function TabList<T extends string>({
  ids,
  current,
  onChange,
  base,
  label,
  labelledBy,
  controls,
  className,
  tabClassName,
  children
}: {
  ids: readonly T[];
  current: T;
  onChange: (id: T) => void;
  /** Grundlage der ids, eindeutig auf der Seite */
  base: string;
  /** Name der Leiste für Screenreader (oder labelledBy) */
  label?: string;
  labelledBy?: string;
  /** Welches Feld ein Reiter steuert; Standard: je Reiter ein eigenes Feld */
  controls?: (id: T) => string;
  className: string;
  tabClassName: (active: boolean) => string;
  children: (id: T, active: boolean) => ReactNode;
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const onKeyDown = (ev: KeyboardEvent<HTMLDivElement>) => {
    // Alt+Pfeil ist „Zurück“ im Browser; Tasten mit Zusatztaste gehören nicht den Reitern
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    const index = ids.indexOf(current);
    const next = nextTabIndex(ev.key, index, ids.length);
    if (next === null) return;
    ev.preventDefault();
    onChange(ids[next]);
    refs.current[next]?.focus({ preventScroll: true });
  };
  return (
    <div role="tablist" aria-label={label} aria-labelledby={labelledBy} aria-orientation="horizontal" className={className} onKeyDown={onKeyDown}>
      {ids.map((id, i) => {
        const active = id === current;
        return (
          <button
            key={id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={tabId(base, id)}
            aria-selected={active}
            aria-controls={controls ? controls(id) : panelId(base, id)}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(id)}
            className={tabClassName(active)}
          >
            {children(id, active)}
          </button>
        );
      })}
    </div>
  );
}
