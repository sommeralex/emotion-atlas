// Prüfung F4b (PLAN.md): gesetzte Valenz, Energie und Macht gegen das NRC VAD Lexicon v2.1.
// Die Normdaten dürfen nicht weitergegeben werden und liegen deshalb nicht im Repository.
// Herunterladen: https://saifmohammad.com/WebPages/nrc-vad.html
// Aufruf: npx tsx scripts/norm-check.ts <Pfad zu NRC-VAD-Lexicon-v2.1.txt>
import { readFileSync } from 'node:fs';
import { WORDS } from '../src/model/words';
import { EMOTIONS } from '../src/model/emotions';
import { en } from '../src/i18n/en';
import { enEmotions } from '../src/i18n/en-emotions';

const path = process.argv[2];
if (!path) throw new Error('Pfad zum NRC VAD Lexicon v2.1 fehlt');

const norms = new Map<string, [number, number, number]>();
for (const line of readFileSync(path, 'utf8').split('\n').slice(1)) {
  const [term, v, a, d] = line.split('\t');
  if (term && d !== undefined) norms.set(term.toLowerCase(), [Number(v), Number(a), Number(d)]);
}

type Row = { label: string; kind: string; ours: [number, number, number]; norm: [number, number, number] };

function pearson(x: number[], y: number[]): number {
  const n = x.length;
  const mx = x.reduce((s, v) => s + v, 0) / n;
  const my = y.reduce((s, v) => s + v, 0) / n;
  let sxy = 0, sx = 0, sy = 0;
  for (let i = 0; i < n; i++) {
    sxy += (x[i] - mx) * (y[i] - my);
    sx += (x[i] - mx) ** 2;
    sy += (y[i] - my) ** 2;
  }
  return sxy / Math.sqrt(sx * sy);
}

function ranks(x: number[]): number[] {
  const order = x.map((v, i) => [v, i] as const).sort((a, b) => a[0] - b[0]);
  const r = new Array<number>(x.length);
  for (let i = 0; i < order.length; ) {
    let j = i;
    while (j + 1 < order.length && order[j + 1][0] === order[i][0]) j++;
    for (let k = i; k <= j; k++) r[order[k][1]] = (i + j) / 2 + 1;
    i = j + 1;
  }
  return r;
}

const spearman = (x: number[], y: number[]) => pearson(ranks(x), ranks(y));
const AXES = ['Valenz', 'Energie', 'Macht'];
const THRESHOLD = [0.8, 0.6, 0.6];

function report(title: string, rows: Row[]) {
  console.log(`\n## ${title} (n = ${rows.length})`);
  for (let a = 0; a < 3; a++) {
    const x = rows.map((r) => r.ours[a]);
    const y = rows.map((r) => r.norm[a]);
    const p = pearson(x, y);
    console.log(`${AXES[a]}: Pearson ${p.toFixed(2)}, Spearman ${spearman(x, y).toFixed(2)}, Schwelle ${THRESHOLD[a]} → ${p >= THRESHOLD[a] ? 'erreicht' : 'NICHT erreicht'}`);
  }
}

// Gesetzte Werte auf −1 … 1 bringen, damit Abweichungen vergleichbar sind (für die Korrelation unerheblich)
const scale = (c: { V: number; E: number; M: number }): [number, number, number] => [c.V / 100, c.E / 50 - 1, c.M / 50 - 1];

const words: Row[] = [];
const missing: string[] = [];
for (const w of WORDS) {
  if (w.lang) continue; // Wörter aus einzelnen Sprachen: vorab ausgeschlossen
  const name = en.words.items[w.id].name;
  if (name.startsWith('overwhelmed')) continue; // zwei Bedeutungen, ein Normwert
  const key = name.replace(/\s*\(.*\)\s*/, '').toLowerCase();
  const norm = norms.get(key);
  if (!norm) { missing.push(key); continue; }
  words.push({ label: key, kind: w.kind, ours: scale(w.coords), norm });
}

const catalog: Row[] = [];
const catalogMissing: string[] = [];
for (const em of EMOTIONS) {
  const name = (enEmotions as Record<string, { name: string }>)[em.id].name.toLowerCase();
  const norm = norms.get(name);
  if (!norm) { catalogMissing.push(name); continue; }
  catalog.push({ label: name, kind: 'katalog', ours: scale(em.coords), norm });
}

console.log(`Wörter ohne Eintrag: ${missing.join(', ') || 'keine'}`);
report('Wörter, alle zugeordneten', words);
report('Wörter, nur Art „Gefühl“', words.filter((r) => r.kind === 'gefuehl'));
console.log(`\nKatalog ohne Eintrag (${catalogMissing.length}): ${catalogMissing.join(', ')}`);
if (catalog.length >= 5) report('Katalog-Gefühle', catalog);

console.log('\n## Größte Abweichungen (gesetzt minus Norm, Skala −1 … 1)');
for (let a = 0; a < 3; a++) {
  const top = [...words].sort((p, q) => Math.abs(q.ours[a] - q.norm[a]) - Math.abs(p.ours[a] - p.norm[a])).slice(0, 6);
  console.log(`${AXES[a]}: ${top.map((r) => `${r.label} ${r.ours[a].toFixed(2)}/${r.norm[a].toFixed(2)}`).join('; ')}`);
}

console.log('\n## Katalog: Abweichungen bei der Macht (gesetzt/Norm)');
console.log([...catalog].sort((p, q) => Math.abs(q.ours[2] - q.norm[2]) - Math.abs(p.ours[2] - p.norm[2])).map((r) => `${r.label} ${r.ours[2].toFixed(2)}/${r.norm[2].toFixed(2)}`).join('; '));
