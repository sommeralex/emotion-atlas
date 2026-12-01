// F5b: Auswertung nach der Vorregistrierung in PLAN.md („F5b: Vorhersagen“).
// Teil 1 braucht das NRC VAD Lexicon v2.1 (nicht im Repository, siehe norm-check.ts).
// Aufruf: npx tsx scripts/f5b.ts <Pfad zu NRC-VAD-Lexicon-v2.1.txt>
import { readFileSync } from 'node:fs';
import { EMOTIONS } from '../src/model/emotions';
import { WORDS } from '../src/model/words';
import { en } from '../src/i18n/en';
import { AXIS_KEYS, axisDistance } from '../src/model/model';
import { RULES, attractorsFree, fromU, responses, type StabilityOptions } from '../src/model/stability';

const path = process.argv[2];
if (!path) throw new Error('Pfad zum NRC VAD Lexicon v2.1 fehlt');
const norms = new Map<string, [number, number, number]>();
for (const line of readFileSync(path, 'utf8').split('\n').slice(1)) {
  const [t, v, a, d] = line.split('\t');
  if (t && d !== undefined) norms.set(t.toLowerCase(), [Number(v), Number(a), Number(d)]);
}

let seed = 20261202;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
function halton(i: number, base: number) { let f = 1, r = 0; while (i > 0) { f /= base; r += f * (i % base); i = Math.floor(i / base); } return r; }
const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89];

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

// ---------------------------------------------------------------- Teil 1
console.log('# Teil 1: Sagen die Regeln Erregung und Dominanz voraus, wie Menschen sie bewerten?');
type Row = { id: string; v: number; a: number; d: number; c: (typeof WORDS)[number]['coords'] };
const rows: Row[] = [];
for (const w of WORDS) {
  if (w.lang) continue;
  const name = en.words.items[w.id].name;
  if (name.startsWith('overwhelmed')) continue;
  const n = norms.get(name.replace(/\s*\(.*\)\s*/, '').toLowerCase());
  if (n) rows.push({ id: w.id, v: n[0], a: n[1], d: n[2], c: w.coords });
}
console.log(`zugeordnet: ${rows.length}`);

function part1(label: string, opts: StabilityOptions) {
  const pred = rows.map((r) => {
    // Situation: Valenz aus der Normliste (Menschen), Ungewissheit, Zeit, Weite, Auslöser gesetzt
    const situation = { ...r.c, V: r.v * 100 };
    const best = responses(situation, opts)[0];
    return fromU(best.u);
  });
  const pE = pred.map((p) => p.E), pM = pred.map((p) => p.M);
  const ar = rows.map((r) => r.a), dom = rows.map((r) => r.d), val = rows.map((r) => r.v), absVal = val.map(Math.abs);
  const e1 = permP((x) => pearson(x, ar), pE);
  const e2 = permP((x) => partial(x, ar, absVal), pE);
  const m1 = permP((x) => pearson(x, dom), pM);
  const m2 = permP((x) => partial(x, dom, val), pM);
  console.log(`${label}: Energie ~ Erregung r ${e1.real.toFixed(2)} (p ${e1.p.toFixed(4)}), über |Valenz| hinaus ${e2.real.toFixed(2)} (p ${e2.p.toFixed(4)})`);
  console.log(`${label}: Macht ~ Dominanz r ${m1.real.toFixed(2)} (p ${m1.p.toFixed(4)}), über Valenz hinaus ${m2.real.toFixed(2)} (p ${m2.p.toFixed(4)})`);
  return { e1, e2, m1, m2 };
}
part1('Mittelwert (F5), g 1', { gain: 1 });
part1('Summe, g 1', { gain: 1, aggregate: 'sum' });
{
  const ar = rows.map((r) => r.a), dom = rows.map((r) => r.d), val = rows.map((r) => r.v);
  console.log(`Vergleich: Normen untereinander r(Erregung, |Valenz|) ${pearson(ar, val.map(Math.abs)).toFixed(2)}, r(Dominanz, Valenz) ${pearson(dom, val).toFixed(2)}`);
}

// ---------------------------------------------------------------- Teil 2
console.log('\n# Teil 2: Summen-Fassung, alles frei, g 1');
const named = [...EMOTIONS.map((e) => ({ id: e.id, c: e.coords })), ...WORDS.map((w) => ({ id: w.id, c: w.coords }))];
const DEPRESSIVE = ['depressiv', 'apathie', 'apathisch', 'hilflosigkeit', 'trauer', 'traurigkeit', 'hoffnungslos', 'elend', 'leer', 'verzweiflung'];
function describe(opts: StabilityOptions) {
  const { attractors } = attractorsFree(opts);
  const total = attractors.reduce((s, a) => s + a.count, 0);
  return attractors.map((a) => {
    const c = fromU(a.u);
    const near = named.map((n) => ({ id: n.id, d: axisDistance(c, n.c).dist })).sort((x, y) => x.d - y.d);
    return { share: a.count / total, c, near: near.slice(0, 3) };
  });
}
const negOf = (atts: ReturnType<typeof describe>) => atts.find((a) => a.c.V < 0);
for (const K of [100, 50, 20, 0]) {
  const atts = describe({ gain: 1, aggregate: 'sum', K });
  console.log(`K ${K}: ${atts.length} Attraktoren`);
  for (const a of atts) console.log(`  ${(100 * a.share).toFixed(1)} %: ${AXIS_KEYS.map((k) => `${k}${a.c[k].toFixed(0)}`).join(' ')} | nächste: ${a.near.map((n) => `${n.id} ${n.d.toFixed(2)}`).join(', ')}`);
  if (K === 100) {
    const neg = negOf(atts);
    const ok = neg ? DEPRESSIVE.includes(neg.near[0].id) && neg.near[0].d < 0.4 : false;
    console.log(`  Vorhersage 2a (nächstes Gefühl des negativen Attraktors depressiv, Abstand < 0,4): ${ok ? 'erfüllt' : 'verfehlt'}`);
  }
}
let two = 0;
for (let i = 1; i <= 30; i++) {
  const weights = Object.fromEntries(RULES.map((r, j) => [r.id, 0.5 + halton(i, PRIMES[j])]));
  const atts = describe({ gain: 1, aggregate: 'sum', weights });
  if (atts.length === 2 && atts.some((a) => a.c.V < 0) && atts.some((a) => a.c.V > 0)) two++;
}
console.log(`Vorhersage 2c: zwei Attraktoren (einer angenehm, einer unangenehm) in ${two} von 30 Regelgewichtungen`);
