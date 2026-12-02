// F5-v3: Regeln Fassung 3 gegen Fassung 2, nach der Vorregistrierung in PLAN.md („F5-v3: Regeln und Vorhersagen“).
// Festgeschrieben vor dem ersten Rechenlauf. Teil 2 braucht das NRC VAD Lexicon v2.1 (nicht im Repository).
// Aufruf: npx tsx scripts/f5-v3.ts <Pfad zu NRC-VAD-Lexicon-v2.1.txt>
import { readFileSync } from 'node:fs';
import { EMOTIONS } from '../src/model/emotions';
import { WORDS } from '../src/model/words';
import { en } from '../src/i18n/en';
import { AXIS_KEYS, type AxisCoords } from '../src/model/model';
import { RESPONSE_AXES, RULES, attractorsFree, fromU, responses, responsesFreeValence, rulesV3, toU, type Rule, type U } from '../src/model/stability';

const path = process.argv[2];
if (!path) throw new Error('Pfad zum NRC VAD Lexicon v2.1 fehlt');
const PRIMARY = 1;
const V2 = RULES;
const V3 = rulesV3(0.3);

let seed = 20261203;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
function pearson(x: number[], y: number[]) {
  const n = x.length, mx = x.reduce((s, v) => s + v, 0) / n, my = y.reduce((s, v) => s + v, 0) / n;
  let sxy = 0, sx = 0, sy = 0;
  for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; }
  return sxy / Math.sqrt(sx * sy);
}
const partial = (x: number[], y: number[], z: number[]) => {
  const rxy = pearson(x, y), rxz = pearson(x, z), ryz = pearson(y, z);
  return (rxy - rxz * ryz) / Math.sqrt((1 - rxz ** 2) * (1 - ryz ** 2));
};
function permP(stat: (x: number[]) => number, x: number[], N = 2000) {
  const real = stat(x);
  let ge = 0;
  for (let i = 0; i < N; i++) if (stat(shuffle(x)) >= real) ge++;
  return { real, p: (ge + 1) / (N + 1) };
}

// ---------------------------------------------------------------- Teil 1: eigene Daten
type Item = { id: string; c: AxisCoords };
const key = (c: AxisCoords) => AXIS_KEYS.map((k) => c[k]).join(',');
const S1: Item[] = EMOTIONS.filter((e) => e.layer <= 2).map((e) => ({ id: e.id, c: e.coords }));
const catalogKeys = new Set(EMOTIONS.map((e) => key(e.coords)));
const S2: Item[] = WORDS.filter((w) => w.kind === 'gefuehl' && !catalogKeys.has(key(w.coords))).map((w) => ({ id: w.id, c: w.coords }));
const EQUAL = (a: U, b: U) => Math.sqrt(RESPONSE_AXES.reduce((s, k) => s + ((a[k] - b[k]) / 2) ** 2, 0));

function p1(items: Item[], rules: Rule[], gain: number) {
  const att = items.map((it) => responses(it.c, { gain, rules }).map((a) => a.u));
  const resp = items.map((it) => toU(it.c));
  const stat = (r: U[]) => items.reduce((s, _it, i) => s + Math.min(...att[i].map((a) => EQUAL(r[i], a))), 0) / items.length;
  const real = stat(resp);
  let le = 0;
  for (let i = 0; i < 2000; i++) if (stat(shuffle(resp)) <= real) le++;
  return { real, p: (le + 1) / 2001, att };
}

