// Prüfung F4c an crowd-enVent (Troiano, Oberländer & Klinger 2023, Computational Linguistics 49(1), 1–72;
// Daten CC BY 4.0, https://www.romanklinger.de/data-sets/crowd-enVent2023.zip).
// Aufruf: npx tsx scripts/f4c.ts <Pfad zu corpus/crowd-enVent_generation.tsv>
//
// VORREGISTRIERUNG (02.12.2026, vom Auftraggeber gewählt: Option A). Festgeschrieben, bevor eine Datenzeile
// gelesen wurde. Bekannt waren: Studienaufbau (Preprint arXiv 2206.05238v6 bis Abschnitt 4, ohne Ergebnisse),
// README und Kopfzeile der Datei. Danach wird nichts angepasst.
//
// Grenze vorab: Das Gefühl war den Schreibenden VORGEGEBEN („I felt anger when …“). Geprüft wird, ob unsere
// Lagen zum Bild passen, das Menschen von einem Gefühlswort haben, nicht das Erkennen eines Erlebens und
// keine Ursachen.
//
// Zuordnung der Einschätzungen (1–5, u = (x − 1) / 4) auf die Achsen:
//   V = 100 · (u(pleasantness) − u(unpleasantness))
//   H = 100 · (1 − Mittel[u(predict_event), u(predict_conseq), u(familiarity), 1 − u(suddenness)])
//       (Ersatz: die Frage nach Gewissheit fehlt im Korpus)
//   C = 100 · (u(other_responsblt) − u(self_responsblt))      (Zufall ergibt von selbst 0)
//   M = 100 · Mittel[u(self_control), u(accept_conseq)]       (Bewältigung: Einfluss und Zurechtkommen)
//   E = 100 · Mittel[u(attention), 1 − u(not_consider)]       (nur Nebenfassung, Ersatz nach den Autoren)
//   T, B, A kommen nicht vor und werden aus allen Rechnungen weggelassen.
//
// Daten: alle Zeilen mit Gefühl ungleich „no-emotion“. Zeilen mit fehlenden Werten werden gezählt und
// ausgelassen. Nebenfassung von a und c: nur Ereignisse, die laut did_you_lie? wirklich erlebt wurden.
//
// a) H, C, M des Katalogs gegen die Mittelwerte je Gefühlsklasse, Spearman, n = 12.
//    Gestützt je Achse, wenn ρ > 0 mit einseitigem Permutations-p < 0,05 (entspricht etwa ρ ≥ 0,50).
//    Schwache Prüfung: Katalogwerte und Fragen stammen aus derselben Forschung. V nur zum Vergleich.
//    Vorbehalt zu H: Scheitern ist mehrdeutig, weil die Fragen nur ein Ersatz sind.
// b) Maßstab: Schuld und Scham gegen die übrigen zehn Klassen. Logistische Regression, 10 Teile,
//    alle Texte einer Person im selben Teil. Basis: V, H, C, M. Erweitert: + standards, social_norms.
//    Gestützt (die Normfragen tragen etwas, das unsere vier Achsen nicht erfassen), wenn ΔAUC ≥ 0,02 und
//    das 95-%-Intervall (Ziehen von Personen) über 0 liegt. Nebenfassung: Basis = alle 19 übrigen
//    Einschätzungen. Stolz wird nur beschrieben: Beide Fragen messen nur den Verstoß.
//    Folge bei „gestützt“: Vorschlag zur Entscheidung, keine automatische neue Achse.
// c) Benennung auf V, H, C, M: je Ereignis das nächste der 12 Kataloggefühle nach Richtung (Kosinus vom
//    Neutralpunkt, bei Gleichstand der Abstand, wie naming.ts) und nach Abstand. Maß: mittlere Trefferquote
//    je Klasse (Zufall 1/12). Gleichstände teilen den Treffer.
//    C1: Richtung über Zufall (Vertauschen der Klassen, p < 0,05). C1b: dasselbe für den Abstand.
//    C2: Richtung gegen Abstand, 95-%-Intervall der Differenz (Personen). Über 0: gestützt. Unter 0:
//    naming.ts ist an diesen Daten widerlegt. Enthält 0: nicht entschieden.
//    Nur beschreibend: Zentren, aus den Daten gelernt (10 Teile), als Vergleich für unsere Koordinaten.
// d) Stärke: Abstand vom Neutralpunkt (V, H, C, M) gegen die angegebene Intensität. Hauptmaß: Spearman
//    innerhalb jeder Klasse, dann gemittelt (sonst misst man Unterschiede zwischen den Wörtern).
//    D1 gestützt, wenn ρ ≥ 0,10 und das Intervall über 0 liegt. D2: Abstand gegen goal_relevance,
//    Intervall der Differenz; ist der Abstand schlechter, spricht das für Bedeutsamkeit als eigene Größe.
//
// Erwartung der KI, vorab und ehrlich: a) C trägt klar (ρ um 0,8), M knapp (um 0,5), H eher nicht.
// b) Offen, eher knapp (ΔAUC 0,01 bis 0,04). c) Richtung über Zufall, aber niedrig (um 0,20); gegen den
// Abstand leicht besser oder unentschieden; gelernte Zentren deutlich besser (um 0,30). d) Abstand schwach
// (um 0,15), goal_relevance besser.
import { readFileSync } from 'node:fs';
import { EMOTIONS } from '../src/model/emotions';
import { NEUTRAL, RANGE, type AxisKey } from '../src/model/model';

