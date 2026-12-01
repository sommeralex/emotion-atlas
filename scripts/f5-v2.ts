// F5-v2: Vorregistrierte Wiederholung von F5 auf Modell Fassung 2 (Richtung = Rückzug / Verharren / Annäherung).
// Festgeschrieben vor dem ersten Rechenlauf in diesem Commit, identische Auswertungslogik wie scripts/f5.ts.
// Aufruf: npx tsx scripts/f5-v2.ts
import { EMOTIONS } from '../src/model/emotions';
import { WORDS } from '../src/model/words';
import { AXIS_KEYS, axisDistance, type AxisCoords, type AxisKey } from '../src/model/model';
import { RESPONSE_AXES, RULES, attractorsFree, fromU, responses, toU, type U } from '../src/model/stability';

const GAINS = [0.5, 1, 2, 3];
const PRIMARY = 1;
const NORM = ['schuld', 'scham', 'stolz', 'empoerung', 'verachtung', 'missbilligung', 'reuevoll', 'fremdschaemen', 'fiero', 'song'];
const WATCHLIST = ['furcht', 'ekel', 'scham', 'mitleid', 'groll', 'schadenfreude', 'entsetzen', 'erleichterung', 'enttaeuschung'];

// Fester Zufall nur für Vertauschungen in dieser Auswertung
let seed = 20261202;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
function halton(i: number, base: number) {
  let f = 1;
  let r = 0;
  while (i > 0) {
    f /= base;
    r += f * (i % base);
    i = Math.floor(i / base);
  }
  return r;
}
const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89];

type Item = { id: string; c: AxisCoords };
const key = (c: AxisCoords) => AXIS_KEYS.map((k) => c[k]).join(',');
const S1: Item[] = EMOTIONS.filter((e) => e.layer <= 2).map((e) => ({ id: e.id, c: e.coords }));
const catalogKeys = new Set(EMOTIONS.map((e) => key(e.coords)));
const S2: Item[] = WORDS.filter((w) => w.kind === 'gefuehl' && !catalogKeys.has(key(w.coords))).map((w) => ({ id: w.id, c: w.coords }));
const S3Items: Item[] = EMOTIONS.filter((e) => e.layer === 3).map((e) => ({ id: e.id, c: e.coords }));

type Metric = (a: U, b: U) => number;
const weighted = (w: Record<string, number>): Metric => (a, b) => Math.sqrt(RESPONSE_AXES.reduce((s, k) => s + w[k] * ((a[k] - b[k]) / 2) ** 2, 0));
const EQUAL = weighted({ E: 1, M: 1, A: 1 });
function mahalanobis(items: Item[]): Metric {
  const X = items.map((i) => RESPONSE_AXES.map((k) => toU(i.c)[k]));
  const n = X.length;
  const m = [0, 1, 2].map((j) => X.reduce((s, r) => s + r[j], 0) / n);
  const C = [0, 1, 2].map((a) => [0, 1, 2].map((b) => X.reduce((s, r) => s + (r[a] - m[a]) * (r[b] - m[b]), 0) / (n - 1)));
  const det =
    C[0][0] * (C[1][1] * C[2][2] - C[1][2] * C[2][1]) -
    C[0][1] * (C[1][0] * C[2][2] - C[1][2] * C[2][0]) +
    C[0][2] * (C[1][0] * C[2][1] - C[1][1] * C[2][0]);
  const inv = [0, 1, 2].map((i) =>
    [0, 1, 2].map((j) => {
      const r = [0, 1, 2].filter((x) => x !== j);
      const c = [0, 1, 2].filter((x) => x !== i);
      const minor = C[r[0]][c[0]] * C[r[1]][c[1]] - C[r[0]][c[1]] * C[r[1]][c[0]];
      return (((i + j) % 2 ? -1 : 1) * minor) / det;
    })
  );
  return (a, b) => {
    const d = RESPONSE_AXES.map((k) => a[k] - b[k]);
    return Math.sqrt(d.reduce((s, x, i) => s + x * d.reduce((t, y, j) => t + inv[i][j] * y, 0), 0));
  };
}