console.log(`# Teil 1: eigene Daten (S1 ${S1.length}, S2 ${S2.length})`);
for (const [name, set] of [['S1', S1], ['S2', S2]] as const) {
  for (const g of [0.5, 1, 2, 3]) {
    const a = p1(set, V2, g), b = p1(set, V3, g);
    console.log(`${name}, g ${g}: Fassung 2 Fehler ${a.real.toFixed(3)} (p ${a.p.toFixed(4)}) | Fassung 3 Fehler ${b.real.toFixed(3)} (p ${b.p.toFixed(4)})`);
  }
}
console.log('\n## V3-a: Richtung von Furcht, Entsetzen, Ekel (g 1), gesetzt → Fassung 2 → Fassung 3');
for (const id of ['furcht', 'entsetzen', 'ekel', 'panik', 'wut', 'hass', 'empoerung', 'neid']) {
  const it = S1.find((x) => x.id === id);
  if (!it) continue;
  const a2 = fromU(responses(it.c, { gain: PRIMARY, rules: V2 })[0].u).A;
  const a3 = fromU(responses(it.c, { gain: PRIMARY, rules: V3 })[0].u).A;
  console.log(`${id.padEnd(10)} A ${it.c.A} → ${a2.toFixed(0)} → ${a3.toFixed(0)}`);
}
console.log('\n## Freie Attraktoren (Mittelwert), Anzahl je Verstärkung, Fassung 3');
for (const g of [0.5, 1, 2, 3]) console.log(`g ${g}: ${attractorsFree({ gain: g, rules: V3 }).attractors.length}`);

// ---------------------------------------------------------------- Teil 2: fremde Daten (NRC)
const norms = new Map<string, [number, number, number]>();
for (const line of readFileSync(path, 'utf8').split('\n').slice(1)) {
  const [t, v, a, d] = line.split('\t');
  if (t && d !== undefined) norms.set(t.toLowerCase(), [Number(v), Number(a), Number(d)]);
}
type Row = { id: string; v: number; a: number; d: number; c: AxisCoords };
const rows: Row[] = [];
for (const w of WORDS) {
  if (w.lang) continue;
  const name = en.words.items[w.id].name;
  if (name.startsWith('overwhelmed')) continue;
  const n = norms.get(name.replace(/\s*\(.*\)\s*/, '').toLowerCase());
  if (n) rows.push({ id: w.id, v: n[0], a: n[1], d: n[2], c: w.coords });
}
console.log(`\n# Teil 2: fremde Daten, ${rows.length} Wörter`);
const ar = rows.map((r) => r.a), dom = rows.map((r) => r.d), val = rows.map((r) => r.v), absVal = val.map(Math.abs);

console.log('## V3-c: Energie ~ Erregung, Macht ~ Dominanz (Lage fest, Valenz aus NRC)');
for (const [label, rules] of [['Fassung 2', V2], ['Fassung 3', V3]] as const) {
  const pred = rows.map((r) => fromU(responses({ ...r.c, V: r.v * 100 }, { gain: PRIMARY, rules })[0].u));
  const pE = pred.map((p) => p.E), pM = pred.map((p) => p.M);
  const e1 = permP((x) => pearson(x, ar), pE), e2 = permP((x) => partial(x, ar, absVal), pE);
  const m1 = permP((x) => pearson(x, dom), pM), m2 = permP((x) => partial(x, dom, val), pM);
  console.log(`${label}: E r ${e1.real.toFixed(3)} (p ${e1.p.toFixed(4)}), über |V| ${e2.real.toFixed(3)} (p ${e2.p.toFixed(4)}) | M r ${m1.real.toFixed(3)} (p ${m1.p.toFixed(4)}), über V ${m2.real.toFixed(3)} (p ${m2.p.toFixed(4)})`);
}

console.log('\n## V3-d: Valenz frei (Lage fest) ~ NRC-Valenz');
const vPred = (rules: Rule[]) => rows.map((r) => fromU(responsesFreeValence(r.c, { gain: PRIMARY, rules })[0].u).V);
const r2 = permP((x) => pearson(x, val), vPred(V2));
console.log(`Fassung 2 (linear): r ${r2.real.toFixed(3)} (p ${r2.p.toFixed(4)})`);
for (const peak of [0.2, 0.3, 0.4]) {
  const r3 = permP((x) => pearson(x, val), vPred(rulesV3(peak)));
  console.log(`Fassung 3 (Gipfel ${peak}): r ${r3.real.toFixed(3)} (p ${r3.p.toFixed(4)}), Unterschied zu Fassung 2 ${(r3.real - r2.real).toFixed(3)}`);
}
