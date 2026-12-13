'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { LanguageSwitch, ThemeSwitch } from './HeaderControls';
import { fmt, type Locale } from '@/i18n/config';
import { reflection } from '@/i18n/reflection';
import type { Dictionary } from '@/i18n/types';
import { composeReflection, FEELINGS, OBSERVATIONS, suggestFeelings, type Feeling, type Observation } from '@/model/reflection';

type Step = 1 | 2 | 3 | 4;
type Choice = 'unknown' | 'none' | null;
const primary = 'inline-flex min-h-11 items-center justify-center rounded-xl bg-accent-soft px-4 py-2 font-semibold text-accent-ink hover:ring-1 hover:ring-accent focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50';
const secondary = 'inline-flex min-h-11 items-center justify-center rounded-xl border border-line bg-surface px-4 py-2 font-medium text-ink hover:border-accent focus-visible:outline-2 focus-visible:outline-accent';
const field = 'w-full rounded-xl border border-line bg-sunken px-3 py-2.5 text-base text-ink focus-visible:outline-2 focus-visible:outline-accent';
const textLink = 'inline-flex min-h-11 items-center rounded px-1 text-sm font-medium text-accent-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-accent';
const chip = (selected: boolean) => `inline-flex min-h-11 items-center rounded-full border px-3.5 py-2 font-medium focus-visible:outline-2 focus-visible:outline-accent ${selected ? 'border-accent bg-accent-soft text-accent-ink' : 'border-line bg-surface text-ink hover:border-accent'}`;

function toggle<T>(values: readonly T[], value: T): T[] {
  return values.includes(value) ? values.filter((x) => x !== value) : [...values, value];
}

