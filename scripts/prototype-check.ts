// Mustersuche M1, erkundend (PLAN.md):
// 1. Ist das Kernwort einer Familie des Gefühlsrads ein Ideal, also extremer als seine Familie?
// 2. Ordnet die Richtung vom Neutralpunkt (wie ein Farbton) die Wörter besser ihrer Familie zu als der Abstand zum Kernwort?
// 3. Spiegel von Auslöser und Macht zusammen (nachträglich, nachdem der reine Auslöser-Spiegel V1 verfehlt hat).
// Braucht das NRC VAD Lexicon v2.1 (nicht im Repository, siehe norm-check.ts).
// Aufruf: npx tsx scripts/prototype-check.ts <Pfad zu NRC-VAD-Lexicon-v2.1.txt>
import { readFileSync } from 'node:fs';
import { WORDS, type Word } from '../src/model/words';
import { EMOTIONS } from '../src/model/emotions';
import { en } from '../src/i18n/en';
import { AXIS_KEYS, NEUTRAL, RANGE, axisDistance } from '../src/model/model';

const path = process.argv[2];
if (!path) throw new Error('Pfad zum NRC VAD Lexicon v2.1 fehlt');
const norms = new Map<string, number[]>();
for (const line of readFileSync(path, 'utf8').split('\n').slice(1)) {
  const [t, v, a, d] = line.split('\t');
  if (t && d !== undefined) norms.set(t.toLowerCase(), [Number(v), Number(a), Number(d)]);
}
const normOf = (w: Word) => norms.get(en.words.items[w.id].name.replace(/\s*\(.*\)/, '').toLowerCase());

const FAMS = ['freude', 'traurigkeit', 'angst', 'wut', 'ueberraschung', 'ekel'] as const;
const core = (f: string) => WORDS.find((w) => w.wheel?.some((x) => x.family === f && x.ring === 0))!;
const mag = (x: number[]) => Math.hypot(...x);

console.log('## 1. Kern als Ideal (NRC, Betrag vom Neutralpunkt)');
let further = 0;
for (const f of FAMS) {
  const c = normOf(core(f))!;
  const ms = WORDS.filter((w) => w !== core(f) && w.wheel?.some((x) => x.family === f)).map(normOf).filter((x): x is number[] => !!x);
  const mean = ms.reduce((s, x) => s + mag(x), 0) / ms.length;
  if (mag(c) > mean) further++;
  console.log(`${f}: Kern ${mag(c).toFixed(2)}, Familie im Mittel ${mean.toFixed(2)}, extremer als der Kern ${ms.filter((x) => mag(x) > mag(c)).length} von ${ms.length}`);
}
console.log(`Kern extremer als das Familienmittel: ${further} von 6`);

console.log('\n## 2. Familie nach Abstand zum Kern oder nach Richtung vom Neutralpunkt');
const cores = FAMS.map(core);
const members = WORDS.filter((w) => w.wheel && !w.wheel.some((x) => x.ring === 0) && w.wheel.every((x) => x.family === w.wheel![0].family));
const cos = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0) / (mag(a) * mag(b));
const eu = (a: number[], b: number[]) => mag(a.map((x, i) => x - b[i]));
function compare(label: string, vec: (w: Word) => number[] | undefined) {
  const cv = cores.map(vec) as number[][];
  let byDist = 0, byDir = 0, n = 0, onlyDist = 0, onlyDir = 0;
  for (const w of members) {
    const v = vec(w);
    if (!v) continue;
    n++;
    const f = FAMS.indexOf(w.wheel![0].family);
    const d = cv.map((c) => eu(v, c));
    const a = cv.map((c) => cos(v, c));
    const okDist = d.indexOf(Math.min(...d)) === f;
    const okDir = a.indexOf(Math.max(...a)) === f;
    byDist += +okDist; byDir += +okDir; onlyDist += +(okDist && !okDir); onlyDir += +(okDir && !okDist);
  }
  console.log(`${label}: n ${n}; nach Abstand ${byDist} (${Math.round((100 * byDist) / n)} %), nach Richtung ${byDir} (${Math.round((100 * byDir) / n)} %); nur Abstand richtig ${onlyDist}, nur Richtung richtig ${onlyDir}; Zufall 17 %`);
}
compare('Eigene Lagen, 8 Achsen', (w) => AXIS_KEYS.map((k) => (w.coords[k] - NEUTRAL[k]) / (RANGE[k].max - RANGE[k].min)));
compare('Eigene Lagen, nur V E M', (w) => (['V', 'E', 'M'] as const).map((k) => (w.coords[k] - NEUTRAL[k]) / (RANGE[k].max - RANGE[k].min)));
compare('NRC VAD (Menschen)', normOf);

console.log('\n## 3. Spiegel von Auslöser und Macht (nachträglich, nur als neue Hypothese)');
const pts = [...EMOTIONS.map((e) => ({ id: e.id, c: e.coords })), ...WORDS.map((w) => ({ id: w.id, c: w.coords }))];
for (const id of ['stolz', 'schuld', 'scham', 'fiero']) {
  const p = pts.find((x) => x.id === id)!;
  const m = { ...p.c, C: -p.c.C, M: 100 - p.c.M };
  const near = pts
    .filter((q) => q.id !== id && AXIS_KEYS.some((k) => q.c[k] !== p.c[k]))
    .map((q) => ({ id: q.id, d: axisDistance(m, q.c).dist }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 3);
  console.log(`${id} → ${near.map((x) => `${x.id} ${x.d.toFixed(2)}`).join(', ')}`);
}