function predict(items: Item[], gain: number, weights?: Record<string, number>) {
  return items.map((it) => responses(it.c, { gain, weights }).map((a) => a.u));
}
function stat(items: Item[], att: U[][], metric: Metric, resp: U[]) {
  return items.reduce((s, _it, i) => s + Math.min(...att[i].map((a) => metric(resp[i], a))), 0) / items.length;
}
function test(items: Item[], att: U[][], metric: Metric, perms = 2000) {
  const resp = items.map((it) => toU(it.c));
  const real = stat(items, att, metric, resp);
  let le = 0;
  let sum = 0;
  for (let p = 0; p < perms; p++) {
    const sh = shuffle(resp);
    const s = stat(items, att, metric, sh);
    sum += s;
    if (s <= real) le++;
  }
  return { real, nullMean: sum / perms, p: (le + 1) / (perms + 1) };
}
const fmt = (r: { real: number; nullMean: number; p: number }) =>
  `Fehler ${r.real.toFixed(3)} (vertauscht ${r.nullMean.toFixed(3)}), p ${r.p.toFixed(4)}`;

console.log(`F5-v2 (Richtung = Rückzug / Verharren / Annäherung)`);
console.log(`Mengen: S1 Katalog Ebene 1–2 ${S1.length}, S2 Wörter (Gefühl, ohne Katalog-Doppel) ${S2.length}, S3 Ebene 3 ${S3Items.length}`);
console.log('\n# P1: Lage fest – sagen die Regeln Energie, Macht und Richtung voraus?');
const attCache = new Map<string, U[][]>();
for (const [name, set] of [
  ['S1', S1],
  ['S2', S2],
  ['S3 (erkundend)', S3Items]
] as const) {
  for (const g of GAINS) {
    const att = predict(set, g);
    attCache.set(`${name}-${g}`, att);
    const counts = att.map((a) => a.length);
    console.log(`${name}, g ${g}: ${fmt(test(set, att, EQUAL))}; Attraktoren je Situation ${Math.min(...counts)}–${Math.max(...counts)}`);
  }
}

console.log(`\n## Einzelprüfung Achse A (S1, g ${PRIMARY})`);
{
  const att = attCache.get(`S1-${PRIMARY}`)!;
  const aErrMean =
    S1.reduce((s, it, i) => {
      const r = toU(it.c);
      const best = att[i].reduce((b, a) => (EQUAL(r, a) < EQUAL(r, b) ? a : b));
      return s + Math.abs(r.A - best.A);
    }, 0) / S1.length;
  console.log(`mittlerer |A_gesetzt − A_vorhergesagt| im u-Raum (S1): ${aErrMean.toFixed(3)}`);
}

console.log(`\n## Robustheit bei g ${PRIMARY}`);
for (const [name, set] of [
  ['S1', S1],
  ['S2', S2]
] as const) {
  const att = attCache.get(`${name}-${PRIMARY}`)!;
  console.log(`${name} Mahalanobis: ${fmt(test(set, att, mahalanobis([...S1, ...S2])))}`);
  let ok = 0;
  for (let i = 1; i <= 20; i++) {
    const w = { E: 0.5 + halton(i, 2), M: 0.5 + halton(i, 3), A: 0.5 + halton(i, 5) };
    if (test(set, att, weighted(w), 500).p < 0.05) ok++;
  }
  console.log(`${name} Achsengewichte variiert: ${ok} von 20 mit p < 0,05`);
  let okR = 0;
  for (let i = 1; i <= 30; i++) {
    const weights = Object.fromEntries(RULES.map((r, j) => [r.id, 0.5 + halton(i, PRIMES[j])]));
    if (test(set, predict(set, PRIMARY, weights), EQUAL, 500).p < 0.05) okR++;
  }
  console.log(`${name} Regelgewichte variiert: ${okR} von 30 mit p < 0,05`);
}