export function Reflection({ lang, header, abcPrompt }: {
  lang: Locale;
  header: Pick<Dictionary, 'theme' | 'language'>;
  abcPrompt: boolean;
}) {
  const copy = reflection[lang];
  const [step, setStep] = useState<Step>(1);
  const [wordPath, setWordPath] = useState(false);
  const [feelings, setFeelings] = useState<Feeling[]>([]);
  const [observations, setObservations] = useState<Observation[]>([]);
  const [answer, setAnswer] = useState<Choice>(null);
  const [ownWord, setOwnWord] = useState('');
  const [happened, setHappened] = useState('');
  const [matters, setMatters] = useState('');
  const [summary, setSummary] = useState('');
  const [baseText, setBaseText] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [done, setDone] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const initial = useRef(true);
  const heading = useRef<HTMLHeadingElement>(null);
  const result = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (initial.current) {
      initial.current = false;
      return;
    }
    heading.current?.focus();
  }, [step, done]);

  useEffect(() => {
    if (editing) result.current?.focus();
  }, [editing]);

  const suggestions = suggestFeelings(observations);
  const title = done ? copy.done : step === 1 ? copy.title : step === 2 ? copy.choose : step === 3 ? copy.context : copy.summary;
  const hrefs = { de: `/de/reflection${abcPrompt ? '?from=abc-peace' : ''}`, en: `/en/reflection${abcPrompt ? '?from=abc-peace' : ''}` };

  function selectFeeling(id: Feeling) {
    setAnswer(null);
    setFeelings((values) => toggle(values, id));
  }

  function selectAnswer(value: Exclude<Choice, null>) {
    setAnswer((current) => current === value ? null : value);
    setFeelings([]);
    setOwnWord('');
  }

  function showSummary() {
    const next = composeReflection({ feelings, observations, answer, ownWord, happened, matters }, copy);
    if (baseText !== next) {
      setBaseText(next);
      setSummary(next);
    }
    setCopyStatus('');
    setEditing(false);
    setStep(4);
  }

  function clearAnswers() {
    setFeelings([]);
    setObservations([]);
    setAnswer(null);
    setOwnWord('');
    setHappened('');
    setMatters('');
    setSummary('');
    setBaseText(null);
    setEditing(false);
    setCopyStatus('');
    setWordPath(false);
  }

  function finish() {
    clearAnswers();
    setDone(true);
  }

  function startOver() {
    clearAnswers();
    setDone(false);
    setStep(1);
  }

  async function copySummary() {
    if (!summary.trim()) return;
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus(copy.copied);
    } catch {
      result.current?.focus();
      result.current?.select();
      setCopyStatus(copy.copyFailed);
    }
  }

  return (
    <main className="min-h-svh bg-page px-4 pb-12 text-ink sm:px-6">
      <header className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-2 py-4">
        <Link href={`/${lang}`} className={textLink}>Emotion Atlas</Link>
        <div className="flex flex-wrap gap-2">
          <ThemeSwitch dict={header} />
          <LanguageSwitch lang={lang} dict={header} hrefs={hrefs} />
        </div>
      </header>
      <section aria-labelledby="reflection-title" className="mx-auto mt-3 max-w-2xl rounded-2xl border border-line bg-surface p-5 sm:mt-8 sm:p-8">
        {!done && <p className="mb-2 text-sm font-medium text-muted">{fmt(copy.step, { step })}</p>}
        <h1 id="reflection-title" ref={heading} tabIndex={-1} className="break-words text-2xl font-bold tracking-tight text-ink focus:outline-none sm:text-4xl">{title}</h1>
        {done ? (
          <div className="mt-4 space-y-4">
            <p className="text-ink-2">{copy.doneHint}</p>
            <div className="flex flex-wrap gap-2">
              <button className={primary} type="button" onClick={startOver}>{copy.reset}</button>
              <Link className={secondary} href={`/${lang}/atlas`}>{copy.map}</Link>
            </div>
          </div>
        ) : step === 1 ? (
          <div className="mt-4 space-y-5">
            <p className="leading-relaxed text-ink-2">{copy.intro}</p>
            {abcPrompt && <p className="rounded-xl border-l-4 border-accent bg-accent-soft p-3 text-accent-ink">{copy.abcPrompt}</p>}
            <div className="grid gap-2 sm:grid-cols-2">
              <button className={primary} type="button" onClick={() => { setWordPath(false); setObservations([]); setStep(2); }}>{copy.pause}</button>
              <button className={secondary} type="button" onClick={() => { setWordPath(true); setStep(2); }}>{copy.find}</button>
            </div>
            <Link href={`/${lang}/atlas`} className={textLink}>{copy.map}</Link>
          </div>
        ) : step === 2 ? (
          <div className="mt-4 space-y-5">
            {wordPath && (
              <fieldset className="min-w-0 space-y-3">
                <legend className="font-semibold">{copy.observe}</legend>
                <p className="text-sm text-muted">{copy.observeHint}</p>
                <div className="flex flex-wrap gap-2">
                  {OBSERVATIONS.map((id) => (
                    <button className={chip(observations.includes(id))} type="button" key={id} aria-pressed={observations.includes(id)}
                      onClick={() => setObservations((values) => toggle(values, id))}>{copy.observations[id]}</button>
                  ))}
                </div>
              </fieldset>
            )}
            {suggestions.length > 0 && wordPath && (
              <fieldset className="min-w-0 space-y-3 rounded-xl border border-line p-3">
                <legend className="px-1 font-semibold">{copy.suggestions}</legend>
                <p className="text-sm text-muted">{copy.suggestionsHint}</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((id) => (
                    <button className={chip(feelings.includes(id))} type="button" key={id} aria-pressed={feelings.includes(id)}
                      onClick={() => selectFeeling(id)}>{copy.feelings[id]}</button>
                  ))}
                </div>
              </fieldset>
            )}
            <fieldset className="min-w-0 space-y-3" aria-describedby="reflection-words-hint">
              <legend className="font-semibold">{wordPath && suggestions.length ? copy.otherWords : copy.allWords}</legend>
              <p id="reflection-words-hint" className="text-sm text-muted">{copy.chooseHint}</p>
              <div className="flex flex-wrap gap-2">
                {FEELINGS.filter((id) => !wordPath || !suggestions.includes(id)).map((id) => (
                  <button className={chip(feelings.includes(id))} type="button" key={id} aria-pressed={feelings.includes(id)}
                    onClick={() => selectFeeling(id)}>{copy.feelings[id]}</button>
                ))}
              </div>
              <label className="block space-y-1.5">
                <span className="font-medium">{copy.ownWord}</span>
                <input className={field} type="text" autoComplete="off" spellCheck={false} value={ownWord}
                  onChange={(event) => { setOwnWord(event.target.value); setAnswer(null); }} />
              </label>
              <div className="flex flex-wrap gap-2">
                <button className={chip(answer === 'unknown')} type="button" aria-pressed={answer === 'unknown'} onClick={() => selectAnswer('unknown')}>{copy.unknown}</button>
                <button className={chip(answer === 'none')} type="button" aria-pressed={answer === 'none'} onClick={() => selectAnswer('none')}>{copy.none}</button>
              </div>
            </fieldset>
            <div className="flex flex-wrap gap-2">
              <button className={secondary} type="button" onClick={() => setStep(1)}>{copy.back}</button>
              <button className={primary} type="button" onClick={() => setStep(3)}>{copy.next}</button>
            </div>
          </div>
        ) : step === 3 ? (
          <div className="mt-4 space-y-5">
            <p className="text-ink-2">{copy.contextHint}</p>
            <label className="block space-y-1.5">
              <span className="font-medium">{copy.happened} <small className="font-normal text-muted">({copy.optional})</small></span>
              <textarea className={field} rows={3} autoComplete="off" spellCheck={false} value={happened} onChange={(event) => setHappened(event.target.value)} />
            </label>
            <label className="block space-y-1.5">
              <span className="font-medium">{copy.matters} <small className="font-normal text-muted">({copy.optional})</small></span>
              <textarea className={field} rows={3} autoComplete="off" spellCheck={false} value={matters} onChange={(event) => setMatters(event.target.value)} />
            </label>
            <div className="flex flex-wrap gap-2">
              <button className={secondary} type="button" onClick={() => setStep(2)}>{copy.back}</button>
              <button className={primary} type="button" onClick={showSummary}>{happened.trim() || matters.trim() ? copy.next : copy.skip}</button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <p className="text-ink-2">{copy.summaryHint}</p>
            {!summary.trim() && !editing && <p className="text-sm text-muted">{copy.empty}</p>}
            {(summary || editing) && (
              <label className="block space-y-1.5">
                <span className="font-medium">{copy.summaryLabel}</span>
                <textarea className={field} ref={result} rows={6} readOnly={!editing} spellCheck={false} autoComplete="off" value={summary}
                  onChange={(event) => { setSummary(event.target.value); setCopyStatus(''); }} />
              </label>
            )}
            <div className="flex flex-wrap gap-2">
              {!editing && <button className={secondary} type="button" onClick={() => setEditing(true)}>{copy.edit}</button>}
              <button className={secondary} type="button" disabled={!summary.trim()} onClick={copySummary}>{copy.copy}</button>
            </div>
            <p role="status" className="text-sm text-ink-2">{copyStatus}</p>
            <div className="flex flex-wrap gap-2">
              <button className={secondary} type="button" onClick={() => setStep(3)}>{copy.back}</button>
              <button className={primary} type="button" onClick={finish}>{copy.finish}</button>
            </div>
          </div>
        )}
        <p className="mt-6 border-t border-line pt-3 text-sm text-muted">{copy.privacy}</p>
      </section>
    </main>
  );
}
