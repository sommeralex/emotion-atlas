// Vorab festgelegter Test: „Name aus der Richtung, Stärke aus dem Abstand“ gegen reinen Abstand.
// Festgeschrieben vor dem Auswerten in Fassung 2; danach nicht an Ergebnisse angepasst.
// Aufruf: npx tsx scripts/naming-eval.ts
import { EMOTIONS } from '../src/model/emotions';
import { WORDS, type Word } from '../src/model/words';
import { AXIS_KEYS, CLEAR_DIFFERENCE, NEUTRAL, RANGE, axisDistance, type AxisCoords } from '../src/model/model';

const spanVec = (c: AxisCoords) => AXIS_KEYS.map((k) => (c[k] - NEUTRAL[k]) / (RANGE[k].max - RANGE[k].min));
const mag = (v: number[]) => Math.hypot(...v);
const cosSim = (a: AxisCoords, b: AxisCoords) => {
  const va = spanVec(a);
  const vb = spanVec(b);
  const ma = mag(va);
  const mb = mag(vb);
  if (ma < 1e-6 || mb < 1e-6) return 0;
  return va.reduce((s, x, i) => s + x * vb[i], 0) / (ma * mb);
};

// Vorab gesetzte Schwellen für ehrliche Benennung (N3)
const NEAR_NEUTRAL = 0.14;
const GAP_COS = 0.65;
const GAP_DIST = 0.48;
const MIX_COS_DIFF = 0.04;
const MIX_DIST_DIFF = CLEAR_DIFFERENCE / 2;

// N1: Familienzuordnung auf dem Rad (ohne Kerne und ohne Doppelfamilien), Richtung vs. Abstand
const FAMS = ['freude', 'traurigkeit', 'angst', 'wut', 'ueberraschung', 'ekel'] as const;
const cores = FAMS.map((f) => WORDS.find((w) => w.wheel?.some((x) => x.family === f && x.ring === 0))!);
const members = WORDS.filter(
  (w) => w.wheel && !w.wheel.some((x) => x.ring === 0) && w.wheel.every((x) => x.family === w.wheel![0].family)
);

console.log('# N1: Radfamilien nach Richtung vom Neutralpunkt vs. euklidischem Abstand (Fassung 2)');
{
  let okDir = 0;
  let okDist = 0;
  let onlyDir = 0;
  let onlyDist = 0;
  for (const w of members) {
    const f = FAMS.indexOf(w.wheel![0].family);
    const dists = cores.map((c) => axisDistance(w.coords, c.coords).dist);
    const sims = cores.map((c) => cosSim(w.coords, c.coords));
    const hitDist = dists.indexOf(Math.min(...dists)) === f;
    const hitDir = sims.indexOf(Math.max(...sims)) === f;
    okDist += +hitDist;
    okDir += +hitDir;
    onlyDir += +(hitDir && !hitDist);
    onlyDist += +(hitDist && !hitDir);
  }
  const n = members.length;
  const discordant = onlyDir + onlyDist;
  // Exakter Vorzeichentest (zweiseitig) auf diskordanten Paaren
  let pMcNemar = 1;
  if (discordant > 0) {
    const hi = Math.max(onlyDir, onlyDist);
    let tail = 0;
    const comb = (n0: number, k0: number) => {
      let r = 1;
      for (let i = 1; i <= k0; i++) r = (r * (n0 - k0 + i)) / i;
      return r;
    };
    for (let k = hi; k <= discordant; k++) tail += comb(discordant, k) / 2 ** discordant;
    pMcNemar = Math.min(1, 2 * tail);
  }
  console.log(
    `n = ${n}; nach Abstand ${okDist} (${((100 * okDist) / n).toFixed(1)} %), nach Richtung ${okDir} (${((100 * okDir) / n).toFixed(1)} %) · Zufall 16,7 %`
  );
  console.log(`nur Richtung richtig: ${onlyDir}, nur Abstand richtig: ${onlyDist} (McNemar p = ${pMcNemar.toFixed(4)})`);
}