const path = process.argv[2];
if (!path) throw new Error('Pfad zu crowd-enVent_generation.tsv fehlt');

const CLASSES: Record<string, string> = {
  anger: 'wut', boredom: 'langeweile', disgust: 'ekel', fear: 'furcht', guilt: 'schuld', joy: 'freude',
  pride: 'stolz', relief: 'erleichterung', sadness: 'trauer', shame: 'scham', surprise: 'ueberraschung',
  trust: 'vertrauen'
};
const NAMES = Object.keys(CLASSES);
const APPRAISALS = [
  'suddenness', 'familiarity', 'predict_event', 'pleasantness', 'unpleasantness', 'goal_relevance',
  'chance_responsblt', 'self_responsblt', 'other_responsblt', 'predict_conseq', 'goal_support', 'urgency',
  'self_control', 'other_control', 'chance_control', 'accept_conseq', 'standards', 'social_norms',
  'attention', 'not_consider', 'effort'
];

type Row = {
  cls: number; writer: string; real: boolean; intensity: number;
  raw: Record<string, number>; V: number; H: number; C: number; M: number; E: number;
};

// --- Einlesen ---------------------------------------------------------------
const lines = readFileSync(path, 'utf8').split('\n').map((l) => l.replace(/\r$/, '')).filter((l) => l.length > 0);
const header = lines[0].split('\t');
const col = (name: string) => {
  const i = header.indexOf(name);
  if (i < 0) throw new Error(`Spalte fehlt: ${name}`);
  return i;
};
const rows: Row[] = [];
let malformed = 0;
let missing = 0;
let noEmotion = 0;
for (const line of lines.slice(1)) {
  const f = line.split('\t');
  if (f.length !== header.length) { malformed++; continue; }
  const emotion = f[col('emotion')];
  if (emotion === 'no-emotion') { noEmotion++; continue; }
  const cls = NAMES.indexOf(emotion);
  const raw: Record<string, number> = {};
  for (const a of APPRAISALS) raw[a] = Number(f[col(a)]);
  const intensity = Number(f[col('intensity')]);
  if (cls < 0 || ![intensity, ...Object.values(raw)].every((x) => x >= 1 && x <= 5)) { missing++; continue; }
  const u = (a: string) => (raw[a] - 1) / 4;
  rows.push({
    cls,
    writer: f[col('prolific_id')],
    real: f[col('did_you_lie?')].startsWith('The event really happened'),
    intensity,
    raw,
    V: 100 * (u('pleasantness') - u('unpleasantness')),
    H: 100 * (1 - (u('predict_event') + u('predict_conseq') + u('familiarity') + (1 - u('suddenness'))) / 4),
    C: 100 * (u('other_responsblt') - u('self_responsblt')),
    M: 100 * (u('self_control') + u('accept_conseq')) / 2,
    E: 100 * (u('attention') + (1 - u('not_consider'))) / 2
  });
}

