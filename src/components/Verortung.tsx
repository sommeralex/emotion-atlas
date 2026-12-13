'use client';

// Verortung: wo ein Gefühl im Raum der acht Achsen liegt.
// Sieben Ansichten: Profil, Rad, Karte, Tabelle, Vergleich, Bilanz und Wörter (F4).

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Compass } from 'lucide-react';
import { wheelAngle } from '@/model/color';
import { EMOTIONS } from '@/model/emotions';
import {
  AXIS_KEYS,
  RANGE,
  axisDistance,
  axisNorm,
  CLEAR_DIFFERENCE,
  clamp,
  coordsOf,
  derive,
  emotionColor,
  levelIndex,
  type AxisCoords,
  type AxisKey,
  type Coords,
  type EmotionPoint
} from '@/model/model';
import {
  DENSITY_RADIUS,
  WORDS,
  WORD_KINDS,
  closePairs,
  crossFamilyNeighbours,
  densityByKind,
  familyCohesion,
  filterWords,
  gaps,
  isCorner,
  medianNearest,
  nearestCatalog,
  uniformPoints,
  wordLevel,
  type WordId,
  type WordKind,
  type WordLevel,
  type Word
} from '@/model/words';
import { fmt } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { Segmented } from './Segmented';
import { useWidth } from './useWidth';

const COLORS: Record<string, string> = Object.fromEntries(EMOTIONS.map((em) => [em.id, emotionColor(em.coords)]));
const byId = (id: string) => EMOTIONS.find((em) => em.id === id) ?? EMOTIONS[0];

interface ViewProps {
  coords: Coords;
  activeId: string;
  onSelect: (em: EmotionPoint) => void;
  width: number;
  dict: Dictionary;
}

