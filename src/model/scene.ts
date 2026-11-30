// Die Szene: Jede der acht Achsen hat genau ein Element im Bild. Dazu gelten vier Regeln.
//
//   Valenz       -> Licht       Helligkeit; der Kern steigt bei Angenehmem, sinkt bei Unangenehmem
//   Energie      -> Takt        Puls und Tempo aller Bewegungen, Menge der Teilchen
//   Macht        -> Gewicht     Größenverhältnis Kern zu den anderen; Einziehen oder Entzug an den Knoten
//   Ungewissheit -> Unschärfe   wellige Form, Nebel, suchende Bahnen
//   Richtung     -> Strömung    einwärts, kreisend, auswärts
//   Zeitrichtung -> Spur/Fächer Erinnerungsspur links, Vorausschau-Fächer rechts
//   Weite        -> Grenze      Radius der Hülle: wen sie umschließt
//   Auslöser     -> Ziel        Schleife zu sich, Streuung, Strahl auf ein Gegenüber
//
// Regeln: (1) Energie ist Takt und Menge für alle Elemente. (2) Die Weite gibt den Raum vor,
// in dem die Elemente liegen. (3) Der Energiehaushalt (model.ts) teilt die Energie auf und
// bestimmt, wie viel von einem Element zu sehen ist: Abwehr = Dicke der Grenze,
// Ungewissheit = Dichte des Nebels, Kampf = Funken, Asche und Zacken an der Grenze,
// Abfluss = Fäden zu Verschlossenen, Verfügbar = Kern und Strom. (4) Der Farbton ist die
// Lage auf dem Rad aus Valenz und Energie (color.ts), die einzige bewusst gemeinsame Größe.
// Kontext: Umfeld = offene/verschlossene Knoten, Reserve = Ring (und Dämpfung der Energie),
// Körper und Maßstab = Eigenschaften dessen, der fühlt. Gewöhnung wirkt, indem der Aufrufer
// die empfundene statt der eingestellten Lage übergibt (felt() in model.ts).
// Es gibt keinen Zufallsgenerator: alle Streuungen stammen aus festen Zahlenfolgen.

import { oklch, rgba, type RGB } from './color';
import { clamp, derive, lerp, smooth, type Coords, type Model } from './model';
import { HUMAN_RING_COUNT, SCALE_RINGS, ringBand, ringRadius, ringSize, scaleModel, SATELLITES } from './scale';

const TAU = Math.PI * 2;
const frac = (x: number) => x - Math.floor(x);
const wrapPi = (x: number) => x - TAU * Math.round(x / TAU);

// DAS UMFELD: 70 ANDERE IN DREI KREISEN (5 / 15 / 50)
// Die Kreisgrößen folgen den Schichten, in denen Menschen Beziehungen pflegen
// (engster Kreis, Vertraute, weiterer Kreis). Feste Positionen, kein Zufall.
// Im Maßstabsmodus (scale.ts) kommen drei größere Kreise hinzu (150 / 500 / 1500).
const GOLD = 0.6180339887;
interface SceneNode {
  ring: number;
  ang: number;
  /** Lage im Band eines großen Kreises (−0,5 .. 0,5) */
  band: number;
  thr: number;
  seed: number;
  parent: number;
}
const NODES: SceneNode[] = [];
SCALE_RINGS.forEach((n, k) => {
  for (let j = 0; j < n; j++) {
    const index = NODES.length;
    NODES.push({
      ring: k,
      ang: (j / n) * TAU + k * 0.21,
      band: k < HUMAN_RING_COUNT ? 0 : frac((index + 1) * 0.569840291) - 0.5,
      // Schwelle, ab welcher Umfeld-Offenheit dieser Knoten sich öffnet
      thr: index === 0 ? 50 : 5 + 90 * frac((index + 1) * GOLD),
      seed: frac((index + 1) * 0.7548776662),
      parent: -1
    });
  }
});
{
  // Jeder Knoten hängt am nächstgelegenen Knoten des Kreises davor (nach Winkel)
  let prevStart = 0;
  let start = 0;
  SCALE_RINGS.forEach((n, k) => {
    if (k > 0) {
      const prevN = SCALE_RINGS[k - 1];
      for (let j = 0; j < n; j++) {
        const node = NODES[start + j];
        let best = -1;
        let bestD = Infinity;
        for (let q = 0; q < prevN; q++) {
          const d = Math.abs(wrapPi(NODES[prevStart + q].ang - node.ang));
          if (d < bestD) {
            bestD = d;
            best = prevStart + q;
          }
        }
        node.parent = best;
      }
    }
    prevStart = start;
    start += n;
  });
}
const LATERAL: Array<[number, number]> = [];
{
  let start = 0;
  SCALE_RINGS.forEach((n, k) => {
    for (let j = 0; j < n; j++) {
      LATERAL.push([start + j, start + ((j + 1) % n)]);
      if (k === 0) LATERAL.push([start + j, start + ((j + 2) % n)]);
    }
    start += n;
  });
}
/** Zahl der Knoten, die die Szene kennt (für Tests) */
export const SCENE_NODE_COUNT = NODES.length;