// --- Werkzeuge --------------------------------------------------------------
let seed = 20261202;
function random(): number {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
function shuffle<T>(x: T[]): T[] {
  const y = x.slice();
  for (let i = y.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [y[i], y[j]] = [y[j], y[i]];
  }
  return y;
}
const mean = (x: number[]) => x.reduce((s, v) => s + v, 0) / x.length;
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
function pearson(x: number[], y: number[]): number {
  const mx = mean(x), my = mean(y);
  let sxy = 0, sx = 0, sy = 0;
  for (let i = 0; i < x.length; i++) {
    sxy += (x[i] - mx) * (y[i] - my);
    sx += (x[i] - mx) ** 2;
    sy += (y[i] - my) ** 2;
  }
  return sx && sy ? sxy / Math.sqrt(sx * sy) : 0;
}
const spearman = (x: number[], y: number[]) => pearson(ranks(x), ranks(y));
const f3 = (x: number) => x.toFixed(3);

/** Ziehen von Personen mit Zurücklegen; liefert das 95-%-Intervall der Statistik */
function bootstrap(idx: number[], writers: string[], stat: (sample: number[]) => number, n = 2000): [number, number] {
  const groups = new Map<string, number[]>();
  for (const i of idx) {
    const g = groups.get(writers[i]);
    if (g) g.push(i); else groups.set(writers[i], [i]);
  }
  const list = [...groups.values()];
  const values: number[] = [];
  for (let b = 0; b < n; b++) {
    const sample: number[] = [];
    for (let k = 0; k < list.length; k++) for (const i of list[Math.floor(random() * list.length)]) sample.push(i);
    values.push(stat(sample));
  }
  values.sort((a, b) => a - b);
  return [values[Math.floor(0.025 * n)], values[Math.ceil(0.975 * n) - 1]];
}

const writers = rows.map((r) => r.writer);
const all = rows.map((_, i) => i);
const writerFold = new Map(shuffle([...new Set(writers)]).map((w, i) => [w, i % 10] as const));
const catalogue = NAMES.map((n) => {
  const e = EMOTIONS.find((x) => x.id === CLASSES[n]);
  if (!e) throw new Error(`Katalog: ${CLASSES[n]} fehlt`);
  return e.coords;
});

console.log(`Zeilen: ${rows.length} mit Gefühl, ${noEmotion} ohne Gefühl, ${missing} fehlende Werte, ${malformed} fehlerhaft`);
console.log(`Personen: ${new Set(writers).size}; wirklich erlebt: ${rows.filter((r) => r.real).length}`);

// --- a) Katalog gegen Klassenmittel -----------------------------------------
function testA(label: string, subset: Row[]) {
  console.log(`\n# a) Katalog gegen Mittel je Klasse (${label})`);
  for (const axis of ['H', 'C', 'M', 'V'] as const) {
    const human = NAMES.map((_, c) => mean(subset.filter((r) => r.cls === c).map((r) => r[axis])));
    const ours = catalogue.map((c) => c[axis]);
    const rho = spearman(ours, human);
    let ge = 0;
    for (let p = 0; p < 100000; p++) if (spearman(shuffle(ours), human) >= rho - 1e-12) ge++;
    console.log(`${axis}: rho ${f3(rho)}, p ${((ge + 1) / 100001).toFixed(4)}${axis === 'V' ? ' (nur Vergleich)' : ''}`);
    console.log('   ' + NAMES.map((n, c) => `${n} ${ours[c]}/${human[c].toFixed(0)}`).join(', '));
  }
}
testA('Hauptfassung', rows);
testA('nur wirklich erlebt', rows.filter((r) => r.real));

// --- b) Maßstab -------------------------------------------------------------
function solve(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const k = M[r][c] / M[c][c];
      for (let j = c; j <= n; j++) M[r][j] -= k * M[c][j];
    }
  }
  return M.map((r, i) => r[n] / r[i]);
}
function logistic(X: number[][], y: number[]): number[] {
  const d = X[0].length;
  const w = new Array<number>(d).fill(0);
  for (let it = 0; it < 25; it++) {
    const g = new Array<number>(d).fill(0);
    const Hs = Array.from({ length: d }, () => new Array<number>(d).fill(0));
    for (let i = 0; i < X.length; i++) {
      const p = 1 / (1 + Math.exp(-X[i].reduce((s, v, j) => s + v * w[j], 0)));
      for (let j = 0; j < d; j++) {
        g[j] += (y[i] - p) * X[i][j];
        for (let k = 0; k < d; k++) Hs[j][k] += p * (1 - p) * X[i][j] * X[i][k];
      }
    }
    for (let j = 1; j < d; j++) { g[j] -= 1e-3 * w[j]; Hs[j][j] += 1e-3; }
    Hs[0][0] += 1e-9;
    const step = solve(Hs, g);
    for (let j = 0; j < d; j++) w[j] += step[j];
  }
  return w;
}
function crossPredict(features: (r: Row) => number[], y: number[]): number[] {
  const X = rows.map((r) => [1, ...features(r)]);
  const out = new Array<number>(rows.length);
  for (let k = 0; k < 10; k++) {
    const train = all.filter((i) => writerFold.get(writers[i]) !== k);
    const w = logistic(train.map((i) => X[i]), train.map((i) => y[i]));
    for (const i of all) if (writerFold.get(writers[i]) === k) out[i] = X[i].reduce((s, v, j) => s + v * w[j], 0);
  }
  return out;
}
function auc(idx: number[], score: number[], y: number[]): number {
  const r = ranks(idx.map((i) => score[i]));
  let sum = 0, pos = 0;
  idx.forEach((i, k) => { if (y[i]) { sum += r[k]; pos++; } });
  return (sum - (pos * (pos + 1)) / 2) / (pos * (idx.length - pos));
}
{
  const y = rows.map((r) => (NAMES[r.cls] === 'guilt' || NAMES[r.cls] === 'shame' ? 1 : 0));
  const axes = (r: Row) => [r.V / 100, r.H / 100, r.C / 100, r.M / 100];
  const rest = APPRAISALS.filter((a) => a !== 'standards' && a !== 'social_norms');
  const norms = (r: Row) => [(r.raw.standards - 1) / 4, (r.raw.social_norms - 1) / 4];
  const variants: [string, (r: Row) => number[]][] = [
    ['Basis V, H, C, M', axes],
    ['Nebenfassung: alle 19 übrigen', (r) => rest.map((a) => (r.raw[a] - 1) / 4)]
  ];
  console.log('\n# b) Maßstab: Schuld und Scham gegen die übrigen');
  for (const [label, base] of variants) {
    const s0 = crossPredict(base, y);
    const s1 = crossPredict((r) => [...base(r), ...norms(r)], y);
    const delta = (idx: number[]) => auc(idx, s1, y) - auc(idx, s0, y);
    const [lo, hi] = bootstrap(all, writers, delta);
    console.log(`${label}: AUC ${f3(auc(all, s0, y))} -> ${f3(auc(all, s1, y))}, Delta ${f3(delta(all))} [${f3(lo)}, ${f3(hi)}]`);
  }
  console.log('Beschreibend, Mittel standards / social_norms je Klasse:');
  console.log('   ' + NAMES.map((n, c) => {
    const x = rows.filter((r) => r.cls === c);
    return `${n} ${mean(x.map((r) => r.raw.standards)).toFixed(2)}/${mean(x.map((r) => r.raw.social_norms)).toFixed(2)}`;
  }).join(', '));
}

