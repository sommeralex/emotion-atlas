'use client';

// Die Scroll-Story: links (Handy: oben) steht das Bild fest, rechts (Handy: darunter)
// läuft der Text. Jeder Schritt setzt einen Zielzustand; die Glättung im Zeichnen sorgt
// für die Übergänge. Es gibt nur eine Szene (drawScene), hier mit Körper und Maßstab.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Link2, ListTree, Pause, Play, RotateCcw, ScanEye, X } from 'lucide-react';
import {
  ALL_KEYS,
  AXIS_KEYS,
  CONTEXT_KEYS,
  HABIT_BASE,
  derive,
  emotionColor,
  felt,
  lapseStep,
  levelIndex,
  type Coords,
  type Habit,
  type Key
} from '@/model/model';
import { advancePhases, drawScene, newPhases } from '@/model/scene';
import { resolvedSceneTheme } from './theme';
import { scaleModel } from '@/model/scale';
import { STORY, STORY_STEPS, LAPSE_TICK, axisPole, nearestEmotions } from '@/model/story';
import { kindAt, surpriseAt, surpriseCoords } from '@/model/surprise';
import { fmt } from '@/i18n/config';
import type { BearerText, Dictionary } from '@/i18n/types';
import { ResponsiveHeaderControls } from './HeaderControls';
import { AxisTerm } from './AxisTerm';
import { Legend, xrayLabels } from './Legend';

type Pole = 'left' | 'right';
interface LapseState {
  index: number;
  coords: Coords;
  habit: Habit;
  running: boolean;
  elapsed: number;
}

/** Erster Schritt (in der flachen Reihe) jedes Kapitels */
const CHAPTER_START = STORY.map((_, c) => STORY_STEPS.findIndex((s) => s.chapter === c));

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return reduced;
}

