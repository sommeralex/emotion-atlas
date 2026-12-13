// Die Szene: Jede der acht Achsen hat genau ein Element im Bild. Dazu gelten vier Regeln.
//
//   Valenz       -> Licht       Helligkeit; der Kern steigt bei Angenehmem, sinkt bei Unangenehmem
//   Energie      -> Takt        Puls und Tempo aller Bewegungen, Menge der Teilchen
//   Macht        -> Gewicht     Größenverhältnis Kern zu den anderen; Einziehen oder Entzug an den Knoten
//   Ungewissheit -> Möglichkeiten  wie viele Ausgänge man vor sich sieht und wie weit (Fächer)
//   Richtung     -> Strömung    einwärts, kreisend, auswärts
//   Zeitrichtung -> Spur/Richtung  Erinnerungsspur links; wohin der Möglichkeitsfächer zeigt
//   Weite        -> Grenze      Radius der Hülle: wen sie umschließt
//   Auslöser     -> Ziel        Schleife zu sich, Streuung, Strahl auf ein Gegenüber
//
// Regeln: (1) Energie ist Takt und Menge für alle Elemente. (2) Die Weite gibt den Raum vor,
// in dem die Elemente liegen. (3) Der Energiehaushalt (model.ts) teilt die Energie auf und
// bestimmt, wie viel von einem Element zu sehen ist: Abwehr = Dicke der Grenze,
// Ungewissheit = Dichte des Nebels, Kampf = Funken, Asche und Zacken an der Grenze,
// Abfluss = Fäden zu Verschlossenen, Verfügbar = Kern und Strom. (4) Der Farbton ist die
// Lage auf dem Rad aus Valenz und Energie (color.ts), die einzige bewusst gemeinsame Größe.
// (5) Richtung und Auslöser gelten für alles Gerichtete: Die Richtung bestimmt, wohin Strom und
// Funken fließen; der Auslöser, worauf Strom, Funken und der Kraftfluss der Macht
// (Element zugleinen) zielen. Zum Strom gehört seine Lichtspur; ist der andere der Auslöser, neigt sich mit ihr der Schein des Kerns zu ihm hin oder weg. (6) Zeitrichtung und
// Ungewissheit teilen sich den Möglichkeitsfächer mit getrennten Rollen: wohin er zeigt und wie
// verzweigt und weit er ist (possibility.ts).
// Kontext: Umfeld = offene/verschlossene Knoten, Reserve = Ring (und Dämpfung der Energie),
// Körper und Maßstab = Eigenschaften dessen, der fühlt. Gewöhnung wirkt, indem der Aufrufer
// die empfundene statt der eingestellten Lage übergibt (felt() in model.ts).
// Es gibt keinen Zufallsgenerator: alle Streuungen stammen aus festen Zahlenfolgen.

import { oklch, rgba, type RGB } from './color';
import { clamp, derive, lerp, smooth, type Coords, type Model } from './model';
import { possibilityFan } from './possibility';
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
  /** Röntgenblick: Beschriftungen direkt an den Elementen (Texte aus dict.legend) */
  xray?: Partial<Record<SceneElement, string>>;
}

/**
 * Alle Elemente, die die Szene zeichnet. Wer ein neues Element zeichnet, trägt es hier ein;
 * ein Test prüft, dass jedes in der Legende (legend.ts) und in beiden Sprachen beschrieben ist.
 */
export const SCENE_ELEMENTS = [
  'kern',
  'ring',
  'strom',
  'zeit',
  'moeglichkeiten',
  'ziel',
  'huelle',
  'panzer',
  'kampf',
  'nebel',
  'asche',
  'offen',
  'verschlossen',
  'kreise',
  'faeden',
  'rueckfluss',
  'netz',
  'zugleinen',
  'kerne'
] as const;
export type SceneElement = (typeof SCENE_ELEMENTS)[number];
type Anchor = { x: number; y: number };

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
      coreScale: lerp(0.66, 1.45, m.pw),
      nodeScale: lerp(1.75, 0.58, m.pw),
      // Die nahen anderen (Kreis 5) zeigen das Größenverhältnis am deutlichsten
      nearScale: lerp(3, 0.45, m.pw),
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

