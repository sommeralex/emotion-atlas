// Mustersuche M1 (PLAN.md): Spiegel-Operatoren, Invarianten, Richtung der Ringe.
// Vorhersagen in Commit e7e4735 festgeschrieben, bevor dieses Skript lief.
// Aufruf: npx tsx scripts/pattern-search.ts
import { EMOTIONS } from '../src/model/emotions';
import { WORDS } from '../src/model/words';
import { AXIS_KEYS, RANGE, axisDistance, type AxisCoords, type AxisKey } from '../src/model/model';

type P = { id: string; c: AxisCoords };
const BIPOLAR = new Set<AxisKey>(['V', 'A', 'T', 'C']);

// Katalog und Wörter; Wörter mit denselben Koordinaten wie ein Katalog-Gefühl nur einmal
const points: P[] = EMOTIONS.map((e) => ({ id: e.id, c: { ...e.coords } }));
const key = (c: AxisCoords) => AXIS_KEYS.map((k) => c[k]).join(',');
const seen = new Set(points.map((p) => key(p.c)));
for (const w of WORDS) if (!seen.has(key(w.coords))) { seen.add(key(w.coords)); points.push({ id: w.id, c: { ...w.coords } }); }

const mirror = (c: AxisCoords, axes: AxisKey[]): AxisCoords => {
  const m = { ...c };
  for (const k of axes) m[k] = BIPOLAR.has(k) ? -c[k] : 100 - c[k];
  return m;
};

// Nur Punkte abseits der Spiegelebene zählen (sonst spiegelt sich ein Punkt auf sich selbst,
// und die vielen Nullen bei Zeit und Auslöser täuschen Symmetrie vor).
const OFF_PLANE = 0.15;
const norm = (k: AxisKey, x: number) => (x - RANGE[k].min) / (RANGE[k].max - RANGE[k].min);
const nn = (set: P[], c: AxisCoords, skip: number) => set.reduce((best, q, j) => (j === skip ? best : Math.min(best, axisDistance(c, q.c).dist)), Infinity);

/** Verhältnis: Abstand des Spiegelbilds zum nächsten Punkt geteilt durch den Abstand des Punkts selbst zum nächsten. 1 = so gut wie die eigene Nachbarschaft. */
function ratio(set: P[], axes: AxisKey[]) {
  let a = 0, b = 0, n = 0;
  set.forEach((p, i) => {
    if (!axes.every((k) => Math.abs(norm(k, p.c[k]) - 0.5) >= OFF_PLANE)) return;
    a += nn(set, mirror(p.c, axes), i);
    b += nn(set, p.c, i);
    n++;
  });
  return { r: a / b, n };
}

// Fester Zufall nur für die Vergleichsmengen dieser Auswertung (nicht im Bild)
let seed = 20261201;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
/** Vergleichsmenge: nur die gespiegelten Achsen werden durchgemischt, alles andere bleibt */
function shuffledOn(set: P[], axes: AxisKey[]): P[] {
  const out = set.map((p) => ({ id: p.id, c: { ...p.c } }));
  for (const k of axes) {
    const v = set.map((p) => p.c[k]);
    for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; }
    out.forEach((p, i) => (p.c[k] = v[i]));
  }
  return out;
}

console.log(`Punkte: ${points.length}`);
const ops: AxisKey[][] = [...AXIS_KEYS.map((k) => [k]), ...AXIS_KEYS.flatMap((k, i) => AXIS_KEYS.slice(i + 1).map((l) => [k, l]))];
const rows = ops.map((axes) => {
  const real = ratio(points, axes);
  const ns = Array.from({ length: 100 }, () => ratio(shuffledOn(points, axes), axes).r);
  const mean = ns.reduce((x, y) => x + y, 0) / ns.length;
  const sd = Math.sqrt(ns.reduce((x, y) => x + (y - mean) ** 2, 0) / ns.length);
  return { axes: axes.join(''), r: real.r, n: real.n, z: (mean - real.r) / sd, mean };
}).filter((r) => r.n >= 15).sort((a, b) => b.z - a.z);
console.log('\n## Spiegel: Verhältnis (1 = so gut wie die eigene Nachbarschaft), Zufall, z, Zahl der Punkte abseits der Ebene');
for (const r of rows.slice(0, 10)) console.log(`${r.axes}: ${r.r.toFixed(2)} (Zufall ${r.mean.toFixed(2)}, z ${r.z.toFixed(1)}, n ${r.n})`);
console.log('Einzeln: ' + rows.filter((r) => r.axes.length === 1).map((r) => `${r.axes} ${r.r.toFixed(2)} z ${r.z.toFixed(1)} n ${r.n}`).join('; '));

console.log('\n## V1: Spiegel des Auslösers, die 3 nächsten Punkte');
for (const id of ['stolz', 'schuld', 'scham', 'fiero', 'bewunderung', 'dankbarkeit', 'wut', 'verachtung']) {
  const p = points.find((x) => x.id === id);
  if (!p) continue;
  const m = mirror(p.c, ['C']);
  const near = points.filter((q) => q.id !== id).map((q) => ({ id: q.id, d: axisDistance(m, q.c).dist })).sort((a, b) => a.d - b.d).slice(0, 3);
  console.log(`${id} → ${near.map((n) => `${n.id} ${n.d.toFixed(2)}`).join(', ')}`);
}