export function Story({ dict, lang, slugsByLocale }: { dict: Dictionary; lang: string; slugsByLocale: Record<string, string[]> }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [poles, setPoles] = useState<Record<number, Pole>>({});
  const [surpriseT, setSurpriseT] = useState<number | null>(null);
  const [lapse, setLapse] = useState<LapseState | null>(null);
  const [shared, setShared] = useState<{ chapter: number; ok: boolean; url: string } | null>(null);
  const stepEls = useRef<Array<HTMLDivElement | null>>([]);

  const step = STORY_STEPS[active];
  const chapterIndex = step.chapter;
  const chapter = STORY[chapterIndex];

  // --- Welcher Schritt ist dran? Der letzte, dessen Oberkante über der Leselinie liegt ---
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const wide = window.matchMedia('(min-width: 1024px)').matches;
      // Handy: Das Bild belegt oben 45 %, die Leselinie liegt mitten im Text darunter
      const line = window.innerHeight * (wide ? 0.5 : 0.72);
      let index = 0;
      stepEls.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < line) index = i;
      });
      setActive(index);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, []);

  // --- Zeitraffer: startet beim Erreichen des Schritts, außer bei reduzierter Bewegung ---
  useEffect(() => {
    const st = STORY_STEPS[active];
    setLapse(st.lapseSeconds ? { index: active, coords: { ...st.coords }, habit: { ...HABIT_BASE }, running: !reduced, elapsed: 0 } : null);
  }, [active, reduced]);

  const lapseRunning = lapse?.running ?? false;
  useEffect(() => {
    if (!lapseRunning) return undefined;
    const id = window.setInterval(() => {
      setLapse((prev) => {
        if (!prev) return prev;
        const total = STORY_STEPS[prev.index].lapseSeconds ?? 0;
        const elapsed = prev.elapsed + LAPSE_TICK;
        const r = lapseStep(prev.coords, LAPSE_TICK, { body: STORY_STEPS[prev.index].body, habit: prev.habit });
        return { ...prev, coords: r.next, habit: r.habit ?? prev.habit, elapsed, running: elapsed < total };
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [lapseRunning]);

  const toggleLapse = () => {
    setLapse((prev) => {
      if (!prev) return prev;
      const st = STORY_STEPS[prev.index];
      if (prev.running) return { ...prev, running: false };
      if (prev.elapsed >= (st.lapseSeconds ?? 0)) return { index: prev.index, coords: { ...st.coords }, habit: { ...HABIT_BASE }, running: true, elapsed: 0 };
      return { ...prev, running: true };
    });
  };

  // --- Zielzustand des Bildes -------------------------------------------------
  const markerT = step.surprise === undefined ? null : step.slider && surpriseT !== null ? surpriseT : step.surprise;
  const coords = useMemo<Coords>(() => {
    if (step.axis) return axisPole(step.axis, poles[active] ?? 'right');
    if (markerT !== null) return surpriseCoords(markerT);
    // Im Zeitraffer zeigt das Bild das Empfundene (mit Gewöhnung)
    if (lapse && lapse.index === active) return felt(lapse.coords, lapse.habit);
    return step.coords;
  }, [step, active, poles, markerT, lapse]);

  const nearest = useMemo(() => nearestEmotions(coords)[0], [coords]);
  const kind = markerT === null ? null : kindAt(markerT);
  const chapterLabel = fmt(dict.story.chapterLabel, { n: chapterIndex });
  // Was oben im Bild steht: das nächste Gefühl, bei Kapitel 3 der Fall auf der Kurve,
  // bei den Achsen die Achse und ihre Stufe, bei neutralen Zuständen nur das Kapitel
  const stageLabel: StageLabel = step.axis
    ? {
        kicker: fmt(dict.format.pair, { a: chapterLabel, b: fmt(dict.story.axisStep, { n: AXIS_KEYS.indexOf(step.axis) + 1 }) }),
        title: dict.axes[step.axis].name,
        sub: dict.axes[step.axis].levels[levelIndex(step.axis, coords[step.axis])]
      }
    : kind
      ? { kicker: chapterLabel, title: dict.story.surprise.kinds[kind].name, sub: dict.story.stage.curveSource }
      : step.neutral
        ? { kicker: chapterLabel, title: dict.story.chapters[chapterIndex].title, sub: '' }
        : {
            kicker: fmt(dict.format.pair, { a: chapterLabel, b: dict.stage.nearest }),
            title: dict.emotions[nearest.em.id].name,
            sub: fmt(dict.story.stage.match, { p: nearest.similarity }),
            color: emotionColor(nearest.em.coords)
          };

  // --- Teilen -------------------------------------------------------------------
  const share = useCallback(
    async (c: number) => {
      const t = dict.story.chapters[c];
      const url = `${window.location.origin}${window.location.pathname}#${t.slug}`;
      try {
        if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
          await navigator.share({ title: t.title, url });
          return;
        }
        await navigator.clipboard.writeText(url);
        setShared({ chapter: c, ok: true, url });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setShared({ chapter: c, ok: false, url });
      }
    },
    [dict]
  );

  const languageHrefs = Object.fromEntries(
    Object.entries(slugsByLocale).map(([locale, slugs]) => [
      locale,
      chapterIndex === 0 ? `/${locale}` : `/${locale}#${slugs[chapterIndex]}`
    ])
  );

  return (
    <div className="story-root min-h-screen overflow-x-clip bg-page text-ink">
      <header className="relative z-30 border-b border-line px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-2 lg:flex-wrap">
          <Link href={`/${lang}`} className="flex min-h-11 flex-col justify-center">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-accent">{dict.header.kicker}</span>
            <span className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{dict.header.title}</span>
          </Link>
          <ResponsiveHeaderControls lang={lang} dict={dict} current="story" hrefs={languageHrefs} />
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] lg:grid lg:grid-cols-2 lg:gap-8 lg:px-6">
        {/* BILD: auf dem Handy oben fest, auf dem Desktop links fest */}
        <div className="sticky top-0 z-20 h-[45svh] bg-page px-2 pt-2 pb-1 lg:h-svh lg:px-0 lg:py-6">
          <StoryStage
            dict={dict}
            coords={coords}
            body={step.body}
            scale={step.scale}
            reduced={reduced}
            label={stageLabel}
            speculative={chapter.speculative}
            markerT={markerT}
            lapse={lapse && lapse.index === active ? lapse.coords : null}
            lang={lang}
          />
        </div>

        {/* TEXT */}
        <div className="px-4 pb-[30svh] sm:px-6 lg:px-0 lg:pb-[40svh]">
          {STORY.map((ch, c) => {
            const t = dict.story.chapters[c];
            const Heading = c === 0 ? 'h1' : 'h2';
            let textIndex = 0;
            return (
              <section key={ch.id} id={t.slug} aria-labelledby={`${t.slug}-title`}>
                {ch.steps.map((st, s) => {
                  const i = CHAPTER_START[c] + s;
                  const first = s === 0;
                  const text = st.axis ? null : t.steps[textIndex++];
                  const isLast = s === ch.steps.length - 1;
                  const isActive = i === active;
                  return (
                    <div
                      key={i}
                      ref={(el) => {
                        stepEls.current[i] = el;
                      }}
                      className="flex min-h-[55svh] flex-col justify-start py-5 lg:min-h-[85svh] lg:justify-center lg:py-8"
                    >
                      <div className={`rounded-2xl border bg-surface p-5 sm:p-6 ${isActive ? 'border-accent/50' : 'border-line'}`}>
                        {first && (
                          <div className="mb-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[11px] font-semibold uppercase tracking-widest text-accent">
                                {fmt(dict.story.chapterLabel, { n: c })}
                              </span>
                              {ch.speculative && (
                                <span className="rounded-full border border-warm/50 bg-warm-soft px-2 py-0.5 text-[11px] font-semibold text-warm">
                                  {dict.story.speculative}
                                </span>
                              )}
                            </div>
                            <Heading
                              id={`${t.slug}-title`}
                              className="mt-1 min-w-0 break-words text-2xl font-bold leading-tight tracking-tight text-ink hyphens-auto sm:text-3xl"
                            >
                              {t.title}
                            </Heading>
                          </div>
                        )}

                        {st.axis ? (
                          <AxisStep
                            dict={dict}
                            axis={st.axis}
                            n={AXIS_KEYS.indexOf(st.axis) + 1}
                            pole={poles[i] ?? 'right'}
                            onPole={(p) => setPoles((prev) => ({ ...prev, [i]: p }))}
                          />
                        ) : (
                          <p className="text-base leading-relaxed text-ink-2">{text?.text}</p>
                        )}

                        {st.slider && (
                          <div className="mt-4">
                            <label htmlFor="surprise-slider" className="text-sm font-semibold text-ink">
                              {dict.story.surprise.slider}
                            </label>
                            <input
                              id="surprise-slider"
                              type="range"
                              min={0}
                              max={1000}
                              value={Math.round((surpriseT ?? st.surprise ?? 0) * 1000)}
                              aria-valuetext={dict.story.surprise.kinds[kindAt(surpriseT ?? st.surprise ?? 0)].name}
                              onChange={(ev) => setSurpriseT(Number(ev.target.value) / 1000)}
                              className="atlas-range"
                            />
                          </div>
                        )}

                        {st.surprise !== undefined && (
                          <SurpriseRule
                            dict={dict}
                            t={i === active ? (markerT ?? st.surprise) : st.slider && surpriseT !== null ? surpriseT : st.surprise}
                          />
                        )}

                        {st.lapseSeconds && (
                          <div className="mt-4">
                            <button
                              type="button"
                              onClick={toggleLapse}
                              disabled={!isActive}
                              className="flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-sunken px-3 text-sm font-semibold text-ink hover:border-accent disabled:opacity-60"
                            >
                              {isActive && lapse?.running ? (
                                <Pause className="h-4 w-4" aria-hidden />
                              ) : isActive && lapse && lapse.elapsed >= (st.lapseSeconds ?? 0) ? (
                                <RotateCcw className="h-4 w-4" aria-hidden />
                              ) : (
                                <Play className="h-4 w-4" aria-hidden />
                              )}
                              {isActive && lapse?.running
                                ? dict.story.lapse.stop
                                : isActive && lapse && lapse.elapsed >= (st.lapseSeconds ?? 0)
                                  ? dict.story.lapse.replay
                                  : dict.story.lapse.play}
                            </button>
                          </div>
                        )}

                        {ch.id === 'you' && (
                          <div className="mt-5">
                            <p className="text-xl font-bold text-ink">{dict.story.cta.question}</p>
                            <Link
                              href={`/${lang}/atlas`}
                              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl border border-accent/40 bg-accent-soft px-4 text-base font-semibold text-accent-ink hover:border-accent"
                            >
                              {dict.story.cta.button}
                              <ArrowRight className="h-4 w-4" aria-hidden />
                            </Link>
                          </div>
                        )}

                        {isLast && t.more && t.more.length > 0 && (
                          <details className="mt-4 rounded-xl border border-line bg-sunken">
                            <summary className="flex min-h-11 cursor-pointer items-center px-3 text-sm font-semibold text-accent-ink">
                              {dict.story.more}
                            </summary>
                            <div className="space-y-2 px-3 pb-3 text-sm leading-relaxed text-ink-2">
                              {t.more.map((m) => (
                                <p key={m}>{m}</p>
                              ))}
                            </div>
                          </details>
                        )}

                        {isLast && (
                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => share(c)}
                              aria-label={fmt(dict.story.shareLabel, { title: t.title })}
                              className="flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-sunken px-3 text-sm text-ink-2 hover:border-accent hover:text-ink"
                            >
                              {shared?.chapter === c && shared.ok ? (
                                <Check className="h-4 w-4 text-good" aria-hidden />
                              ) : (
                                <Link2 className="h-4 w-4" aria-hidden />
                              )}
                              {dict.story.share}
                            </button>
                            <span role="status" className="min-w-0 break-all text-xs text-muted">
                              {shared?.chapter === c
                                ? shared.ok
                                  ? dict.story.shareCopied
                                  : fmt(dict.story.shareFailed, { url: shared.url })
                                : ''}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </section>
            );
          })}
        </div>
      </div>

      <StoryGuide dict={dict} />
    </div>
  );
}

// --- Bausteine ----------------------------------------------------------------

function AxisStep({ dict, axis, n, pole, onPole }: { dict: Dictionary; axis: Key; n: number; pole: Pole; onPole: (p: Pole) => void }) {
  const ax = dict.axes[axis];
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-widest text-muted">{fmt(dict.story.axisStep, { n })}</div>
      <h3 className="mt-1 text-xl font-bold text-ink">{ax.question}</h3>
      <AxisTerm axis={ax} label={dict.controls.termLabel} />
      <p className="mt-2 text-base leading-relaxed text-ink-2">{ax.picture}</p>
      <div
        role="group"
        aria-label={dict.story.poleLabel}
        className="mt-4 grid grid-cols-2 gap-1 rounded-xl border border-line bg-sunken p-1"
      >
        {(['left', 'right'] as const).map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={pole === p}
            onClick={() => onPole(p)}
            className={`min-h-11 min-w-0 break-words rounded-lg px-2 text-sm font-semibold hyphens-auto ${pole === p ? 'bg-accent-soft text-accent-ink' : 'text-muted hover:text-ink'}`}
          >
            {p === 'left' ? ax.left : ax.right}
          </button>
        ))}
      </div>
    </div>
  );
}

function SurpriseRule({ dict, t }: { dict: Dictionary; t: number }) {
  const k = dict.story.surprise.kinds[kindAt(t)];
  return (
    <p className="mt-3 rounded-xl border border-line bg-sunken px-3 py-2 text-sm font-semibold text-ink">
      {fmt(dict.story.surprise.current, { name: k.name, rule: k.rule })}
    </p>
  );
}

interface StageLabel {
  kicker: string;
  title: string;
  sub: string;
  color?: string;
}

interface StageProps {
  dict: Dictionary;
  coords: Coords;
  body: number;
  scale: number;
  reduced: boolean;
  label: StageLabel;
  speculative: boolean;
  markerT: number | null;
  lapse: Coords | null;
  lang: string;
}

function StoryStage(props: StageProps) {
  const { dict, coords, body, scale, reduced, lang } = props;
  // Legende über dem Bild und Röntgenblick (Namen der Elemente im Bild)
  const [legendOpen, setLegendOpen] = useState(false);
  const [xray, setXray] = useState(false);
  const xrayRef = useRef<Record<string, string> | undefined>(undefined);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    xrayRef.current = xray ? xrayLabels(dict) : undefined;
  }, [xray, dict]);
  useEffect(() => {
    if (!legendOpen) return undefined;
    closeRef.current?.focus();
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setLegendOpen(false);
        openRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [legendOpen]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetRef = useRef<Coords>(coords);
  const optsRef = useRef({ body, scale });
  const labelsRef = useRef({ self: dict.stage.canvasSelf, other: dict.stage.canvasOther });

  useEffect(() => {
    targetRef.current = coords;
  }, [coords]);
  useEffect(() => {
    optsRef.current = { body, scale };
  }, [body, scale]);
  useEffect(() => {
    labelsRef.current = { self: dict.stage.canvasSelf, other: dict.stage.canvasOther };
  }, [dict]);

  const reducedRef = useRef(reduced);
  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const phases = newPhases();
    const sc: Coords = { ...targetRef.current };
    const so = { ...optsRef.current };
    let frame = 0;
    let last = performance.now();
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const tc = targetRef.current;
      const to = optsRef.current;
      // Dieselbe Glättung wie im Atlas; Körper und Maßstab wandeln sich langsamer
      const k = 1 - Math.exp(-dt / 0.22);
      const kSlow = 1 - Math.exp(-dt / 0.6);
      for (const key of ALL_KEYS) sc[key] += (tc[key] - sc[key]) * k;
      so.body += (to.body - so.body) * kSlow;
      so.scale += (to.scale - so.scale) * kSlow;
      advancePhases(phases, derive(sc), dt, reducedRef.current);
      if (width > 0 && height > 0) drawScene(ctx, width, height, sc, phases, labelsRef.current, { ...so, xray: xrayRef.current }, resolvedSceneTheme());
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, []);

  const sm = scaleModel(scale);
  const { label } = props;
  const nf = (n: number) => Math.round(n).toLocaleString(lang);

  return (
    <div className="relative grid h-full grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden rounded-2xl border border-line bg-stage">
      <div className="story-stage-header flex items-start justify-between gap-2 border-b border-line px-3 py-2">
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-wider text-muted">{label.kicker}</div>
          <div className="flex items-center gap-2 text-sm font-bold text-ink sm:text-base">
            {label.color && <span className="h-3 w-3 shrink-0 rounded-full border border-ink/40" style={{ background: label.color }} />}
            <span className="min-w-0 break-words hyphens-auto">{label.title}</span>
          </div>
          {label.sub && <div className="text-[11px] text-muted">{label.sub}</div>}
        </div>
        <div className="flex max-w-[44%] shrink-0 flex-col items-end gap-1 text-right text-[11px] text-ink-2">
          {props.speculative && (
            <span className="rounded-full border border-warm/40 px-2 py-0.5 font-semibold text-warm">
              {dict.story.speculative}
            </span>
          )}
          {body < 0.5 && <span className="rounded-full border border-line px-2 py-0.5">{dict.story.stage.noBody}</span>}
          {scale > 0.01 && (
            <>
              <span>{fmt(dict.story.stage.nodes, { n: nf(sm.nodes) })}</span>
              <span>{fmt(dict.story.stage.horizon, { unit: dict.story.horizonUnits[sm.unit] })}</span>
              <span>{fmt(dict.story.stage.cores, { n: sm.cores })}</span>
            </>
          )}
          {props.lapse && (
            <>
              <span className="text-good">
                {fmt(dict.format.nameValue, { name: dict.axes.K.name, value: nf(props.lapse.K) })}
              </span>
              <span className="text-warm">
                {fmt(dict.format.nameValue, { name: dict.axes.R.name, value: nf(props.lapse.R) })}
              </span>
            </>
          )}
        </div>
      </div>

      <div className={`story-stage-content grid min-h-0 overflow-hidden ${props.markerT !== null ? 'grid-rows-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-[minmax(0,2fr)_minmax(0,1fr)]' : 'grid-rows-[minmax(0,1fr)]'}`}>
        <div className="story-stage-picture min-h-0 min-w-0 overflow-hidden">
          <canvas ref={canvasRef} className="block h-full w-full" role="img" aria-label={fmt(dict.stage.canvasLabel, { name: label.title })} />
        </div>
        {props.markerT !== null && <SurpriseChart dict={dict} t={props.markerT} />}
      </div>
      <div className="flex justify-end gap-1.5 border-t border-line px-2 py-1">
        <button
          type="button"
          aria-pressed={xray}
          aria-label={dict.legend.xray}
          title={dict.legend.xray}
          onClick={() => setXray((x) => !x)}
          className={`flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border px-2 text-xs font-semibold backdrop-blur ${
            xray ? 'border-accent bg-accent-soft text-accent-ink' : 'border-line bg-surface/90 text-ink-2 hover:text-ink'
          }`}
        >
          <ScanEye className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">{dict.legend.xray}</span>
        </button>
        <button
          ref={openRef}
          type="button"
          aria-expanded={legendOpen}
          aria-label={dict.legend.open}
          title={dict.legend.open}
          onClick={() => setLegendOpen(true)}
          className="flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-line bg-surface/90 px-2 text-xs font-semibold text-ink-2 backdrop-blur hover:text-ink"
        >
          <ListTree className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">{dict.legend.open}</span>
        </button>
      </div>
      {legendOpen && (
        <div role="dialog" aria-modal="false" aria-labelledby="story-legend" className="absolute inset-2 z-30 overflow-y-auto rounded-xl border border-line bg-surface p-4 text-ink shadow-lg">
          <div className="flex items-start justify-between gap-2">
            <h2 id="story-legend" className="text-base font-bold text-ink">
              {dict.legend.heading}
            </h2>
            <button
              ref={closeRef}
              type="button"
              aria-label={dict.legend.close}
              title={dict.legend.close}
              onClick={() => {
                setLegendOpen(false);
                openRef.current?.focus();
              }}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-line bg-sunken text-ink-2 hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <div className="mt-1">
            <Legend dict={dict} lang={lang} coords={coords} options={{ body, scale }} bearer headingId="story-legend" />
          </div>
        </div>
      )}
    </div>
  );
}

// Kapitel 3: die Kurve der Überraschung. Farbe an jeder Stelle = Farbe des Zustands, den das Bild dort zeigt.
const CURVE_SAMPLES = 120;
const CX0 = 30;
const CX1 = 312;
const cy = (F: number) => 92 - F * 80;
const cxAt = (t: number) => CX0 + (CX1 - CX0) * t;
const CURVE = Array.from({ length: CURVE_SAMPLES + 1 }, (_, i) => {
  const t = i / CURVE_SAMPLES;
  return { t, x: cxAt(t), y: cy(surpriseAt(t).F), color: emotionColor(surpriseCoords(t)) };
});

function SurpriseChart({ dict, t }: { dict: Dictionary; t: number }) {
  const s = dict.story.surprise;
  const name = s.kinds[kindAt(t)].name;
  const mx = cxAt(t);
  const my = cy(surpriseAt(t).F);
  const lx = Math.min(CX1 - 40, Math.max(CX0 + 40, mx));
  return (
    <div className="story-surprise-chart min-h-0 border-t border-line px-2 py-0.5">
      <svg viewBox="0 0 320 110" className="h-full w-full" role="img" aria-label={fmt(s.chartLabel, { name })}>
        <line x1={CX0} y1={100} x2={CX1} y2={100} className="stroke-ink/50" />
        <line x1={CX0} y1={8} x2={CX0} y2={100} className="stroke-ink/50" />
        <text x={14} y={54} className="fill-ink-2" fontSize="10" textAnchor="middle" transform="rotate(-90 14 54)">
          {s.yAxis}
        </text>
        <text x={CX1} y={109} className="fill-ink-2" fontSize="10" textAnchor="end">
          {fmt(dict.format.axisArrow, { axis: s.xAxis })}
        </text>
        {CURVE.slice(1).map((p, i) => (
          <line key={p.t} x1={CURVE[i].x} y1={CURVE[i].y} x2={p.x} y2={p.y} className="surprise-curve-line" style={{ "--feeling-color": p.color } as React.CSSProperties} strokeWidth={3} strokeLinecap="round" />
        ))}
        <circle cx={mx} cy={my} r={6} fill={emotionColor(surpriseCoords(t))} className="stroke-ink" strokeWidth={2} />
        <text x={lx} y={Math.max(10, my - 11)} className="fill-ink" fontSize="11" fontWeight="700" textAnchor="middle">
          {name}
        </text>
      </svg>
    </div>
  );
}

function GuideCard({ text, warm = false }: { text: BearerText; warm?: boolean }) {
  return (
    <div className="rounded-xl border border-line bg-sunken p-3">
      <div className={`text-sm font-bold ${warm ? 'text-warm' : 'text-accent'}`}>{text.name}</div>
      <div className="mt-0.5 text-xs text-muted">{text.question}</div>
      <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{text.picture}</p>
      <p className="mt-1.5 text-[11px] text-faint">{text.basis}</p>
    </div>
  );
}

function StoryGuide({ dict }: { dict: Dictionary }) {
  const g = dict.story.guide;
  return (
    <section aria-labelledby="story-guide" className="border-t border-line bg-surface px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-[1600px]">
        <h2 id="story-guide" className="text-xl font-bold text-ink">
          {dict.header.guideOpen}
        </h2>
        <p className="mt-1 text-sm font-semibold text-ink-2">{dict.guide.heading}</p>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-ink-2">{dict.guide.intro}</p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[...AXIS_KEYS, ...CONTEXT_KEYS].map((key) => (
            <GuideCard
              key={key}
              warm={(CONTEXT_KEYS as Key[]).includes(key)}
              text={{ ...dict.axes[key], basis: fmt(dict.format.labeled, { label: dict.guide.basisLabel, text: dict.axes[key].basis }) }}
            />
          ))}
        </div>
        <h3 className="mt-6 text-base font-bold text-ink">{dict.guide.rulesHeading}</h3>
        <ol className="mt-1.5 max-w-3xl list-decimal space-y-1 pl-5 text-sm leading-relaxed text-ink-2">
          {dict.guide.rules.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
        <h3 className="mt-6 text-base font-bold text-ink">{g.bearerHeading}</h3>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-ink-2">{g.bearerNote}</p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[g.body, g.scale, dict.guide.habit, g.curve].map((text) => (
            <GuideCard key={text.name} text={{ ...text, basis: fmt(dict.format.labeled, { label: dict.guide.basisLabel, text: text.basis }) }} />
          ))}
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="rounded-xl border border-line bg-sunken p-3">
            <div className="text-sm font-bold text-ink">{dict.guide.sourcesHeading}</div>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-ink-2">
              {dict.guide.sources.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-warm/40 bg-warm-soft p-3">
            <div className="text-sm font-bold text-warm">{dict.guide.assumptionsHeading}</div>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-ink-2">
              {dict.guide.assumptions.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