// --- c) Benennung -----------------------------------------------------------
type Vec = number[];
const delta = (c: Partial<Record<AxisKey, number>>, axes: AxisKey[]): Vec =>
  axes.map((k) => (c[k]! - NEUTRAL[k]) / (RANGE[k].max - RANGE[k].min));
const norm = (v: Vec) => Math.hypot(...v);
const dist = (a: Vec, b: Vec) => Math.hypot(...a.map((x, i) => x - b[i]));
const cosine = (a: Vec, b: Vec) => {
  const m = norm(a) * norm(b);
  return m < 1e-12 ? 0 : a.reduce((s, x, i) => s + x * b[i], 0) / m;
};
/** Anteil am Treffer: 1/Anzahl der gleich besten, wenn die wahre Klasse darunter ist */
function best(keys: number[][]): number[] {
  const cmp = (a: number[], b: number[]) => {
    for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 1e-9) return a[i] - b[i];
    return 0;
  };
  const top = keys.reduce((m, k) => (cmp(k, m) < 0 ? k : m));
  const winners = keys.map((k, i) => (cmp(k, top) === 0 ? i : -1)).filter((i) => i >= 0);
  return keys.map((_, i) => (winners.includes(i) ? 1 / winners.length : 0));
}
const macro = (idx: number[], share: number[][], cls: number[]) => {
  const sum = new Array<number>(12).fill(0);
  const n = new Array<number>(12).fill(0);
  for (const i of idx) { sum[cls[i]] += share[i][cls[i]]; n[cls[i]]++; }
  return mean(sum.map((s, c) => (n[c] ? s / n[c] : 0)));
};
function testC(label: string, subset: Row[], axes: AxisKey[]) {
  const points = catalogue.map((c) => delta(c, axes));
  const events = subset.map((r) => delta(r, axes));
  const dir = events.map((e) => best(points.map((p) => [-cosine(e, p), dist(e, p)])));
  const near = events.map((e) => best(points.map((p) => [dist(e, p)])));
  const cls = subset.map((r) => r.cls);
  const w = subset.map((r) => r.writer);
  const idx = subset.map((_, i) => i);
  console.log(`\n# c) Benennung (${label}), n = ${subset.length}, Zufall ${f3(1 / 12)}`);
  for (const [name, share] of [['Richtung', dir], ['Abstand', near]] as const) {
    const hit = macro(idx, share, cls);
    let ge = 0;
    for (let p = 0; p < 2000; p++) if (macro(idx, share, shuffle(cls)) >= hit) ge++;
    console.log(`${name}: ${f3(hit)}, p gegen Zufall ${((ge + 1) / 2001).toFixed(4)}`);
    console.log('   je Klasse: ' + NAMES.map((n, c) => `${n} ${mean(idx.filter((i) => cls[i] === c).map((i) => share[i][c])).toFixed(2)}`).join(', '));
  }
  const diff = (s: number[]) => macro(s, dir, cls) - macro(s, near, cls);
  const [lo, hi] = bootstrap(idx, w, diff);
  console.log(`Richtung - Abstand: ${f3(diff(idx))} [${f3(lo)}, ${f3(hi)}]`);

  const learned: number[][] = new Array(subset.length);
  for (let k = 0; k < 10; k++) {
    const train = idx.filter((i) => writerFold.get(w[i]) !== k);
    const centres = NAMES.map((_, c) => axes.map((__, d) => mean(train.filter((i) => cls[i] === c).map((i) => events[i][d]))));
    for (const i of idx) if (writerFold.get(w[i]) === k) learned[i] = best(centres.map((p) => [dist(events[i], p)]));
  }
  console.log(`Gelernte Zentren (nur beschreibend): ${f3(macro(idx, learned, cls))}`);
}
testC('Hauptfassung V, H, C, M', rows, ['V', 'H', 'C', 'M']);
testC('Nebenfassung mit E-Ersatz', rows, ['V', 'E', 'H', 'C', 'M']);
testC('nur wirklich erlebt', rows.filter((r) => r.real), ['V', 'H', 'C', 'M']);

// --- d) Stärke --------------------------------------------------------------
{
  const distance = rows.map((r) => norm(delta(r, ['V', 'H', 'C', 'M'])));
  const relevance = rows.map((r) => r.raw.goal_relevance);
  const intensity = rows.map((r) => r.intensity);
  const within = (idx: number[], x: number[]) =>
    mean(NAMES.map((_, c) => {
      const s = idx.filter((i) => rows[i].cls === c);
      return spearman(s.map((i) => x[i]), s.map((i) => intensity[i]));
    }));
  console.log('\n# d) Stärke gegen angegebene Intensität');
  for (const [name, x] of [['Abstand vom Neutralpunkt', distance], ['goal_relevance', relevance]] as const) {
    const [lo, hi] = bootstrap(all, writers, (s) => within(s, x));
    console.log(`${name}: innerhalb der Klassen ${f3(within(all, x))} [${f3(lo)}, ${f3(hi)}], über alle ${f3(spearman(x, intensity))}`);
  }
  const diff = (s: number[]) => within(s, distance) - within(s, relevance);
  const [lo, hi] = bootstrap(all, writers, diff);
  console.log(`Abstand - goal_relevance: ${f3(diff(all))} [${f3(lo)}, ${f3(hi)}]`);
}