// N2: Milde Zustände auf Strahlen von NEUTRAL weg (Ebene 1, s = 0.25, 0.4, 0.6)
console.log('\n# N2b: Wiedererkennen milder Zustände der 15 Grundgefühle auf Strahlen ab NEUTRAL');
{
  const base = EMOTIONS.filter((e) => e.layer === 1);
  for (const scale of [0.25, 0.4, 0.6]) {
    let hitDir = 0;
    let hitDist = 0;
    for (const em of base) {
      const mild = Object.fromEntries(AXIS_KEYS.map((k) => [k, NEUTRAL[k] + (em.coords[k] - NEUTRAL[k]) * scale])) as AxisCoords;
      const byDist = [...EMOTIONS].sort((a, b) => axisDistance(mild, a.coords).dist - axisDistance(mild, b.coords).dist)[0];
      const byDir = [...EMOTIONS].sort((a, b) => cosSim(mild, b.coords) - cosSim(mild, a.coords))[0];
      if (byDist.id === em.id) hitDist++;
      if (byDir.id === em.id) hitDir++;
    }
    console.log(`Stärke s = ${scale.toFixed(2)}: Abstand trifft ${hitDist}/${base.length}, Richtung trifft ${hitDir}/${base.length}`);
  }
}

// N2a & N3: Konkrete Prüfzustände (Schadenfreude-Probe, Mitte Wut/Hass, Neutralnah, leere Ecke)
console.log('\n# N2a & N3: Prüfzustände für die ehrliche Benennung');
const PROBES: Array<{ label: string; coords: AxisCoords }> = [
  { label: 'Schadenfreude (exakt)', coords: (WORDS.find((w) => w.id === 'schadenfreude') as Word).coords },
  { label: 'Schadenfroh-Variante (abgemildert)', coords: { V: 45, E: 45, M: 65, H: 15, A: 5, T: -15, B: 20, C: 75 } },
  { label: 'Mitte zwischen Wut und Hass', coords: { V: -82.5, E: 87.5, M: 70, H: 15, A: 87.5, T: 10, B: 17.5, C: 95 } },
  { label: 'Leichte Trauer (s=0.35 ab Neutral)', coords: Object.fromEntries(AXIS_KEYS.map((k) => [k, NEUTRAL[k] + ((EMOTIONS.find((e) => e.id === 'trauer')!.coords[k] - NEUTRAL[k]) * 0.35)])) as AxisCoords },
  { label: 'Nahe Neutral', coords: { V: 5, E: 42, M: 52, H: 38, A: 4, T: 2, B: 42, C: 0 } },
  { label: 'Unbenannte Ecke (sehr angenehm, eng, Zukunft, ohnmächtig)', coords: { V: 95, E: 90, M: 5, H: 5, A: -80, T: 90, B: 5, C: -90 } }
];

for (const probe of PROBES) {
  const m = mag(spanVec(probe.coords));
  const byDist = EMOTIONS.map((e) => ({ id: e.id, ...axisDistance(probe.coords, e.coords) })).sort((a, b) => a.dist - b.dist);
  const byDir = EMOTIONS.map((e) => ({ id: e.id, cos: cosSim(probe.coords, e.coords), dist: axisDistance(probe.coords, e.coords).dist })).sort(
    (a, b) => b.cos - a.cos
  );
  const flag =
    m < NEAR_NEUTRAL
      ? 'NEUTRALNAH'
      : byDir[0].cos < GAP_COS && byDist[0].dist > GAP_DIST
        ? 'LUECKE'
        : byDir[0].cos - byDir[1].cos < MIX_COS_DIFF || byDist[1].dist - byDist[0].dist < MIX_DIST_DIFF
          ? 'ZWISCHEN'
          : 'KLAR';
  console.log(
    `${probe.label}: mag=${m.toFixed(2)} [${flag}] | Abstand: ${byDist[0].id} (d=${byDist[0].dist.toFixed(2)}, ${byDist[1].id} d=${byDist[1].dist.toFixed(2)}) | Richtung: ${byDir[0].id} (cos=${byDir[0].cos.toFixed(2)}, ${byDir[1].id} cos=${byDir[1].cos.toFixed(2)})`
  );
}
