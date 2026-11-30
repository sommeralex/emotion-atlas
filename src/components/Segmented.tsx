'use client';

import type { ReactNode } from 'react';

/**
 * Umschalter innerhalb eines Reiters (Ansicht, Ebene): eine Gruppe von Schaltern mit
 * aria-pressed, keine zweite Reiterebene. PLAN.md: höchstens eine Ebene Reiter.
 */
export function Segmented<T extends string>({
  ids,
  current,
  onChange,
  labelledBy,
  className,
  children
}: {
  ids: readonly T[];
  current: T;
  onChange: (id: T) => void;
  labelledBy: string;
  className: string;
  children: (id: T) => ReactNode;
}) {
  return (
    <div role="group" aria-labelledby={labelledBy} className={className}>
      {ids.map((id) => {
        const active = id === current;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(id)}
            className={`min-h-11 min-w-0 break-words rounded-lg px-1.5 text-xs font-semibold leading-tight hyphens-auto ${
              active ? 'bg-accent-soft text-accent-ink' : 'text-muted hover:text-ink'
            }`}
          >
            {children(id)}
          </button>
        );
      })}
    </div>
  );
}