// Invarianten: Hauptkomponenten der normierten Lagen, die kleinsten zuerst
const X = points.map((p) => AXIS_KEYS.map((k) => (p.c[k] - RANGE[k].min) / (RANGE[k].max - RANGE[k].min)));
const n = X.length, d = 8;
const mu = Array.from({ length: d }, (_, j) => X.reduce((s, r) => s + r[j], 0) / n);
const C = Array.from({ length: d }, (_, a) => Array.from({ length: d }, (_, b) => X.reduce((s, r) => s + (r[a] - mu[a]) * (r[b] - mu[b]), 0) / (n - 1)));
// Jacobi-Verfahren für symmetrische Matrizen
function jacobi(A: number[][]) {
  const a = A.map((r) => [...r]);
  const v: number[][] = a.map((_, i) => a.map((__, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 100; sweep++) {
    for (let p = 0; p < d; p++) for (let q = p + 1; q < d; q++) {
      if (Math.abs(a[p][q]) < 1e-12) continue;
      const th = (a[q][q] - a[p][p]) / (2 * a[p][q]);
      const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1));
      const cs = 1 / Math.sqrt(t * t + 1), sn = t * cs;
      for (let k = 0; k < d; k++) { const akp = a[k][p], akq = a[k][q]; a[k][p] = cs * akp - sn * akq; a[k][q] = sn * akp + cs * akq; }
      for (let k = 0; k < d; k++) { const apk = a[p][k], aqk = a[q][k]; a[p][k] = cs * apk - sn * aqk; a[q][k] = sn * apk + cs * aqk; }
      for (let k = 0; k < d; k++) { const vkp = v[k][p], vkq = v[k][q]; v[k][p] = cs * vkp - sn * vkq; v[k][q] = sn * vkp + cs * vkq; }
    }
  }
  return a.map((_, i) => ({ value: a[i][i], vector: v.map((r) => r[i]) })).sort((x, y) => x.value - y.value);
}
const eig = jacobi(C);
const total = eig.reduce((s, e) => s + e.value, 0);
console.log('\n## Invarianten (kleinste Streuung zuerst; Anteil an der Gesamtstreuung, größte Ladungen)');
for (const e of eig.slice(0, 3)) {
  const load = e.vector.map((x, i) => ({ k: AXIS_KEYS[i], x })).sort((p, q) => Math.abs(q.x) - Math.abs(p.x)).slice(0, 4);
  console.log(`${(100 * e.value / total).toFixed(1)} %: ${load.map((l) => `${l.x >= 0 ? '+' : '−'}${Math.abs(l.x).toFixed(2)}·${l.k}`).join(' ')}`);
}
console.log('Größte: ' + eig.slice(-4).reverse().map((e) => `${(100 * e.value / total).toFixed(0)} %`).join(', '));

// Ringe: Weichen die äußeren Wörter in allen Familien in dieselbe Richtung von den mittleren ab?
console.log('\n## Ringe: Richtung außen minus Mitte je Familie (normiert), Kosinus zwischen Familien');
const fams = ['freude', 'traurigkeit', 'angst', 'wut', 'ueberraschung', 'ekel'] as const;
const meanOf = (fam: string, ring: number) => {
  const ws = WORDS.filter((w) => w.wheel?.some((x) => x.family === fam && x.ring === ring));
  return AXIS_KEYS.map((k) => ws.reduce((s, w) => s + (w.coords[k] - RANGE[k].min) / (RANGE[k].max - RANGE[k].min), 0) / ws.length);
};
const diffs = fams.map((f) => { const o = meanOf(f, 2), m = meanOf(f, 1); return o.map((x, i) => x - m[i]); });
const cos = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0) / Math.sqrt(a.reduce((s, x) => s + x * x, 0) * b.reduce((s, x) => s + x * x, 0));
let cs = 0, cnt = 0;
for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { cs += cos(diffs[i], diffs[j]); cnt++; }
console.log(`mittlerer Kosinus ${(cs / cnt).toFixed(2)}`);
fams.forEach((f, i) => console.log(`${f}: ${diffs[i].map((x, k) => `${AXIS_KEYS[k]} ${x >= 0 ? '+' : ''}${x.toFixed(2)}`).join(' ')}`));
// Und: liegen die äußeren Wörter weiter weg von der Mitte des Raums (Intensität) als die mittleren?
const centre = AXIS_KEYS.map((k) => (k === 'V' || k === 'A' || k === 'T' || k === 'C' ? 0.5 : 0.5));
fams.forEach((f) => {
  const r = (ring: number) => Math.sqrt(meanOf(f, ring).reduce((s, x, i) => s + (x - centre[i]) ** 2, 0));
  console.log(`${f}: Abstand zur Raummitte innen/Mitte/außen ${[0, 1, 2].map((x) => r(x).toFixed(2)).join(' / ')}`);
});
