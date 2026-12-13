'use client';

import Link from 'next/link';

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  BatteryMedium,
  BookOpen,
  ChevronRight,
  Clock,
  Compass,
  Eye,
  Globe,
  Heart,
  Info,
  Layers,
  Maximize2,
  Minimize2,
  Minus,
  Pause,
  Play,
  Shield,
  Sliders,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
  Volume2,
  VolumeX,
  Zap,
  type LucideIcon
} from 'lucide-react';
import { EMOTIONS } from '@/model/emotions';
import { EXPERIMENTS, LAPSE_SCENARIOS, type ExperimentDef } from '@/model/experiments';
import {
  ALL_KEYS,
  AXIS_KEYS,
  CONTEXT_KEYS,
  CORE_AXES,
  LAPSE,
  NEUTRAL,
  RANGE,
  clamp,
  HABIT_BASE,
  coordsOf,
  derive,
  emotionColor,
  felt,
  habituation,
  lapseStep,
  lerp,
  smooth,
  withContext,
  type AxisCoords,
  type Coords,
  type EmotionPoint,
  type Habit,
  type Key
} from '@/model/model';
import { nameState } from '@/model/naming';
import { advancePhases, drawScene, newPhases } from '@/model/scene';
import { resolvedSceneTheme } from './theme';
import { fmt } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { ResponsiveHeaderControls } from './HeaderControls';
import { AxisTerm } from './AxisTerm';
import { Legend, XrayToggle, xrayLabels } from './Legend';
import { BEARERS, CAPACITY, compareBearers, reachability, withinCapacity, type Bearer, type Describe } from '@/model/bearer';
import type { ProfileKey } from '@/i18n/types';
import { useSound } from './useSound';
import { Segmented } from './Segmented';
import { TabList, panelId, tabId } from './Tabs';
import { Verortung } from './Verortung';

const ICONS: Record<Key, LucideIcon> = {
  V: Compass,
  E: Zap,
  M: Shield,
  H: Activity,
  A: ChevronRight,
  T: Clock,
  B: Globe,
  C: Target,
  R: Users,
  K: BatteryMedium
};

const PROFILE_KEYS: ProfileKey[] = ['selbstbild', 'zeit', 'weite', 'unterscheidung', 'koerper', 'erleben'];

// Farben der Haushaltsanteile als Tokens (globals.css), gleich in beiden Schemata gut lesbar
const BUDGET_COLORS = { shell: 'bg-budget-shell', fog: 'bg-budget-fog', fight: 'bg-budget-fight', leak: 'bg-budget-leak', avail: 'bg-budget-avail' } as const;
const BUDGET_KEYS = ['shell', 'fog', 'fight', 'leak', 'avail'] as const;
// Reiter des Werkzeugbereichs; die Bühne liegt außerhalb und bleibt sichtbar
const TOOL_TABS = ['achsen', 'umstaende', 'ablaeufe', 'katalog', 'verortung', 'lesen'] as const;
type ToolTab = (typeof TOOL_TABS)[number];
const TAB_ICONS: Record<ToolTab, LucideIcon> = {
  achsen: Sliders,
  umstaende: Users,
  ablaeufe: Clock,
  katalog: Layers,
  verortung: Compass,
  lesen: BookOpen
};
const LAYER_TABS = ['1', '2', '3'] as const;
type LayerTab = (typeof LAYER_TABS)[number];

const pct = (x: number) => Math.round(clamp(x) * 100);
const intensityLevel = (x: number) => (x < 0.35 ? 0 : x < 0.55 ? 1 : x < 0.75 ? 2 : 3);