export interface StreamTrail {
  angle: number;
  /** Abstand vom Kern am blassen Ende */
  tail: number;
  /** Abstand vom Kern an der Spitze: dorthin fließt es */
  head: number;
  alpha: number;
}

/**
 * Die Spur der Richtung (Teil des Stroms): wenige weiche Lichtbahnen, die auch im Standbild
 * zeigen, wohin es geht. Annäherung läuft vom Kern hinaus, Rückzug herein; ein Auslöser beim
 * anderen bündelt sie auf das Gegenüber (hin zu ihm oder weg von ihm, Regel 5). Beim Verharren
 * gibt es keine Spur.
 */
export function streamTrails(
  s: { a: number; cz: number; e: number; avail: number; flow: number },
  inner: number,
  outer: number,
  focusAngle: number
): StreamTrail[] {
  const mag = Math.abs(s.a);
  const onset = smooth((mag - 0.1) / 0.3);
  if (onset <= 0) return [];
  const focusK = 0.88 * Math.max(0, s.cz);
  const room = Math.max(0, outer - inner);
  const length = room * (0.35 + 0.4 * mag);
  // Regel 1 und 3: Energie und verfügbarer Anteil geben die Stärke, nie ganz bis null
  const strength = onset * (0.55 + 0.45 * clamp(s.e)) * clamp(0.4 + s.avail);
  const count = 7;
  return Array.from({ length: count }, (_, i) => {
    const base = ((i + 0.5) / count) * TAU;
    const d = wrapPi(base - focusAngle);
    // Jede Bahn wandert über den freien Rest; feste Versätze, kein Zufall
    const u = frac(Math.abs(s.flow) + i * GOLD);
    const start = inner + (room - length) * u;
    const out = s.a > 0;
    return {
      angle: focusAngle + d * (1 - focusK),
      tail: out ? start : outer - (start - inner),
      head: out ? start + length : outer - (start - inner) - length,
      alpha: strength * lerp(1, Math.pow(Math.cos(d / 2), 2), focusK) * (0.7 + 0.3 * Math.sin(Math.PI * u))
    };
  });
}

/**
 * Wo die Spur liegen darf: zwischen Kern und eigener Grenze (Weite gibt den Raum vor, Regel 2).
 * Bei enger Weite wird die Spur kürzer, sie ragt nie über die Grenze.
 */
export function trailBounds(rc: number, reach: number, U: number, coreOffset = 0) {
  // Die Grenze liegt um die Mitte, die Spur um den Kern; der Kern ist um coreOffset verschoben (Valenz)
  const outer = Math.max(0, Math.min(reach, U * 0.95) * 0.9 - Math.abs(coreOffset));
  const inner = Math.min(rc * 1.6, outer * 0.55);
  return { inner, outer };
}

/** Wie stark sich der Schein des Kerns zum Gegenüber neigt: nur bei klarer Richtung und Auslöser beim anderen. */
export function trailLean(a: number, cz: number, e: number, avail: number) {
  const onset = smooth((Math.abs(a) - 0.1) / 0.3);
  return onset * Math.max(0, cz) * (0.55 + 0.45 * clamp(e)) * clamp(0.4 + avail);
}

/**
 * Wie deutlich ein Knoten gezeichnet wird: nach Nähe fallend (Kreis 5, 15, 50, dann die großen
 * Kreise des Maßstabsmodus). Darstellungsanpassung, keine Kopplung an eine Achse: Die Punkte
 * haben feste Pixelgrößen, auf kleinen Bühnen (U) stünden die äußeren Kreise also dichter.
 * Deshalb wird der Schleier dort leiser; die Zahl der anderen bleibt gleich.
 */
export function nodeRank(ring: number, U: number) {
  if (ring === 0) return 1;
  if (ring === 1) return 0.62;
  const veilK = clamp(U / 380, 0.55, 1);
  return 0.34 * veilK * Math.pow(0.8, ring - 2);
}

export type SceneTheme = 'light' | 'dark';