const shortName = (dict: Dictionary, em: EmotionPoint) => dict.emotions[em.id].name.split(/ \/|:| \(/)[0];
const levelWord = (dict: Dictionary, key: AxisKey, value: number) => dict.axes[key].levels[levelIndex(key, value)];

// Punkte, die auf denselben Wert fallen, werden nach fester Regel gestapelt (kein Zufall)
function packDots(items: Array<{ id: string; x: number; y: number }>, r: number, maxRows: number) {
  const gap = 2 * r + 1;
  const placed: Array<{ x: number; y: number }> = [];
  const out: Record<string, { x: number; y: number }> = {};
  for (const it of items) {
    let done = false;
    for (let ring = 0; ring <= 10 && !done; ring++) {
      for (let row = 0; row <= maxRows * 2 && !done; row++) {
        const dy = (row % 2 === 0 ? 1 : -1) * Math.ceil(row / 2) * gap;
        for (const sx of ring === 0 ? [0] : [ring, -ring]) {
          const x = it.x + sx * gap * 0.55;
          const y = it.y + dy;
          if (placed.every((q) => (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y) >= gap * gap * 0.98)) {
            placed.push({ x, y });
            out[it.id] = { x, y };
            done = true;
            break;
          }
        }
      }
    }
    if (!done) out[it.id] = { x: it.x, y: it.y };
  }
  return out;
}

interface Box {
  id: string;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

// Beschriftung: das aktive Gefühl zuerst, danach jedes, dessen Name neben seinem Punkt noch Platz findet
function placeLabels(
  dict: Dictionary,
  pos: Record<string, { x: number; y: number }>,
  r: number,
  width: number,
  activeId: string,
  reserved: Box[] = []
) {
  const boxes: Box[] = [
    ...reserved,
    ...EMOTIONS.map((em) => ({
      id: em.id,
      x0: pos[em.id].x - r - 1,
      x1: pos[em.id].x + r + 1,
      y0: pos[em.id].y - r - 1,
      y1: pos[em.id].y + r + 1
    }))
  ];
  const labels: Record<string, { text: string; x: number; anchor: 'start' | 'end' }> = {};
  const order = [...EMOTIONS].sort((p, q) => Number(q.id === activeId) - Number(p.id === activeId));
  for (const em of order) {
    const text = shortName(dict, em);
    const w = text.length * 5.7 + 6;
    const pt = pos[em.id];
    const sides = (
      [
        { x0: pt.x + r + 3, x1: pt.x + r + 3 + w, anchor: 'start' },
        { x0: pt.x - r - 3 - w, x1: pt.x - r - 3, anchor: 'end' }
      ] as const
    ).filter((side) => side.x0 > 2 && side.x1 < width - 2);
    for (const side of sides) {
      const box = { id: `label-${em.id}`, x0: side.x0, x1: side.x1, y0: pt.y - 7, y1: pt.y + 7 };
      const free = boxes.every((bx) => bx.id === em.id || box.x1 < bx.x0 || box.x0 > bx.x1 || box.y1 < bx.y0 || box.y0 > bx.y1);
      if (free || (em.id === activeId && side === sides[sides.length - 1])) {
        boxes.push(box);
        labels[em.id] = { text, x: side.anchor === 'start' ? box.x0 : box.x1, anchor: side.anchor };
        break;
      }
    }
  }
  return labels;
}

/** Ein Gefühl als Punkt, mit großer unsichtbarer Trefferfläche für Finger */
function Dot({
  em,
  x,
  y,
  r,
  active,
  title,
  onSelect,
  children
}: {
  em: EmotionPoint;
  x: number;
  y: number;
  r: number;
  active: boolean;
  title: string;
  onSelect: (em: EmotionPoint) => void;
  children?: ReactNode;
}) {
  return (
    <g
      className="atlas-dot cursor-pointer outline-none"
      role="button"
      tabIndex={0}
      aria-label={title}
      aria-pressed={active}
      onClick={() => onSelect(em)}
      onKeyDown={(ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          onSelect(em);
        }
      }}
    >
      <title>{title}</title>
      {/* Trefferfläche 44 px für Finger, unsichtbar */}
      <circle cx={x} cy={y} r={22} fill="transparent" />
      {/* Fokusring für die Tastatur (nur sichtbar bei Fokus, siehe globals.css) */}
      <circle cx={x} cy={y} r={r + 5} fill="none" className="atlas-dot-focus" strokeWidth="2.5" />
      <circle
        cx={x}
        cy={y}
        r={active ? r + 1.5 : r}
        fill={COLORS[em.id]}
        className={active ? 'stroke-ink' : 'stroke-ink/55 dark:stroke-ink/30'}
        strokeWidth={active ? 2 : 0.75}
      />
      {children}
    </g>
  );
}

/**
 * Beschriftungen in einer eigenen obersten Ebene, nach allen Punkten und Ringen gezeichnet,
 * mit einem Hof in der Flächenfarbe, damit Nachbarpunkte sie nicht verdecken. Die gewählte
 * Beschriftung kommt zuletzt und liegt damit ganz oben. Ein Tipp auf den Namen wählt das Gefühl.
 */
function LabelLayer({
  labels,
  pos,
  activeId,
  onSelect
}: {
  labels: Record<string, { text: string; x: number; anchor: 'start' | 'end' }>;
  pos: Record<string, { x: number; y: number }>;
  activeId: string;
  onSelect: (em: EmotionPoint) => void;
}) {
  const order = [...EMOTIONS].sort((p, q) => Number(p.id === activeId) - Number(q.id === activeId));
  return (
    <g>
      {order.map((em) => {
        const label = labels[em.id];
        if (!label) return null;
        const active = em.id === activeId;
        return (
          <text
            key={em.id}
            x={label.x}
            y={pos[em.id].y + 3.5}
            fontSize="10.5"
            fontWeight={active ? 700 : 400}
            textAnchor={label.anchor}
            paintOrder="stroke"
            strokeWidth={active ? 5 : 3}
            strokeLinejoin="round"
            className={`cursor-pointer stroke-surface ${active ? 'fill-ink' : 'fill-ink-2'}`}
            onClick={() => onSelect(em)}
          >
            {label.text}
          </text>
        );
      })}
    </g>
  );
}

// --- Profil -----------------------------------------------------------------
function ProfileView({ coords, activeId, onSelect, width, dict }: ViewProps) {
  const narrow = width < 620;
  const r = narrow ? 3.5 : 4.5;
  const padX = 14;
  const inner = Math.max(120, width - 2 * padX);
  const rowH = 96;
  const packs = useMemo(
    () =>
      AXIS_KEYS.map((key) =>
        packDots(
          [...EMOTIONS]
            .sort((p, q) => Number(q.id === activeId) - Number(p.id === activeId) || p.coords[key] - q.coords[key])
            .map((em) => ({ id: em.id, x: padX + axisNorm(key, em.coords[key]) * inner, y: 0 })),
          r,
          3
        )
      ),
    [inner, r, activeId]
  );
  const extremes = useMemo(
    () =>
      AXIS_KEYS.map((key) => {
        const sorted = [...EMOTIONS].sort((p, q) => p.coords[key] - q.coords[key]);
        return [sorted[0], sorted[sorted.length - 1]] as const;
      }),
    []
  );
  if (width <= 0) return null;
  const yc = (i: number) => i * rowH + 48;
  const line = AXIS_KEYS.map((key, i) => `${(padX + axisNorm(key, coords[key]) * inner).toFixed(1)},${yc(i)}`).join(' ');
  return (
    <svg width={width} height={AXIS_KEYS.length * rowH} role="img" aria-label={dict.locate.tabs.profil.label}>
      <polyline points={line} fill="none" className="stroke-ink/40" strokeWidth="1.5" strokeLinejoin="round" />
      {AXIS_KEYS.map((key, i) => {
        const ax = dict.axes[key];
        const y0 = i * rowH;
        const [lo, hi] = extremes[i];
        const cxNow = padX + axisNorm(key, coords[key]) * inner;
        return (
          <g key={key}>
            <text x={padX} y={y0 + 13} fontSize="12" fontWeight="600" className="fill-ink">
              <tspan className="fill-accent" fontFamily="ui-monospace, monospace">
                {key}
              </tspan>{' '}
              {ax.name}
              {!narrow && <tspan className="fill-muted" fontWeight="400">{`  ${ax.question}`}</tspan>}
            </text>
            <text x={width - padX} y={y0 + 13} fontSize="12" textAnchor="end" fontWeight="600" className="fill-accent">
              {levelWord(dict, key, coords[key])}
            </text>
            <line x1={padX} y1={yc(i)} x2={padX + inner} y2={yc(i)} className="stroke-line" />
            {RANGE[key].min < 0 && (
              <line x1={padX + inner / 2} y1={yc(i) - 26} x2={padX + inner / 2} y2={yc(i) + 26} className="stroke-line" />
            )}
            {EMOTIONS.map((em) => {
              const pos = packs[i][em.id];
              return (
                <Dot
                  key={em.id}
                  em={em}
                  x={pos.x}
                  y={yc(i) + pos.y}
                  r={r}
                  active={em.id === activeId}
                  title={fmt(dict.format.labeled, { label: dict.emotions[em.id].name, text: levelWord(dict, key, em.coords[key]) })}
                  onSelect={onSelect}
                />
              );
            })}
            <circle cx={cxNow} cy={yc(i)} r={r + 5} fill="none" className="stroke-ink" strokeWidth="1.5" pointerEvents="none" />
            <text x={padX} y={y0 + 90} fontSize="10.5" className="fill-muted">
              {ax.left}
              {!narrow && <tspan className="fill-faint">{` (${fmt(dict.locate.example, { name: shortName(dict, lo) })})`}</tspan>}
            </text>
            <text x={width - padX} y={y0 + 90} fontSize="10.5" textAnchor="end" className="fill-muted">
              {ax.right}
              {!narrow && <tspan className="fill-faint">{` (${fmt(dict.locate.example, { name: shortName(dict, hi) })})`}</tspan>}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// --- Rad: Richtung = Valenz und Energie (und damit die Farbe), Abstand = Weite ---
function WheelView({ coords, activeId, onSelect, width, dict }: ViewProps) {
  const narrow = width < 620;
  const r = narrow ? 4 : 5.5;
  const size = Math.round(clamp(width, 300, 640));
  const cx = width / 2;
  const cy = size / 2;
  const R = size / 2 - (narrow ? 26 : 40);
  const r0 = R * 0.14;
  const ringAt = (bb: number) => r0 + (R - r0) * bb;
  const place = (c: { V: number; E: number; B: number }) => {
    const ang = (wheelAngle(c.V / 100, c.E / 100) * Math.PI) / 180;
    const rad = r0 + (R - r0) * (c.B / 100);
    return { x: cx + Math.cos(ang) * rad, y: cy - Math.sin(ang) * rad };
  };
  const diag = R * 0.7;
  const [qBegeistert, qAufgewuehlt, qNieder, qGeloest] = dict.locate.wheel.quadrants;
  const fixed = [
    {
      text: dict.axes.V.right,
      x: narrow ? cx + R - 8 : cx + R + 4,
      y: narrow ? cy - 6 : cy + 4,
      anchor: narrow ? 'end' : 'start',
      strong: true
    },
    {
      text: dict.axes.V.left,
      x: narrow ? cx - R + 8 : cx - R - 4,
      y: narrow ? cy - 6 : cy + 4,
      anchor: narrow ? 'start' : 'end',
      strong: true
    },
    { text: dict.axes.E.levels[3], x: cx, y: cy - R - 8, anchor: 'middle', strong: true },
    { text: dict.axes.E.levels[1], x: cx, y: cy + R + 18, anchor: 'middle', strong: true },
    { text: qBegeistert, x: cx + diag, y: cy - diag, anchor: 'middle', strong: false },
    { text: qAufgewuehlt, x: cx - diag, y: cy - diag, anchor: 'middle', strong: false },
    { text: qNieder, x: cx - diag, y: cy + diag, anchor: 'middle', strong: false },
    { text: qGeloest, x: cx + diag, y: cy + diag, anchor: 'middle', strong: false }
  ] as const;
  const layout = useMemo(() => {
    const items = [...EMOTIONS]
      .sort((p, q) => Number(q.id === activeId) - Number(p.id === activeId) || p.coords.B - q.coords.B)
      .map((em) => ({ id: em.id, ...place(em.coords) }));
    const pos = packDots(items, r, 2);
    const reserved: Box[] = [
      ...fixed.map((f) => {
        const w = f.text.length * 6.4 + 6;
        const x0 = f.anchor === 'start' ? f.x : f.anchor === 'end' ? f.x - w : f.x - w / 2;
        return { id: `fixed-${f.text}`, x0, x1: x0 + w, y0: f.y - 11, y1: f.y + 4 };
      }),
      // Ringbeschriftungen (nur ich, wir, alle) freihalten
      ...dict.locate.wheel.rings.map((word, i) => {
        const y = cy - ringAt((2 * i + 1) / 6) + 4;
        return { id: `ring-${word}`, x0: cx + 3, x1: cx + 7 + word.length * 5.8, y0: y - 10, y1: y + 3 };
      })
    ];
    return { pos, labels: placeLabels(dict, pos, r, width, activeId, reserved) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, size, r, activeId, dict]);
  if (width <= 0) return null;
  const now = place(coords);
  return (
    <svg width={width} height={size} role="img" aria-label={dict.locate.tabs.rad.label}>
      {[1, 2 / 3, 1 / 3].map((bb) => (
        <circle key={bb} cx={cx} cy={cy} r={ringAt(bb)} className="fill-accent/5 stroke-line" />
      ))}
      <circle cx={cx} cy={cy} r={r0} className="fill-sunken stroke-line" />
      <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} className="stroke-line" />
      <line x1={cx} y1={cy - R} x2={cx} y2={cy + R} className="stroke-line" />
      {dict.locate.wheel.rings.map((word, i) => (
        <text key={word} x={cx + 5} y={cy - ringAt((2 * i + 1) / 6) + 4} fontSize="10" className="fill-faint">
          {word}
        </text>
      ))}
      {fixed.map((f) => (
        <text
          key={f.text}
          x={f.x}
          y={f.y}
          fontSize={f.strong ? 11.5 : 11}
          fontWeight={f.strong ? 600 : 400}
          textAnchor={f.anchor}
          className={f.strong ? 'fill-ink-2' : 'fill-faint'}
        >
          {f.text}
        </text>
      ))}
      {EMOTIONS.map((em) => {
        const pt = layout.pos[em.id];
        const active = em.id === activeId;
        return (
          <Dot
            key={em.id}
            em={em}
            x={pt.x}
            y={pt.y}
            r={r}
            active={active}
            title={fmt(dict.format.labeled, { label: dict.emotions[em.id].name, text: [levelWord(dict, 'V', em.coords.V), levelWord(dict, 'E', em.coords.E), levelWord(dict, 'B', em.coords.B)].join(', ') })}
            onSelect={onSelect}
          ></Dot>
        );
      })}
      <circle cx={now.x} cy={now.y} r={r + 6} fill="none" className="stroke-ink" strokeWidth="1.5" pointerEvents="none" />
      <LabelLayer labels={layout.labels} pos={layout.pos} activeId={activeId} onSelect={onSelect} />
    </svg>
  );
}

function AxisSelect({
  value,
  onChange,
  exclude,
  label,
  dict
}: {
  value: AxisKey;
  onChange: (key: AxisKey) => void;
  exclude: AxisKey;
  label: string;
  dict: Dictionary;
}) {
  return (
    <label className="flex items-center gap-2 text-xs text-ink-2">
      {label}
      <select
        value={value}
        onChange={(ev) => onChange(ev.target.value as AxisKey)}
        className="min-h-11 rounded-lg border border-line bg-sunken px-2 text-sm text-ink"
      >
        {AXIS_KEYS.filter((key) => key !== exclude).map((key) => (
          <option key={key} value={key}>
            {dict.axes[key].name}
          </option>
        ))}
      </select>
    </label>
  );
}

// --- Karte ------------------------------------------------------------------
function MapView({ coords, activeId, onSelect, width, dict }: ViewProps) {
  const [xKey, setXKey] = useState<AxisKey>('V');
  const [yKey, setYKey] = useState<AxisKey>('E');
  const narrow = width < 620;
  const r = narrow ? 4 : 5.5;
  const pad = narrow ? 26 : 44;
  const height = Math.round(clamp(width * 0.62, 300, 560));
  const iw = Math.max(100, width - 2 * pad);
  const ih = height - 2 * pad;
  const layout = useMemo(() => {
    const items = [...EMOTIONS]
      .sort((p, q) => p.coords[xKey] - q.coords[xKey] || p.coords[yKey] - q.coords[yKey])
      .map((em) => ({ id: em.id, x: pad + axisNorm(xKey, em.coords[xKey]) * iw, y: pad + (1 - axisNorm(yKey, em.coords[yKey])) * ih }));
    const pos = packDots(items, r, 2);
    return { pos, labels: placeLabels(dict, pos, r, width, activeId) };
  }, [xKey, yKey, iw, ih, r, activeId, width, pad, dict]);
  if (width <= 0) return null;
  const xAx = dict.axes[xKey];
  const yAx = dict.axes[yKey];
  const nowX = pad + axisNorm(xKey, coords[xKey]) * iw;
  const nowY = pad + (1 - axisNorm(yKey, coords[yKey])) * ih;
  const corner = (yWord: string, xWord: string, x: number, y: number, anchor: 'start' | 'end') => (
    <text x={x} y={y} fontSize="10.5" textAnchor={anchor} className="fill-faint">
      {`${yWord}, ${xWord}`}
    </text>
  );
  return (
    <div>
      <div className="mb-2 flex flex-wrap gap-3">
        <AxisSelect value={xKey} onChange={setXKey} exclude={yKey} label={dict.locate.horizontal} dict={dict} />
        <AxisSelect value={yKey} onChange={setYKey} exclude={xKey} label={dict.locate.vertical} dict={dict} />
      </div>
      <svg width={width} height={height} role="img" aria-label={`${xAx.name} / ${yAx.name}`}>
        <rect x={pad} y={pad} width={iw} height={ih} rx="8" className="fill-sunken stroke-line" />
        <line x1={pad + iw / 2} y1={pad} x2={pad + iw / 2} y2={pad + ih} className="stroke-line" />
        <line x1={pad} y1={pad + ih / 2} x2={pad + iw} y2={pad + ih / 2} className="stroke-line" />
        {corner(yAx.right, xAx.left, pad + 8, pad + 16, 'start')}
        {corner(yAx.right, xAx.right, pad + iw - 8, pad + 16, 'end')}
        {corner(yAx.left, xAx.left, pad + 8, pad + ih - 8, 'start')}
        {corner(yAx.left, xAx.right, pad + iw - 8, pad + ih - 8, 'end')}
        <text
          x={pad + iw / 2}
          y={height - 6}
          fontSize="11.5"
          textAnchor="middle"
          fontWeight="600"
          className="fill-ink-2"
        >{fmt(dict.format.axisArrow, { axis: xAx.name })}</text>
        <text
          x={12}
          y={pad + ih / 2}
          fontSize="11.5"
          textAnchor="middle"
          fontWeight="600"
          transform={`rotate(-90 12 ${pad + ih / 2})`}
          className="fill-ink-2"
        >
          {fmt(dict.format.axisArrow, { axis: yAx.name })}
        </text>
        <line x1={nowX} y1={pad} x2={nowX} y2={pad + ih} strokeDasharray="2 4" className="stroke-ink/25" />
        <line x1={pad} y1={nowY} x2={pad + iw} y2={nowY} strokeDasharray="2 4" className="stroke-ink/25" />
        {EMOTIONS.map((em) => {
          const pt = layout.pos[em.id];
          const active = em.id === activeId;
          return (
            <Dot
              key={em.id}
              em={em}
              x={pt.x}
              y={pt.y}
              r={r}
              active={active}
              title={fmt(dict.format.labeled, { label: dict.emotions[em.id].name, text: [levelWord(dict, xKey, em.coords[xKey]), levelWord(dict, yKey, em.coords[yKey])].join(', ') })}
              onSelect={onSelect}
            ></Dot>
          );
        })}
        <circle cx={nowX} cy={nowY} r={r + 6} fill="none" className="stroke-ink" strokeWidth="1.5" pointerEvents="none" />
        <LabelLayer labels={layout.labels} pos={layout.pos} activeId={activeId} onSelect={onSelect} />
      </svg>
    </div>
  );
}

// --- Tabelle ----------------------------------------------------------------
function TableView({ activeId, onSelect, dict }: Omit<ViewProps, 'width' | 'coords'>) {
  const [sortKey, setSortKey] = useState<AxisKey | null>(null);
  const [descending, setDescending] = useState(false);
  const rows = useMemo(() => {
    if (!sortKey) return EMOTIONS;
    const sorted = [...EMOTIONS].sort((p, q) => p.coords[sortKey] - q.coords[sortKey]);
    return descending ? sorted.reverse() : sorted;
  }, [sortKey, descending]);
  const sortBy = (key: AxisKey) => {
    if (sortKey === key) setDescending((x) => !x);
    else {
      setSortKey(key);
      setDescending(false);
    }
  };
  return (
    <div className="max-h-[560px] overflow-auto rounded-xl border border-line">
      <table className="w-full border-collapse text-left text-xs">
        <thead className="sticky top-0 z-20 bg-sunken">
          <tr>
            <th className="sticky left-0 z-30 min-w-[150px] bg-sunken px-3 py-1 font-semibold text-ink-2">
              <button onClick={() => setSortKey(null)} className="min-h-11 min-w-11 text-left hover:text-ink">
                {dict.locate.tableEmotion}
              </button>
            </th>
            {AXIS_KEYS.map((key) => (
              <th
                key={key}
                aria-sort={sortKey === key ? (descending ? 'descending' : 'ascending') : 'none'}
                className="whitespace-nowrap px-3 py-1 font-semibold"
              >
                <button
                  onClick={() => sortBy(key)}
                  className={`min-h-11 min-w-11 text-left ${sortKey === key ? 'text-accent' : 'text-ink-2 hover:text-ink'}`}
                >
                  {dict.axes[key].name} {sortKey === key ? (descending ? '↓' : '↑') : ''}
                </button>
              </th>
            ))}
            <th className="min-w-[300px] px-3 py-1 font-semibold text-ink-2">{dict.locate.tableFn}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((em) => {
            const active = em.id === activeId;
            return (
              <tr
                key={em.id}
                onClick={() => onSelect(em)}
                className={`cursor-pointer border-t border-line ${active ? 'bg-accent-soft' : 'hover:bg-sunken'}`}
              >
                <td className={`sticky left-0 z-10 px-3 py-0 font-semibold text-ink ${active ? 'bg-sunken' : 'bg-surface'}`}>
                  {/* Eigener Knopf, damit die Zeile auch per Tastatur wählbar ist; die ganze Zeile bleibt antippbar */}
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={(ev) => {
                      ev.stopPropagation();
                      onSelect(em);
                    }}
                    className="flex min-h-11 w-full items-center text-left"
                  >
                    <span
                      className="mr-2 inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-line"
                      style={{ background: COLORS[em.id] }}
                    />
                    {shortName(dict, em)}
                  </button>
                </td>
                {AXIS_KEYS.map((key) => (
                  <td key={key} className="whitespace-nowrap px-3 py-2 text-ink-2">
                    {levelWord(dict, key, em.coords[key])}
                    <span className="relative mt-1 block h-1 w-16 rounded-full bg-line">
                      <span
                        className="absolute top-1/2 h-2 w-2 rounded-full bg-accent"
                        style={{ left: `${axisNorm(key, em.coords[key]) * 100}%`, transform: 'translate(-50%, -50%)' }}
                      />
                    </span>
                  </td>
                ))}
                <td className="px-3 py-2 leading-snug text-muted">{dict.emotions[em.id].fn}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// --- Vergleich: nur die Achsen, in denen sich zwei Gefühle deutlich unterscheiden ---
const CLOSE_PAIR = 0.3; // Abstand, unter dem ein Paar als Prüfstein markiert wird

const nearestOther = (id: string) =>
  EMOTIONS.filter((em) => em.id !== id)
    .map((em) => ({ id: em.id, d: axisDistance(byId(id).coords, em.coords).dist }))
    .sort((p, q) => p.d - q.d)[0].id;

function EmotionSelect({
  value,
  onChange,
  label,
  marker,
  dict
}: {
  value: string;
  onChange: (id: string) => void;
  label: string;
  marker: ReactNode;
  dict: Dictionary;
}) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1 text-xs text-ink-2">
      <span className="flex items-center gap-1.5">
        {marker}
        {label}
      </span>
      <select
        value={value}
        onChange={(ev) => onChange(ev.target.value)}
        className="min-h-11 w-full rounded-lg border border-line bg-sunken px-2 text-sm text-ink"
      >
        {(['1', '2', '3'] as const).map((layer) => (
          <optgroup key={layer} label={dict.layers[layer].name}>
            {EMOTIONS.filter((em) => String(em.layer) === layer).map((em) => (
              <option key={em.id} value={em.id}>
                {dict.emotions[em.id].name}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

function CompareView({ activeId, width, dict, lang }: Pick<ViewProps, 'activeId' | 'width' | 'dict'> & { lang: string }) {
  const [aId, setAId] = useState(activeId);
  const [bId, setBId] = useState(() => nearestOther(activeId));
  // Folgt dem gewählten Gefühl nur, bis man selbst ein Paar wählt; danach bleibt das Paar stehen,
  // auch wenn Zeitraffer oder Regler das nächste Gefühl ändern
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    if (pinned) return;
    setAId(activeId);
    setBId(nearestOther(activeId));
  }, [activeId, pinned]);
  const pickA = (id: string) => {
    setPinned(true);
    setAId(id);
  };
  const pickB = (id: string) => {
    setPinned(true);
    setBId(id);
  };
  const a = byId(aId);
  const b = byId(bId);
  const diffs = AXIS_KEYS.map((key) => ({ key, diff: Math.abs(a.coords[key] - b.coords[key]) / (RANGE[key].max - RANGE[key].min) }));
  const clear = diffs.filter((x) => x.diff >= CLEAR_DIFFERENCE).sort((p, q) => q.diff - p.diff);
  const { dist } = axisDistance(a.coords, b.coords);
  const padX = 14;
  const inner = Math.max(120, width - 2 * padX);
  const rowH = 58;
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <EmotionSelect
          value={aId}
          onChange={pickA}
          label={dict.locate.compare.first}
          marker={<span className="inline-block h-3 w-3 rounded-full border border-ink" style={{ background: COLORS[a.id] }} />}
          dict={dict}
        />
        <EmotionSelect
          value={bId}
          onChange={pickB}
          label={dict.locate.compare.second}
          marker={<span className="inline-block h-3 w-3 rounded-full border-2 border-ink" />}
          dict={dict}
        />
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink">
        {clear.length > 0
          ? fmt(dict.locate.compare.mostly, { list: clear.map((x) => dict.axes[x.key].name).join(', ') })
          : fmt(dict.locate.compare.none, {
              list: [...diffs]
                .sort((p, q) => q.diff - p.diff)
                .slice(0, 2)
                .map((x) => dict.axes[x.key].name)
                .join(', ')
            })}{' '}
        <span className="text-muted">
          ({fmt(dict.locate.compare.distance, { d: dist.toLocaleString(lang, { maximumFractionDigits: 2 }) })})
        </span>
      </p>
      {dist < CLOSE_PAIR && (
        <p className="mt-2 rounded-lg border border-warm/40 bg-warm-soft p-3 text-sm leading-relaxed text-ink">
          {dict.locate.compare.closeWarning}
        </p>
      )}
      {width > 0 && (
        <svg width={width} height={AXIS_KEYS.length * rowH + 8} className="mt-3" role="img" aria-label={dict.locate.tabs.vergleich.label}>
          {AXIS_KEYS.map((key, i) => {
            const y0 = i * rowH;
            const yc = y0 + 36;
            const strong = diffs[i].diff >= CLEAR_DIFFERENCE;
            const xa = padX + axisNorm(key, a.coords[key]) * inner;
            const xb = padX + axisNorm(key, b.coords[key]) * inner;
            return (
              <g key={key}>
                <text x={padX} y={y0 + 14} fontSize="12" fontWeight={strong ? 700 : 500} className={strong ? 'fill-accent' : 'fill-muted'}>
                  {dict.axes[key].name}
                </text>
                <text x={width - padX} y={y0 + 14} fontSize="11" textAnchor="end" className={strong ? 'fill-ink-2' : 'fill-faint'}>
                  <tspan fill={COLORS[a.id]} className="stroke-ink" strokeWidth="0.6">
                    ●
                  </tspan>
                  {` ${levelWord(dict, key, a.coords[key])} · `}
                  <tspan className="fill-none stroke-ink" strokeWidth="1.2">
                    ●
                  </tspan>
                  {` ${levelWord(dict, key, b.coords[key])}`}
                </text>
                <line x1={padX} y1={yc} x2={padX + inner} y2={yc} className="stroke-line" />
                <line
                  x1={xa}
                  y1={yc}
                  x2={xb}
                  y2={yc}
                  strokeWidth={strong ? 4 : 2}
                  strokeLinecap="round"
                  className={strong ? 'stroke-accent' : 'stroke-ink/25'}
                />
                <circle cx={xa} cy={yc} r="6.5" fill={COLORS[a.id]} className="stroke-ink" strokeWidth="1.5" />
                <circle cx={xb} cy={yc} r="6.5" fill="none" className="stroke-ink" strokeWidth="2" />
              </g>
            );
          })}
        </svg>
      )}
      <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-full border border-ink" style={{ background: COLORS[a.id] }} />
          {dict.emotions[a.id].name}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-full border-2 border-ink" />
          {dict.emotions[b.id].name}
        </span>
      </p>
    </div>
  );
}

// --- Bilanz: Wirkung für das Ganze vs. Energiebilanz (net) -------------------
const wholeScore = (c: Pick<Coords, 'B' | 'V'>) => clamp(0.6 * (c.B / 100) + 0.4 * ((c.V + 100) / 200));

function BalanceView({ coords, activeId, onSelect, width, dict, lang }: ViewProps & { lang: string }) {
  const narrow = width < 620;
  const r = narrow ? 4 : 5.5;
  const pad = narrow ? 28 : 46;
  const height = Math.round(clamp(width * 0.62, 300, 560));
  const iw = Math.max(100, width - 2 * pad);
  const ih = height - 2 * pad;

  const liveNet = derive(coords).net;
  const liveWhole = wholeScore(coords);

  const layout = useMemo(() => {
    const entries = EMOTIONS.map((em) => {
      const m = derive(coordsOf(em));
      return { em, whole: wholeScore(em.coords), net: m.net };
    });
    const minNet = Math.min(-0.55, liveNet - 0.05, ...entries.map((e) => e.net - 0.05));
    const maxNet = Math.max(0.95, liveNet + 0.05, ...entries.map((e) => e.net + 0.05));
    const yOf = (val: number) => pad + (1 - (val - minNet) / (maxNet - minNet)) * ih;
    const xOf = (val: number) => pad + val * iw;
    const sorted = [...entries].sort((p, q) => p.whole - q.whole || p.net - q.net);
    const pos = packDots(
      sorted.map((it) => ({ id: it.em.id, x: xOf(it.whole), y: yOf(it.net) })),
      r,
      2
    );
    return { entries, minNet, maxNet, yOf, xOf, pos, labels: placeLabels(dict, pos, r, width, activeId) };
  }, [iw, ih, r, activeId, width, pad, dict, liveNet]);

  if (width <= 0) return null;
  const zeroY = layout.yOf(0);
  const midX = layout.xOf(0.5);
  const nowX = layout.xOf(liveWhole);
  const nowY = layout.yOf(liveNet);
  const q = dict.locate.balance.quadrants;

  return (
    <svg width={width} height={height} role="img" aria-label={`${dict.locate.balance.xAxis} / ${dict.locate.balance.yAxis}`}>
      <rect x={pad} y={pad} width={iw} height={ih} rx="8" className="fill-sunken stroke-line" />
      <line x1={midX} y1={pad} x2={midX} y2={pad + ih} className="stroke-line" />
      <line x1={pad} y1={zeroY} x2={pad + iw} y2={zeroY} className="stroke-accent/50" strokeWidth="1.25" />
      <text x={pad + iw - 6} y={zeroY - 5} fontSize="10" textAnchor="end" className="fill-accent">
        {dict.locate.balance.zeroLine}
      </text>
      <text x={pad + 8} y={pad + 16} fontSize="10.5" textAnchor="start" className="fill-faint">
        {q[0]}
      </text>
      <text x={pad + iw - 8} y={pad + 16} fontSize="10.5" textAnchor="end" className="fill-faint">
        {q[1]}
      </text>
      <text x={pad + 8} y={pad + ih - 8} fontSize="10.5" textAnchor="start" className="fill-faint">
        {q[2]}
      </text>
      <text x={pad + iw - 8} y={pad + ih - 8} fontSize="10.5" textAnchor="end" className="fill-faint">
        {q[3]}
      </text>
      <text x={pad + iw / 2} y={height - 6} fontSize="11.5" textAnchor="middle" fontWeight="600" className="fill-ink-2">
        {fmt(dict.format.axisArrow, { axis: dict.locate.balance.xAxis })}
      </text>
      <text
        x={12}
        y={pad + ih / 2}
        fontSize="11.5"
        textAnchor="middle"
        fontWeight="600"
        transform={`rotate(-90 12 ${pad + ih / 2})`}
        className="fill-ink-2"
      >
        {fmt(dict.format.axisArrow, { axis: dict.locate.balance.yAxis })}
      </text>
      <line x1={nowX} y1={pad} x2={nowX} y2={pad + ih} strokeDasharray="2 4" className="stroke-ink/25" />
      <line x1={pad} y1={nowY} x2={pad + iw} y2={nowY} strokeDasharray="2 4" className="stroke-ink/25" />
      {layout.entries.map(({ em, net }) => {
        const pt = layout.pos[em.id];
        const active = em.id === activeId;
        const signNet = net.toLocaleString(lang, { maximumFractionDigits: 2, signDisplay: 'always' });
        return (
          <Dot
            key={em.id}
            em={em}
            x={pt.x}
            y={pt.y}
            r={r}
            active={active}
            title={fmt(dict.locate.balance.pointTitle, {
              name: dict.emotions[em.id].name,
              breadth: levelWord(dict, 'B', em.coords.B),
              valence: levelWord(dict, 'V', em.coords.V),
              net: signNet
            })}
            onSelect={onSelect}
          ></Dot>
        );
      })}
      <circle cx={nowX} cy={nowY} r={r + 6} fill="none" className="stroke-ink" strokeWidth="1.5" pointerEvents="none" />
      <LabelLayer labels={layout.labels} pos={layout.pos} activeId={activeId} onSelect={onSelect} />
    </svg>
  );
}

// --- Wörter (F4) ------------------------------------------------------------
// Gefühlsrad und Wörter aus einzelnen Sprachen. Detailstufe und Art filtern, die Karte zeigt
// zwei Achsen, ein Tipp auf ein Wort stellt das Bild auf seine Lage. Form zeigt die Art:
// Kreis = Gefühl, Quadrat = Urteil über andere, Raute = Zustand (in den Schaltern erklärt).
const WORD_LEVEL_IDS = ['1', '2', '3', '4'] as const;
type WordLevelId = (typeof WORD_LEVEL_IDS)[number];
const WORD_COLORS: Record<string, string> = Object.fromEntries(WORDS.map((w) => [w.id, emotionColor(w.coords)]));
/** Schwelle der Liste „sehr nahe Paare“ (drei Viertel eines deutlichen Unterschieds auf einer Achse) */
const NEAR_PAIR = 0.15;
/** Das Bild steht auf dem Wort, solange die empfundene Lage praktisch gleich ist */
const ON_WORD = 0.02;

function WordMark({ kind, color, x, y, r, active }: { kind: WordKind; color: string; x: number; y: number; r: number; active: boolean }) {
  const common = { fill: color, strokeWidth: active ? 2 : 0.75, className: active ? 'stroke-ink' : 'stroke-ink/55 dark:stroke-ink/30' };
  const s = active ? r + 1.5 : r;
  if (kind === 'urteil') return <rect x={x - s} y={y - s} width={2 * s} height={2 * s} rx={1} {...common} />;
  if (kind === 'zustand') return <polygon points={`${x},${y - s * 1.3} ${x + s * 1.3},${y} ${x},${y + s * 1.3} ${x - s * 1.3},${y}`} {...common} />;
  return <circle cx={x} cy={y} r={s} {...common} />;
}

const MarkIcon = ({ kind, color }: { kind: WordKind; color: string }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden className="shrink-0">
    <WordMark kind={kind} color={color} x={6} y={6} r={3.5} active={false} />
  </svg>
);

function WordsView({
  coords,
  width,
  dict,
  lang,
  onPlace
}: {
  coords: Coords;
  width: number;
  dict: Dictionary;
  lang: string;
  onPlace: (coords: AxisCoords) => void;
}) {
  const [level, setLevel] = useState<WordLevelId>('2');
  const [kinds, setKinds] = useState<WordKind[]>(WORD_KINDS);
  const [xKey, setXKey] = useState<AxisKey>('V');
  const [yKey, setYKey] = useState<AxisKey>('E');
  const [selected, setSelected] = useState<WordId | null>(null);
  const t = dict.words;
  const num = (x: number, digits = 2) => x.toLocaleString(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const visible = useMemo(() => filterWords(Number(level) as WordLevel, kinds), [level, kinds]);
  const narrow = width < 620;
  const r = narrow ? 4 : 5;
  const pad = narrow ? 26 : 44;
  const height = Math.round(clamp(width * 0.62, 300, 520));
  const iw = Math.max(100, width - 2 * pad);
  const ih = height - 2 * pad;
  const pos = useMemo(() => {
    const items = [...visible]
      .sort((p, q) => p.coords[xKey] - q.coords[xKey] || p.coords[yKey] - q.coords[yKey] || p.id.localeCompare(q.id))
      .map((w) => ({ id: w.id, x: pad + axisNorm(xKey, w.coords[xKey]) * iw, y: pad + (1 - axisNorm(yKey, w.coords[yKey])) * ih }));
    return packDots(items, r, 2);
  }, [visible, xKey, yKey, iw, ih, r, pad]);
  const findings = useMemo(() => {
    const far = WORDS.map((w) => ({ w, n: nearestCatalog(w) }))
      .filter((x) => !x.w.catalog)
      .sort((a, b) => b.n.dist - a.n.dist)
      .slice(0, 5);
    const crossing = new Map(crossFamilyNeighbours().map((c) => [c.family, c]));
    return {
      spread: { w: medianNearest(WORDS.map((w) => w.coords)), u: medianNearest(uniformPoints(WORDS.length)) },
      pairs: closePairs(WORDS, NEAR_PAIR),
      dense: densityByKind(),
      judgements: WORDS.filter((w) => w.kind === 'urteil').length,
      far,
      families: familyCohesion().map((f) => ({ ...f, crossing: crossing.get(f.family)! })),
      cornerGaps: gaps(WORDS, 5).filter((g) => isCorner(g.coords)).length
    };
  }, []);
  if (width <= 0) return null;

  const name = (id: WordId) => t.items[id].name;
  const pick = (word: Word) => {
    setSelected(word.id);
    onPlace(word.coords);
  };
  // Eine Trefferschicht statt vieler 44-px-Flächen, die sich bei dichten Punkten überdecken würden:
  // ein Tipp wählt das nächste sichtbare Wort im Umkreis von 22 px. Per Tastatur über die Liste.
  const onMapClick = (ev: React.MouseEvent<SVGRectElement>) => {
    const box = ev.currentTarget.ownerSVGElement?.getBoundingClientRect();
    if (!box) return;
    const px = ev.clientX - box.left;
    const py = ev.clientY - box.top;
    let best: { w: (typeof visible)[number]; d: number } | null = null;
    for (const w of visible) {
      const p = pos[w.id];
      const d = Math.hypot(p.x - px, p.y - py);
      if (d <= 22 && (!best || d < best.d)) best = { w, d };
    }
    if (best) pick(best.w);
  };
  // Gewählt und sichtbar; „das Bild zeigt“ nur, solange es wirklich auf dem Wort steht
  const sel = visible.find((w) => w.id === selected);
  const onWord = sel ? axisDistance(coords, sel.coords).dist < ON_WORD : false;
  const listed = [...visible].sort((a, b) => wordLevel(a) - wordLevel(b) || name(a.id).localeCompare(name(b.id), lang));
  const labelled = (visible.length <= 12 ? [...visible] : visible.filter((w) => w.id === selected)).sort(
    (a, b) => Number(a.id === selected) - Number(b.id === selected)
  );
  const xAx = dict.axes[xKey];
  const yAx = dict.axes[yKey];
  const nowX = pad + axisNorm(xKey, coords[xKey]) * iw;
  const nowY = pad + (1 - axisNorm(yKey, coords[yKey])) * ih;
  const otherLang = lang === 'de' ? 'en' : 'de';
  const term = (label: string) => fmt(dict.format.term, { label });

  return (
    <div className="space-y-4">
      <div className="sr-only" aria-live="polite">
        {sel && onWord ? fmt(t.placedLive, { name: name(sel.id) }) : ''}
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 2xl:grid-cols-2">
        <div>
          <div id="words-level" className="mb-1 text-xs font-semibold text-ink-2">
            {t.levelHeading}
          </div>
          <Segmented ids={WORD_LEVEL_IDS} current={level} onChange={setLevel} labelledBy="words-level" className="grid grid-cols-4 gap-1 rounded-xl border border-line bg-sunken p-1">
            {(id) => t.levels[id]}
          </Segmented>
        </div>
        <div>
          <div id="words-kind" className="mb-1 text-xs font-semibold text-ink-2">
            {t.kindHeading}
          </div>
          <div role="group" aria-labelledby="words-kind" className="grid grid-cols-3 gap-1 rounded-xl border border-line bg-sunken p-1">
            {WORD_KINDS.map((kind) => {
              const on = kinds.includes(kind);
              const last = on && kinds.length === 1;
              return (
                <button
                  key={kind}
                  type="button"
                  aria-pressed={on}
                  aria-disabled={last}
                  onClick={() => {
                    if (last) return; // die letzte Art bleibt, sonst bliebe nichts übrig
                    setKinds((ks) => (on ? ks.filter((k) => k !== kind) : WORD_KINDS.filter((k) => k === kind || ks.includes(k))));
                  }}
                  className={`flex min-h-11 min-w-0 items-center justify-center gap-1.5 break-words rounded-lg px-1.5 text-xs font-semibold leading-tight hyphens-auto ${
                    on ? 'bg-accent-soft text-accent-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <MarkIcon kind={kind} color="currentColor" />
                  <span className="min-w-0">{t.kinds[kind]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-center gap-3">
          <AxisSelect value={xKey} onChange={setXKey} exclude={yKey} label={dict.locate.horizontal} dict={dict} />
          <AxisSelect value={yKey} onChange={setYKey} exclude={xKey} label={dict.locate.vertical} dict={dict} />
          <span className="text-xs text-muted">{fmt(t.count, { n: visible.length.toLocaleString(lang) })}</span>
        </div>
        {visible.length === 0 ? (
          <p className="rounded-xl border border-line bg-sunken p-3 text-sm text-ink-2">{t.empty}</p>
        ) : (
          <svg width={width} height={height} role="img" aria-label={fmt(t.mapLabel, { x: xAx.name, y: yAx.name })}>
            <rect x={pad} y={pad} width={iw} height={ih} rx="8" className="fill-sunken stroke-line" />
            <line x1={pad + iw / 2} y1={pad} x2={pad + iw / 2} y2={pad + ih} className="stroke-line" />
            <line x1={pad} y1={pad + ih / 2} x2={pad + iw} y2={pad + ih / 2} className="stroke-line" />
            <text x={pad + iw / 2} y={height - 6} fontSize="11.5" textAnchor="middle" fontWeight="600" className="fill-ink-2">
              {fmt(dict.format.axisArrow, { axis: xAx.name })}
            </text>
            <text x={12} y={pad + ih / 2} fontSize="11.5" textAnchor="middle" fontWeight="600" transform={`rotate(-90 12 ${pad + ih / 2})`} className="fill-ink-2">
              {fmt(dict.format.axisArrow, { axis: yAx.name })}
            </text>
            <line x1={nowX} y1={pad} x2={nowX} y2={pad + ih} strokeDasharray="2 4" className="stroke-ink/25" />
            <line x1={pad} y1={nowY} x2={pad + iw} y2={nowY} strokeDasharray="2 4" className="stroke-ink/25" />
            {visible.map((w) => (
              <WordMark key={w.id} kind={w.kind} color={WORD_COLORS[w.id]} x={pos[w.id].x} y={pos[w.id].y} r={r} active={w.id === selected} />
            ))}
            <circle cx={nowX} cy={nowY} r={r + 6} fill="none" className="stroke-ink" strokeWidth="1.5" pointerEvents="none" />
            {labelled.map((w) => {
              const p = pos[w.id];
              const text = name(w.id);
              // Breite grob geschätzt (10,5 px Schrift); passt der Text rechts nicht, steht er links
              const estimate = text.length * 6;
              const right = p.x + r + 5 + estimate <= width - 2 || p.x - r - 5 - estimate < 2;
              const active = w.id === selected;
              return (
                <text
                  key={w.id}
                  x={p.x + (right ? r + 5 : -r - 5)}
                  y={p.y + 3.5}
                  fontSize="10.5"
                  fontWeight={active ? 700 : 400}
                  textAnchor={right ? 'start' : 'end'}
                  paintOrder="stroke"
                  strokeWidth={active ? 5 : 3}
                  strokeLinejoin="round"
                  pointerEvents="none"
                  lang={w.lang}
                  className={`stroke-surface ${active ? 'fill-ink' : 'fill-ink-2'}`}
                >
                  {text}
                </text>
              );
            })}
            <rect x={0} y={0} width={width} height={height} fill="transparent" className="cursor-pointer" onClick={onMapClick} />
          </svg>
        )}
      </div>

      {sel && (
        <div className="rounded-xl border border-accent/40 bg-accent-soft p-3">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-base font-bold text-ink" lang={sel.lang}>
              {name(sel.id)}
            </span>
            {!sel.lang && (
              <span className="text-sm text-ink-2" lang={otherLang}>
                {t.items[sel.id].gloss}
              </span>
            )}
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-accent-ink">
            <MarkIcon kind={sel.kind} color={WORD_COLORS[sel.id]} />
            {t.kindNames[sel.kind]}
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{t.items[sel.id].note}</p>
          <dl className="mt-2 space-y-1 text-xs text-ink-2">
            <div className="flex flex-wrap gap-x-1">
              <dt className="font-semibold">{term(sel.lang ? t.languageLabel : t.placeLabel)}</dt>
              <dd>
                {sel.wheel?.length
                  ? sel.wheel
                      .map((p) => fmt(t.wheelPlace, { family: t.families[p.family], ring: t.rings[p.ring] }))
                      .reduce((a, b) => fmt(dict.format.pair, { a, b }))
                  : t.items[sel.id].gloss}
              </dd>
            </div>
            <div className="flex flex-wrap gap-x-1">
              <dt className="font-semibold">{term(t.nearestLabel)}</dt>
              <dd>
                {(() => {
                  const n = nearestCatalog(sel);
                  return fmt(t.nearestValue, { name: dict.emotions[n.id].name, d: num(n.dist) });
                })()}
              </dd>
            </div>
          </dl>
          {onWord && <p className="mt-2 text-xs text-muted">{t.selectedHint}</p>}
        </div>
      )}

      {visible.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold text-ink-2">{t.listHeading}</h3>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {listed.map((w) => (
              <li key={w.id}>
                <button
                  type="button"
                  aria-pressed={w.id === selected}
                  onClick={() => pick(w)}
                  className={`flex min-h-11 items-center gap-1.5 rounded-xl border px-3 text-xs ${
                    w.id === selected ? 'border-accent bg-accent-soft text-ink' : 'border-line bg-sunken text-ink-2 hover:border-accent'
                  }`}
                >
                  <MarkIcon kind={w.kind} color={WORD_COLORS[w.id]} />
                  <span lang={w.lang}>{name(w.id)}</span>
                  <span className="sr-only">{t.kindNames[w.kind]}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <details className="rounded-xl border border-line bg-sunken p-3">
        <summary className="flex min-h-11 cursor-pointer items-center">
          <h3 className="text-sm font-bold text-ink">{t.findings.heading}</h3>
        </summary>
        <div className="mt-2 space-y-3 text-sm leading-relaxed text-ink-2">
          <p className="text-xs text-warm">{t.findings.caveat}</p>
          <div>
            <h4 className="font-semibold text-ink">{t.findings.spreadHeading}</h4>
            <p>{fmt(t.findings.spreadText, { w: num(findings.spread.w), u: num(findings.spread.u) })}</p>
          </div>
          <div>
            <h4 className="font-semibold text-ink">{fmt(t.findings.pairsHeading, { d: num(NEAR_PAIR) })}</h4>
            <ul className="list-disc pl-5">
              {findings.pairs.map((p) => (
                <li key={`${p.a}-${p.b}`}>{fmt(t.findings.pairItem, { a: name(p.a), b: name(p.b), d: num(p.dist) })}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-ink">{t.findings.denseHeading}</h4>
            <p>
              {fmt(t.findings.denseText, {
                u: num(findings.dense.urteil, 1),
                g: num(findings.dense.gefuehl, 1),
                r: num(DENSITY_RADIUS, 1),
                n: findings.judgements.toLocaleString(lang)
              })}
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-ink">{t.findings.farHeading}</h4>
            <ul className="list-disc pl-5">
              {findings.far.map(({ w, n }) => (
                <li key={w.id}>{fmt(t.findings.farItem, { word: name(w.id), name: dict.emotions[n.id].name, d: num(n.dist) })}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-ink">{t.findings.familiesHeading}</h4>
            <p>{t.findings.familiesText}</p>
            <ul className="mt-1 list-disc pl-5">
              {findings.families.map((f) => (
                <li key={f.family}>
                  {fmt(t.findings.familyItem, {
                    family: t.families[f.family],
                    w: num(f.within),
                    b: num(f.between),
                    c: f.crossing.crossing.toLocaleString(lang),
                    n: f.crossing.words.toLocaleString(lang)
                  })}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-ink">{t.findings.gapsHeading}</h4>
            <p>{fmt(t.findings.gapsText, { n: findings.cornerGaps.toLocaleString(lang) })}</p>
          </div>
        </div>
      </details>
    </div>
  );
}

const TABS = ['profil', 'rad', 'karte', 'tabelle', 'vergleich', 'bilanz', 'woerter'] as const;
type Tab = (typeof TABS)[number];

export function Verortung({
  coords,
  activeId,
  onSelect,
  onPlace,
  dict,
  lang
}: Omit<ViewProps, 'width'> & { lang: string; onPlace: (coords: AxisCoords) => void }) {
  const [tab, setTab] = useState<Tab>('profil');
  const [ref, width] = useWidth<HTMLDivElement>();
  return (
    <section aria-labelledby="locate-heading" className="rounded-2xl border border-line bg-surface p-4">
      <div className="flex flex-col gap-3">
        <h2 id="locate-heading" className="flex items-start gap-2 text-sm font-bold text-ink">
          <Compass className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
          <span className="min-w-0 break-words hyphens-auto">{dict.locate.heading}</span>
        </h2>
        <Segmented
          ids={TABS}
          current={tab}
          onChange={setTab}
          labelledBy="locate-heading"
          className="grid grid-cols-4 gap-1 rounded-xl border border-line bg-sunken p-1 sm:grid-cols-7 lg:grid-cols-4 2xl:grid-cols-7"
        >
          {(id) => dict.locate.tabs[id].label}
        </Segmented>
      </div>
      <div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{dict.locate.tabs[tab].hint}</p>
        <div ref={ref} className="mt-3">
          {tab === 'profil' && <ProfileView coords={coords} activeId={activeId} onSelect={onSelect} width={width} dict={dict} />}
          {tab === 'rad' && <WheelView coords={coords} activeId={activeId} onSelect={onSelect} width={width} dict={dict} />}
          {tab === 'karte' && <MapView coords={coords} activeId={activeId} onSelect={onSelect} width={width} dict={dict} />}
          {tab === 'tabelle' && <TableView activeId={activeId} onSelect={onSelect} dict={dict} />}
          {tab === 'vergleich' && <CompareView activeId={activeId} width={width} dict={dict} lang={lang} />}
          {tab === 'woerter' && <WordsView coords={coords} width={width} dict={dict} lang={lang} onPlace={onPlace} />}
          {tab === 'bilanz' && (
            <BalanceView lang={lang} coords={coords} activeId={activeId} onSelect={onSelect} width={width} dict={dict} />
          )}
        </div>
      </div>
    </section>
  );
}