export function Atlas({ dict, lang }: { dict: Dictionary; lang: string }) {
  const [coords, setCoords] = useState<Coords>(NEUTRAL);
  const [activeLayer, setActiveLayer] = useState<1 | 2 | 3>(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [showGuide, setShowGuide] = useState(false);
  const [showAllAxes, setShowAllAxes] = useState(false);
  // Reiter und Größe der Bühne auf dem Handy. Aller Zustand bleibt hier, damit ein Reiterwechsel nichts zurücksetzt.
  const [tab, setTab] = useState<ToolTab>('achsen');
  const [stageSmall, setStageSmall] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  // Nach dem Wechsel beginnt das neue Feld direkt unter der Reiterleiste, nicht mitten im Inhalt
  const changeTab = (id: ToolTab) => {
    setTab(id);
    requestAnimationFrame(() => {
      const bar = barRef.current;
      const panels = panelsRef.current;
      if (!bar || !panels) return;
      const gap = panels.getBoundingClientRect().top - bar.getBoundingClientRect().bottom;
      if (gap < 0) window.scrollBy({ top: gap });
    });
  };

  const [experiment, setExperiment] = useState<ExperimentDef | null>(null);
  const [expProgress, setExpProgress] = useState(0);
  const [expPlaying, setExpPlaying] = useState(false);

  const [lapse, setLapse] = useState(false);
  const [lapseHist, setLapseHist] = useState<Array<{ K: number; R: number; G: number }>>([]);
  // Gewöhnung: Bezugspunkt, an den man sich im Zeitraffer gewöhnt. Neu gewählt = keine Gewöhnung.
  const [habit, setHabit] = useState<Habit>(HABIT_BASE);
  const habitRef = useRef<Habit>(HABIT_BASE);
  const resetHabit = () => {
    habitRef.current = { ...HABIT_BASE };
    setHabit(habitRef.current);
  };

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetRef = useRef<Coords>(coords);
  const smoothRef = useRef<Coords>({ ...coords });
  // Das Bild zeigt das Empfundene: die eingestellte Lage im Vergleich zum Bezugspunkt der Gewöhnung
  // Wer fühlt: Die Lage wird auf die Kapazität des Trägers begrenzt; Körper und Maßstab folgen ihm
  const [bearer, setBearer] = useState<Bearer>('mensch');
  const capacity = CAPACITY[bearer];
  const feltCoords = useMemo(() => withinCapacity(felt(coords, habit), bearer), [coords, habit, bearer]);
  const limitedAxes = (['B', 'T', 'C'] as const).filter((key) => withinCapacity(coords, bearer)[key] !== coords[key]);
  // F3b: derselbe Zustand für alle Wesen
  const comparison = useMemo(() => compareBearers(coords), [coords]);
  const describeText = (d: Describe) => {
    const t = dict.bearers.describe;
    if (d.kind === 'neigung') return fmt(t.neigung, { v: dict.axes.V.levels[d.v], e: dict.axes.E.levels[d.e], a: t.direction[d.a] });
    if (d.kind === 'name') return dict.emotions[d.id].name;
    return fmt(t.zwischen, { a: dict.emotions[d.ids[0]].name, b: dict.emotions[d.ids[1]].name });
  };
  const drawRef = useRef<Coords>(feltCoords);
  const bearerRef = useRef({ body: capacity.body, scale: capacity.scale });
  useEffect(() => {
    bearerRef.current = { body: capacity.body, scale: capacity.scale };
  }, [capacity]);
  const labelsRef = useRef({ self: dict.stage.canvasSelf, other: dict.stage.canvasOther });
  // Röntgenblick: Namen der Elemente direkt im Bild
  const [xray, setXray] = useState(false);
  const xrayRef = useRef<Record<string, string> | undefined>(undefined);
  useEffect(() => {
    xrayRef.current = xray ? xrayLabels(dict) : undefined;
  }, [xray, dict]);

  useEffect(() => {
    targetRef.current = coords;
  }, [coords]);
  useEffect(() => {
    drawRef.current = feltCoords;
  }, [feltCoords]);
  useEffect(() => {
    labelsRef.current = { self: dict.stage.canvasSelf, other: dict.stage.canvasOther };
  }, [dict]);

  const model = useMemo(() => derive(feltCoords), [feltCoords]);
  const sound = useSound(model);

  const naming = useMemo(() => nameState(feltCoords), [feltCoords]);
  const nearestEm = naming.primary;
  const nearestText = dict.emotions[nearestEm.id];
  const secondText = dict.emotions[naming.secondary.id];
  const stageKicker =
    naming.kind === 'neutral'
      ? dict.stage.neutralKicker
      : naming.kind === 'gap'
        ? dict.stage.gapKicker
        : naming.kind === 'between'
          ? dict.stage.betweenKicker
          : naming.by === 'direction'
            ? dict.stage.directionKicker
            : dict.stage.nearest;
  const stageTitle =
    naming.kind === 'neutral'
      ? dict.stage.neutralTitle
      : naming.kind === 'gap'
        ? dict.stage.gapTitle
        : naming.kind === 'between'
          ? fmt(dict.stage.betweenTitle, { a: nearestText.name, b: secondText.name })
          : nearestText.name;
  const stageSub =
    naming.kind === 'neutral'
      ? naming.showHint
        ? fmt(dict.stage.neutralHint, { name: nearestText.name })
        : dict.stage.neutralZero
      : naming.kind === 'gap'
        ? fmt(dict.stage.gapHint, { name: nearestText.name, d: naming.dist.toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) })
        : naming.kind === 'between'
          ? fmt(dict.stage.betweenSub, { s: naming.strengthPct.toLocaleString(lang) })
          : fmt(dict.stage.directionSub, { s: naming.strengthPct.toLocaleString(lang), name: secondText.name });
  const stageDotColor = naming.kind === 'match' ? emotionColor(nearestEm.coords) : emotionColor(feltCoords);

  const selectEmotion = useCallback((em: EmotionPoint) => {
    setExpPlaying(false);
    setExperiment(null);
    setLapse(false);
    resetHabit();
    setShowIntro(false);
    setSelectedId(em.id);
    setActiveLayer(em.layer);
    setCoords(coordsOf(em));
  }, []);

  // Ein Wort aus der Verortung: das Bild auf seine Lage stellen (Kontext wie bei einem neu gewählten Gefühl)
  const placeWord = useCallback((c: AxisCoords) => {
    setExpPlaying(false);
    setExperiment(null);
    setLapse(false);
    resetHabit();
    setShowIntro(false);
    setSelectedId(null);
    setCoords(withContext(c));
  }, []);

  const changeAxis = (key: Key, value: string) => {
    setExpPlaying(false);
    setShowIntro(false);
    setSelectedId(null);
    setCoords((prev) => ({ ...prev, [key]: Number(value) }));
  };

  // --- Übergänge --------------------------------------------------------------
  const startExperiment = (exp: ExperimentDef) => {
    setLapse(false);
    resetHabit();
    setShowIntro(false);
    setSelectedId(null);
    setExperiment(exp);
    setExpProgress(0);
    setExpPlaying(true);
    setCoords({ ...exp.steps[0].coords });
  };

  useEffect(() => {
    if (!experiment || !expPlaying) return undefined;
    let frame = 0;
    let last = performance.now();
    let progress = expProgress >= 1 ? 0 : expProgress;
    const tick = (now: number) => {
      progress = Math.min(1, progress + (now - last) / experiment.durationMs);
      last = now;
      const steps = experiment.steps;
      let i = 0;
      while (i < steps.length - 2 && progress > steps[i + 1].progress) i++;
      const s0 = steps[i];
      const s1 = steps[i + 1];
      const eased = smooth((progress - s0.progress) / Math.max(0.0001, s1.progress - s0.progress));
      const next = {} as Coords;
      for (const key of ALL_KEYS) next[key] = Math.round(lerp(s0.coords[key], s1.coords[key], eased));
      setCoords(next);
      setExpProgress(progress);
      if (progress >= 1) {
        setExpPlaying(false);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [experiment, expPlaying]);

  const expStepIndex = useMemo(() => {
    if (!experiment) return 0;
    let best = 0;
    experiment.steps.forEach((s, i) => {
      if (Math.abs(s.progress - expProgress) < Math.abs(experiment.steps[best].progress - expProgress)) best = i;
    });
    return best;
  }, [experiment, expProgress]);

  // --- Zeitraffer: Reserve und Umfeld wirken aufeinander ---------------------
  const startLapse = (scenario: Coords | null) => {
    setExpPlaying(false);
    setExperiment(null);
    setShowIntro(false);
    if (scenario) {
      resetHabit();
      setSelectedId(null);
      setCoords({ ...scenario });
      targetRef.current = { ...scenario };
    }
    setLapseHist([]);
    setLapse(true);
  };

  useEffect(() => {
    if (!lapse) return undefined;
    const id = window.setInterval(() => {
      const { next, habit: nextHabit } = lapseStep(targetRef.current, 0.1 * LAPSE.speed, { habit: habitRef.current, body: bearerRef.current.body });
      targetRef.current = next;
      habitRef.current = nextHabit ?? habitRef.current;
      setCoords(next);
      setHabit(habitRef.current);
      setLapseHist((hist) => [...hist.slice(-279), { K: next.K, R: next.R, G: habituation(next, habitRef.current) * 100 }]);
    }, 100);
    return () => window.clearInterval(id);
  }, [lapse]);

  const step = useMemo(() => lapseStep(coords, 1, { habit, body: capacity.body }), [coords, habit, capacity]);
  const verdict =
    step.dK > 0.004 && coords.K < 99.5
      ? { text: dict.lapse.up, Icon: TrendingUp, tone: 'text-good' }
      : step.dK < -0.004
        ? step.dR > 0.002
          ? { text: dict.lapse.race, Icon: TrendingDown, tone: 'text-warm' }
          : { text: dict.lapse.down, Icon: TrendingDown, tone: 'text-bad' }
        : { text: dict.lapse.even, Icon: Minus, tone: 'text-ink-2' };
  const tendency =
    step.dK > 0.004 && coords.K < 99.5
      ? { text: dict.stage.reserveGrows, Icon: TrendingUp, tone: 'text-good' }
      : step.dK < -0.004
        ? { text: dict.stage.reserveShrinks, Icon: TrendingDown, tone: 'text-bad' }
        : { text: dict.stage.reserveHolds, Icon: Minus, tone: 'text-ink-2' };

  // --- Zeichnen ---------------------------------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    // Bei jedem Bild neu gelesen, damit eine spätere Änderung der Einstellung sofort gilt
    const reducedMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    const phases = newPhases();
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
      const sc = smoothRef.current;
      const tc = drawRef.current;
      const k = 1 - Math.exp(-dt / 0.22);
      for (const key of ALL_KEYS) sc[key] += (tc[key] - sc[key]) * k;
      advancePhases(phases, derive(sc), dt, reducedMedia.matches);
      if (width > 0 && height > 0) drawScene(ctx, width, height, sc, phases, labelsRef.current, { xray: xrayRef.current, ...bearerRef.current }, resolvedSceneTheme());
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, []);

  // --- Bausteine ----------------------------------------------------------------
  const renderSlider = (key: Key) => {
    const ax = dict.axes[key];
    const Icon = ICONS[key];
    const value = Math.round(coords[key]);
    const isContext = (CONTEXT_KEYS as Key[]).includes(key);
    return (
      <div key={key} className="py-2">
        <div className="flex items-baseline justify-between gap-2">
          <label htmlFor={`axis-${key}`} className="flex items-center gap-1.5 text-sm font-semibold text-ink">
            <Icon className={`h-4 w-4 ${isContext ? 'text-warm' : 'text-accent'}`} aria-hidden />
            {ax.question}
          </label>
          <span className="text-sm font-semibold text-accent">{ax.levels[Math.round(((value - RANGE[key].min) / (RANGE[key].max - RANGE[key].min)) * 4)]}</span>
        </div>
        <input
          id={`axis-${key}`}
          type="range"
          min={RANGE[key].min}
          max={RANGE[key].max}
          value={value}
          aria-valuetext={fmt(dict.format.levelValue, { level: ax.levels[Math.round(((value - RANGE[key].min) / (RANGE[key].max - RANGE[key].min)) * 4)], value: value.toLocaleString(lang) })}
          onChange={(ev) => changeAxis(key, ev.target.value)}
          className="atlas-range"
        />
        <div className="grid grid-cols-3 gap-1 text-[11px] text-muted">
          <span>{ax.left}</span>
          <span className="text-center">{ax.mid}</span>
          <span className="text-right">{ax.right}</span>
        </div>
        <AxisTerm axis={ax} label={dict.controls.termLabel} />
      </div>
    );
  };

  const sparkPath = (key: 'K' | 'R' | 'G') =>
    lapseHist.length < 2
      ? ''
      : lapseHist.map((p, i) => `${i === 0 ? 'M' : 'L'}${((i / 279) * 300).toFixed(1)},${(56 - (p[key] / 100) * 52).toFixed(1)}`).join(' ');

  const visibleAxes = showAllAxes ? AXIS_KEYS : CORE_AXES;
  const TendencyIcon = tendency.Icon;
  const VerdictIcon = verdict.Icon;
  const expTexts = experiment ? dict.experiments.items[experiment.id] : null;

  return (
    <div className="atlas-root min-h-screen overflow-x-clip bg-page text-ink" data-stage={stageSmall ? 'small' : 'normal'}>
      <header className="relative z-30 border-b border-line px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-2 lg:flex-wrap">
          <Link href={`/${lang}`} aria-label={dict.header.title} className="flex min-h-11 min-w-0 flex-col justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <div className="text-[11px] font-semibold uppercase tracking-widest text-accent">{dict.header.kicker}</div>
            <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{dict.header.title}</h1>
          </Link>
          <ResponsiveHeaderControls lang={lang} dict={dict} current="atlas">
            <button
              type="button"
              aria-label={sound.on ? dict.header.soundOn : dict.header.soundOff}
              onClick={sound.toggle}
              className="flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-sm text-ink-2 hover:text-ink"
            >
              {sound.on ? <Volume2 className="h-4 w-4 text-accent" aria-hidden /> : <VolumeX className="h-4 w-4" aria-hidden />}
              <span className="lg:hidden xl:inline">{sound.on ? dict.header.soundOn : dict.header.soundOff}</span>
            </button>
            <button
              type="button"
              data-menu-action
              onClick={() => setShowGuide((x) => !x)}
              aria-label={showGuide ? dict.header.guideClose : dict.header.guideOpen}
              aria-expanded={showGuide}
              className="flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-accent/40 bg-accent-soft px-3 text-sm font-semibold text-accent-ink"
            >
              <Info className="h-4 w-4" aria-hidden />
              <span className="lg:hidden xl:inline">{showGuide ? dict.header.guideClose : dict.header.guideOpen}</span>
            </button>
          </ResponsiveHeaderControls>
        </div>
      </header>

      {showGuide && (
        <section className="border-b border-line bg-surface px-4 py-5 sm:px-6">
          <div className="mx-auto max-w-[1600px]">
            <h2 className="text-base font-bold text-ink">{dict.guide.heading}</h2>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-ink-2">{dict.guide.intro}</p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[...AXIS_KEYS, ...CONTEXT_KEYS].map((key) => {
                const ax = dict.axes[key];
                return (
                  <div key={key} className="rounded-xl border border-line bg-sunken p-3">
                    <div className={`text-sm font-bold ${(CONTEXT_KEYS as Key[]).includes(key) ? 'text-warm' : 'text-accent'}`}>{ax.question}</div>
                    <AxisTerm axis={ax} label={dict.controls.termLabel} />
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{ax.picture}</p>
                    <p className="mt-1.5 text-[11px] text-faint">
                      {fmt(dict.format.labeled, { label: dict.guide.basisLabel, text: ax.basis })}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
              <div className="rounded-xl border border-line bg-sunken p-3">
                <div className="text-sm font-bold text-ink">{dict.guide.rulesHeading}</div>
                <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-xs leading-relaxed text-ink-2">
                  {dict.guide.rules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ol>
              </div>
              <div className="rounded-xl border border-line bg-sunken p-3">
                <div className="text-sm font-bold text-warm">{dict.guide.habit.name}</div>
                <div className="mt-0.5 text-xs text-muted">{dict.guide.habit.question}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{dict.guide.habit.picture}</p>
                <p className="mt-1.5 text-[11px] text-faint">
                  {fmt(dict.format.labeled, { label: dict.guide.basisLabel, text: dict.guide.habit.basis })}
                </p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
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
      )}

      {/* Bühne und Werkzeuge: Die Bühne bleibt beim Bedienen im Blick (Handy: oben fest, Desktop: eigene Spalte) */}
      <main className="mx-auto max-w-[1600px] lg:grid lg:grid-cols-12 lg:gap-6 lg:px-6">
        {/* BILD */}
        <div
          className={`sticky top-0 z-20 bg-page px-2 pt-2 pb-1 sm:px-4 lg:col-span-7 lg:h-[calc(100svh-4.5rem)] lg:self-start lg:px-0 lg:py-5 ${stageSmall ? 'h-[24svh]' : 'h-[42svh]'}`}
        >
          <div className="grid h-full grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-2xl border border-line bg-stage">
            <div className="atlas-stage-header flex items-start justify-between gap-2 border-b border-line px-3 py-2">
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-muted">{stageKicker}</div>
                <div className="flex items-center gap-2 text-base font-bold text-ink">
                  <span className="h-3 w-3 shrink-0 rounded-full border border-ink/40" style={{ background: stageDotColor }} />
                  {stageTitle}
                </div>
                <div className={`text-[11px] text-muted ${stageSmall ? 'hidden lg:block' : ''}`}>{stageSub}</div>
              </div>
              <div className="max-w-[44%] shrink-0 text-right">
                <div className={`flex items-center justify-end gap-1 text-xs font-semibold ${tendency.tone}`}>
                  <TendencyIcon className="h-4 w-4" aria-hidden />
                  {tendency.text}
                </div>
                <div className="mt-0.5 text-[11px] text-ink-2">
                  {fmt(dict.stage.intensity, { level: dict.stage.intensityLevels[intensityLevel(model.intensity)] })}
                </div>
              </div>
            </div>
            <div className="atlas-stage-picture min-h-0 min-w-0 overflow-hidden">
              <canvas ref={canvasRef} className="block h-full w-full" role="img" aria-label={fmt(dict.stage.canvasLabel, { name: stageTitle })} />
            </div>
          </div>
        </div>

        {/* WERKZEUGE */}
        <div className="px-4 pb-10 sm:px-6 lg:col-span-5 lg:px-0 lg:py-5">
          <div
            ref={barRef}
            className={`sticky z-10 -mx-4 flex items-stretch gap-2 bg-page px-4 py-2 sm:-mx-6 sm:px-6 lg:top-0 lg:mx-0 lg:px-0 lg:pt-0 ${stageSmall ? 'top-[24svh]' : 'top-[42svh]'}`}
          >
            <TabList
              ids={TOOL_TABS}
              current={tab}
              onChange={changeTab}
              base="atlas"
              label={dict.tools.label}
              className="grid min-w-0 flex-1 grid-cols-3 gap-1 rounded-xl border border-line bg-sunken p-1 sm:grid-cols-6 lg:grid-cols-3"
              tabClassName={(active) =>
                `flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-lg px-1.5 text-xs font-semibold leading-tight ${
                  active ? 'bg-accent-soft text-accent-ink' : 'text-muted hover:text-ink'
                }`
              }
            >
              {(id) => {
                const TabIcon = TAB_ICONS[id];
                return (
                  <>
                    <TabIcon className="hidden h-4 w-4 shrink-0 md:block" aria-hidden />
                    <span className="min-w-0 break-words text-center hyphens-auto">{dict.tools.tabs[id]}</span>
                  </>
                );
              }}
            </TabList>
            <button
              type="button"
              onClick={() => setStageSmall((x) => !x)}
              aria-pressed={stageSmall}
              aria-label={stageSmall ? dict.tools.stageLarger : dict.tools.stageSmaller}
              title={stageSmall ? dict.tools.stageLarger : dict.tools.stageSmaller}
              className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink-2 hover:text-ink lg:hidden"
            >
              {stageSmall ? <Maximize2 className="h-4 w-4" aria-hidden /> : <Minimize2 className="h-4 w-4" aria-hidden />}
            </button>
          </div>

          <div ref={panelsRef} className="isolate pt-2">
            {experiment && expTexts ? (
              <section className="atlas-experiment mb-4 rounded-2xl border border-line bg-surface p-4">
                <h2 className="text-sm font-bold text-accent-ink">{expTexts.steps[expStepIndex].title}</h2>
                <p className="mt-1 text-sm leading-snug text-ink-2">{expTexts.steps[expStepIndex].text}</p>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
                  <div className="h-full bg-accent" style={{ width: `${expProgress * 100}%` }} />
                </div>
              </section>
            ) : showIntro ? (
              <section className="atlas-intro mb-4 rounded-2xl border border-line bg-surface p-4">
                <h2 className="text-base font-bold text-ink">{dict.stage.introTitle}</h2>
                <p className="mt-1 max-w-md text-sm leading-relaxed text-ink-2">{dict.stage.introText}</p>
              </section>
            ) : null}
            {/* ACHSEN */}
            <div role="tabpanel" id={panelId('atlas', 'achsen')} aria-labelledby={tabId('atlas', 'achsen')} hidden={tab !== 'achsen'} className="space-y-4">
              <div className="rounded-2xl border border-line bg-surface p-4">
                <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-2">
                  <Sliders className="h-4 w-4 text-accent" aria-hidden />
                  {dict.controls.heading}
                </h2>
                <div className="mt-1 divide-y divide-line">{visibleAxes.map((key) => renderSlider(key))}</div>
                <button
                  type="button"
                  onClick={() => setShowAllAxes((x) => !x)}
                  aria-expanded={showAllAxes}
                  className="mt-2 min-h-11 w-full rounded-xl border border-line bg-sunken px-3 text-sm font-semibold text-accent-ink hover:border-accent"
                >
                  {showAllAxes ? dict.controls.showCore : dict.controls.showAll}
                </button>
              </div>
            </div>

            {/* UMSTÄNDE: Kontext und Träger */}
            <div role="tabpanel" id={panelId('atlas', 'umstaende')} aria-labelledby={tabId('atlas', 'umstaende')} hidden={tab !== 'umstaende'} className="space-y-4">
              <div className="rounded-2xl border border-warm/40 bg-surface p-4">
                <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-warm">
                  <Users className="h-4 w-4" aria-hidden />
                  {dict.controls.contextHeading}
                </h2>
                <p className="mt-1 text-xs text-muted">{dict.controls.contextNote}</p>
                <div className="mt-1 divide-y divide-line">{CONTEXT_KEYS.map((key) => renderSlider(key))}</div>
              </div>
              <div className="rounded-2xl border border-warm/40 bg-surface p-4">
                <h2 id="bearer-heading" className="text-sm font-semibold text-ink">
                  {dict.bearers.heading}
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">{dict.bearers.note}</p>
                <div role="group" aria-labelledby="bearer-heading" className="mt-2 flex flex-wrap gap-1.5">
                  {BEARERS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      aria-pressed={bearer === b}
                      onClick={() => setBearer(b)}
                      className={`min-h-11 rounded-xl border px-3 text-xs font-semibold ${
                        bearer === b ? 'border-warm bg-warm-soft text-ink' : 'border-line bg-sunken text-ink-2 hover:border-warm'
                      }`}
                    >
                      {dict.bearers.names[b]}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-2">{dict.bearers.descriptions[bearer]}</p>
                {limitedAxes.length > 0 && (
                  <p className="mt-1.5 text-xs font-semibold leading-relaxed text-warm">
                    {fmt(dict.bearers.limited, { list: limitedAxes.map((key) => dict.bearers.limits[key]).join(', ') })}
                  </p>
                )}
                <h3 className="mt-3 text-xs font-semibold text-ink">{dict.bearers.profile.heading}</h3>
                <dl className="mt-1 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-xs leading-relaxed">
                  {PROFILE_KEYS.map((key) => (
                    <Fragment key={key}>
                      <dt className="text-muted">{dict.bearers.profile.labels[key]}</dt>
                      <dd className="min-w-0 break-words hyphens-auto text-ink-2">
                        {key === 'erleben' ? dict.bearers.profile.experience[capacity.experience] : dict.bearers.profile.values[key][bearer]}
                      </dd>
                    </Fragment>
                  ))}
                </dl>
                <details className="mt-2 text-xs">
                  <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-accent">{dict.bearers.profile.sourcesHeading}</summary>
                  <dl className="space-y-1.5 leading-relaxed">
                    {PROFILE_KEYS.map((key) => (
                      <div key={key}>
                        <dt className="font-semibold text-ink-2">{dict.bearers.profile.labels[key]}</dt>
                        <dd className="min-w-0 break-words hyphens-auto text-muted">{dict.bearers.profile.sources[key]}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              </div>
              <section aria-labelledby="compare-heading" className="rounded-2xl border border-line bg-surface p-4">
                <h2 id="compare-heading" className="text-sm font-semibold text-ink">
                  {dict.bearers.compare.heading}
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">{dict.bearers.compare.note}</p>
                <ul className="mt-2 space-y-1.5">
                  {comparison.map((row) => (
                    <li
                      key={row.bearer}
                      className={`rounded-xl border px-3 py-2 ${row.bearer === bearer ? 'border-warm bg-warm-soft' : 'border-line bg-sunken'}`}
                    >
                      <p className="text-xs font-semibold text-ink">
                        {dict.bearers.names[row.bearer]}
                        {row.bearer === bearer && <span className="ml-1 font-normal text-muted">{dict.bearers.compare.chosen}</span>}
                      </p>
                      <p className="min-w-0 break-words hyphens-auto text-xs leading-snug text-ink-2">{describeText(row.describe)}</p>
                      {CAPACITY[row.bearer].experience === 'offen' && <p className="text-[11px] italic text-muted">{dict.bearers.compare.open}</p>}
                      <p className="text-[11px] text-muted">
                        {fmt(dict.bearers.compare.reserve, { p: fmt(dict.format.percent, { p: Math.round(row.reserve).toLocaleString(lang) }) })}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* ABLÄUFE: Zeitraffer und Übergänge */}
            <div role="tabpanel" id={panelId('atlas', 'ablaeufe')} aria-labelledby={tabId('atlas', 'ablaeufe')} hidden={tab !== 'ablaeufe'} className="space-y-4">
              <div className="rounded-2xl border border-line bg-surface p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-2">
                    <Clock className="h-4 w-4 text-accent" aria-hidden />
                    {dict.lapse.heading}
                  </h2>
                  <button
                    type="button"
                    onClick={() => (lapse ? setLapse(false) : startLapse(null))}
                    className="flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-sunken px-3 text-sm text-ink hover:border-accent"
                  >
                    {lapse ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
                    {lapse ? dict.lapse.stop : dict.lapse.run}
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">{dict.lapse.text}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {LAPSE_SCENARIOS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => startLapse(sc.coords)}
                      className="min-h-11 rounded-xl border border-line bg-sunken px-3 text-xs text-ink hover:border-accent"
                    >
                      {dict.lapse.scenarios[sc.id]}
                    </button>
                  ))}
                </div>
                <svg viewBox="0 0 300 60" className="mt-3 h-16 w-full rounded-lg border border-line bg-sunken" role="img" aria-label={dict.lapse.chartLabel}>
                  <line x1="0" y1="30" x2="300" y2="30" className="stroke-line" />
                  <path d={sparkPath('R')} fill="none" strokeWidth="1.5" className="stroke-warm" />
                  <path d={sparkPath('K')} fill="none" strokeWidth="1.8" className="stroke-good" />
                  <path d={sparkPath('G')} fill="none" strokeWidth="1.5" strokeDasharray="3 3" className="stroke-accent" />
                </svg>
                <div className="mt-1.5 flex flex-wrap gap-x-3 text-xs">
                  <span className="flex items-center gap-1 text-good">
                    <span className="inline-block h-0.5 w-3 bg-good" />
                    {fmt(dict.format.nameValue, { name: dict.axes.K.name, value: Math.round(coords.K).toLocaleString(lang) })}
                  </span>
                  <span className="flex items-center gap-1 text-warm">
                    <span className="inline-block h-0.5 w-3 bg-warm" />
                    {fmt(dict.format.nameValue, { name: dict.axes.R.name, value: Math.round(coords.R).toLocaleString(lang) })}
                  </span>
                  <span className="flex items-center gap-1 text-accent">
                    <span className="inline-block h-0.5 w-3 bg-accent" />
                    {fmt(dict.format.nameValue, {
                      name: dict.lapse.habit,
                      value: fmt(dict.format.percent, { p: Math.round(habituation(coords, habit) * 100).toLocaleString(lang) })
                    })}
                  </span>
                </div>
                <div className={`mt-2 flex items-start gap-1.5 text-sm font-semibold ${verdict.tone}`}>
                  <VerdictIcon className="h-4 w-4 shrink-0" aria-hidden />
                  {verdict.text}
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-4">
                <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
                  <Eye className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <span className="min-w-0 break-words hyphens-auto">{dict.experiments.heading}</span>
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 2xl:grid-cols-2">
                  {EXPERIMENTS.map((exp) => {
                    const t = dict.experiments.items[exp.id];
                    const active = experiment?.id === exp.id;
                    return (
                      <div key={exp.id} className={`rounded-xl border bg-sunken p-3 ${active ? 'border-accent' : 'border-line'}`}>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">{t.axis}</div>
                        <h3 className="mt-0.5 text-sm font-bold text-ink">{t.title}</h3>
                        <ol className="mt-2 space-y-0.5 text-xs text-muted">
                          {exp.steps.map((s, i) => (
                            <li key={t.steps[i].title} className="flex items-center gap-1.5">
                              <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: emotionColor(s.coords) }} />
                              {t.steps[i].title}
                            </li>
                          ))}
                        </ol>
                        <button
                          type="button"
                          onClick={() =>
                            active && expPlaying ? setExpPlaying(false) : active && expProgress < 1 ? setExpPlaying(true) : startExperiment(exp)
                          }
                          className="mt-3 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-sm text-ink hover:border-accent"
                        >
                          {active && expPlaying ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
                          {active && expPlaying ? dict.experiments.pause : active && expProgress < 1 ? dict.experiments.resume : dict.experiments.play}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* KATALOG */}
            <div role="tabpanel" id={panelId('atlas', 'katalog')} aria-labelledby={tabId('atlas', 'katalog')} hidden={tab !== 'katalog'} className="space-y-4">
              <section className="rounded-2xl border border-line bg-surface p-4">
                <h2 id="catalog-heading" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-2">
                  <Layers className="h-4 w-4 text-accent" aria-hidden />
                  {fmt(dict.catalog.heading, { count: EMOTIONS.length.toLocaleString(lang) })}
                </h2>
                <Segmented
                  ids={LAYER_TABS}
                  current={String(activeLayer) as LayerTab}
                  onChange={(id) => setActiveLayer(Number(id) as 1 | 2 | 3)}
                  labelledBy="catalog-heading"
                  className="mt-3 grid grid-cols-3 gap-1 rounded-xl border border-line bg-sunken p-1"
                >
                  {(id) => dict.layers[id].name}
                </Segmented>
                <div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{dict.layers[String(activeLayer) as LayerTab].note}</p>
                  <div className="mt-3 space-y-1.5">
                    {EMOTIONS.filter((em) => em.layer === activeLayer).map((em) => {
                      const active = selectedId === em.id;
                      const t = dict.emotions[em.id];
                      const reach = reachability(em, bearer);
                      return (
                        <button
                          key={em.id}
                          type="button"
                          onClick={() => selectEmotion(em)}
                          aria-pressed={active}
                          className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left ${
                            active ? 'border-accent bg-accent-soft' : 'border-line bg-sunken hover:border-ink/30'
                          }`}
                        >
                          <span className="mt-1 h-3 w-3 shrink-0 rounded-full border border-ink/20" style={{ background: emotionColor(em.coords) }} />
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold leading-snug text-ink">{t.name}</span>
                            <span className="block text-xs leading-snug text-muted">{t.tag}</span>
                            {reach.status !== 'voll' && (
                              <span className={`mt-0.5 block text-[11px] font-semibold ${reach.status === 'nicht' ? 'text-bad' : 'text-warm'}`}>
                                {dict.bearers.status[reach.status]}
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            </div>

            {/* VERORTUNG */}
            <div role="tabpanel" id={panelId('atlas', 'verortung')} aria-labelledby={tabId('atlas', 'verortung')} hidden={tab !== 'verortung'}>
              <Verortung coords={feltCoords} activeId={nearestEm.id} onSelect={selectEmotion} onPlace={placeWord} dict={dict} lang={lang} />
            </div>

            {/* BILD LESEN: Gefühl, Haushalt, Legende */}
            <div role="tabpanel" id={panelId('atlas', 'lesen')} aria-labelledby={tabId('atlas', 'lesen')} hidden={tab !== 'lesen'} className="space-y-4">
              {naming.kind !== 'match' && (
                <div className="rounded-2xl border border-warm/40 bg-warm-soft px-4 py-3 text-xs leading-relaxed text-ink-2">
                  {naming.kind === 'neutral'
                    ? fmt(dict.details.neutralNote, { name: nearestText.name })
                    : naming.kind === 'between'
                      ? fmt(dict.details.betweenNote, { a: nearestText.name, b: secondText.name })
                      : fmt(dict.details.gapNote, {
                          name: nearestText.name,
                          d: naming.dist.toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                        })}
                </div>
              )}
              <div className="rounded-2xl border border-line bg-surface p-4">
                <h2 className="flex flex-wrap items-center gap-2 text-base font-bold text-ink">
                  <Heart className="h-4 w-4 text-bad" aria-hidden />
                  {nearestText.name}
                  {nearestEm.layer === 3 && (
                    <span className="rounded-full border border-warm/50 bg-warm-soft px-2 py-0.5 text-[11px] font-semibold text-warm">{dict.details.speculative}</span>
                  )}
                </h2>
                <div className="mt-0.5 text-xs text-muted">{nearestText.tag}</div>
                <dl className="mt-3 space-y-2.5 text-sm leading-relaxed">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-faint">{dict.details.feeling}</dt>
                    <dd className="text-ink-2">{nearestText.feeling}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-faint">{dict.details.fn}</dt>
                    <dd className="text-ink-2">{nearestText.fn}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-faint">{dict.details.lever}</dt>
                    <dd className="text-ink-2">{nearestText.lever}</dd>
                  </div>
                </dl>
              </div>

              {/* ENERGIEHAUSHALT */}
              <div className="rounded-2xl border border-line bg-surface p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-2">
                    <Zap className="h-4 w-4 text-good" aria-hidden />
                    {dict.budget.heading}
                  </h2>
                  {model.gain > 0.005 && (
                    <span className="flex items-center gap-1 text-xs font-semibold text-good">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden />
                      {fmt(dict.budget.returns, { p: pct(model.gain).toLocaleString(lang) })}
                    </span>
                  )}
                </div>
                <div className="mt-3 flex h-4 gap-px overflow-hidden rounded-full bg-sunken">
                  {BUDGET_KEYS.map((key) => (
                    <div key={key} className={BUDGET_COLORS[key]} style={{ width: `${clamp(model[key]) * 100}%` }} />
                  ))}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 sm:grid-cols-3">
                  {BUDGET_KEYS.map((key) => (
                    <div key={key} className="min-w-0 break-words text-xs leading-tight hyphens-auto">
                      <div className="flex items-center gap-1.5 font-semibold text-ink">
                        <span className={`h-2.5 w-2.5 shrink-0 rounded-sm ${BUDGET_COLORS[key]}`} />
                        {dict.budget.parts[key].label}
                      </div>
                      <div className="mt-0.5 font-mono tabular-nums text-ink">{fmt(dict.format.percent, { p: pct(model[key]).toLocaleString(lang) })}</div>
                      <div className="text-faint">{fmt(dict.budget.inPicture, { picture: dict.budget.parts[key].picture })}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* LEGENDE: jedes Element im Bild */}
              <div className="rounded-2xl border border-line bg-surface p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 id="atlas-legend" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-2">
                    {dict.legend.heading}
                  </h2>
                  <XrayToggle dict={dict} on={xray} onChange={setXray} />
                </div>
                <div className="mt-2">
                  <Legend dict={dict} lang={lang} coords={feltCoords} options={capacity} bearer={capacity.body < 1 || capacity.scale > 0} headingId="atlas-legend" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