const SCENE_INKS = {
  light: {
    operator: 'source-over',
    open: [137, 104, 63], closed: [71, 79, 99], closedOutline: [51, 61, 82],
    thread: [91, 100, 117], fog: [111, 101, 146], ash: [90, 97, 114],
    shellDash: [44, 49, 64], reserve: [70, 77, 95],
    target: [35, 44, 66], annotation: [28, 37, 59], annotationHalo: [255, 255, 255]
  },
  dark: {
    operator: 'lighter',
    open: [246, 238, 220], closed: [108, 116, 134], closedOutline: [176, 184, 202],
    thread: [120, 126, 140], fog: [164, 160, 188], ash: [132, 136, 146],
    shellDash: [8, 10, 16], reserve: [255, 255, 255],
    target: [226, 232, 240], annotation: [241, 245, 249], annotationHalo: [5, 7, 11]
  }
} satisfies Record<SceneTheme, { operator: GlobalCompositeOperation } & Record<'open' | 'closed' | 'closedOutline' | 'thread' | 'fog' | 'ash' | 'shellDash' | 'reserve' | 'target' | 'annotation' | 'annotationHalo', RGB>>;

/** Nur der Kontrast ändert sich: Farbton, Achsen und Geometrie bleiben gleich. */
export function sceneDisplayColors(P: Pick<SceneParams, 'licht' | 'farbe'>, theme: SceneTheme) {
  const { L } = P.licht;
  const { Ch, hue } = P.farbe;
  if (theme === 'light') {
    return {
      main: oklch(0.27 + 0.43 * L, Ch, hue),
      light: oklch(0.29 + 0.38 * L, Ch * 0.82, hue),
      edge: oklch(Math.min(0.56, 0.29 + 0.39 * L), Ch * 0.9, hue),
      edgeDim: oklch(0.31 + 0.30 * L, Ch * 0.55, hue)
    };
  }
  return {
    main: oklch(L, Ch, hue),
    light: oklch(Math.min(0.96, L + 0.14), Ch * 0.75, hue),
    edge: oklch(Math.max(L, 0.66), Ch * 0.9, hue),
    edgeDim: oklch(Math.max(L * 0.8, 0.58), Ch * 0.5, hue)
  };
}