const POOL = 260;
const SEEDS = Array.from({ length: POOL }, (_, i) => ({
  ang: (i + 1) * 2.39996323,
  s2: frac((i + 1) * 0.7548776662),
  s3: frac((i + 1) * 0.569840291),
  s4: frac((i + 1) * 0.3819660113)
}));
const CONTOUR_MODES = [2, 3, 5, 8, 13];
const CONTOUR_FREQ = [0.6, 0.97, 1.34, 1.63, 1.88];

// ZEICHNEN: EIN BILD AUS FÜNF ELEMENTEN
//   Kern   = Energie, die verfügbar bleibt
//   Hülle  = Abwehr (je enger die Weite, desto dicker der Panzer)
//   Strom  = wohin die Kraft fließt (Richtung, Auslöser)
//   Nebel und Asche = was in Ungewissheit und Kampf verbraucht wird
//   Fäden  = was zu anderen geht und (bei offenem Umfeld) verstärkt zurückkommt
export interface Phases {
  pulse: number;
  flow: number;
  orbit: number;
  noise: number;
  fall: number;
  link: number;
  fight: number;
}

export const newPhases = (): Phases => ({ pulse: 0, flow: 0, orbit: 0, noise: 0, fall: 0, link: 0, fight: 0 });

// Tempi: Energie ist der Takt; die Richtung entscheidet, ob es hinaus, hinein oder im Kreis geht
const flowRate = (e: number, a: number) => a * (0.06 + 0.34 * e);
const orbitRate = (e: number, a: number) => (0.04 + 0.38 * e) * (1 - 0.75 * Math.abs(a));
const noiseRate = (e: number) => 0.35 + 1.3 * e;

/** Schreitet die Phasen um dt Sekunden voran. Alle Tempi sind Funktionen der Achsen. */
export function advancePhases(ph: Phases, m: Model, dt: number, reducedMotion: boolean) {
  const d = dt * (reducedMotion ? 0.4 : 1);
  ph.pulse += TAU * m.pulseHz * d;
  ph.flow += flowRate(m.e, m.a) * d;
  ph.orbit += orbitRate(m.e, m.a) * d;
  ph.noise += noiseRate(m.e) * d;
  ph.fight += (0.5 + 1.2 * m.e) * d;
  ph.link += (0.15 + 0.5 * m.e) * d;
  ph.fall += d;
}

export interface SceneLabels {
  self: string;
  other: string;
}

/**
 * Eigenschaften dessen, der fühlt (kein Teil des Gefühls):
 *   body  1 = mit Körper (Puls, Reserve-Ring), 0 = ohne Körper
 *   scale 0 = Mensch, 1 = Maßstab einer Super-KI (siehe scale.ts)
 */
export interface SceneOptions {
  body?: number;
  scale?: number;
}

/**
 * Macht im Umfeld (auch gegen Widerstand):
 *   M > 50: der Akteur versucht, Dinge und Knoten aus dem äußeren Bereich – am stärksten verschlossene und in Wirkrichtung – nach innen zu ziehen.
 *   M = 50: Augenhöhe, keine erzwungene Verschiebung oder Entzug.
 *   M < 50: stärkere äußere Knoten ziehen Substanz/Energie erfolgreich vom inneren Kreis weg nach außen.
 */
export function powerNodeRadius(baseNormR: number, ang: number, open: number, m: Pick<Model, 'pw' | 'e' | 'cz'>, focusAngle: number) {
  const pSigned = (m.pw - 0.5) * 2;
  if (pSigned <= 0.001) return { normR: baseNormR, shift: 0 };
  const resist = lerp(1, 0.35, open);
  const falloff = Math.exp(-baseNormR * 0.85);
  // Bewusst unabhängig von A (Richtung), damit Macht und Richtung sauber getrennt bleiben
  const inDrive = 0.55 + 0.45 * clamp(m.e);
  const dirWeight = lerp(1, 0.35 + 0.95 * Math.pow((1 + Math.cos(wrapPi(ang - focusAngle))) / 2, 2), Math.max(0, m.cz));
  const delta = -pSigned * inDrive * resist * falloff * dirWeight * 0.24;
  const normR = clamp(baseNormR + delta, baseNormR * 0.45, Math.max(baseNormR, 0.94));
  return { normR, shift: normR - baseNormR };
}

/**
 * Alle Größen, die das Bild aus den Achsen nimmt, nach Elementen geordnet. Das Zeichnen
 * liest nur von hier. Ein Test prüft, dass jede Achse allein nur ihr Element und den
 * Haushalt verändert (Energie zusätzlich die Farbe, siehe Regel 4).
 */
export function sceneParams(sc: Coords, options: SceneOptions = {}) {
  const m = derive(sc);
  const pSigned = (m.pw - 0.5) * 2;
  return {
    licht: { v: m.v, L: m.L },
    farbe: { Ch: m.Ch, hue: m.hue },
    takt: { e: m.e, pulseHz: m.pulseHz },
    gewicht: {
      pw: m.pw,
      coreScale: lerp(0.72, 1.35, m.pw),
      nodeScale: lerp(1.75, 0.58, m.pw),
      pull: Math.max(0, pSigned),
      drain: Math.max(0, -pSigned)
    },
    unschaerfe: { h: m.h },
    stroemung: { a: m.a },
    zeit: { t: m.t },
    grenze: { b: m.b },
    ziel: { cz: m.cz },
    haushalt: {
      shell: m.shell,
      fog: m.fog,
      fight: m.fight,
      bound: m.bound,
      leak: m.leak,
      avail: m.avail,
      give: m.give,
      gain: m.gain
    },
    kontext: { r: m.r, k: m.k, body: clamp(options.body ?? 1), scale: options.scale ?? 0 }
  };
}
export type SceneParams = ReturnType<typeof sceneParams>;