console.log(`\n## Im Fokus (Furcht, Ekel, Mitleid, 5 neue Kataloggefühle) bei g ${PRIMARY}`);
{
  const att = attCache.get(`S1-${PRIMARY}`)!;
  for (const id of WATCHLIST) {
    const i = S1.findIndex((x) => x.id === id);
    if (i < 0) continue;
    const it = S1[i];
    const r = toU(it.c);
    const best = att[i].reduce((b, a) => (EQUAL(r, a) < EQUAL(r, b) ? a : b));
    const p = fromU(best);
    console.log(
      `${it.id.padEnd(15)} err ${EQUAL(r, best).toFixed(2)}  E ${it.c.E}→${p.E.toFixed(0)}  M ${it.c.M}→${p.M.toFixed(0)}  A ${it.c.A}→${p.A.toFixed(0)}`
    );
  }
}

console.log(`\n## Alle S1 nach Fehler sortiert (g ${PRIMARY})`);
{
  const att = attCache.get(`S1-${PRIMARY}`)!;
  const rows = S1.map((it, i) => {
    const r = toU(it.c);
    const best = att[i].reduce((b, a) => (EQUAL(r, a) < EQUAL(r, b) ? a : b));
    const p = fromU(best);
    return { id: it.id, e: EQUAL(r, best), txt: `E ${it.c.E}→${p.E.toFixed(0)} M ${it.c.M}→${p.M.toFixed(0)} A ${it.c.A}→${p.A.toFixed(0)}` };
  }).sort((a, b) => a.e - b.e);
  for (const r of rows) console.log(`${r.id.padEnd(16)} ${r.e.toFixed(2)}  ${r.txt}`);
}

console.log(`\n# P2: Gefühle mit Maßstab schlechter vorhergesagt? (S1 ∪ S2, g ${PRIMARY})`);
{
  const items = [...S1, ...S2];
  const att = [...attCache.get(`S1-${PRIMARY}`)!, ...attCache.get(`S2-${PRIMARY}`)!];
  const err = items.map((it, i) => Math.min(...att[i].map((a) => EQUAL(toU(it.c), a))));
  const order = err.map((e, i) => [e, i] as const).sort((a, b) => a[0] - b[0]);
  const rank = new Array<number>(err.length);
  order.forEach(([, i], r) => (rank[i] = r + 1));
  const isNorm = items.map((it) => NORM.includes(it.id));
  const meanRank = (mask: boolean[]) => rank.filter((_, i) => mask[i]).reduce((a, b) => a + b, 0) / mask.filter(Boolean).length;
  const diff = meanRank(isNorm) - meanRank(isNorm.map((x) => !x));
  let ge = 0;
  const N = 5000;
  for (let p = 0; p < N; p++) {
    const m = shuffle(isNorm);
    if (meanRank(m) - meanRank(m.map((x) => !x)) >= diff) ge++;
  }
  console.log(`mittlerer Rang Maßstab ${meanRank(isNorm).toFixed(1)}, übrige ${meanRank(isNorm.map((x) => !x)).toFixed(1)}, p ${((ge + 1) / (N + 1)).toFixed(4)}`);
}

console.log('\n# P3: alles frei – Attraktoren vom Gitter (3^8 Startpunkte)');
const named = [...S1, ...S2];
const allNamed: Item[] = [...EMOTIONS.map((e) => ({ id: e.id, c: e.coords })), ...WORDS.map((w) => ({ id: w.id, c: w.coords }))];
for (const g of GAINS) {
  const { attractors, failed } = attractorsFree({ gain: g });
  const pts = attractors.map((a) => fromU(a.u));
  const total = attractors.reduce((s, a) => s + a.count, 0);
  console.log(`\ng ${g}: ${attractors.length} Attraktoren, ${failed} Startpunkte ohne Ruhe`);
  attractors.forEach((a, i) => {
    const c = pts[i];
    const near = allNamed.map((n) => ({ id: n.id, d: axisDistance(c, n.c).dist })).sort((x, y) => x.d - y.d)[0];
    console.log(
      `  ${((100 * a.count) / total).toFixed(1)} %: ${AXIS_KEYS.map((k) => `${k}${c[k].toFixed(0)}`).join(' ')} | nächstes Wort ${near.id} ${near.d.toFixed(2)}${near.d > 0.3 ? ' (ohne Namen)' : ''}`
    );
  });
}
