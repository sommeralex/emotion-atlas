import { fmt } from '@/i18n/config';
import type { AxisText } from '@/i18n/types';

export function AxisTerm({ axis, label }: { axis: AxisText; label: string }) {
  return (
    <details className="mt-1">
      <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 rounded px-1 text-sm font-medium text-accent-ink focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true">ⓘ</span>
        {fmt(label, { term: axis.term })}
      </summary>
      <p className="mb-2 rounded-lg bg-sunken px-3 py-2 text-sm leading-relaxed text-ink-2">{axis.meaning}</p>
    </details>
  );
}