export function drawScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sc: Coords,
  ph: Phases,
  labels: SceneLabels,
  options: SceneOptions = {},
  theme: SceneTheme = 'dark'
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

  const palette = SCENE_INKS[theme];
  const { main, light, edge, edgeDim } = sceneDisplayColors(P, theme);
  const onWhite = theme === 'light';

  ctx.clearRect(0, 0, w, h);

  // Gewicht (Macht): Größenverhältnis und Zugriff an den Knoten; Energie gibt die Stärke (Takt und Menge)
  const pullStrength = P.gewicht.pull * (0.55 + 0.45 * clamp(e));
  const drainStrength = P.gewicht.drain * (0.28 + 0.72 * Math.sqrt(e));
  const coreScale = P.gewicht.coreScale;
  const nodeScale = P.gewicht.nodeScale;
  const nearScale = P.gewicht.nearScale;

  // Grenze (Weite) gibt den Raum vor
  const reach = U * lerp(0.17, 1.3, b);
  const field = Math.min(reach, U * 1.02);
  // Licht (Valenz): Angenehmes steigt, Unangenehmes sinkt (oben = gut, Meier & Robinson 2004)
  const coreX = cx;
  const coreY = cy - v * 0.07 * U;
  const pulse = Math.sin(ph.pulse) * body;
  const vital = clamp(H.avail + 0.5 * H.gain);
  const rc = U * (0.022 + 0.095 * Math.sqrt(clamp(e * vital))) * coreScale * (1 + 0.07 * pulse);
  // Ankerpunkte für den Röntgenblick: wo jedes Element gerade zu sehen ist
  const anchors: Partial<Record<SceneElement, Anchor>> = { kern: { x: coreX, y: coreY } };
  const mark = (id: SceneElement, x: number, y: number) => {
    if (!anchors[id]) anchors[id] = { x, y };
  };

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
    const open = smooth((P.kontext.r * 100 - n.thr + 8) / 16);
    const { normR } = powerNodeRadius(baseNormR, ang, open, powerModel, focusAngle);
    const d = normR * U;
    const x = cx + Math.cos(ang) * d;
    const y = cy + Math.sin(ang) * d;
    return {
      x,
      y,
      d,
      ang,
      vis,
      size: ringSize(n.ring, sm.s),
      scale: n.ring === 0 ? nearScale : n.ring === 1 ? lerp(nearScale, nodeScale, 0.5) : nodeScale,
      open,
      inR: smooth((reach - Math.hypot(x - cx, y - cy)) / (0.08 * U) + 0.5)
    };
  });
  type Pt = NonNullable<(typeof pts)[number]>;
  const p0 = pts[0] as Pt;

  // --- 1b. Gewicht (Macht): Kraftfluss als Licht zwischen dem Kern und den nahen anderen ---
  // Zwischen dem Kern und den nahen anderen (Kreise 5 und 15) fließt weiches Licht; ein heller
  // Punkt wandert darauf und zeigt, wer an wem zieht:
  //   überlegen (M > 50): Licht der anderen fließt zum Kern, der Knoten wird hereingezogen
  //                       (powerNodeRadius), verschlossene stärker, weil sie sich nicht freiwillig nähern;
  //   ausgeliefert (M < 50): Licht des Kerns fließt zum Knoten, Kraft wird abgezogen,
  //                       von verschlossenen stärker, weil sie nichts zurückgeben;
  //   Augenhöhe (M = 50): kein Fluss.
  // Energie gibt die Stärke (Regel 1), der Auslöser bündelt sie auf das Gegenüber (Regel 5).
  {
    const inward = pullStrength >= drainStrength;
    const strength = Math.max(pullStrength, drainStrength);
    if (strength > 0.05) {
      const from = inward ? palette.open : edge;
      ctx.save();
      ctx.globalCompositeOperation = palette.operator;
      ctx.lineCap = 'round';
      for (let i = 0; i < NODES.length; i++) {
        const n = NODES[i];
        if (n.ring > 1) continue;
        const p = pts[i];
        if (!p || p.vis < 0.05) continue;
        const wRing = n.ring === 0 ? 1 : 0.5;
        const dirW = lerp(1, 0.25 + Math.pow((1 + Math.cos(wrapPi(p.ang - focusAngle))) / 2, 2), cPos);
        const closedBias = 0.45 + 0.55 * (1 - p.open);
        const s = strength * wRing * dirW * closedBias * p.vis;
        if (s < 0.04) continue;
        const startR = Math.min(p.d * 0.65, rc * 1.3);
        const sx = coreX + Math.cos(p.ang) * startR;
        const sy = coreY + Math.sin(p.ang) * startR;
        // Quelle und Ziel des Flusses: überlegen vom Knoten zum Kern, ausgeliefert umgekehrt
        const [ax, ay, bx, by] = inward ? [p.x, p.y, sx, sy] : [sx, sy, p.x, p.y];
        const g = ctx.createLinearGradient(ax, ay, bx, by);
        g.addColorStop(0, rgba(from, 0));
        g.addColorStop(1, rgba(from, 0.22 * s));
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = g;
        ctx.lineWidth = U * (0.006 + 0.012 * s);
        ctx.stroke();
        if (s > 0.15) mark('zugleinen', lerp(ax, bx, 0.55), lerp(ay, by, 0.55));
        // wandernder Lichtpunkt in Flussrichtung
        const u = frac(ph.link * (0.45 + 0.25 * n.seed) + n.seed * 4);
        const mx = lerp(ax, bx, u);
        const my = lerp(ay, by, u);
        const br = U * (0.012 + 0.016 * s);
        const bg = ctx.createRadialGradient(mx, my, 0, mx, my, br);
        bg.addColorStop(0, rgba(from, 0.7 * s * Math.sin(Math.PI * u)));
        bg.addColorStop(1, rgba(from, 0));
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(mx, my, br, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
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
      if (s > 0.1) mark('netz', (p.x + q.x) / 2, (p.y + q.y) / 2);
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
      ctx.strokeStyle = p.open > 0.5 ? rgba(light, 0.1 + 0.45 * s * p.open) : rgba(palette.thread, 0.1 + 0.2 * s);
      ctx.lineWidth = (0.5 + 1.4 * s * (0.3 + 0.7 * p.open)) * (n.ring < HUMAN_RING_COUNT ? 1 : 0.6);
      ctx.stroke();
      if (n.ring === 1 && s > 0.1) mark('faeden', lerp(fromX, p.x, 0.5), lerp(fromY, p.y, 0.5));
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
        if (n.ring === 1 && s > 0.1) mark('rueckfluss', lerp(fromX, p.x, pb), lerp(fromY, p.y, pb));
      }
    });
  }

  // Die anderen: offen = rund und hell, verschlossen = kantig und dunkel.
  // Rangfolge nach Nähe (nodeRank): Kreis 5 trägt (Macht, Auslöser), Kreis 15 ist leiser, Kreis 50
  // und die großen Kreise des Maßstabsmodus liegen als immer leiserer Schleier aus Punkten darum
  // (verschlossen dort nur dunkler, ohne eigene Form).
  pts.forEach((p, i) => {
    if (!p) return;
    const ring = NODES[i].ring;
    const linkS = giveS * p.inR;
    // Die anderen pulsieren nicht mit dem eigenen Takt (sie sind nicht man selbst)
    const wave = 0.5;
    const rank = nodeRank(ring, U);
    const baseA = (0.3 + 0.55 * p.inR) * p.vis * rank;
    // Kreis 50 und die großen Kreise des Maßstabsmodus werden als einfache Punkte gezeichnet
    const veil = ring >= HUMAN_RING_COUNT - 1;
    if (ring === 1 && p.inR > 0.5) {
      if (p.open > 0.6) mark('offen', p.x, p.y);
      if (p.open < 0.4) mark('verschlossen', p.x, p.y);
    }
    if (ring === 1 && p.ang > 1.2) mark('kreise', p.x, p.y);
    if (p.open < 0.98) {
      const sz = p.size * p.scale * (1 + 0.7 * linkS * (1 - p.open));
      const closedA = baseA * (1 - p.open);
      ctx.fillStyle = rgba(palette.closed, closedA);
      if (veil) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, sz * 0.8, 0, TAU);
        ctx.fill();
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-sz * 0.8, -sz * 0.8, sz * 1.6, sz * 1.6);
        ctx.strokeStyle = rgba(palette.closedOutline, 0.85 * closedA);
        ctx.lineWidth = 1;
        ctx.strokeRect(-sz * 0.8, -sz * 0.8, sz * 1.6, sz * 1.6);
        ctx.restore();
      }
    }
    if (p.open > 0.02) {
      const sz = p.size * p.scale * (0.9 + 0.3 * wave * linkS);
      if (!veil) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, sz * 2.6, 0, TAU);
        ctx.fillStyle = rgba(light, 0.12 * rank * p.open * p.vis * (0.3 + 0.7 * linkS * wave));
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, sz, 0, TAU);
      ctx.fillStyle = rgba(palette.open, baseA * p.open);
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
      if (i === 0) mark('nebel', fx, cy + Math.sin(th) * rr);
      const fy = cy + Math.sin(th) * rr;
      const fr = U * (0.08 + 0.09 * sd.s3);
      const fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, fr);
      fg.addColorStop(0, rgba(palette.fog, onWhite ? 0.14 : 0.11));
      fg.addColorStop(1, rgba(palette.fog, 0));
      ctx.fillStyle = fg;
      ctx.fillRect(fx - fr, fy - fr, fr * 2, fr * 2);
    }
  }

  // --- 4. Hülle: Abwehr ------------------------------------------------------
  const contour = (th: number) => {
    // Kampf (Haushalt): wo Energie sich am Unangenehmen abarbeitet, wird die Grenze kantig
    // (kantige Formen wirken bedrohlich, Bar & Neta 2006)
    // Menge nach Regel 1: Kampf mit wenig Energie (Trauer) bleibt fast rund, mit viel Energie (Wut) wird er schroff
    const spikeAmp = H.fight * e * 0.45;
    const spike = spikeAmp > 0.01 ? spikeAmp * Math.pow(1 - Math.abs(Math.sin(th * 6 + ph.noise * 0.2)), 3) : 0;
    return Math.max(0.45, 1 + spike + 0.025 * pulse);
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
    {
      const th = -2.3;
      const rr = reach * contour(th);
      mark('huelle', cx + Math.cos(th) * rr, cy + Math.sin(th) * rr);
      if (H.shell > 0.08) {
        const th2 = 2.5;
        const rr2 = reach * contour(th2);
        mark('panzer', cx + Math.cos(th2) * rr2, cy + Math.sin(th2) * rr2);
      }
    }
    ctx.fillStyle = rgba(main, (0.04 + 0.08 * e) * memA);
    ctx.fill();
    const width = 1 + 11 * Math.pow(H.shell, 0.7) * (0.4 + 0.6 * e);
    ctx.lineJoin = H.fight * e > 0.12 ? 'miter' : 'round';
    ctx.strokeStyle = rgba(H.shell > 0.15 ? edgeDim : edge, memA);
    ctx.lineWidth = width;
    ctx.stroke();
    if (H.shell > 0.08) {
      // Panzerplatten: die in Abwehr gebundene Energie sitzt sichtbar in der Hülle
      ctx.setLineDash([7, 5]);
      ctx.strokeStyle = rgba(palette.shellDash, 0.55 * clamp(H.shell * 3));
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
      mark('zeit', coreX - maxSpan * 0.8, coreY);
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
    }
  }

  // --- 5b. Möglichkeitsfächer: Ungewissheit (wie viele Ausgänge, wie weit) und Zeitrichtung (wohin)
  {
    const fan = possibilityFan(hUnc, t, sm.s);
    if (fan.visible) {
      const r0 = rc * 1.5;
      const len = fan.reach * U;
      // Regel 1: Energie ist Menge; ohne Energie verblasst auch der Blick nach vorn
      const strength = 0.35 + 0.65 * clamp(e);
      for (const br of fan.branches) {
        const cs = Math.cos(br.angle);
        const sn = Math.sin(br.angle);
        const x0 = coreX + cs * r0;
        const y0 = coreY + sn * r0;
        const x1 = coreX + cs * (r0 + len);
        const y1 = coreY + sn * (r0 + len);
        const al = (0.25 + 0.65 * Math.sqrt(br.weight)) * strength;
        ctx.beginPath();
        ctx.setLineDash([5, 4]);
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.strokeStyle = rgba(light, al);
        ctx.lineWidth = 1 + 2.2 * br.weight;
        ctx.stroke();
        ctx.setLineDash([]);
        // Endpunkt: ein erwarteter Ausgang, so groß wie seine Wahrscheinlichkeit
        ctx.beginPath();
        ctx.arc(x1, y1, 1.8 + 3.2 * Math.sqrt(br.weight), 0, TAU);
        ctx.fillStyle = rgba(light, al);
        ctx.fill();
        mark('moeglichkeiten', x1, y1);
      }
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
    // Strömung: Je klarer die Richtung, desto länger die Schweife (zeigen, wohin es fließt)
    const tail = 3 + 10 * e + 9 * aAbs;
    const nr = noiseRate(e);
    const baseOrbit = orbitRate(e, a);
    const baseFlow = flowRate(e, a);
    const refSpeed = Math.max(8, 0.18 * U);
    for (let i = 0; i < nFree; i++) {
      const sd = SEEDS[i];
      const flowMul = 1;
      const orbitMul = 1;
      const u = frac(sd.s2 + ph.flow * flowMul);
      let alpha = 0.9 * eFade * lerp(1, Math.pow(Math.sin(Math.PI * u), 0.6), aAbs);
      // Auslöser "ich": der Strom kehrt in einer Schleife zum Kern zurück
      const uu = lerp(u, 0.5 * Math.sin(Math.PI * u) + 0.02, cNeg);
      const uuSafe = Math.max(0.03, uu);
      const dUuDu = lerp(1, 0.5 * Math.PI * Math.cos(Math.PI * u), cNeg);
      const rad = rin + (rout - rin) * Math.pow(uuSafe, 0.7);
      const dRad = (rout - rin) * 0.7 * Math.pow(uuSafe, -0.3) * dUuDu * (baseFlow * flowMul);

      let th = sd.ang + ph.orbit * orbitMul;
      let dTh = baseOrbit * orbitMul;
      // Auslöser "der andere": der Strom bündelt sich zum Strahl auf ein Gegenüber
      if (focusK > 0.01) {
        const d = wrapPi(th - focusAngle);
        th = focusAngle + d * (1 - focusK);
        dTh *= 1 - focusK;
        alpha *= lerp(1, Math.pow(Math.cos(d / 2), 2), focusK);
      }
      const x = coreX + Math.cos(th) * rad;
      const y = coreY + Math.sin(th) * rad;
      const vx = dRad * Math.cos(th) - rad * Math.sin(th) * dTh;
      const vy = dRad * Math.sin(th) + rad * Math.cos(th) * dTh;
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
      if (alpha > 0.4 && Math.hypot(x - coreX, y - coreY) > rc * 3) mark('strom', x, y);
      ctx.fillStyle = rgba(light, alpha);
      ctx.fill();
    }
  }

  // Spur der Richtung (Teil des Stroms): als Licht statt als Zeichen. Weiche, schmale,
  // durchscheinende Bahnen in der Farbe des Gefühls, immer innerhalb der eigenen Grenze;
  // ist der andere der Auslöser, neigt sich dazu der Schein des Kerns zu ihm hin (Annäherung)
  // oder von ihm weg (Rückzug).
  {
    const { inner, outer } = trailBounds(rc, reach, U, coreY - cy);
    const trails = streamTrails({ a, cz, e, avail: H.avail, flow: ph.flow }, inner, outer, focusAngle);
    const lean = trailLean(a, cz, e, H.avail);
    if (lean > 0.01) {
      const ang = focusAngle + (a < 0 ? Math.PI : 0);
      // Der geneigte Schein reicht etwa 2,2 · lr weit und bleibt so innerhalb der Grenze
      const lr = Math.min(outer / 2.2, Math.max(rc * 3, Math.min(outer, U * 0.5) * 0.7));
      ctx.save();
      ctx.translate(coreX, coreY);
      ctx.rotate(ang);
      ctx.scale(1.7, 1);
      const g = ctx.createRadialGradient(lr * 0.3, 0, 0, lr * 0.3, 0, lr);
      g.addColorStop(0, rgba(edge, 0.34 * lean));
      g.addColorStop(0.5, rgba(edge, 0.14 * lean));
      g.addColorStop(1, rgba(main, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(lr * 0.3, 0, lr, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    const width = U * (0.005 + 0.008 * aAbs);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.globalCompositeOperation = palette.operator;
    for (const tr of trails) {
      const cs = Math.cos(tr.angle);
      const sn = Math.sin(tr.angle);
      const tx = coreX + cs * tr.tail;
      const ty = coreY + sn * tr.tail;
      const hx = coreX + cs * tr.head;
      const hy = coreY + sn * tr.head;
      // zwei Lagen: ein breiter, blasser Schein und ein schmaler Kern der Bahn. Der Kern der Bahn
      // hat eine Mindestdeckkraft (wie die Grenzlinien), damit die Richtung auch bei wenig Energie
      // (Trauer, Scham) im Standbild lesbar bleibt; die Menge (Regel 1) trägt weiter der Schein.
      const layers: Array<[number, number]> = [
        [3, 0.16 * tr.alpha],
        [1, tr.alpha > 0.01 ? Math.min(0.75, 0.2 + 0.45 * tr.alpha) : 0]
      ];
      for (const [wMul, al] of layers) {
        const g = ctx.createLinearGradient(tx, ty, hx, hy);
        g.addColorStop(0, rgba(edge, 0));
        g.addColorStop(0.7, rgba(edge, al));
        g.addColorStop(1, rgba(edge, al * 0.3));
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.strokeStyle = g;
        ctx.lineWidth = width * wMul;
        ctx.stroke();
      }
      if (tr.alpha > 0.3) mark('strom', lerp(tx, hx, 0.7), lerp(ty, hy, 0.7));
    }
    ctx.restore();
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
      if (i === 0) mark('kampf', x1, coreY + Math.sin(th) * rad);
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
      const ember: RGB = [Math.round(lerp(light[0], palette.ash[0], cool)), Math.round(lerp(light[1], palette.ash[1], cool)), Math.round(lerp(light[2], palette.ash[2], cool))];
      ctx.beginPath();
      ctx.arc(x, y, 2.1 - 0.8 * p, 0, TAU);
      if (p < 0.3) mark('asche', x, y);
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
    if (j === 1) mark('kerne', kx, ky);
    const g = ctx.createRadialGradient(kx, ky, 0, kx, ky, kr * 3.2);
    const hot = clamp(0.25 + 0.75 * Math.max(0, v)) * clamp(H.avail + 0.3);
    g.addColorStop(0, rgba(onWhite ? light : [255, 255, 255], 0.3 + 0.65 * hot));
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
    mark('ring', coreX + gr * Math.cos(-0.8), coreY + gr * Math.sin(-0.8));
    ctx.beginPath();
    ctx.arc(coreX, coreY, gr, 0, TAU);
    ctx.strokeStyle = rgba(palette.reserve, (onWhite ? 0.25 : 0.12) * body);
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
    ctx.strokeStyle = rgba(palette.target, 0.6 * cNeg);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = rgba(palette.target, onWhite ? 0.95 : 0.75 * cNeg);
    ctx.fillText(labels.self, coreX, coreY - rc * 2.3 - 9);
    mark('ziel', coreX + rc * 2.3 + 4, coreY);
  }
  if (cPos > 0.2) {
    const p = p0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 8 + p.size * p.scale, 0, TAU);
    ctx.strokeStyle = rgba(palette.target, 0.7 * cPos);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = rgba(palette.target, onWhite ? 0.95 : 0.75 * cPos);
    ctx.fillText(labels.other, p.x, p.y - 14 - p.size * p.scale);
    mark('ziel', p.x + 8 + p.size * p.scale, p.y);
  }

  // --- Röntgenblick: Beschriftungen mit Hinweislinien ------------------------
  if (options.xray) drawXray(ctx, w, h, anchors, options.xray, palette);
}

/** Beschriftet jedes sichtbare Element an seinem Anker; Beschriftungen weichen einander aus. */
function drawXray(ctx: CanvasRenderingContext2D, w: number, h: number, anchors: Partial<Record<SceneElement, Anchor>>, texts: Partial<Record<SceneElement, string>>, palette: (typeof SCENE_INKS)[SceneTheme]) {
  const cx = w / 2;
  const cy = h / 2;
  const placed: Array<{ x0: number; x1: number; y0: number; y1: number }> = [];
  ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  for (const id of SCENE_ELEMENTS) {
    const a = anchors[id];
    const text = texts[id];
    if (!a || !text) continue;
    let dx = a.x - cx;
    let dy = a.y - cy;
    const len = Math.hypot(dx, dy);
    if (len < 4) {
      dx = -0.7;
      dy = -0.7;
    } else {
      dx /= len;
      dy /= len;
    }
    const tw = ctx.measureText(text).width;
    let box = null;
    for (let k = 0; k < 4 && !box; k++) {
      const dist = 26 + k * 16;
      const lx = a.x + dx * dist;
      const ly = a.y + dy * dist;
      const left = dx >= 0;
      const cand = { x0: left ? lx : lx - tw, x1: left ? lx + tw : lx, y0: ly - 8, y1: ly + 8, lx, ly, left };
      const inside = cand.x0 > 4 && cand.x1 < w - 4 && cand.y0 > 4 && cand.y1 < h - 4;
      const free = placed.every((p) => cand.x1 < p.x0 || cand.x0 > p.x1 || cand.y1 < p.y0 || cand.y0 > p.y1);
      if (inside && free) box = cand;
    }
    if (!box) continue;
    placed.push(box);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(box.lx, box.ly);
    ctx.strokeStyle = rgba(palette.annotation, 0.55);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(a.x, a.y, 2.2, 0, TAU);
    ctx.fillStyle = rgba(palette.annotation, 0.9);
    ctx.fill();
    ctx.textAlign = box.left ? 'left' : 'right';
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = rgba(palette.annotationHalo, 0.9);
    ctx.strokeText(text, box.lx + (box.left ? 3 : -3), box.ly);
    ctx.fillStyle = rgba(palette.annotation, 0.97);
    ctx.fillText(text, box.lx + (box.left ? 3 : -3), box.ly);
  }
  ctx.textBaseline = 'alphabetic';
}