export function drawScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sc: Coords,
  ph: Phases,
  labels: SceneLabels,
  options: SceneOptions = {}
) {
  const P = sceneParams(sc, options);
  const { v } = P.licht;
  const { e } = P.takt;
  const { h: hUnc } = P.unschaerfe;
  const { a } = P.stroemung;
  const { t } = P.zeit;
  const { b } = P.grenze;
  const { cz } = P.ziel;
  const { pw } = P.gewicht;
  const H = P.haushalt;
  // Ohne Körper gibt es keinen Herzschlag und keine Erschöpfung, die man sehen könnte
  const body = P.kontext.body;
  const sm = scaleModel(P.kontext.scale);
  const powerModel = { pw, e, cz };
  const U = Math.min(w, h) / 2;
  const cx = w / 2;
  const cy = h / 2;
  const cPos = Math.max(0, cz);
  const cNeg = Math.max(0, -cz);
  const aAbs = Math.abs(a);
  const spreadH = smooth(hUnc / 0.35);

  const main = oklch(P.licht.L, P.farbe.Ch, P.farbe.hue);
  const light = oklch(Math.min(0.96, P.licht.L + 0.14), P.farbe.Ch * 0.75, P.farbe.hue);
  const dim = oklch(P.licht.L * 0.8, P.farbe.Ch * 0.5, P.farbe.hue);

  ctx.clearRect(0, 0, w, h);

  // Gewicht (Macht): Größenverhältnis und Zugriff an den Knoten; Energie gibt die Stärke (Takt und Menge)
  const pullStrength = P.gewicht.pull * (0.55 + 0.45 * clamp(e));
  const drainStrength = P.gewicht.drain * (0.28 + 0.72 * Math.sqrt(e));
  const coreScale = P.gewicht.coreScale;
  const nodeScale = P.gewicht.nodeScale;

  // Grenze (Weite) gibt den Raum vor
  const reach = U * lerp(0.17, 1.3, b);
  const field = Math.min(reach, U * 1.02);
  // Licht (Valenz): Angenehmes steigt, Unangenehmes sinkt (oben = gut, Meier & Robinson 2004)
  const coreX = cx;
  const coreY = cy - v * 0.07 * U;
  const pulse = Math.sin(ph.pulse) * body;
  const vital = clamp(H.avail + 0.5 * H.gain);
  const rc = U * (0.022 + 0.095 * Math.sqrt(clamp(e * vital))) * coreScale * (1 + 0.07 * pulse);

  // --- 1. Ausstrahlung: so weit wie die eigene Weite reicht ------------------
  {
    const gR = Math.max(field, rc * 3);
    const g = ctx.createRadialGradient(coreX, coreY, 0, coreX, coreY, gR);
    const ga = 0.05 + 0.25 * e * vital;
    g.addColorStop(0, rgba(main, ga));
    g.addColorStop(0.6, rgba(main, ga * 0.45));
    g.addColorStop(1, rgba(main, 0));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // --- 2a. Positionen des Umfelds (Basis für Sog-, Entzugs- und Netzlinien) --
  const focusAngle = NODES[0].ang;
  const pts = NODES.map((n) => {
    const vis = sm.ringVis[n.ring];
    if (vis < 0.01) return null;
    const ang = n.ang;
    const baseNormR = ringRadius(n.ring, sm.s) + n.band * ringBand(n.ring, sm.s);
    const open = smooth((sc.R - n.thr + 8) / 16);
    const { normR, shift } = powerNodeRadius(baseNormR, ang, open, powerModel, focusAngle);
    const baseD = baseNormR * U;
    const d = normR * U;
    const baseX = cx + Math.cos(ang) * baseD;
    const baseY = cy + Math.sin(ang) * baseD;
    const x = cx + Math.cos(ang) * d;
    const y = cy + Math.sin(ang) * d;
    return {
      x,
      y,
      baseX,
      baseY,
      d,
      shift: shift * U,
      ang,
      vis,
      size: ringSize(n.ring, sm.s),
      open,
      inR: smooth((reach - Math.hypot(x - cx, y - cy)) / (0.08 * U) + 0.5)
    };
  });
  type Pt = NonNullable<(typeof pts)[number]>;
  const p0 = pts[0] as Pt;

  // --- 1b. Macht-Dynamik an Knoten: Einziehen (M > 50) vs. Abzug (M < 50) --
  // Arbeitet mit Zugleinen bzw. Saugkanälen an den Knoten statt mit freien Teilchen,
  // damit es sich sofort vom freien Teilchenstrom (Richtung A) unterscheidet.
  if (pullStrength > 0.08) {
    // Überlegene Macht: einziehende Kontraktions-Bögen außen + Zugleinen direkt zu äußeren Knoten
    const waveRMax = Math.min(0.92 * U, Math.max(field * 1.12, 0.62 * U));
    const spread = lerp(Math.PI, 0.72, cPos);
    for (let k = 0; k < 2; k++) {
      const p = frac(ph.link * 0.4 + k * 0.5);
      const wr = lerp(waveRMax, Math.max(rc * 2.4, waveRMax * 0.52), p);
      const wa = p * (1 - p) * 2.2 * pullStrength * 0.28;
      if (wa < 0.012) continue;
      ctx.beginPath();
      if (cPos > 0.2) ctx.arc(coreX, coreY, wr, focusAngle - spread, focusAngle + spread);
      else ctx.arc(coreX, coreY, wr, 0, TAU);
      ctx.strokeStyle = rgba(light, wa);
      ctx.lineWidth = 1 + 1.2 * pullStrength * (1 - p * 0.5);
      ctx.stroke();
    }
    for (let i = 0; i < NODES.length; i++) {
      const n = NODES[i];
      if (n.ring > 1) continue;
      const p = pts[i];
      if (!p || p.vis < 0.05) continue;
      const wRing = n.ring === 0 ? 1 : 0.45;
      const dirW = lerp(1, 0.25 + 1.0 * Math.pow((1 + Math.cos(wrapPi(p.ang - focusAngle))) / 2, 2), cPos);
      const ps = pullStrength * wRing * dirW * p.vis;
      if (ps < 0.08) continue;
      const endR = Math.min(p.d * 0.7, Math.max(rc * 1.5, p.d * 0.32));
      const ex = coreX + Math.cos(p.ang) * endR;
      const ey = coreY + Math.sin(p.ang) * endR;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = `rgba(176,186,204,${(0.24 * ps).toFixed(3)})`;
      ctx.lineWidth = 0.8 + 0.8 * ps;
      ctx.stroke();
      // Wandernde Zugkerbe (kleiner Bogen senkrecht zur Zuglinie, vom äußeren Knoten zum Kern laufend)
      const knots = n.ring === 0 ? 2 : 1;
      const normAng = Math.atan2(ey - p.y, ex - p.x);
      for (let k = 0; k < knots; k++) {
        const u = frac(ph.link * (0.45 + 0.25 * n.seed) + n.seed * 4 + k * 0.5);
        const kx = lerp(p.x, ex, u);
        const ky = lerp(p.y, ey, u);
        const ka = Math.sin(Math.PI * u) * 0.65 * ps;
        if (ka < 0.03) continue;
        ctx.beginPath();
        ctx.arc(kx, ky, 3.2 + 2.2 * ps, normAng - 0.85, normAng + 0.85);
        ctx.strokeStyle = rgba(light, ka);
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
    }
  } else if (drainStrength > 0.05) {
    // Ausgelieferte Macht: kühle Saugkanäle ziehen Substanz vom Kern ab, die im äußeren Knoten grau erlischt
    for (let i = 0; i < NODES.length; i++) {
      const n = NODES[i];
      if (n.ring > 1) continue;
      const p = pts[i];
      if (!p || p.vis < 0.05) continue;
      const wRing = n.ring === 0 ? 1 : 0.5;
      const pullBias = 0.45 + 0.55 * (1 - p.open);
      const ds = drainStrength * wRing * pullBias * p.vis;
      if (ds < 0.04) continue;
      const startR = Math.min(p.d * 0.65, rc * 1.15);
      const sx = coreX + Math.cos(p.ang) * startR;
      const sy = coreY + Math.sin(p.ang) * startR;
      const grad = ctx.createLinearGradient(sx, sy, p.x, p.y);
      grad.addColorStop(0, rgba(dim, 0.34 * ds));
      grad.addColorStop(1, `rgba(104,112,130,${(0.45 * ds).toFixed(3)})`);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4 + 2.2 * ds;
      ctx.stroke();

      const drops = n.ring === 0 ? 2 : 1;
      for (let k = 0; k < drops; k++) {
        const u = frac(ph.link * (0.48 + 0.3 * n.seed) + n.seed * 5 + k * 0.5);
        const px = lerp(sx, p.x, u);
        const py = lerp(sy, p.y, u);
        const cool = smooth(u);
        const siphon: RGB = [
          Math.round(lerp(main[0], 108, cool)),
          Math.round(lerp(main[1], 116, cool)),
          Math.round(lerp(main[2], 134, cool))
        ];
        const dropA = ds * (1 - u * 0.3) * 0.78;
        ctx.beginPath();
        ctx.arc(px, py, (1.6 + 1.4 * ds) * (1 - 0.35 * u), 0, TAU);
        ctx.fillStyle = rgba(siphon, dropA);
        ctx.fill();
      }
    }
  }
  const giveS = clamp(H.give * e * 1.6);

  // Querverbindungen zwischen offenen Knoten: entstehen nur bei Rückfluss (Emergenz)
  const emergence = clamp(H.gain * e * 2.2);
  if (emergence > 0.01) {
    for (const [i, j] of LATERAL) {
      const p = pts[i];
      const q = pts[j];
      if (!p || !q) continue;
      const s = emergence * p.open * q.open * p.inR * q.inR * Math.min(p.vis, q.vis);
      if (s < 0.02) continue;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.strokeStyle = rgba(light, 0.6 * s);
      ctx.lineWidth = 0.6 + 1.2 * s;
      ctx.stroke();
    }
  }

  // Fäden vom Kern über die Kreise nach außen
  if (giveS > 0.01) {
    NODES.forEach((n, i) => {
      const p = pts[i];
      if (!p) return;
      const par = n.parent < 0 ? null : pts[n.parent];
      const fromX = par ? par.x : coreX;
      const fromY = par ? par.y : coreY;
      const s = giveS * p.inR * p.vis * (par ? par.inR * (0.3 + 0.7 * par.open) : 1);
      if (s < 0.02) return;
      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = p.open > 0.5 ? rgba(light, 0.1 + 0.45 * s * p.open) : `rgba(120,126,140,${(0.1 + 0.2 * s).toFixed(3)})`;
      ctx.lineWidth = (0.5 + 1.4 * s * (0.3 + 0.7 * p.open)) * (n.ring < HUMAN_RING_COUNT ? 1 : 0.6);
      ctx.stroke();
      // In den großen Kreisen nur die Fäden, ohne Teilchen: sonst wären es tausende
      if (n.ring > HUMAN_RING_COUNT) return;

      // Hinweg: bei verschlossenen Knoten verblasst das Teilchen (wird geschluckt)
      const pp = frac(ph.link * (0.6 + 0.5 * n.seed) + n.seed * 7);
      ctx.beginPath();
      ctx.arc(lerp(fromX, p.x, pp), lerp(fromY, p.y, pp), 1.2 + 1.0 * s, 0, TAU);
      ctx.fillStyle = rgba(main, s * lerp(1 - pp, 0.9, p.open));
      ctx.fill();
      // Rückweg: nur von offenen Knoten, heller und größer (verstärkt)
      if (p.open > 0.3 && H.gain > 0.005) {
        const pb = 1 - frac(ph.link * (0.6 + 0.5 * n.seed) + n.seed * 7 + 0.5);
        ctx.beginPath();
        ctx.arc(lerp(fromX, p.x, pb), lerp(fromY, p.y, pb), (1.3 + 1.2 * s) * (1 + clamp(H.gain * 3) * 0.7), 0, TAU);
        ctx.fillStyle = rgba(light, s * p.open * clamp(0.3 + H.gain * 2));
        ctx.fill();
      }
    });
  }

  // Die anderen: offen = rund und hell, verschlossen = kantig und dunkel
  // Bei starker Macht-Verschiebung zeigen menschliche Knoten eine Spur vom ursprünglichen Ringplatz
  pts.forEach((p, i) => {
    if (!p) return;
    const linkS = giveS * p.inR;
    // Ohne Körper läuft keine Pulswelle durch die anderen
    const wave = lerp(0.5, 0.5 + 0.5 * Math.sin(ph.pulse - (p.d / U) * 3.2), body);
    const baseA = (0.3 + 0.55 * p.inR) * p.vis;
    // Die Punkte der großen Kreise werden vereinfacht gezeichnet; die menschlichen bleiben wie im Atlas
    const tiny = NODES[i].ring >= HUMAN_RING_COUNT;
    if (!tiny && Math.abs(p.shift) > 2) {
      ctx.beginPath();
      ctx.setLineDash([2, 3]);
      ctx.moveTo(p.baseX, p.baseY);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = `rgba(148,163,184,${(0.32 * p.vis).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(p.baseX, p.baseY, 1.4, 0, TAU);
      ctx.fillStyle = `rgba(148,163,184,${(0.28 * p.vis).toFixed(3)})`;
      ctx.fill();
    }
    if (p.open < 0.98) {
      const sz = p.size * nodeScale * (1 + 0.7 * linkS * (1 - p.open));
      const closedA = baseA * (1 - p.open);
      ctx.fillStyle = `rgba(108,116,134,${closedA.toFixed(3)})`;
      if (tiny) {
        ctx.fillRect(p.x - sz * 0.8, p.y - sz * 0.8, sz * 1.6, sz * 1.6);
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-sz * 0.8, -sz * 0.8, sz * 1.6, sz * 1.6);
        ctx.strokeStyle = `rgba(176,184,202,${(0.85 * closedA).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(-sz * 0.8, -sz * 0.8, sz * 1.6, sz * 1.6);
        ctx.restore();
        if (p.shift < -2 && 1 - p.open > 0.2) {
          // Widerstandsbogen an der Außenseite zeigt: wird gegen den Willen vom Platz nach innen gezogen
          ctx.beginPath();
          ctx.arc(p.x, p.y, sz * 1.85 + 2, p.ang - 0.85, p.ang + 0.85);
          ctx.strokeStyle = rgba(light, 0.55 * (1 - p.open) * p.vis * clamp(-p.shift / (0.12 * U)));
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    }
    if (p.open > 0.02) {
      const sz = p.size * nodeScale * (0.9 + 0.3 * wave * linkS);
      if (!tiny) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, sz * 2.6, 0, TAU);
        ctx.fillStyle = rgba(light, 0.12 * p.open * p.vis * (0.3 + 0.7 * linkS * wave));
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, sz, 0, TAU);
      ctx.fillStyle = `rgba(246,238,220,${(baseA * p.open).toFixed(3)})`;
      ctx.fill();
    }
  });

  // --- 3. Nebel: Energie, die in Ungewissheit gebunden ist ------------------
  {
    const nFog = Math.min(90, Math.round(e * H.fog * 130));
    const fogR = Math.max(field, U * 0.3) * 1.08;
    for (let i = 0; i < nFog; i++) {
      const sd = SEEDS[i];
      const wob1 = Math.sin(ph.noise * 0.5 + i * 1.7);
      const wob2 = Math.sin(ph.noise * 0.31 + i * 2.9);
      const rr = fogR * Math.sqrt(sd.s2) * (0.85 + 0.15 * wob1);
      const th = sd.ang + 0.4 * wob2;
      const fx = cx + Math.cos(th) * rr;
      const fy = cy + Math.sin(th) * rr;
      const fr = U * (0.08 + 0.09 * sd.s3);
      const fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, fr);
      fg.addColorStop(0, 'rgba(164,160,188,0.11)');
      fg.addColorStop(1, 'rgba(164,160,188,0)');
      ctx.fillStyle = fg;
      ctx.fillRect(fx - fr, fy - fr, fr * 2, fr * 2);
    }
  }

  // --- 4. Hülle: Abwehr ------------------------------------------------------
  const contour = (th: number) => {
    // Unschärfe (Ungewissheit): Schwingungen, die nicht zusammenpassen
    let wobble = 0;
    for (let k = 0; k < 5; k++) {
      const amp = (0.06 * Math.pow(hUnc, 1 + 0.5 * k)) / Math.sqrt(k + 1);
      wobble += amp * Math.sin(CONTOUR_MODES[k] * th + CONTOUR_FREQ[k] * ph.noise + k * 1.3);
    }
    // Kampf (Haushalt): wo Energie sich am Unangenehmen abarbeitet, wird die Grenze kantig
    // (kantige Formen wirken bedrohlich, Bar & Neta 2006)
    // Menge nach Regel 1: Kampf mit wenig Energie (Trauer) bleibt fast rund, mit viel Energie (Wut) wird er schroff
    const spikeAmp = H.fight * e * 0.45;
    const spike = spikeAmp > 0.01 ? spikeAmp * Math.pow(1 - Math.abs(Math.sin(th * 6 + ph.orbit * 0.3)), 3) : 0;
    return Math.max(0.45, 1 + wobble + spike + 0.025 * pulse);
  };
  const memA = clamp((1 - b) * 1.5 + 0.06) * smooth((1 - b) / 0.06);
  if (memA > 0.01) {
    ctx.beginPath();
    const steps = 220;
    for (let s = 0; s <= steps; s++) {
      const th = (s / steps) * TAU;
      const rr = reach * contour(th);
      const x = cx + Math.cos(th) * rr;
      const y = cy + Math.sin(th) * rr;
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = rgba(main, (0.04 + 0.08 * e) * memA);
    ctx.fill();
    const width = 1 + 11 * Math.pow(H.shell, 0.7) * (0.4 + 0.6 * e);
    ctx.lineJoin = H.fight * e > 0.12 ? 'miter' : 'round';
    ctx.strokeStyle = rgba(H.shell > 0.15 ? dim : main, memA);
    ctx.lineWidth = width;
    ctx.stroke();
    if (H.shell > 0.08) {
      // Panzerplatten: die in Abwehr gebundene Energie sitzt sichtbar in der Hülle
      ctx.setLineDash([7, 5]);
      ctx.strokeStyle = `rgba(8,10,16,${(0.55 * clamp(H.shell * 3)).toFixed(3)})`;
      ctx.lineWidth = width * 0.6;
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // --- 5. Zeit: Erinnerungsspur (Vergangenheit) oder Vorausschau-Fächer (Zukunft) ---
  // Im Maßstabsmodus reicht der Blick weiter: feiner gestaffelt, größerer Horizont
  const tAbs = Math.abs(t);
  if (tAbs > 0.08) {
    const count = Math.ceil(5 + 7 * sm.s);
    if (t < 0) {
      const maxSpan = lerp(0.36, 0.56, sm.s) * U * tAbs;
      const wakeGrad = ctx.createLinearGradient(coreX, coreY, coreX - maxSpan, coreY);
      wakeGrad.addColorStop(0, rgba(main, 0.34 * tAbs));
      wakeGrad.addColorStop(1, rgba(main, 0));
      const wakeR = Math.max(3, rc * 0.75);
      ctx.beginPath();
      ctx.moveTo(coreX, coreY - wakeR);
      ctx.lineTo(coreX - maxSpan, coreY - wakeR * 0.22);
      ctx.lineTo(coreX - maxSpan, coreY + wakeR * 0.22);
      ctx.lineTo(coreX, coreY + wakeR);
      ctx.closePath();
      ctx.fillStyle = wakeGrad;
      ctx.fill();
      for (let k = 1; k <= count; k++) {
        const f = k / count;
        const gx = coreX - f * maxSpan;
        const al = (0.38 * tAbs * (1 - f * 0.75)) / (1 + (k - 1) * lerp(0.55, 0.2, sm.s));
        const rr = Math.max(1.5, rc * Math.max(0.24, 1 - 0.58 * f));
        ctx.beginPath();
        ctx.arc(gx, coreY, rr, 0, TAU);
        ctx.fillStyle = rgba(light, al);
        ctx.fill();
      }
    } else {
      const span = lerp(0.38, 0.62, sm.s) * U * tAbs;
      const spread = lerp(0.46, 0.68, sm.s) * (0.65 + 0.35 * tAbs);
      ctx.beginPath();
      ctx.setLineDash([2, 4]);
      ctx.moveTo(coreX + rc * 1.1, coreY);
      ctx.lineTo(coreX + span, coreY);
      ctx.strokeStyle = rgba(light, 0.4 * tAbs);
      ctx.lineWidth = 1;
      ctx.stroke();
      for (let k = 1; k <= count; k++) {
        const f = k / count;
        const arcR = rc * 1.4 + f * span;
        const al = (0.75 * tAbs * (1 - f * 0.55)) / (1 + (k - 1) * lerp(0.35, 0.15, sm.s));
        ctx.beginPath();
        ctx.setLineDash([3, 4]);
        ctx.arc(coreX, coreY, arcR, -spread, spread);
        ctx.strokeStyle = rgba(light, al);
        ctx.lineWidth = lerp(2, 1.1, f);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }
  }

  // --- 6. Strom: frei verfügbare Energie ------------------------------------
  // Ziel (Auslöser): bündelt die Strömung auf ein Gegenüber, gleich in welche Richtung sie läuft
  const focusK = 0.88 * cPos;
  {
    const nFree = Math.min(POOL, Math.round(e * clamp(H.avail) * 200 + 6 * smooth(e / 0.15) * clamp(H.avail * 3)));
    const eFade = lerp(0.22, 1, smooth(e / 0.15));
    const rin = rc * 1.3;
    const rout = Math.max(rin + 4, field * 0.93);
    // Ungewissheit: Streuung der Bahnen und Verlust des gemeinsamen Momentums; bei offener Weite weiter
    const jitter = hUnc * 0.1 * U;
    // Strömung: Je klarer die Richtung, desto länger die Schweife (zeigen, wohin es fließt)
    const tail = 3 + 10 * e + 9 * aAbs;
    const nr = noiseRate(e);
    const baseOrbit = orbitRate(e, a);
    const baseFlow = flowRate(e, a);
    const refSpeed = Math.max(8, 0.18 * U);
    for (let i = 0; i < nFree; i++) {
      const sd = SEEDS[i];
      const flowMul = lerp(1, 0.55 + 0.9 * sd.s3, spreadH);
      const orbitMul = lerp(1, 0.6 + 0.8 * sd.s3, spreadH);
      const u = frac(sd.s2 + ph.flow * flowMul);
      let alpha = 0.9 * eFade * lerp(1, Math.pow(Math.sin(Math.PI * u), 0.6), aAbs);
      // Auslöser "ich": der Strom kehrt in einer Schleife zum Kern zurück
      const uu = lerp(u, 0.5 * Math.sin(Math.PI * u) + 0.02, cNeg);
      const uuSafe = Math.max(0.03, uu);
      const dUuDu = lerp(1, 0.5 * Math.PI * Math.cos(Math.PI * u), cNeg);
      const rad = rin + (rout - rin) * Math.pow(uuSafe, 0.7);
      const dRad = (rout - rin) * 0.7 * Math.pow(uuSafe, -0.3) * dUuDu * (baseFlow * flowMul);

      const thWander = hUnc * 0.35 * Math.sin(ph.noise * 0.85 + i * 2.1);
      const dThWander = hUnc * 0.35 * 0.85 * nr * Math.cos(ph.noise * 0.85 + i * 2.1);
      let th = sd.ang + ph.orbit * orbitMul + thWander;
      let dTh = baseOrbit * orbitMul + dThWander;
      // Auslöser "der andere": der Strom bündelt sich zum Strahl auf ein Gegenüber
      if (focusK > 0.01) {
        const d = wrapPi(th - focusAngle);
        th = focusAngle + d * (1 - focusK);
        dTh *= 1 - focusK;
        alpha *= lerp(1, Math.pow(Math.cos(d / 2), 2), focusK);
      }
      const n1 = 0.5 * (Math.sin(ph.noise + i * 1.7) + Math.sin(ph.noise * 1.618 + i * 2.9));
      const dn1 = 0.5 * nr * (Math.cos(ph.noise + i * 1.7) + 1.618 * Math.cos(ph.noise * 1.618 + i * 2.9));
      const n2 = 0.5 * (Math.sin(ph.noise * 1.27 + i * 2.3) + Math.sin(ph.noise * 0.79 + i * 4.1));
      const dn2 = 0.5 * nr * (1.27 * Math.cos(ph.noise * 1.27 + i * 2.3) + 0.79 * Math.cos(ph.noise * 0.79 + i * 4.1));
      const x = coreX + Math.cos(th) * rad + jitter * n1;
      const y = coreY + Math.sin(th) * rad + jitter * n2;
      const vx = dRad * Math.cos(th) - rad * Math.sin(th) * dTh + jitter * dn1;
      const vy = dRad * Math.sin(th) + rad * Math.cos(th) * dTh + jitter * dn2;
      const mag = Math.hypot(vx, vy);
      if (mag > 0.5) {
        const speedScale = clamp(mag / refSpeed, 0.3, 1.35);
        const ux = vx / mag;
        const uy = vy / mag;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - ux * tail * speedScale, y - uy * tail * speedScale);
        ctx.strokeStyle = rgba(main, alpha * 0.5);
        ctx.lineWidth = 1 + sd.s4;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, 1.1 + 1.6 * sd.s4, 0, TAU);
      ctx.fillStyle = rgba(light, alpha);
      ctx.fill();
    }
  }

  // --- 7. Kampf: Energie, die sich am Unangenehmen abarbeitet ----------------
  {
    const nFight = Math.min(140, Math.round(e * H.fight * 120));
    const rb = Math.min(reach, U * 0.95);
    const len = 4 + 11 * aAbs * e;
    const dirSign = a >= -0.05 ? 1 : -1;
    for (let i = 0; i < nFight; i++) {
      const sd = SEEDS[POOL - 1 - i];
      const p = frac(sd.s2 + ph.fight * (0.7 + 0.6 * sd.s3));
      let th = sd.ang;
      let alpha = 0.85 * (1 - p);
      if (focusK > 0.01) {
        const d = wrapPi(th - focusAngle);
        th = focusAngle + d * (1 - focusK);
        alpha *= lerp(1, Math.pow(Math.cos(d / 2), 2), focusK);
      }
      const rad = Math.max(rc, rb + a * 0.3 * U * p);
      const x1 = coreX + Math.cos(th) * rad;
      const y1 = coreY + Math.sin(th) * rad;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 + Math.cos(th) * len * dirSign, y1 + Math.sin(th) * len * dirSign);
      ctx.strokeStyle = rgba(main, alpha);
      ctx.lineWidth = 1.7;
      ctx.stroke();
    }
  }

  // --- 8. Asche: gebundene Energie, die verbraucht ist und absinkt -----------
  {
    const nAsh = Math.min(110, Math.round(e * H.bound * 80));
    const rb = Math.min(reach, U * 0.95);
    for (let i = 0; i < nAsh; i++) {
      const sd = SEEDS[(i * 2 + 1) % POOL];
      const p = frac(sd.s4 + ph.fall * (0.1 + 0.08 * sd.s3));
      const th = sd.ang * 1.7;
      const rr = rb * (0.4 + 0.6 * sd.s2);
      const x = cx + Math.cos(th) * rr + Math.sin(p * 5 + i) * 5;
      const y = cy + Math.sin(th) * rr + p * 0.45 * U;
      // Glut, die beim Fallen zu grauer Asche erkaltet
      const cool = clamp(p * 2.2);
      const ember: RGB = [Math.round(lerp(light[0], 132, cool)), Math.round(lerp(light[1], 136, cool)), Math.round(lerp(light[2], 146, cool))];
      ctx.beginPath();
      ctx.arc(x, y, 2.1 - 0.8 * p, 0, TAU);
      ctx.fillStyle = rgba(ember, 0.85 * (1 - p));
      ctx.fill();
    }
  }

  // --- 9. Kern: was verfügbar bleibt ----------------------------------------
  // Im Maßstabsmodus verteilt sich der Kern auf mehrere Stellen. Die Gewichte summieren
  // sich zu 1: Die Fläche aller Kerne zusammen bleibt gleich, die Energie wird nur verteilt.
  sm.weights.forEach((wgt, j) => {
    if (wgt < 0.004) return;
    const ang = j === 0 ? 0 : ((j - 1) / SATELLITES) * TAU + Math.PI / 6;
    const dist = j === 0 ? 0 : sm.spread * U;
    const kx = coreX + Math.cos(ang) * dist;
    const ky = coreY + Math.sin(ang) * dist;
    const kr = rc * Math.sqrt(wgt);
    const g = ctx.createRadialGradient(kx, ky, 0, kx, ky, kr * 3.2);
    const hot = clamp(0.25 + 0.75 * Math.max(0, v)) * clamp(H.avail + 0.3);
    g.addColorStop(0, `rgba(255,255,255,${(0.3 + 0.65 * hot).toFixed(3)})`);
    g.addColorStop(0.3, rgba(main, 0.45 + 0.5 * clamp(H.avail + 0.2)));
    g.addColorStop(1, rgba(main, 0));
    ctx.beginPath();
    ctx.arc(kx, ky, kr * 3.2, 0, TAU);
    ctx.fillStyle = g;
    ctx.fill();
  });

  // --- Reserve: ein Ring um den Kern, sobald sie angezapft ist (nur mit Körper) ---
  if (P.kontext.k < 0.99 && body > 0.01) {
    const gr = rc * 3.4 + 6;
    ctx.beginPath();
    ctx.arc(coreX, coreY, gr, 0, TAU);
    ctx.strokeStyle = `rgba(255,255,255,${(0.12 * body).toFixed(3)})`;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(coreX, coreY, gr, -Math.PI / 2, -Math.PI / 2 + TAU * P.kontext.k);
    ctx.strokeStyle = rgba(light, 0.85 * body);
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  // --- 10. Auslöser-Marke ----------------------------------------------------
  ctx.font = '10px ui-sans-serif, system-ui, sans-serif';
  ctx.textAlign = 'center';
  if (cNeg > 0.2) {
    ctx.beginPath();
    ctx.setLineDash([2, 3]);
    ctx.arc(coreX, coreY, rc * 2.3 + 4, 0, TAU);
    ctx.strokeStyle = `rgba(226,232,240,${(0.6 * cNeg).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = `rgba(226,232,240,${(0.75 * cNeg).toFixed(3)})`;
    ctx.fillText(labels.self, coreX, coreY - rc * 2.3 - 9);
  }
  if (cPos > 0.2) {
    const p = p0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 8 + p.size * nodeScale, 0, TAU);
    ctx.strokeStyle = `rgba(226,232,240,${(0.7 * cPos).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = `rgba(226,232,240,${(0.75 * cPos).toFixed(3)})`;
    ctx.fillText(labels.other, p.x, p.y - 14 - p.size * nodeScale);
  }
}
