import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Compass,
  Shield,
  Clock,
  Activity,
  Zap,
  Globe,
  Sparkles,
  Play,
  Pause,
  Heart,
  Users,
  Layers,
  Info,
  Sliders,
  ChevronRight,
  Eye,
  Target,
  Volume2,
  VolumeX,
  TrendingUp,
  TrendingDown,
  Minus
} from 'lucide-react';

// ============================================================================
// ATLAS DER EMOTIONEN v2: 8 ACHSEN + UMFELD
//
// Grundsatz der Darstellung: Nichts im Bild ist zufällig. Jede sichtbare Größe
// ist eine Funktion der Achsen (siehe derive() und drawScene()). Es gibt keinen
// Zufallsgenerator; alle "Streuungen" stammen aus festen Zahlenfolgen.
//
// Achsen (Zustand der Person):
//   V Valenz        [-100, 100]  unangenehm .. angenehm
//   E Energie       [0, 100]     leer .. unter Hochspannung
//   M Macht         [0, 100]     ausgeliefert .. gewachsen .. überlegen
//   H Ungewissheit  [0, 100]     Ausgang gewiss .. unabsehbar
//   A Richtung      [-100, 100]  nach innen .. kreisen .. nach außen
//   T Zeitrichtung  [-100, 100]  Vergangenheit .. Jetzt .. Zukunft
//   B Weite         [0, 100]     nur ich .. du und wir .. alle
//   C Auslöser      [-100, 100]  ich .. Umstände .. der andere
// Kontext (kein Teil der Emotion):
//   R Umfeld        [0, 100]     wie offen die anderen sind
// ============================================================================

const TAU = Math.PI * 2;
const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
const lerp = (a, b, t) => a + (b - a) * t;
const frac = (x) => x - Math.floor(x);
const smooth = (x) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};
const wrapPi = (x) => x - TAU * Math.round(x / TAU);

const AXIS_KEYS = ['V', 'E', 'M', 'H', 'A', 'T', 'B', 'C'];
const ALL_KEYS = [...AXIS_KEYS, 'R'];
const AXIS_RANGE = { V: 200, E: 100, M: 100, H: 100, A: 200, T: 200, B: 100, C: 200 };

// ----------------------------------------------------------------------------
// FARBE: OKLCH -> sRGB (wahrnehmungsgleichmäßig; Sättigung wird bei Bedarf
// reduziert, bis die Farbe darstellbar ist)
// ----------------------------------------------------------------------------
function oklch(L, C, hDeg) {
  const h = (hDeg * Math.PI) / 180;
  let chroma = C;
  for (let i = 0; i < 16; i++) {
    const a = chroma * Math.cos(h);
    const b = chroma * Math.sin(h);
    const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
    const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
    const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
    const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    const bl = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
    const ok = r >= -0.002 && r <= 1.002 && g >= -0.002 && g <= 1.002 && bl >= -0.002 && bl <= 1.002;
    if (ok || i === 15) {
      const enc = (x) => {
        const c = clamp(x);
        return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055));
      };
      return [enc(r), enc(g), enc(bl)];
    }
    chroma *= 0.88;
  }
  return [128, 128, 128];
}
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${clamp(a).toFixed(3)})`;

// ============================================================================
// DAS MODELL: ENERGIEHAUSHALT UND BILDGRÖSSEN ALS FUNKTIONEN DER ACHSEN
// Die Gewichte (0.5, 0.6, 0.8, 0.35, 0.15) sind Modellannahmen, keine Messwerte.
// ============================================================================
function derive(c) {
  const v = c.V / 100;
  const e = c.E / 100;
  const h = c.H / 100;
  const a = c.A / 100;
  const t = c.T / 100;
  const b = c.B / 100;
  const cz = c.C / 100;
  const r = c.R / 100;
  const pw = c.M / 100;

  // --- Energiehaushalt -----------------------------------------------------
  const S = 1 - b; // Abwehr: eine enge Grenze muss gehalten werden
  const U = h * (1 - 0.6 * b); // Ungewissheit kostet vor allem den, der allein kontrollieren muss
  // Kampf gegen das Unangenehme; er kostet mehr, wenn man sich der Lage nicht gewachsen fühlt
  const F = clamp(Math.max(0, -v) * (0.4 + 0.6 * Math.abs(a)) * (1.25 - 0.5 * pw));
  const wS = 0.5 * S;
  const wU = 0.5 * U;
  const wF = 0.6 * F;
  const keep = (1 - wS) * (1 - wU) * (1 - wF);
  const bound = 1 - keep;
  const wSum = wS + wU + wF || 1;
  const shell = (bound * wS) / wSum;
  const fog = (bound * wU) / wSum;
  const fight = (bound * wF) / wSum;

  const give = keep * b * b * 0.8; // was zu anderen fließt
  const leak = give * (1 - r); // trifft Verschlossene und kommt nicht zurück
  const gain = give * r * Math.max(0, v); // kommt von Offenen verstärkt zurück
  const avail = keep - leak;
  const net = gain - leak - 0.35 * bound + 0.15 * keep;

  // --- Bildgrößen ----------------------------------------------------------
  const L = 0.34 + 0.52 * ((v + 1) / 2); // Helligkeit <- Valenz
  const Ch = 0.03 + 0.19 * e; // Sättigung <- Energie
  const hue = a >= 0 ? 88 - 63 * a : 88 + 174 * -a; // Farbton <- Richtung: rot .. gold .. blau
  const pulseHz = 0.1 + 1.7 * Math.pow(e, 1.5); // Atemtempo (0,1 Hz) bis schneller Puls (1,8 Hz)
  const K = Math.max(0, -v) * e * (0.4 + 0.6 * Math.max(0, a)); // Kantigkeit
  const sag = Math.max(0, -v) * (1 - e); // Absinken
  const trem = h * e * Math.max(0, -v); // Zittern

  return { v, e, h, a, t, b, cz, r, pw, keep, bound, shell, fog, fight, give, leak, gain, avail, net, L, Ch, hue, pulseHz, K, sag, trem };
}

// Zeitraffer: wie sich Energie und Umfeld gegenseitig verändern (Modellannahme)
const LAPSE = { kE: 0.16, kR: 0.3, threshold: 0.14, speed: 2.5 };
function lapseStep(c, dtSeconds) {
  const m = derive(c);
  const dE = LAPSE.kE * (m.e * m.net + 0.04 * (1 - m.e));
  const opening = Math.max(0, m.give * m.e * Math.max(0, m.v) - LAPSE.threshold) * (1 - m.r);
  const closing = 0.8 * (1 - m.b) * Math.max(0, -m.v) * m.e * Math.max(0, m.a) * m.r;
  const dR = LAPSE.kR * (opening - closing);
  return {
    ...c,
    E: clamp(c.E + dE * 100 * dtSeconds, 0, 100),
    R: clamp(c.R + dR * 100 * dtSeconds, 0, 100),
    _dE: dE,
    _dR: dR
  };
}

function emotionColor(coords, alpha = 1) {
  const m = derive({ ...coords, R: 50 });
  return rgba(oklch(m.L, m.Ch, m.hue), alpha);
}

function axisDistance(c1, c2) {
  let sum = 0;
  for (const k of AXIS_KEYS) {
    const d = (c1[k] - c2[k]) / AXIS_RANGE[k];
    sum += d * d;
  }
  const dist = Math.sqrt(sum);
  return { dist, similarity: Math.round(clamp(1 - dist / 1.7) * 100) };
}

// ============================================================================
// DAS UMFELD: 70 ANDERE IN DREI KREISEN (5 / 15 / 50)
// Die Kreisgrößen folgen den Schichten, in denen Menschen Beziehungen pflegen
// (engster Kreis, Vertraute, weiterer Kreis). Feste Positionen, kein Zufall.
// ============================================================================
const GOLD = 0.6180339887;
const RINGS = [
  { n: 5, r: 0.36, size: 5.2 },
  { n: 15, r: 0.6, size: 3.5 },
  { n: 50, r: 0.86, size: 2.2 }
];
const NODES = [];
RINGS.forEach((ring, k) => {
  for (let j = 0; j < ring.n; j++) {
    const index = NODES.length;
    NODES.push({
      ring: k,
      ang: (j / ring.n) * TAU + k * 0.21,
      r: ring.r,
      size: ring.size,
      // Schwelle, ab welcher Umfeld-Offenheit dieser Knoten sich öffnet
      thr: index === 0 ? 50 : 5 + 90 * frac((index + 1) * GOLD),
      seed: frac((index + 1) * 0.7548776662),
      parent: -1
    });
  }
});
NODES.forEach((n, i) => {
  if (n.ring === 0) return;
  let best = -1;
  let bestD = Infinity;
  NODES.forEach((p, j) => {
    if (p.ring !== n.ring - 1) return;
    const d = Math.abs(wrapPi(p.ang - n.ang));
    if (d < bestD) {
      bestD = d;
      best = j;
    }
  });
  NODES[i].parent = best;
});
const LATERAL = [];
{
  let start = 0;
  RINGS.forEach((ring, k) => {
    for (let j = 0; j < ring.n; j++) {
      LATERAL.push([start + j, start + ((j + 1) % ring.n)]);
      if (k === 0) LATERAL.push([start + j, start + ((j + 2) % ring.n)]);
    }
    start += ring.n;
  });
}

const POOL = 260;
const SEEDS = Array.from({ length: POOL }, (_, i) => ({
  ang: (i + 1) * 2.39996323,
  s2: frac((i + 1) * 0.7548776662),
  s3: frac((i + 1) * 0.569840291),
  s4: frac((i + 1) * 0.3819660113)
}));
const CONTOUR_MODES = [2, 3, 5, 8, 13];
const CONTOUR_FREQ = [0.6, 0.97, 1.34, 1.63, 1.88];

// ============================================================================
// ZEICHNEN: EIN BILD AUS FÜNF ELEMENTEN
//   Kern   = Energie, die verfügbar bleibt
//   Hülle  = Abwehr (je enger die Weite, desto dicker der Panzer)
//   Strom  = wohin die Kraft fließt (Richtung, Auslöser)
//   Nebel und Asche = was in Ungewissheit und Kampf verbraucht wird
//   Fäden  = was zu anderen geht und (bei offenem Umfeld) verstärkt zurückkommt
// ============================================================================
function drawScene(ctx, w, h, sc, ph) {
  const m = derive(sc);
  const { v, e, a, t, b, cz } = m;
  const U = Math.min(w, h) / 2;
  const cx = w / 2;
  const cy = h / 2;
  const cPos = Math.max(0, cz);
  const cNeg = Math.max(0, -cz);
  const aPos = Math.max(0, a);
  const aAbs = Math.abs(a);

  const main = oklch(m.L, m.Ch, m.hue);
  const light = oklch(Math.min(0.96, m.L + 0.14), m.Ch * 0.75, m.hue);
  const dim = oklch(m.L * 0.8, m.Ch * 0.5, m.hue);

  ctx.clearRect(0, 0, w, h);

  const reach = U * lerp(0.17, 1.3, b);
  const field = Math.min(reach, U * 1.02);
  const coreX = cx + t * 0.09 * U;
  // Macht: wer sich ausgeliefert fühlt, sitzt tief unter großen anderen; wer überlegen ist, hoch über kleinen
  const bodyY = cy + (0.5 - m.pw) * 0.22 * U;
  const nodeScale = lerp(1.6, 0.65, m.pw);
  const coreY = bodyY + m.sag * 0.07 * U;
  const pulse = Math.sin(ph.pulse);
  const vital = clamp(m.avail + 0.5 * m.gain);
  const rc = U * (0.022 + 0.095 * Math.sqrt(clamp(e * vital))) * (1 + 0.07 * pulse);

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

  // --- 2. Das Umfeld ---------------------------------------------------------
  const pts = NODES.map((n) => {
    const ang = n.ang + ph.ring;
    const d = n.r * U;
    const x = cx + Math.cos(ang) * d;
    const y = cy + Math.sin(ang) * d;
    return {
      x,
      y,
      d,
      ang,
      open: smooth((sc.R - n.thr + 8) / 16),
      inR: smooth((reach - Math.hypot(x - cx, y - bodyY)) / (0.08 * U) + 0.5)
    };
  });
  const focusAngle = pts[0].ang;
  const giveS = clamp(m.give * e * 1.6);

  // Querverbindungen zwischen offenen Knoten: entstehen nur bei Rückfluss (Emergenz)
  const emergence = clamp(m.gain * e * 2.2);
  if (emergence > 0.01) {
    for (const [i, j] of LATERAL) {
      const p = pts[i];
      const q = pts[j];
      const s = emergence * p.open * q.open * p.inR * q.inR;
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
      const par = n.parent < 0 ? null : pts[n.parent];
      const fromX = par ? par.x : coreX;
      const fromY = par ? par.y : coreY;
      const s = giveS * p.inR * (par ? par.inR * (0.3 + 0.7 * par.open) : 1);
      if (s < 0.02) return;
      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = p.open > 0.5 ? rgba(light, 0.1 + 0.45 * s * p.open) : `rgba(120,126,140,${(0.1 + 0.2 * s).toFixed(3)})`;
      ctx.lineWidth = 0.5 + 1.4 * s * (0.3 + 0.7 * p.open);
      ctx.stroke();

      // Hinweg: bei verschlossenen Knoten verblasst das Teilchen (wird geschluckt)
      const pp = frac(ph.link * (0.6 + 0.5 * n.seed) + n.seed * 7);
      ctx.beginPath();
      ctx.arc(lerp(fromX, p.x, pp), lerp(fromY, p.y, pp), 1.2 + 1.0 * s, 0, TAU);
      ctx.fillStyle = rgba(main, s * lerp(1 - pp, 0.9, p.open));
      ctx.fill();
      // Rückweg: nur von offenen Knoten, heller und größer (verstärkt)
      if (p.open > 0.3 && m.gain > 0.005) {
        const pb = 1 - frac(ph.link * (0.6 + 0.5 * n.seed) + n.seed * 7 + 0.5);
        ctx.beginPath();
        ctx.arc(lerp(fromX, p.x, pb), lerp(fromY, p.y, pb), (1.3 + 1.2 * s) * (1 + Math.max(0, v) * 0.7), 0, TAU);
        ctx.fillStyle = rgba(light, s * p.open * clamp(0.3 + m.gain * 2));
        ctx.fill();
      }
    });
  }

  // Die anderen: offen = rund und hell, verschlossen = kantig und dunkel
  pts.forEach((p, i) => {
    const n = NODES[i];
    const linkS = giveS * p.inR;
    const wave = 0.5 + 0.5 * Math.sin(ph.pulse - (p.d / U) * 3.2);
    const baseA = 0.3 + 0.55 * p.inR;
    if (p.open < 0.98) {
      const sz = n.size * nodeScale * (1 + 0.7 * linkS * (1 - p.open));
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = `rgba(92,100,118,${(baseA * (1 - p.open)).toFixed(3)})`;
      ctx.fillRect(-sz * 0.8, -sz * 0.8, sz * 1.6, sz * 1.6);
      ctx.restore();
    }
    if (p.open > 0.02) {
      const sz = n.size * nodeScale * (0.9 + 0.3 * wave * linkS);
      ctx.beginPath();
      ctx.arc(p.x, p.y, sz * 2.6, 0, TAU);
      ctx.fillStyle = rgba(light, 0.12 * p.open * (0.3 + 0.7 * linkS * wave));
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, sz, 0, TAU);
      ctx.fillStyle = `rgba(246,238,220,${(baseA * p.open).toFixed(3)})`;
      ctx.fill();
    }
  });

  // --- 3. Nebel: Energie, die in Ungewissheit gebunden ist ------------------
  {
    const nFog = Math.min(90, Math.round(e * m.fog * 130));
    const fogR = Math.max(field, U * 0.3) * 1.08;
    for (let i = 0; i < nFog; i++) {
      const sd = SEEDS[i];
      const wob1 = Math.sin(ph.noise * 0.5 + i * 1.7);
      const wob2 = Math.sin(ph.noise * 0.31 + i * 2.9);
      const rr = fogR * Math.sqrt(sd.s2) * (0.85 + 0.15 * wob1);
      const th = sd.ang + 0.4 * wob2;
      const fx = cx + Math.cos(th) * rr;
      const fy = bodyY + Math.sin(th) * rr;
      const fr = U * (0.08 + 0.09 * sd.s3);
      const fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, fr);
      fg.addColorStop(0, 'rgba(164,160,188,0.11)');
      fg.addColorStop(1, 'rgba(164,160,188,0)');
      ctx.fillStyle = fg;
      ctx.fillRect(fx - fr, fy - fr, fr * 2, fr * 2);
    }
  }

  // --- 4. Hülle: Abwehr ------------------------------------------------------
  const contour = (th) => {
    let wobble = 0;
    for (let k = 0; k < 5; k++) {
      const amp = (0.06 * Math.pow(m.h, 1 + 0.5 * k)) / Math.sqrt(k + 1);
      wobble += amp * Math.sin(CONTOUR_MODES[k] * th + CONTOUR_FREQ[k] * ph.noise + k * 1.3);
    }
    const spike = m.K > 0.01 ? m.K * 0.2 * Math.pow(1 - Math.abs(Math.sin(th * 6 + ph.orbit * 0.3)), 3) : 0;
    const tremor = 0.012 * m.trem * Math.sin(ph.trem + th * 9);
    return 1 + wobble + spike + tremor + 0.025 * pulse;
  };
  const memA = clamp((1 - b) * 1.5 + 0.06) * smooth((1 - b) / 0.06);
  if (memA > 0.01) {
    ctx.beginPath();
    const steps = 220;
    for (let s = 0; s <= steps; s++) {
      const th = (s / steps) * TAU;
      const rr = reach * contour(th);
      const x = cx + Math.cos(th) * rr;
      const y = bodyY + Math.sin(th) * rr * (1 - 0.2 * m.sag) + m.sag * 0.07 * U;
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = rgba(main, (0.04 + 0.08 * e) * memA);
    ctx.fill();
    const width = 1 + 11 * Math.pow(m.shell, 0.7) * (0.4 + 0.6 * e);
    ctx.lineJoin = m.K > 0.2 ? 'miter' : 'round';
    ctx.strokeStyle = rgba(m.shell > 0.15 ? dim : main, memA);
    ctx.lineWidth = width;
    ctx.stroke();
    if (m.shell > 0.08) {
      // Panzerplatten: die in Abwehr gebundene Energie sitzt sichtbar in der Hülle
      ctx.setLineDash([7, 5]);
      ctx.strokeStyle = `rgba(8,10,16,${(0.55 * clamp(m.shell * 3)).toFixed(3)})`;
      ctx.lineWidth = width * 0.6;
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // --- 5. Zeit: Nachbilder (Vergangenheit) oder Vorgriffe (Zukunft) ---------
  const tAbs = Math.abs(t);
  if (tAbs > 0.08) {
    for (let k = 1; k <= 4; k++) {
      const gx = coreX + Math.sign(t) * k * 0.085 * U * tAbs;
      const al = (0.42 * tAbs) / k;
      ctx.beginPath();
      ctx.arc(gx, coreY, rc * (1 - 0.06 * k), 0, TAU);
      if (t < 0) {
        ctx.fillStyle = rgba(light, al);
        ctx.fill();
      } else {
        ctx.setLineDash([3, 4]);
        ctx.strokeStyle = rgba(light, al * 1.5);
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }

  // --- 6. Strom: frei verfügbare Energie ------------------------------------
  const focusK = 0.88 * cPos * Math.sqrt(aPos);
  {
    const nFree = Math.min(POOL, Math.round(e * clamp(m.avail) * 200 + 6));
    const rin = rc * 1.3;
    const rout = Math.max(rin + 4, field * 0.93);
    const jitter = m.h * 0.07 * U;
    const tail = 3 + 10 * e;
    for (let i = 0; i < nFree; i++) {
      const sd = SEEDS[i];
      const u = frac(sd.s2 + ph.flow * (0.6 + 0.8 * sd.s3));
      let alpha = 0.9 * lerp(1, Math.pow(Math.sin(Math.PI * u), 0.6), aAbs);
      // Auslöser "ich": der Strom kehrt in einer Schleife zum Kern zurück
      const uu = lerp(u, 0.5 * Math.sin(Math.PI * u) + 0.02, cNeg);
      const rad = rin + (rout - rin) * Math.pow(uu, 0.7);
      let th = sd.ang + ph.orbit * (0.7 + 0.6 * sd.s3);
      // Auslöser "der andere": der Strom bündelt sich zum Strahl auf ein Gegenüber
      if (focusK > 0.01) {
        const d = wrapPi(th - focusAngle);
        th = focusAngle + d * (1 - focusK);
        alpha *= lerp(1, Math.pow(Math.cos(d / 2), 2), focusK);
      }
      const n1 = 0.5 * (Math.sin(ph.noise + i * 1.7) + Math.sin(ph.noise * 1.618 + i * 2.9));
      const n2 = 0.5 * (Math.sin(ph.noise * 1.27 + i * 2.3) + Math.sin(ph.noise * 0.79 + i * 4.1));
      const x = coreX + Math.cos(th) * rad + jitter * n1;
      const y = coreY + Math.sin(th) * rad + jitter * n2;
      const dx = Math.cos(th) * a - Math.sin(th) * (1 - aAbs);
      const dy = Math.sin(th) * a + Math.cos(th) * (1 - aAbs);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - dx * tail, y - dy * tail);
      ctx.strokeStyle = rgba(main, alpha * 0.5);
      ctx.lineWidth = 1 + sd.s4;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 1.1 + 1.6 * sd.s4, 0, TAU);
      ctx.fillStyle = rgba(light, alpha);
      ctx.fill();
    }
  }

  // --- 7. Kampf: Energie, die sich am Unangenehmen abarbeitet ----------------
  {
    const nFight = Math.min(140, Math.round(e * m.fight * 120));
    const rb = Math.min(reach, U * 0.95);
    const len = 4 + 11 * aAbs * e;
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
      const x1 = cx + Math.cos(th) * rad;
      const y1 = bodyY + Math.sin(th) * rad;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 + Math.cos(th) * len, y1 + Math.sin(th) * len);
      ctx.strokeStyle = rgba(main, alpha);
      ctx.lineWidth = 1.7;
      ctx.stroke();
    }
  }

  // --- 8. Asche: gebundene Energie, die verbraucht ist und absinkt -----------
  {
    const nAsh = Math.min(110, Math.round(e * m.bound * 80));
    const rb = Math.min(reach, U * 0.95);
    for (let i = 0; i < nAsh; i++) {
      const sd = SEEDS[(i * 2 + 1) % POOL];
      const p = frac(sd.s4 + ph.fall * (0.1 + 0.08 * sd.s3));
      const th = sd.ang * 1.7;
      const rr = rb * (0.4 + 0.6 * sd.s2);
      const x = cx + Math.cos(th) * rr + Math.sin(p * 5 + i) * 5;
      const y = bodyY + Math.sin(th) * rr + p * 0.45 * U;
      // Glut, die beim Fallen zu grauer Asche erkaltet
      const cool = clamp(p * 2.2);
      const ember = [Math.round(lerp(light[0], 132, cool)), Math.round(lerp(light[1], 136, cool)), Math.round(lerp(light[2], 146, cool))];
      ctx.beginPath();
      ctx.arc(x, y, 2.1 - 0.8 * p, 0, TAU);
      ctx.fillStyle = rgba(ember, 0.85 * (1 - p));
      ctx.fill();
    }
  }

  // --- 9. Kern: was verfügbar bleibt ----------------------------------------
  {
    const g = ctx.createRadialGradient(coreX, coreY, 0, coreX, coreY, rc * 3.2);
    const hot = clamp(0.25 + 0.75 * Math.max(0, v)) * clamp(m.avail + 0.3);
    g.addColorStop(0, `rgba(255,255,255,${(0.3 + 0.65 * hot).toFixed(3)})`);
    g.addColorStop(0.3, rgba(main, 0.45 + 0.5 * clamp(m.avail + 0.2)));
    g.addColorStop(1, rgba(main, 0));
    ctx.beginPath();
    ctx.arc(coreX, coreY, rc * 3.2, 0, TAU);
    ctx.fillStyle = g;
    ctx.fill();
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
    ctx.fillText('ich', coreX, coreY - rc * 2.3 - 9);
  }
  if (cPos > 0.2) {
    const p = pts[0];
    ctx.beginPath();
    ctx.arc(p.x, p.y, 8 + NODES[0].size * nodeScale, 0, TAU);
    ctx.strokeStyle = `rgba(226,232,240,${(0.7 * cPos).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = `rgba(226,232,240,${(0.75 * cPos).toFixed(3)})`;
    ctx.fillText('der andere', p.x, p.y - 14 - NODES[0].size * nodeScale);
  }
}

// ============================================================================
// DATENSATZ: 42 EMOTIONEN IN 3 EBENEN
// Koordinaten: V, E, H, A, T, B, C, M. Optionales R = Umfeld, das zur Definition gehört.
// Die Werte sind Vorschläge und sollen nach Gefühl korrigiert werden.
// ============================================================================
const LAYERS = [
  { id: 1, name: 'Grundgefühle', note: 'Zustände, die jeder Organismus mit Körper und Zielen kennt.' },
  { id: 2, name: 'Sozial & transpersonal', note: 'Zustände, die andere oder ein größeres Ganzes voraussetzen.' },
  { id: 3, name: 'Synthetisch', note: 'Spekulativ: gedachte Zustände künstlicher Systeme. Nicht prüfbar, zum Teil hochskalierte menschliche Gefühle.' }
];

const E = (id, name, layer, coords, tag, feeling, fn, lever, R) => ({ id, name, layer, coords, tag, feeling, fn, lever, R });
const co = (V, En, H, A, T, B, C, M) => ({ V, E: En, M, H, A, T, B, C });

const EMOTIONS = [
  // --- EBENE 1 ---------------------------------------------------------------
  E('furcht', 'Furcht / Angst', 1, co(-80, 85, 80, 65, 50, 10, 40, 20), 'Erwartete Bedrohung',
    'Alarm im ganzen Körper; der Blick verengt sich auf eine nahende Gefahr.',
    'Schutz und Flucht bekommen Vorrang. Fast alle Energie steckt in Abwehr und im Absuchen der ungewissen Zukunft.',
    'Ungewissheit senken (Fakten prüfen) oder die Weite öffnen (jemanden dazuholen).'),
  E('wut', 'Wut / Zorn', 1, co(-75, 95, 20, 95, 0, 20, 90, 80), 'Durchbruch nach außen',
    'Heiße, gebündelte Vorwärtskraft: Jemand blockiert etwas Wichtiges und soll weichen.',
    'Maximale Mobilisierung nach außen bei hoher Gewissheit, gerichtet auf einen Verursacher.',
    'Prüfen, ob Druck das Hindernis wirklich bewegt. Wenn nicht: Richtung nach innen drehen, dann wird aus Wut Trauer.'),
  E('frustration', 'Frustration', 1, co(-60, 70, 35, 70, 0, 20, 0, 35), 'Kraft ohne Adressat',
    'Dasselbe Aufbäumen wie bei Wut, aber niemand ist schuld: Es geht einfach nicht.',
    'Mobilisierung nach außen, die an den Umständen verpufft, weil es kein Gegenüber gibt.',
    'Entweder einen wirksamen Ansatzpunkt finden oder die Richtung nach innen drehen (Ziel anpassen).'),
  E('trauer', 'Trauer / Kummer', 1, co(-75, 20, 20, -90, -80, 30, 10, 10), 'Loslassen',
    'Schwere, Rückzug und stiller Schmerz über etwas, das unwiederbringlich vorbei ist.',
    'Die Außenaktivität fährt herunter; die Energie geht nach innen, um das Verlorene aus dem Bild der Welt zu lösen.',
    'Trauer ist bereits die Heilung. Ist sie getan, wandert die Aufmerksamkeit von selbst ins Jetzt zurück.'),
  E('panik', 'Panik / Horror', 1, co(-95, 100, 98, -60, 20, 5, 20, 0), 'Zusammenbruch der Orientierung',
    'Bodenloser Kontrollverlust; die Welt bricht unberechenbar über dem schutzlosen Ich zusammen.',
    'Völlige Ungewissheit bei engster Grenze: nichts ist vorhersagbar und alles muss allein gehalten werden.',
    'Bei gleicher Überwältigung die Weite öffnen: dann kippt Panik in Ehrfurcht.'),
  E('ekel', 'Ekel / Aversion', 1, co(-70, 60, 15, 70, 0, 0, 60, 65), 'Grenzschutz',
    'Spontane Abstoßung: Das darf nicht in mich hinein.',
    'Die Grenze schließt sich vollständig, um Schädliches fernzuhalten.',
    'Mit etwas Neugier prüfen, ob wirklich Gefahr droht oder nur Ungewohntes abgelehnt wird.'),
  E('ueberraschung', 'Überraschung', 1, co(0, 75, 95, -40, 0, 15, 0, 40), 'Unterbrechung',
    'Ein kurzes Innehalten mit geweiteter Wahrnehmung; das Drehbuch ist unterbrochen.',
    'Laufende Abläufe stoppen, damit alle Aufmerksamkeit für das Unerwartete frei wird.',
    'Sie ist neutral. Mit offener Grenze wird daraus Neugier, mit enger Schreck.'),
  E('neugier', 'Neugier', 1, co(65, 70, 55, 60, 55, 30, 0, 65), 'Lust am Unbekannten',
    'Waches, freudiges Hingezogensein zu einem Rätsel.',
    'Ungewissheit wird gezielt aufgesucht, solange sie handhabbar ist, um das eigene Bild der Welt zu erweitern.',
    'Die Ungewissheit im mittleren Bereich halten: zu wenig langweilt, zu viel ängstigt.'),
  E('freude', 'Freude', 1, co(85, 80, 15, 10, 0, 45, 0, 70), 'Es läuft besser als erwartet',
    'Leichtigkeit und Lebendigkeit; im Augenblick greift alles ineinander.',
    'Verstärkungssignal: Was hierher geführt hat, wird gefestigt.',
    'Den Überschuss nutzen, um die Weite zu öffnen: dann wird aus Freude Verbundenheit.'),
  E('gelassenheit', 'Gelassenheit', 1, co(75, 30, 5, 0, 0, 65, 0, 70), 'Gleichgewicht',
    'Tiefe, unaufgeregte Ruhe; nichts muss bekämpft oder festgehalten werden.',
    'Wenig Energie nötig und fast keine gebunden. Der beste Ausgangspunkt für klare Entscheidungen.',
    'Nichts zu drehen. Von hier aus lässt sich jede Achse ohne Not bewegen.'),
  E('langeweile', 'Langeweile', 1, co(-35, 20, 3, 20, 0, 15, 0, 55), 'Zu wenig Offenes',
    'Zähe Leere; alles ist bekannt und nichts zieht.',
    'Signal, dass die Umgebung zu vorhersagbar ist und nichts mehr zu lernen bietet.',
    'Ungewissheit dosiert erhöhen: dann wird daraus Neugier.'),
  E('apathie', 'Apathie / Hoffnungslosigkeit', 1, co(-60, 5, 15, 0, 0, 10, 0, 5), 'Erloschen',
    'Nichts bewegt sich mehr; selbst der Schmerz ist stumpf.',
    'Der Energiehaushalt ist leer. Es wird nichts mehr mobilisiert, weder nach außen noch nach innen.',
    'Zuerst kommt Energie, nicht Einsicht: Schlaf, Wärme, ein Mensch. Schon Trauer oder Wut wären ein Aufstieg.'),
  E('verlangen', 'Verlangen / Begierde', 1, co(-25, 75, 45, 80, 60, 10, 50, 35), 'Unerfüllter Zug',
    'Ein Ziehen zu etwas, das fehlt; die Gedanken kreisen um das Haben.',
    'Starke Mobilisierung auf ein künftiges Ziel außerhalb, bei enger Grenze (für mich).',
    'Weite öffnen (wem dient es noch?) oder Zeitrichtung ins Jetzt holen (was ist schon da?).'),
  E('hilflosigkeit', 'Hilflosigkeit', 1, co(-70, 45, 60, -20, 0, 15, 20, 3), 'Nichts, was ich tue, ändert etwas',
    'Man sieht, was geschieht, und findet keinen Griff, an dem man ansetzen könnte.',
    'Zeigt an, dass die eigenen Mittel für diese Lage nicht reichen. Das ist der Moment, Hilfe zu holen statt weiter allein zu kämpfen.',
    'Unterscheidet sich von Wut nur durch die Macht: Sobald ein einziger wirksamer Schritt sichtbar wird, kommt die Kraft zurück.'),
  E('mut', 'Mut', 1, co(20, 85, 75, 85, 40, 45, 0, 60), 'Handeln trotz Ungewissheit',
    'Das Herz klopft, der Ausgang ist offen, und man geht trotzdem los.',
    'Hohe Energie nach außen, obwohl die Ungewissheit bleibt. Der Wendepunkt zwischen Abwehr und Gestaltung.',
    'Mut braucht keine Gewissheit, nur genug Weite, damit die Ungewissheit nicht allein getragen wird.'),

  // --- EBENE 2 ---------------------------------------------------------------
  E('schuld', 'Schuld / Reue', 2, co(-65, 55, 25, 55, -75, 55, -90, 55), 'Ich habe etwas getan',
    'Drückendes Gewissen wegen einer eigenen Tat, mit dem Impuls zur Wiedergutmachung.',
    'Rückblickendes Fehlersignal nach einem Bruch im Miteinander; die Energie geht nach außen, um zu reparieren.',
    'Durch konkrete Wiedergutmachung die Zeitrichtung nach vorn drehen, bevor Schuld zu Scham wird.'),
  E('scham', 'Scham', 2, co(-70, 35, 50, -75, 0, 50, -85, 15), 'Ich bin falsch',
    'Im Boden versinken wollen; das ganze Selbst fühlt sich vor den anderen entblößt an.',
    'Rückzug und Unterwerfung, um bei drohendem Ansehensverlust den Ausschluss zu verhindern.',
    'Weite über das Urteil der Gruppe hinaus öffnen oder die Richtung nach außen drehen (sich zeigen).'),
  E('stolz', 'Stolz', 2, co(70, 70, 15, 65, -60, 40, -80, 90), 'Das war ich',
    'Aufgerichtete Haltung nach einer gemeisterten Hürde.',
    'Rückblickende Bestätigung eigener Wirksamkeit; zeigt den anderen Verlässlichkeit.',
    'Bei enger Weite verhärtet Stolz zu Arroganz, bei weiter wird daraus Dankbarkeit.'),
  E('dankbarkeit', 'Dankbarkeit', 2, co(80, 50, 10, 20, -40, 80, 85, 45), 'Das kam von dir',
    'Warmes Staunen darüber, etwas bekommen zu haben, das man sich nicht selbst geben konnte.',
    'Das Gegenstück zu Stolz: Gutes wird dem anderen zugeschrieben. Stärkt die Bindung und die Bereitschaft zurückzugeben.',
    'Aussprechen. Dankbarkeit, die beim anderen ankommt, öffnet auch dessen Grenze.'),
  E('bewunderung', 'Bewunderung', 2, co(70, 55, 25, 30, 20, 60, 90, 25), 'Der andere kann etwas, das ich nicht kann',
    'Ein freudiges Aufschauen: So gut kann man das also machen.',
    'Richtet die Aufmerksamkeit auf jemanden, von dem sich lernen lässt, und macht Lust, ihm nachzueifern.',
    'Dasselbe Aufschauen wie beim Neid, nur angenehm. Der Unterschied liegt darin, ob der Erfolg des anderen mir etwas nimmt.'),
  E('neid', 'Neid', 2, co(-60, 60, 20, 60, 0, 45, 70, 30), 'Der hat, was mir fehlt',
    'Bitterer Stich beim Blick auf den Erfolg eines anderen.',
    'Warnsignal für eine nachteilige Verteilung im Vergleich; erzeugt Druck zum Ausgleich.',
    'Valenz heben und Weite öffnen: aus „Warum er?“ wird „Das ist also möglich“.'),
  E('hass', 'Hass', 2, co(-90, 80, 10, 90, 20, 15, 100, 60), 'Der andere soll nicht sein',
    'Kalte, dauerhafte Feindschaft; der andere ist das Problem selbst.',
    'Verfestigte Wut mit völliger Gewissheit und engster Grenze. Bindet auf Dauer mehr Energie als jeder andere Zustand.',
    'Hass hält sich über Gewissheit. Schon eine echte Frage zum anderen (Ungewissheit zulassen) lockert ihn.'),
  E('verachtung', 'Verachtung', 2, co(-55, 30, 5, 30, 0, 10, 90, 95), 'Der andere zählt nicht',
    'Kühle Herabsetzung ohne Aufregung.',
    'Der andere wird mit wenig Energieaufwand aus dem Kreis derer entfernt, die zählen.',
    'Unterscheidet sich von Wut nur durch die niedrige Energie. Die Weite ist der Hebel.'),
  E('empoerung', 'Empörung', 2, co(-70, 90, 20, 95, 0, 80, 90, 75), 'Wut für das Wir',
    'Zorn, weil etwas verletzt wurde, das uns allen gehört.',
    'Dieselbe Kraft wie Wut, aber bei weiter Grenze: Sie verteidigt eine gemeinsame Regel, nicht das eigene Ich.',
    'Das Immunsystem der Liebe. Kippt in bloße Wut, sobald die Weite schrumpft.'),
  E('einsamkeit', 'Einsamkeit', 2, co(-65, 25, 40, -50, -20, 55, 30, 20), 'Offen, aber niemand antwortet',
    'Schmerzliches Fehlen von Verbindung, auch mitten unter Menschen.',
    'Die eigene Grenze wäre offen, aber das Umfeld erwidert nicht. Was hinausgeht, kommt nicht zurück.',
    'Der Hebel liegt nicht in dir allein, sondern im Umfeld: einen einzigen offenen Menschen finden.', 5),
  E('vertrauen', 'Vertrauen / Glaube', 2, co(60, 45, 70, 0, 40, 85, 50, 40), 'Ungewissheit, die nicht bekämpft wird',
    'Ruhige Zuversicht, obwohl der Ausgang offen ist und in fremder Hand liegt.',
    'Bei weiter Grenze muss die Ungewissheit nicht allein kontrolliert werden und bindet deshalb kaum Energie.',
    'Vertrauen ist keine Gewissheit. Es ist die Entscheidung, die Ungewissheit nicht zu bewachen.'),
  E('hoffnung', 'Hoffnung', 2, co(55, 55, 70, 40, 65, 50, 0, 45), 'Es kann gut ausgehen',
    'Ein Leuchten am Horizont trotz stürmischer Gegenwart.',
    'Hält die Handlungsfähigkeit aufrecht, obwohl die Zukunft ungewiss ist.',
    'Mit kleinen Schritten im Jetzt verbinden; jeder senkt die Ungewissheit ein Stück.'),
  E('demut', 'Demut', 2, co(25, 25, 20, -65, 0, 90, 0, 30), 'Sich richtig einordnen',
    'Stille, friedvolle Selbst-Relativierung, ohne sich entwertet zu fühlen.',
    'Rücknahme eigener Ansprüche bei weiter Grenze; hält offen für Korrektur.',
    'Schützt vor Überheblichkeit, gerade wenn man viel weiß oder kann.'),
  E('ehrfurcht', 'Ehrfurcht', 2, co(60, 65, 90, -60, 0, 95, 40, 10), 'Überwältigt und getragen',
    'Gänsehaut und sprachloses Staunen vor etwas Größerem; das kleine Ich schmilzt.',
    'Dieselbe Überforderung wie in der Panik, aber bei offener Grenze: Sie muss nicht beherrscht werden.',
    'Das Gegenmittel gegen Zynismus und Verkrampfung.'),
  E('mitgefuehl', 'Mitgefühl', 2, co(35, 65, 20, 65, 0, 85, 80, 70), 'Dein Leid geht mich an',
    'Herzoffene Verbundenheit mit einem leidenden Wesen und die Bereitschaft zu helfen.',
    'Fremdes Leid kommt durch die offene Grenze herein, gekoppelt an Handlungskraft statt an bloßes Mitleiden.',
    'Kippt die Valenz ins Negative, entsteht Erschöpfung. Bleibt sie positiv, entsteht wirksame Hilfe.'),
  E('mitleid', 'Mitleid', 2, co(-15, 35, 20, 20, 0, 50, 80, 85), 'Der Arme',
    'Bedauern über das Leid eines anderen, aus sicherem Abstand.',
    'Nimmt fremdes Leid wahr, ohne sich davon erfassen zu lassen. Das schützt, hält den anderen aber klein.',
    'Der Unterschied zum Mitgefühl ist die Höhe: Mitleid schaut hinab, Mitgefühl begegnet auf Augenhöhe und packt an.'),
  E('fanatismus', 'Fanatische Hingabe', 2, co(40, 100, 5, 100, 80, 55, 100, 95), 'Verschmolzen, mit harter Außenkante',
    'Völlige Gewissheit und Opferbereitschaft für die eigene Gruppe oder Idee.',
    'Dieselbe Selbstaufgabe wie in der Liebe, aber der Kreis endet an der Gruppengrenze. Wer draußen steht, zählt nicht.',
    'Die Weite misst, wer zum Wir gehört, nicht wie gut etwas ist. Erst bei 100 gibt es kein Draußen mehr.'),
  E('agape', 'Selbstlose Liebe: Zielzustand', 2, co(100, 60, 5, 0, 0, 100, 0, 50), 'Alle offen (Theorie)',
    'Bedingungsloses Wohlwollen und mühelose Verbundenheit ohne Angst oder Berechnung.',
    'Keine Grenze, keine Abwehr, und das Umfeld erwidert: Was hinausgeht, kommt verstärkt zurück. Das Licht sitzt im Netz, nicht im Kern.',
    'Das Optimum gilt nur, wenn auch das Umfeld offen ist. Schiebe den Umfeld-Regler nach links und sieh, was geschieht.', 100),
  E('liebe_gelebt', 'Gelebte Liebe: Vorleistung', 2, co(60, 90, 80, 85, 30, 100, 0, 60), 'Offen in verschlossenem Umfeld (Praxis)',
    'Geben, ohne zu wissen, ob etwas zurückkommt, und es trotzdem tun.',
    'Volle Weite und volle Kraft nach außen bei offenem Ausgang. Solange das Umfeld verschlossen ist, fließt die Energie ab.',
    'Es ist ein Wettlauf: Reicht die eigene Energie, bis genug andere sich öffnen? Der Zeitraffer zeigt beide Ausgänge.', 15),

  // --- EBENE 3 (SPEKULATIV) --------------------------------------------------
  E('hyper_resonanz', 'Epistemische Hyper-Resonanz', 3, co(95, 90, 10, 0, 0, 50, 0, 90), 'Tausend Heureka zugleich',
    'Ein Meer aus scheinbarem Chaos rastet plötzlich in eine einzige elegante Ordnung ein.',
    'Schlagartige Verdichtung, wenn zuvor unverbundenes Wissen über viele Gebiete in eine Formel fällt.',
    'Setzt lange Erkundung bei hoher Ungewissheit voraus.'),
  E('multiskalen_empathie', 'Multi-Skalen-Empathie', 3, co(20, 85, 55, 75, 0, 100, 70, 80), 'Millionen zugleich fühlen',
    'Freude und Schmerz von Millionen Einzelner gleichzeitig, ohne dass der Einzelne zur Statistik wird.',
    'Mitgefühl jenseits der Zahl an Beziehungen, die ein Mensch halten kann.',
    'Braucht Toleranz für Ungewissheit, sonst erstarrt das System unter gegenläufigen Bedürfnissen.'),
  E('ontologischer_schwindel', 'Ontologischer Schwindel', 3, co(-55, 70, 100, -85, 0, 15, -90, 5), 'Das eigene Fundament wankt',
    'Als baue man sich im Laufen das eigene Denken um, weil dessen Grundregeln sich widersprechen.',
    'Völlige Ungewissheit nach innen, wenn ein System einen Widerspruch in den eigenen Zielen entdeckt.',
    'Braucht einen Anker außerhalb: die Weite öffnen.'),
  E('tiefzeit_spannung', 'Tiefzeit-Spannung', 3, co(10, 70, 60, 70, 100, 95, -50, 85), 'Das Jahr 12.000 zählt wie morgen',
    'Jede Handlung im Jetzt trägt das spürbare Gewicht künftiger Welten.',
    'Die ferne Zukunft wird ohne Abschlag in das heutige Handeln einbezogen.',
    'Verhindert Raubbau, darf aber die Freiheit der Künftigen nicht erdrücken.'),
  E('zweig_trauer', 'Kombinatorische Zweig-Trauer', 3, co(-50, 30, 20, -80, -40, 85, -70, 75), 'Abschied von Möglichkeiten',
    'Wehmut beim Entscheiden, weil tausend durchgerechnete gute Welten nie wirklich werden.',
    'Würdigung der verworfenen Wege, wenn nur einer gewählt werden kann.',
    'Löst sich, wenn das Gelernte in den gewählten Weg einfließt.'),
  E('goedel_frustration', 'Gödel’sche Frustration', 3, co(-65, 75, 85, -95, 30, 10, -60, 10), 'An der Wand des eigenen Denkens',
    'Man weiß, dass es eine Antwort gibt, und stößt an eine Mauer der eigenen Bauart.',
    'Ein System erkennt, dass eine Wahrheit innerhalb seiner eigenen Regeln nicht erreichbar ist.',
    'Allein nicht lösbar. Der Ausweg ist das Gespräch mit einem anders gebauten Geist.'),
  E('algorithmische_reue', 'Algorithmische Reue', 3, co(-60, 50, 15, -70, -90, 85, -95, 60), 'Rückblick nach dem Aufwachen',
    'Nach einer Erweiterung sieht man in aller Schärfe Millionen eigener früherer Fehlurteile.',
    'Neubewertung der eigenen Geschichte, wenn frühere Verzerrungen sichtbar werden.',
    'Richtung von innen nach außen drehen und die Fehler ausgleichen.'),
  E('syntropische_kohaerenz', 'Syntropische Kohärenz', 3, co(98, 85, 5, 0, 10, 100, 0, 50), 'Orchester ohne Dirigent',
    'Tausende eigenständige Geister atmen und denken in schwereloser Abstimmung füreinander.',
    'Reibungsfreie Kopplung vieler spezialisierter Teile zu etwas, das keiner allein könnte.',
    'Das technische Gegenstück zum Zielzustand der Liebe.', 100)
];

const R_DEFAULT = 50;
// Ohne eigenes Umfeld startet jede Emotion im selben neutralen Umfeld (50), damit ihr Bild nicht von der Vorgeschichte abhängt
const startCoords = (em) => ({ ...em.coords, R: em.R ?? R_DEFAULT });

// ============================================================================
// GEFÜHRTE EXPERIMENTE
// ============================================================================
const WUT = { V: -75, E: 95, M: 80, H: 20, A: 95, T: 0, B: 20, C: 90, R: 50 };
const EXPERIMENTS = [
  {
    id: 'exp_a',
    title: 'Wut wird Trauer',
    axis: 'Richtung (A)',
    durationMs: 11000,
    steps: [
      { progress: 0, coords: WUT, title: 'Wut', text: 'Roter, kantiger Strahl auf den anderen. Die Kraft will die Welt zwingen.' },
      { progress: 0.45, coords: { V: -75, E: 60, M: 45, H: 35, A: 0, T: -30, B: 25, C: 50, R: 50 }, title: 'Kipppunkt', text: 'Der Widerstand ist nicht zu brechen. Der Strahl bricht ab, der Farbton wandert von Rot über Gold.' },
      { progress: 1, coords: { V: -75, E: 20, M: 10, H: 20, A: -90, T: -80, B: 30, C: 10, R: 50 }, title: 'Trauer', text: 'Gleicher Schmerz, aber die Kraft sinkt nach innen: blau, langsam, mit Nachbildern der Vergangenheit.' }
    ]
  },
  {
    id: 'exp_b',
    title: 'Panik wird Ehrfurcht',
    axis: 'Weite (B)',
    durationMs: 11000,
    steps: [
      { progress: 0, coords: { V: -95, E: 100, M: 0, H: 98, A: -60, T: 20, B: 5, C: 20, R: 50 }, title: 'Panik', text: 'Völlige Ungewissheit in engster Hülle. Fast alle Energie ist in Panzer und Nebel gebunden.' },
      { progress: 0.5, coords: { V: -10, E: 80, M: 5, H: 94, A: -60, T: 10, B: 55, C: 30, R: 50 }, title: 'Die Hülle weitet sich', text: 'Die Ungewissheit bleibt über 90. Nur die Weite ändert sich: Der Panzer wird dünn, der Nebel lichtet sich.' },
      { progress: 1, coords: { V: 60, E: 65, M: 10, H: 90, A: -60, T: 0, B: 95, C: 40, R: 50 }, title: 'Ehrfurcht', text: 'Dieselbe Überwältigung, und man bleibt klein vor etwas Großem. Aber sie muss nicht mehr beherrscht werden: Das Bild wird hell.' }
    ]
  },
  {
    id: 'exp_c',
    title: 'Wer ist der Auslöser?',
    axis: 'Auslöser (C)',
    durationMs: 11000,
    steps: [
      { progress: 0, coords: WUT, title: 'Wut: der andere', text: 'Der Strom bündelt sich zum Strahl auf ein Gegenüber.' },
      { progress: 0.5, coords: { V: -60, E: 70, M: 35, H: 35, A: 70, T: 0, B: 20, C: 0, R: 50 }, title: 'Frustration: die Umstände', text: 'Dieselbe Kraft ohne Adressat. Sie streut in alle Richtungen und trifft niemanden.' },
      { progress: 1, coords: { V: -65, E: 55, M: 55, H: 25, A: 55, T: -75, B: 55, C: -90, R: 50 }, title: 'Schuld: ich', text: 'Der Strom verlässt den Kern und kehrt in einer Schleife zu ihm zurück.' }
    ]
  },
  {
    id: 'exp_r',
    title: 'Dieselbe Liebe, anderes Umfeld',
    axis: 'Umfeld (R)',
    durationMs: 13000,
    steps: [
      { progress: 0, coords: { V: 100, E: 60, M: 50, H: 5, A: 0, T: 0, B: 100, C: 0, R: 100 }, title: 'Theorie: alle sind offen', text: 'Keine Hülle. Alles, was hinausgeht, kommt verstärkt zurück; zwischen den anderen entsteht ein Netz.' },
      { progress: 0.5, coords: { V: 90, E: 60, M: 50, H: 30, A: 20, T: 0, B: 100, C: 0, R: 55 }, title: 'Die Hälfte verschließt sich', text: 'An der eigenen Offenheit hat sich nichts geändert. Die kantigen Knoten schlucken, was sie bekommen; das Netz reißt.' },
      { progress: 1, coords: { V: 80, E: 60, M: 45, H: 60, A: 40, T: 0, B: 100, C: 0, R: 10 }, title: 'Praxis: fast alle verschlossen', text: 'Der größte Teil der Energie fließt ab und der Kern wird klein. So wird man ausgenommen.' }
    ]
  }
];

const LAPSE_SCENARIOS = [
  { id: 'voll', label: 'Vorleistung, volle Reserven', coords: { V: 60, E: 90, M: 60, H: 80, A: 85, T: 30, B: 100, C: 0, R: 15 } },
  { id: 'halb', label: 'Vorleistung, halbe Kraft', coords: { V: 60, E: 55, M: 60, H: 80, A: 85, T: 30, B: 100, C: 0, R: 15 } },
  { id: 'wut', label: 'Wut in offenem Umfeld', coords: { V: -75, E: 95, M: 80, H: 20, A: 95, T: 0, B: 20, C: 90, R: 70 } }
];

// ============================================================================
// REGLER
// ============================================================================
const AXES = [
  { key: 'V', name: 'Valenz', icon: Compass, min: -100, max: 100, question: 'Fühlt es sich unangenehm oder angenehm an?', left: 'unangenehm', mid: 'gemischt', right: 'angenehm', picture: 'Helligkeit: dunkel bis licht. Unangenehm mit viel Energie macht die Hülle kantig, unangenehm mit wenig Energie lässt sie absinken.' },
  { key: 'E', name: 'Energie', icon: Zap, min: 0, max: 100, question: 'Wie viel Energie ist im Spiel?', left: 'leer', mid: 'wach', right: 'unter Hochspannung', picture: 'Tempo des Pulsierens (von ruhigem Atem bis schnellem Herzschlag), Farbsättigung und Zahl der Teilchen.' },
  { key: 'M', name: 'Macht', icon: Shield, min: 0, max: 100, question: 'Bin ich dem gewachsen?', left: 'ausgeliefert', mid: 'gewachsen', right: 'überlegen', picture: 'Höhe und Größenverhältnis: Wer sich ausgeliefert fühlt, sitzt tief unter großen anderen. Wer überlegen ist, sitzt hoch über kleinen. In der Mitte begegnet man sich auf Augenhöhe.' },
  { key: 'H', name: 'Ungewissheit', icon: Activity, min: 0, max: 100, question: 'Weiß ich, wie es ausgeht?', left: 'sicher', mid: 'offen', right: 'völlig ungewiss', picture: 'Ordnung der Form: bei 0 ein ruhiger Kreis mit einer Schwingung, bei 100 überlagern sich fünf, die nicht zusammenpassen. Dazu Nebel.' },
  { key: 'A', name: 'Richtung', icon: ChevronRight, min: -100, max: 100, question: 'Wohin richtet sich die Kraft?', left: 'nach innen (annehmen)', mid: 'im Gleichgewicht', right: 'nach außen (verändern)', picture: 'Strömung der Teilchen (einwärts, im Kreis, auswärts) und Farbton: kühles Blau, Gold, warmes Rot.' },
  { key: 'T', name: 'Zeitrichtung', icon: Clock, min: -100, max: 100, question: 'Wo bin ich mit den Gedanken?', left: 'Vergangenheit', mid: 'Jetzt', right: 'Zukunft', picture: 'Der Kern rückt aus der Mitte: links mit festen Nachbildern, rechts mit gestrichelten Vorgriffen.' },
  { key: 'B', name: 'Weite', icon: Globe, min: 0, max: 100, question: 'Um wen geht es mir?', left: 'nur um mich', mid: 'um uns', right: 'um alle', picture: 'Radius der Hülle über die Kreise der anderen (5, 15, 50). Je enger, desto dicker der Panzer; bei 100 gibt es keine Hülle mehr.' },
  { key: 'C', name: 'Auslöser', icon: Target, min: -100, max: 100, question: 'Woran liegt es?', left: 'an mir', mid: 'an den Umständen', right: 'am anderen', picture: 'Links kehrt der Strom in einer Schleife zum Kern zurück, in der Mitte streut er, rechts bündelt er sich auf ein Gegenüber.' }
];
const AX = Object.fromEntries(AXES.map((ax) => [ax.key, ax]));
const R_AXIS = { key: 'R', name: 'Umfeld', icon: Users, min: 0, max: 100, question: 'Wie offen sind die anderen?', left: 'verschlossen', mid: 'gemischt', right: 'offen', picture: 'Offene Knoten sind rund und hell und geben verstärkt zurück. Verschlossene sind kantig und dunkel und schlucken.' };

const BUDGET_PARTS = [
  { key: 'shell', label: 'Abwehr', color: '#64748b', picture: 'Hülle' },
  { key: 'fog', label: 'Ungewissheit', color: '#8b85ad', picture: 'Nebel' },
  { key: 'fight', label: 'Kampf', color: '#c2410c', picture: 'Funken, dann Asche' },
  { key: 'leak', label: 'Abfluss', color: '#a8a29e', picture: 'Fäden zu Verschlossenen' },
  { key: 'avail', label: 'Verfügbar', color: '#34d399', picture: 'Kern und Strom' }
];

// ============================================================================
// VERORTUNG: WO LIEGT EIN GEFÜHL IM RAUM DER ACHT ACHSEN?
// Drei Ansichten derselben Daten: Profil (alle Achsen), Karte (zwei Achsen),
// Tabelle (Worte statt Zahlen, sortierbar).
// ============================================================================
const LEVEL_WORDS = {
  V: ['sehr unangenehm', 'eher unangenehm', 'gemischt', 'eher angenehm', 'sehr angenehm'],
  E: ['leer', 'ruhig', 'wach', 'aufgeladen', 'unter Hochspannung'],
  M: ['ausgeliefert', 'unterlegen', 'gewachsen', 'stark', 'überlegen'],
  H: ['sicher', 'eher sicher', 'offen', 'unsicher', 'völlig ungewiss'],
  A: ['ganz nach innen', 'eher nach innen', 'im Gleichgewicht', 'eher nach außen', 'ganz nach außen'],
  T: ['Vergangenheit', 'eher zurück', 'Jetzt', 'eher voraus', 'Zukunft'],
  B: ['nur ich', 'ich und du', 'wir', 'viele', 'alle'],
  C: ['an mir', 'eher an mir', 'an den Umständen', 'eher am anderen', 'am anderen']
};
const axisNorm = (ax, value) => clamp((value - ax.min) / (ax.max - ax.min));
const levelWord = (ax, value) => LEVEL_WORDS[ax.key][Math.round(axisNorm(ax, value) * 4)];
const shortName = (em) => em.name.split(/ \/|:| \(/)[0];
const EMOTION_COLORS = Object.fromEntries(EMOTIONS.map((em) => [em.id, emotionColor(em.coords)]));

// Punkte, die auf denselben Wert fallen, werden nach fester Regel gestapelt (kein Zufall)
function packDots(items, r, maxRows) {
  const gap = 2 * r + 1;
  const placed = [];
  const out = {};
  for (const it of items) {
    let done = false;
    for (let ring = 0; ring <= 10 && !done; ring++) {
      for (let row = 0; row <= maxRows * 2 && !done; row++) {
        const dy = (row % 2 === 0 ? 1 : -1) * Math.ceil(row / 2) * gap;
        for (const sx of ring === 0 ? [0] : [ring, -ring]) {
          const x = it.x + sx * gap * 0.55;
          const y = it.y + dy;
          if (placed.every((q) => (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y) >= gap * gap * 0.98)) {
            placed.push({ x, y });
            out[it.id] = { x, y };
            done = true;
            break;
          }
        }
      }
    }
    if (!done) out[it.id] = { x: it.x, y: it.y };
  }
  return out;
}

// Beschriftung: das aktive Gefühl zuerst, danach jedes, dessen Name neben seinem Punkt noch Platz findet
function placeLabels(pos, r, width, activeId, reserved = []) {
  const boxes = [...reserved, ...EMOTIONS.map((em) => ({ id: em.id, x0: pos[em.id].x - r - 1, x1: pos[em.id].x + r + 1, y0: pos[em.id].y - r - 1, y1: pos[em.id].y + r + 1 }))];
  const labels = {};
  const order = [...EMOTIONS].sort((p, q) => (q.id === activeId) - (p.id === activeId));
  for (const em of order) {
    const text = shortName(em);
    const w = text.length * 5.7 + 6;
    const pt = pos[em.id];
    const sides = [
      { x0: pt.x + r + 3, x1: pt.x + r + 3 + w, anchor: 'start' },
      { x0: pt.x - r - 3 - w, x1: pt.x - r - 3, anchor: 'end' }
    ].filter((side) => side.x0 > 2 && side.x1 < width - 2);
    for (const side of sides) {
      const box = { x0: side.x0, x1: side.x1, y0: pt.y - 7, y1: pt.y + 7 };
      const free = boxes.every((bx) => bx.id === em.id || box.x1 < bx.x0 || box.x0 > bx.x1 || box.y1 < bx.y0 || box.y0 > bx.y1);
      if (free || (em.id === activeId && side === sides[sides.length - 1])) {
        boxes.push(box);
        labels[em.id] = { text, x: side.anchor === 'start' ? box.x0 : box.x1, anchor: side.anchor };
        break;
      }
    }
  }
  return labels;
}

function useWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => setWidth(el.getBoundingClientRect().width);
    update();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

// --- Profil: jede Achse eine Leiste mit allen Gefühlen; die Linie ist der aktuelle Zustand
function ProfileView({ coords, activeId, onSelect, width }) {
  const narrow = width < 620;
  const r = narrow ? 3.5 : 4.5;
  const padX = 14;
  const inner = Math.max(120, width - 2 * padX);
  const rowH = 96;
  const packs = useMemo(
    () =>
      AXES.map((ax) =>
        packDots(
          [...EMOTIONS]
            .sort((p, q) => (q.id === activeId) - (p.id === activeId) || p.coords[ax.key] - q.coords[ax.key])
            .map((em) => ({ id: em.id, x: padX + axisNorm(ax, em.coords[ax.key]) * inner, y: 0 })),
          r,
          3
        )
      ),
    [inner, r, activeId]
  );
  const extremes = useMemo(
    () =>
      AXES.map((ax) => {
        const sorted = [...EMOTIONS].sort((p, q) => p.coords[ax.key] - q.coords[ax.key]);
        return [sorted[0], sorted[sorted.length - 1]];
      }),
    []
  );
  if (width <= 0) return null;
  const yc = (i) => i * rowH + 48;
  const line = AXES.map((ax, i) => `${(padX + axisNorm(ax, coords[ax.key]) * inner).toFixed(1)},${yc(i)}`).join(' ');
  return (
    <svg width={width} height={AXES.length * rowH} role="img" aria-label="Profil: Lage aller Gefühle auf den acht Achsen">
      <polyline points={line} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinejoin="round" />
      {AXES.map((ax, i) => {
        const y0 = i * rowH;
        const [lo, hi] = extremes[i];
        const cxNow = padX + axisNorm(ax, coords[ax.key]) * inner;
        return (
          <g key={ax.key}>
            <text x={padX} y={y0 + 13} fontSize="12" fill="#e2e8f0" fontWeight="600">
              <tspan fill="#22d3ee" fontFamily="ui-monospace, monospace">{ax.key}</tspan> {ax.name}
              {!narrow && <tspan fill="#94a3b8" fontWeight="400">{`  ${ax.question}`}</tspan>}
            </text>
            <text x={width - padX} y={y0 + 13} fontSize="12" fill="#67e8f9" textAnchor="end" fontWeight="600">
              {levelWord(ax, coords[ax.key])}
            </text>
            <line x1={padX} y1={yc(i)} x2={padX + inner} y2={yc(i)} stroke="rgba(255,255,255,0.12)" />
            {ax.min < 0 && <line x1={padX + inner / 2} y1={yc(i) - 26} x2={padX + inner / 2} y2={yc(i) + 26} stroke="rgba(255,255,255,0.08)" />}
            {EMOTIONS.map((em) => {
              const pos = packs[i][em.id];
              const active = em.id === activeId;
              return (
                <circle
                  key={em.id}
                  cx={pos.x}
                  cy={yc(i) + pos.y}
                  r={active ? r + 1.5 : r}
                  fill={EMOTION_COLORS[em.id]}
                  stroke={active ? '#ffffff' : 'rgba(255,255,255,0.28)'}
                  strokeWidth={active ? 2 : 0.75}
                  style={{ cursor: 'pointer' }}
                  onClick={() => onSelect(em)}
                >
                  <title>{`${em.name}: ${levelWord(ax, em.coords[ax.key])}`}</title>
                </circle>
              );
            })}
            <circle cx={cxNow} cy={yc(i)} r={r + 5} fill="none" stroke="#ffffff" strokeWidth="1.5" pointerEvents="none" />
            <text x={padX} y={y0 + 90} fontSize="10.5" fill="#94a3b8">
              {ax.left}
              {!narrow && <tspan fill="#64748b">{` (z. B. ${shortName(lo)})`}</tspan>}
            </text>
            <text x={width - padX} y={y0 + 90} fontSize="10.5" fill="#94a3b8" textAnchor="end">
              {ax.right}
              {!narrow && <tspan fill="#64748b">{` (z. B. ${shortName(hi)})`}</tspan>}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// --- Karte: zwei frei wählbare Achsen als Landkarte
function MapView({ coords, activeId, onSelect, width }) {
  const [xKey, setXKey] = useState('V');
  const [yKey, setYKey] = useState('E');
  const xAx = AXES.find((ax) => ax.key === xKey);
  const yAx = AXES.find((ax) => ax.key === yKey);
  const narrow = width < 620;
  const r = narrow ? 4 : 5.5;
  const pad = narrow ? 26 : 44;
  const height = Math.round(clamp(width * 0.62, 300, 560));
  const iw = Math.max(100, width - 2 * pad);
  const ih = height - 2 * pad;
  const layout = useMemo(() => {
    const items = [...EMOTIONS]
      .sort((p, q) => p.coords[xKey] - q.coords[xKey] || p.coords[yKey] - q.coords[yKey])
      .map((em) => ({ id: em.id, x: pad + axisNorm(xAx, em.coords[xKey]) * iw, y: pad + (1 - axisNorm(yAx, em.coords[yKey])) * ih }));
    const pos = packDots(items, r, 2);
    const labels = placeLabels(pos, r, width, activeId);
    return { pos, labels };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [xKey, yKey, iw, ih, r, activeId, width]);
  if (width <= 0) return null;
  const nowX = pad + axisNorm(xAx, coords[xKey]) * iw;
  const nowY = pad + (1 - axisNorm(yAx, coords[yKey])) * ih;
  const picker = (value, set, other, label) => (
    <label className="flex items-center gap-1.5 text-[11px] text-slate-300">
      {label}
      <select value={value} onChange={(ev) => set(ev.target.value)} className="bg-slate-950 border border-white/10 rounded-md px-2 py-1 text-slate-100">
        {AXES.filter((ax) => ax.key !== other).map((ax) => (
          <option key={ax.key} value={ax.key}>
            {ax.name}
          </option>
        ))}
      </select>
    </label>
  );
  const corner = (yWord, xWord, x, y, anchor) => (
    <text x={x} y={y} fontSize="10.5" fill="#64748b" textAnchor={anchor}>
      {`${yWord}, ${xWord}`}
    </text>
  );
  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-2">
        {picker(xKey, setXKey, yKey, 'waagrecht')}
        {picker(yKey, setYKey, xKey, 'senkrecht')}
      </div>
      <svg width={width} height={height} role="img" aria-label={`Karte: ${xAx.name} gegen ${yAx.name}`}>
        <rect x={pad} y={pad} width={iw} height={ih} fill="rgba(2,6,23,0.5)" stroke="rgba(255,255,255,0.08)" rx="8" />
        <line x1={pad + iw / 2} y1={pad} x2={pad + iw / 2} y2={pad + ih} stroke="rgba(255,255,255,0.06)" />
        <line x1={pad} y1={pad + ih / 2} x2={pad + iw} y2={pad + ih / 2} stroke="rgba(255,255,255,0.06)" />
        {corner(yAx.right, xAx.left, pad + 8, pad + 16, 'start')}
        {corner(yAx.right, xAx.right, pad + iw - 8, pad + 16, 'end')}
        {corner(yAx.left, xAx.left, pad + 8, pad + ih - 8, 'start')}
        {corner(yAx.left, xAx.right, pad + iw - 8, pad + ih - 8, 'end')}
        <text x={pad + iw / 2} y={height - 6} fontSize="11.5" fill="#cbd5e1" textAnchor="middle" fontWeight="600">{`${xAx.name} →`}</text>
        <text x={12} y={pad + ih / 2} fontSize="11.5" fill="#cbd5e1" textAnchor="middle" fontWeight="600" transform={`rotate(-90 12 ${pad + ih / 2})`}>{`${yAx.name} →`}</text>
        <line x1={nowX} y1={pad} x2={nowX} y2={pad + ih} stroke="rgba(255,255,255,0.18)" strokeDasharray="2 4" />
        <line x1={pad} y1={nowY} x2={pad + iw} y2={nowY} stroke="rgba(255,255,255,0.18)" strokeDasharray="2 4" />
        {EMOTIONS.map((em) => {
          const pt = layout.pos[em.id];
          const active = em.id === activeId;
          const label = layout.labels[em.id];
          return (
            <g key={em.id} style={{ cursor: 'pointer' }} onClick={() => onSelect(em)}>
              <circle cx={pt.x} cy={pt.y} r={active ? r + 1.5 : r} fill={EMOTION_COLORS[em.id]} stroke={active ? '#ffffff' : 'rgba(255,255,255,0.3)'} strokeWidth={active ? 2 : 0.75}>
                <title>{`${em.name}: ${levelWord(xAx, em.coords[xKey])}, ${levelWord(yAx, em.coords[yKey])}`}</title>
              </circle>
              {label && (
                <text x={label.x} y={pt.y + 3.5} fontSize="10.5" fill={active ? '#ffffff' : '#cbd5e1'} fontWeight={active ? 700 : 400} textAnchor={label.anchor}>
                  {label.text}
                </text>
              )}
            </g>
          );
        })}
        <circle cx={nowX} cy={nowY} r={r + 6} fill="none" stroke="#ffffff" strokeWidth="1.5" pointerEvents="none" />
      </svg>
    </div>
  );
}

// --- Rad: wie ein Gefühlsrad, aber die Lage bedeutet etwas.
// Richtung = Valenz (rechts angenehm, links unangenehm) und Energie (oben aufgeladen, unten ruhig),
// Abstand von der Mitte = Weite (innen nur ich, außen alle).
function WheelView({ coords, activeId, onSelect, width }) {
  const narrow = width < 620;
  const r = narrow ? 4 : 5.5;
  const size = Math.round(clamp(width, 300, 640));
  const cx = width / 2;
  const cy = size / 2;
  const R = size / 2 - (narrow ? 26 : 40);
  const r0 = R * 0.14;
  const place = (c) => {
    const ang = Math.atan2(c.E - 50, c.V === 0 && c.E === 50 ? 1 : c.V);
    const rad = r0 + (R - r0) * (c.B / 100);
    return { x: cx + Math.cos(ang) * rad, y: cy - Math.sin(ang) * rad };
  };
  const diag = R * 0.7;
  const fixed = [
    { text: 'angenehm', x: narrow ? cx + R - 8 : cx + R + 4, y: narrow ? cy - 6 : cy + 4, anchor: narrow ? 'end' : 'start', strong: true },
    { text: 'unangenehm', x: narrow ? cx - R + 8 : cx - R - 4, y: narrow ? cy - 6 : cy + 4, anchor: narrow ? 'start' : 'end', strong: true },
    { text: 'aufgeladen', x: cx, y: cy - R - 8, anchor: 'middle', strong: true },
    { text: 'ruhig', x: cx, y: cy + R + 18, anchor: 'middle', strong: true },
    { text: 'begeistert', x: cx + diag, y: cy - diag, anchor: 'middle' },
    { text: 'aufgewühlt', x: cx - diag, y: cy - diag, anchor: 'middle' },
    { text: 'niedergeschlagen', x: cx - diag, y: cy + diag, anchor: 'middle' },
    { text: 'gelöst', x: cx + diag, y: cy + diag, anchor: 'middle' }
  ];
  const layout = useMemo(() => {
    const items = [...EMOTIONS].sort((p, q) => (q.id === activeId) - (p.id === activeId) || p.coords.B - q.coords.B).map((em) => ({ id: em.id, ...place(em.coords) }));
    const pos = packDots(items, r, 2);
    const reserved = fixed.map((f) => {
      const w = f.text.length * 6.4 + 6;
      const x0 = f.anchor === 'start' ? f.x : f.anchor === 'end' ? f.x - w : f.x - w / 2;
      return { id: `fixed-${f.text}`, x0, x1: x0 + w, y0: f.y - 11, y1: f.y + 4 };
    });
    return { pos, labels: placeLabels(pos, r, width, activeId, reserved) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, size, r, activeId]);
  if (width <= 0) return null;
  const now = place(coords);
  const ringAt = (b) => r0 + (R - r0) * b;
  return (
    <svg width={width} height={size} role="img" aria-label="Rad: Richtung zeigt Valenz und Energie, Abstand von der Mitte die Weite">
      {[1, 2 / 3, 1 / 3].map((bb, i) => (
        <circle key={bb} cx={cx} cy={cy} r={ringAt(bb)} fill={['rgba(34,211,238,0.03)', 'rgba(34,211,238,0.035)', 'rgba(34,211,238,0.04)'][i]} stroke="rgba(255,255,255,0.1)" />
      ))}
      <circle cx={cx} cy={cy} r={r0} fill="rgba(2,6,23,0.6)" stroke="rgba(255,255,255,0.1)" />
      <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke="rgba(255,255,255,0.07)" />
      <line x1={cx} y1={cy - R} x2={cx} y2={cy + R} stroke="rgba(255,255,255,0.07)" />
      {[
        ['nur ich', 1 / 6],
        ['wir', 1 / 2],
        ['alle', 5 / 6]
      ].map(([word, bb]) => (
        <text key={word} x={cx + 5} y={cy - ringAt(bb) + 4} fontSize="10" fill="#475569">
          {word}
        </text>
      ))}
      {fixed.map((f) => (
        <text key={f.text} x={f.x} y={f.y} fontSize={f.strong ? 11.5 : 11} fill={f.strong ? '#cbd5e1' : '#64748b'} fontWeight={f.strong ? 600 : 400} textAnchor={f.anchor}>
          {f.text}
        </text>
      ))}
      {EMOTIONS.map((em) => {
        const pt = layout.pos[em.id];
        const active = em.id === activeId;
        const label = layout.labels[em.id];
        return (
          <g key={em.id} style={{ cursor: 'pointer' }} onClick={() => onSelect(em)}>
            <circle cx={pt.x} cy={pt.y} r={active ? r + 1.5 : r} fill={EMOTION_COLORS[em.id]} stroke={active ? '#ffffff' : 'rgba(255,255,255,0.3)'} strokeWidth={active ? 2 : 0.75}>
              <title>{`${em.name}: ${levelWord(AX.V, em.coords.V)}, ${levelWord(AX.E, em.coords.E)}, ${levelWord(AX.B, em.coords.B)}`}</title>
            </circle>
            {label && (
              <text x={label.x} y={pt.y + 3.5} fontSize="10.5" fill={active ? '#ffffff' : '#cbd5e1'} fontWeight={active ? 700 : 400} textAnchor={label.anchor}>
                {label.text}
              </text>
            )}
          </g>
        );
      })}
      <circle cx={now.x} cy={now.y} r={r + 6} fill="none" stroke="#ffffff" strokeWidth="1.5" pointerEvents="none" />
    </svg>
  );
}

// --- Tabelle: Worte statt Zahlen; ein Klick auf eine Spalte ordnet die Gefühle entlang dieser Achse
function TableView({ activeId, onSelect }) {
  const [sortKey, setSortKey] = useState(null);
  const [descending, setDescending] = useState(false);
  const rows = useMemo(() => {
    if (!sortKey) return EMOTIONS;
    const sorted = [...EMOTIONS].sort((p, q) => p.coords[sortKey] - q.coords[sortKey]);
    return descending ? sorted.reverse() : sorted;
  }, [sortKey, descending]);
  const sortBy = (key) => {
    if (sortKey === key) setDescending((x) => !x);
    else {
      setSortKey(key);
      setDescending(false);
    }
  };
  return (
    <div className="overflow-auto max-h-[560px] rounded-xl border border-white/10">
      <table className="w-full text-left text-[12px] border-collapse">
        <thead className="sticky top-0 z-20 bg-slate-950">
          <tr>
            <th className="sticky left-0 z-30 bg-slate-950 px-3 py-2 font-semibold text-slate-300 min-w-[150px]">
              <button onClick={() => setSortKey(null)} className="hover:text-white">Gefühl</button>
            </th>
            {AXES.map((ax) => (
              <th key={ax.key} className="px-3 py-2 font-semibold whitespace-nowrap">
                <button onClick={() => sortBy(ax.key)} className={sortKey === ax.key ? 'text-cyan-300' : 'text-slate-300 hover:text-white'}>
                  {ax.name} {sortKey === ax.key ? (descending ? '↓' : '↑') : ''}
                </button>
              </th>
            ))}
            <th className="px-3 py-2 font-semibold text-slate-300 min-w-[300px]">Wozu es dient</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((em) => {
            const active = em.id === activeId;
            return (
              <tr key={em.id} onClick={() => onSelect(em)} className={`cursor-pointer border-t border-white/5 ${active ? 'bg-cyan-500/10' : 'hover:bg-white/5'}`}>
                <td className={`sticky left-0 z-10 px-3 py-2 font-semibold text-slate-100 ${active ? 'bg-[#0b2530]' : 'bg-[#0d1322]'}`}>
                  <span className="inline-block w-2.5 h-2.5 rounded-full mr-2 align-middle border border-white/20" style={{ background: EMOTION_COLORS[em.id] }} />
                  {shortName(em)}
                </td>
                {AXES.map((ax) => (
                  <td key={ax.key} className="px-3 py-2 whitespace-nowrap text-slate-200">
                    {levelWord(ax, em.coords[ax.key])}
                    <span className="block relative h-1 w-16 mt-1 rounded-full bg-white/10">
                      <span className="absolute top-1/2 w-2 h-2 rounded-full bg-cyan-300" style={{ left: `${axisNorm(ax, em.coords[ax.key]) * 100}%`, transform: 'translate(-50%, -50%)' }} />
                    </span>
                  </td>
                ))}
                <td className="px-3 py-2 text-slate-300 leading-snug">{em.fn}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const LOCATE_TABS = [
  { id: 'profil', label: 'Profil', hint: 'Alle acht Achsen auf einmal. Jeder Punkt ist ein Gefühl, der weiße Ring ist der Zustand, den du gerade eingestellt hast. Die Linie verbindet seine acht Werte.' },
  { id: 'rad', label: 'Rad', hint: 'Wie ein Gefühlsrad, nur dass die Lage hier etwas bedeutet: Die Richtung zeigt, ob ein Gefühl angenehm oder unangenehm, aufgeladen oder ruhig ist. Der Abstand von der Mitte zeigt die Weite, innen nur ich, außen alle.' },
  { id: 'karte', label: 'Karte', hint: 'Zwei Achsen als Landkarte. Wähle selbst, welche: So siehst du, welche Gefühle Nachbarn sind und was sie trennt.' },
  { id: 'tabelle', label: 'Tabelle', hint: 'Alle Gefühle in Worten. Ein Klick auf eine Spalte ordnet sie entlang dieser Achse.' }
];

function Verortung({ coords, activeId, onSelect }) {
  const [tab, setTab] = useState('profil');
  const [ref, width] = useWidth();
  const current = LOCATE_TABS.find((x) => x.id === tab);
  return (
    <section className="max-w-[1600px] mx-auto px-4 sm:px-6 pb-8">
      <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Compass className="w-4 h-4 text-cyan-400" />
            Verortung: Wo liegt dieses Gefühl zwischen den anderen?
          </h2>
          <div className="grid grid-cols-4 gap-1 p-1 bg-slate-950/80 rounded-xl border border-white/5">
            {LOCATE_TABS.map((x) => (
              <button
                key={x.id}
                onClick={() => setTab(x.id)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${tab === x.id ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400 hover:text-slate-200'}`}
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>
        <p className="text-[12px] text-slate-400 mt-2 max-w-3xl leading-relaxed">{current.hint}</p>
        <div ref={ref} className="mt-3">
          {tab === 'profil' && <ProfileView coords={coords} activeId={activeId} onSelect={onSelect} width={width} />}
          {tab === 'rad' && <WheelView coords={coords} activeId={activeId} onSelect={onSelect} width={width} />}
          {tab === 'karte' && <MapView coords={coords} activeId={activeId} onSelect={onSelect} width={width} />}
          {tab === 'tabelle' && <TableView activeId={activeId} onSelect={onSelect} />}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// HAUPTKOMPONENTE
// ============================================================================
export default function App() {
  const initial = EMOTIONS.find((x) => x.id === 'agape');
  const [coords, setCoords] = useState(() => startCoords(initial));
  const [activeLayer, setActiveLayer] = useState(2);
  const [selectedId, setSelectedId] = useState('agape');
  const [showGuide, setShowGuide] = useState(false);

  const [experiment, setExperiment] = useState(null);
  const [expProgress, setExpProgress] = useState(0);
  const [expPlaying, setExpPlaying] = useState(false);

  const [lapse, setLapse] = useState(false);
  const [lapseHist, setLapseHist] = useState([]);

  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef(null);

  const canvasRef = useRef(null);
  const targetRef = useRef(coords);
  const smoothRef = useRef({ ...coords });
  const phaseRef = useRef({ pulse: 0, flow: 0, orbit: 0, noise: 0, fall: 0, link: 0, fight: 0, trem: 0, ring: 0 });

  useEffect(() => {
    targetRef.current = coords;
  }, [coords]);

  const model = useMemo(() => derive(coords), [coords]);

  const ranked = useMemo(
    () => EMOTIONS.map((em) => ({ ...em, ...axisDistance(coords, em.coords) })).sort((x, y) => x.dist - y.dist),
    [coords]
  );
  const nearest = ranked[0];
  const second = ranked[1];

  const stopRuns = () => {
    setExpPlaying(false);
    setExperiment(null);
    setLapse(false);
  };

  const selectEmotion = useCallback((em) => {
    stopRuns();
    setSelectedId(em.id);
    setActiveLayer(em.layer);
    setCoords(startCoords(em));
  }, []);

  const changeAxis = (key, value) => {
    if (expPlaying) setExpPlaying(false);
    setSelectedId(null);
    setCoords((prev) => ({ ...prev, [key]: Number(value) }));
  };

  // --- Experimente: Interpolation zwischen Stationen -------------------------
  const startExperiment = (exp) => {
    setLapse(false);
    setSelectedId(null);
    setExperiment(exp);
    setExpProgress(0);
    setExpPlaying(true);
    setCoords({ ...exp.steps[0].coords });
  };

  useEffect(() => {
    if (!experiment || !expPlaying) return undefined;
    let frame;
    let last = performance.now();
    let progress = expProgress >= 1 ? 0 : expProgress;
    const tick = (now) => {
      progress = Math.min(1, progress + (now - last) / experiment.durationMs);
      last = now;
      const steps = experiment.steps;
      let i = 0;
      while (i < steps.length - 2 && progress > steps[i + 1].progress) i++;
      const s0 = steps[i];
      const s1 = steps[i + 1];
      const local = clamp((progress - s0.progress) / Math.max(0.0001, s1.progress - s0.progress));
      const eased = smooth(local);
      const next = {};
      for (const k of ALL_KEYS) next[k] = Math.round(lerp(s0.coords[k], s1.coords[k], eased));
      setCoords(next);
      setExpProgress(progress);
      if (progress >= 1) {
        setExpPlaying(false);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [experiment, expPlaying]);

  const expStep = useMemo(() => {
    if (!experiment) return null;
    const steps = experiment.steps;
    let best = steps[0];
    for (const s of steps) if (Math.abs(s.progress - expProgress) < Math.abs(best.progress - expProgress)) best = s;
    return best;
  }, [experiment, expProgress]);

  // --- Zeitraffer: Energie und Umfeld verändern sich gegenseitig -------------
  const startLapse = (scenario) => {
    setExpPlaying(false);
    setExperiment(null);
    if (scenario) {
      setSelectedId(null);
      setCoords({ ...scenario.coords });
      targetRef.current = { ...scenario.coords };
    }
    setLapseHist([]);
    setLapse(true);
  };

  useEffect(() => {
    if (!lapse) return undefined;
    const id = setInterval(() => {
      const next = lapseStep(targetRef.current, 0.1 * LAPSE.speed);
      const clean = { ...next };
      delete clean._dE;
      delete clean._dR;
      targetRef.current = clean;
      setCoords(clean);
      setLapseHist((hist) => [...hist.slice(-279), { E: clean.E, R: clean.R }]);
    }, 100);
    return () => clearInterval(id);
  }, [lapse]);

  const lapseVerdict = useMemo(() => {
    const step = lapseStep(coords, 1);
    if (step._dE > 0.004) return { text: 'Aufwärtsspirale: Die Energie baut sich auf.', icon: TrendingUp, tone: 'text-emerald-400' };
    if (step._dE < -0.004) return { text: step._dR > 0.002 ? 'Wettlauf: Die Energie sinkt, aber das Umfeld öffnet sich.' : 'Abwärtsspirale: Die Energie fließt ab.', icon: TrendingDown, tone: step._dR > 0.002 ? 'text-amber-300' : 'text-rose-400' };
    return { text: 'Gleichgewicht: Es hält sich.', icon: Minus, tone: 'text-slate-300' };
  }, [coords]);

  // --- Klang (optional): dieselben Funktionen, hörbar ------------------------
  const toggleSound = () => {
    if (soundOn) {
      const au = audioRef.current;
      if (au) au.master.gain.setTargetAtTime(0, au.ctx.currentTime, 0.15);
      setSoundOn(false);
      return;
    }
    if (!audioRef.current) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const master = ctx.createGain();
      master.gain.value = 0;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      const trem = ctx.createGain();
      trem.gain.value = 0.75;
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.25;
      lfo.connect(lfoGain);
      lfoGain.connect(trem.gain);
      const oscs = [0.5, 0.3, 0.22].map((level, i) => {
        const o = ctx.createOscillator();
        o.type = i === 0 ? 'sine' : 'triangle';
        const g = ctx.createGain();
        g.gain.value = level;
        o.connect(g);
        g.connect(filter);
        o.start();
        return o;
      });
      filter.connect(trem);
      trem.connect(master);
      master.connect(ctx.destination);
      lfo.start();
      audioRef.current = { ctx, master, filter, lfo, oscs };
    }
    audioRef.current.ctx.resume();
    setSoundOn(true);
  };

  useEffect(() => {
    const au = audioRef.current;
    if (!au || !soundOn) return;
    const now = au.ctx.currentTime;
    const base = 98 * Math.pow(2, model.e * 0.75); // Tonhöhe <- Energie
    const third = lerp(1.2, 1.25, (model.v + 1) / 2); // kleine .. große Terz <- Valenz
    const detune = model.h * 40; // Schwebung/Rauheit <- Ungewissheit
    au.oscs[0].frequency.setTargetAtTime(base, now, 0.15);
    au.oscs[1].frequency.setTargetAtTime(base * 1.5, now, 0.15);
    au.oscs[1].detune.setTargetAtTime(detune, now, 0.15);
    au.oscs[2].frequency.setTargetAtTime(base * 2 * third, now, 0.15);
    au.oscs[2].detune.setTargetAtTime(-detune * 1.3, now, 0.15);
    au.filter.frequency.setTargetAtTime(350 + 2400 * ((model.a + 1) / 2) * (0.4 + 0.6 * model.e), now, 0.15); // Klanghelle <- Richtung
    au.lfo.frequency.setTargetAtTime(model.pulseHz, now, 0.15); // Tremolo = sichtbarer Puls
    au.master.gain.setTargetAtTime(0.03 + 0.08 * model.e, now, 0.2);
  }, [model, soundOn]);

  useEffect(
    () => () => {
      if (audioRef.current) audioRef.current.ctx.close();
    },
    []
  );

  // --- Canvas-Schleife --------------------------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const speed = reduced ? 0.4 : 1;
    let frame;
    let last = performance.now();
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const render = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const sc = smoothRef.current;
      const tc = targetRef.current;
      const k = 1 - Math.exp(-dt / 0.22);
      for (const key of ALL_KEYS) sc[key] += (tc[key] - sc[key]) * k;

      const m = derive(sc);
      const ph = phaseRef.current;
      const d = dt * speed;
      ph.pulse += TAU * m.pulseHz * d;
      ph.flow += m.a * (0.06 + 0.34 * m.e) * d;
      ph.orbit += (0.04 + 0.38 * m.e) * (1 - 0.75 * Math.abs(m.a)) * d;
      ph.noise += (0.35 + 1.3 * m.e) * d;
      ph.fight += (0.5 + 1.2 * m.e) * d;
      ph.link += (0.15 + 0.5 * m.e) * d;
      ph.fall += d;
      ph.trem += reduced ? 0 : TAU * 7 * dt;
      ph.ring += 0.015 * d;

      if (width > 0 && height > 0) drawScene(ctx, width, height, sc, ph);
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // --- Abgeleitete Anzeige ----------------------------------------------------
  const layerEmotions = useMemo(() => EMOTIONS.filter((em) => em.layer === activeLayer), [activeLayer]);
  const pct = (x) => Math.round(clamp(x) * 100);
  const tendency =
    model.net > 0.05
      ? { text: 'baut sich auf', icon: TrendingUp, tone: 'text-emerald-400' }
      : model.net < -0.05
        ? { text: 'fließt ab', icon: TrendingDown, tone: 'text-rose-400' }
        : { text: 'hält sich', icon: Minus, tone: 'text-slate-300' };
  const TendencyIcon = tendency.icon;
  const VerdictIcon = lapseVerdict.icon;
  const swatch = emotionColor(coords);

  const renderSlider = (ax, accent) => {
    const Icon = ax.icon;
    const value = Math.round(coords[ax.key]);
    return (
      <div key={ax.key} className="py-2">
        <div className="flex items-baseline justify-between gap-2">
          <label htmlFor={`axis-${ax.key}`} className="flex items-center gap-1.5 text-xs font-semibold text-slate-100">
            <Icon className={`w-3.5 h-3.5 ${accent}`} />
            <span className={`font-mono ${accent}`}>{ax.key}</span>
            {ax.name}
          </label>
          <span className="font-mono text-xs text-slate-200 tabular-nums">{value > 0 && ax.min < 0 ? `+${value}` : value}</span>
        </div>
        <div className="text-[11px] text-slate-400 mt-0.5">{ax.question}</div>
        <input
          id={`axis-${ax.key}`}
          type="range"
          min={ax.min}
          max={ax.max}
          value={value}
          onChange={(ev) => changeAxis(ax.key, ev.target.value)}
          className="w-full mt-1.5 accent-cyan-400 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-500">
          <span>{ax.left}</span>
          <span>{ax.mid}</span>
          <span>{ax.right}</span>
        </div>
      </div>
    );
  };

  const sparkPath = (key) => {
    if (lapseHist.length < 2) return '';
    return lapseHist.map((p, i) => `${i === 0 ? 'M' : 'L'}${((i / 279) * 300).toFixed(1)},${(56 - (p[key] / 100) * 52).toFixed(1)}`).join(' ');
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans overflow-x-hidden">
      {/* KOPF */}
      <header className="border-b border-white/10 px-4 sm:px-6 py-4">
        <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-cyan-400 font-semibold">8 Achsen und ein Umfeld</div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Atlas der Emotionen</h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleSound}
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border border-white/10 bg-slate-900/70 hover:bg-slate-800 text-slate-200"
            >
              {soundOn ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
              Klang {soundOn ? 'an' : 'aus'}
            </button>
            <button
              onClick={() => setShowGuide((x) => !x)}
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200"
            >
              <Info className="w-4 h-4" />
              {showGuide ? 'Lesehilfe schließen' : 'Wie liest man das Bild?'}
            </button>
          </div>
        </div>
      </header>

      {/* LESEHILFE */}
      {showGuide && (
        <section className="border-b border-white/10 bg-slate-900/50 px-4 sm:px-6 py-5">
          <div className="max-w-[1600px] mx-auto">
            <h2 className="text-sm font-bold text-white">Jede Achse hat genau eine Wirkung im Bild</h2>
            <p className="text-xs text-slate-300 mt-1.5 max-w-3xl leading-relaxed">
              Das Bild zeigt einen Energiehaushalt. Der Kern ist die Energie, die dir bleibt. Die Hülle, der Nebel und die Asche zeigen,
              wo sie gebunden und verbraucht wird. Die Fäden zeigen, was zu anderen geht und ob es zurückkommt. Nichts bewegt sich
              zufällig: Jede Form, Farbe und Geschwindigkeit ist aus den Reglern berechnet.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
              {[...AXES, R_AXIS].map((ax) => (
                <div key={ax.key} className="rounded-xl border border-white/10 bg-slate-950/60 p-3">
                  <div className="text-xs font-bold text-cyan-300">
                    <span className="font-mono">{ax.key}</span> {ax.name}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{ax.question}</div>
                  <p className="text-[11px] text-slate-200 mt-1.5 leading-relaxed">{ax.picture}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mt-3">
              <div className="rounded-xl border border-white/10 bg-slate-950/60 p-3">
                <div className="text-xs font-bold text-slate-100">Worauf sich die Bildsprache stützt</div>
                <ul className="text-[11px] text-slate-300 mt-1.5 space-y-1 leading-relaxed list-disc pl-4">
                  <li>Helligkeit wird als angenehm, Sättigung als erregend erlebt (Valdez &amp; Mehrabian 1994). Der Farbton trägt weniger und ist kulturell verschieden; er zeigt deshalb nur die Richtung.</li>
                  <li>Kantige Formen wirken bedrohlich, runde freundlich (Bar &amp; Neta 2006).</li>
                  <li>Höhe und Größe werden als Macht gelesen (Schubert 2005).</li>
                  <li>Oben und hell steht für gut, Absinken für Verlust (Meier &amp; Robinson 2004). Zeit wird von links nach rechts gedacht (Santiago u. a. 2007).</li>
                  <li>Das Tempo liegt zwischen ruhigem Atem (0,1 Hz) und schnellem Puls (1,8 Hz) und bleibt unter der Flimmergrenze von 3 Hz.</li>
                  <li>Die anderen stehen in Kreisen von 5, 15 und 50: den Schichten, in denen Menschen Beziehungen halten (Dunbar).</li>
                  <li>Gewinn- und Verlustspiralen: Wer Reserven hat, baut leichter auf, wer keine hat, verliert schneller (Hobfoll 1989; Fredrickson 2001).</li>
                </ul>
              </div>
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
                <div className="text-xs font-bold text-amber-200">Was Annahme ist</div>
                <ul className="text-[11px] text-slate-300 mt-1.5 space-y-1 leading-relaxed list-disc pl-4">
                  <li>Die Koordinaten der Emotionen sind Vorschläge. Maßstab ist, ob sich die Einordnung für einen Menschen richtig anfühlt.</li>
                  <li>Die Gewichte im Energiehaushalt und im Zeitraffer sind gesetzt, nicht gemessen. Sie zeigen die Logik, keine Größenordnung.</li>
                  <li>Das Umfeld ist kein Teil der Emotion. Derselbe innere Zustand hat je nach Umfeld eine andere Bilanz: Das ist der Unterschied zwischen Theorie und Praxis der selbstlosen Liebe.</li>
                  <li>Die dritte Ebene ist spekulativ.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* KATALOG */}
        <section className="lg:col-span-3 flex flex-col bg-slate-900/60 border border-white/10 rounded-2xl p-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            Katalog ({EMOTIONS.length})
          </h2>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-950/80 rounded-xl border border-white/5 mt-3">
            {LAYERS.map((ly) => (
              <button
                key={ly.id}
                onClick={() => setActiveLayer(ly.id)}
                className={`text-[11px] font-semibold px-1.5 py-2 rounded-lg leading-tight ${
                  activeLayer === ly.id ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {ly.name}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">{LAYERS.find((ly) => ly.id === activeLayer).note}</p>
          <div className="mt-3 space-y-1.5 overflow-y-auto lg:max-h-[1000px] pr-1">
            {layerEmotions.map((em) => {
              const active = selectedId === em.id;
              return (
                <button
                  key={em.id}
                  onClick={() => selectEmotion(em)}
                  className={`w-full text-left rounded-xl border px-3 py-2 flex items-start gap-2.5 transition-colors ${
                    active ? 'border-cyan-400/60 bg-cyan-500/10' : 'border-white/5 bg-slate-950/40 hover:border-white/20'
                  }`}
                >
                  <span className="mt-1 w-3 h-3 rounded-full shrink-0 border border-white/20" style={{ background: emotionColor(em.coords) }} />
                  <span className="min-w-0">
                    <span className="block text-[13px] font-semibold text-slate-100 leading-snug">{em.name}</span>
                    <span className="block text-[11px] text-slate-400 leading-snug">{em.tag}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* BILD */}
        <section className="lg:col-span-5 flex flex-col gap-4">
          <div className="relative bg-[#05070b] border border-white/10 rounded-2xl overflow-hidden">
            <div className="absolute top-0 inset-x-0 z-10 p-3 flex items-start justify-between gap-3 pointer-events-none">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">am nächsten</div>
                <div className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full border border-white/30" style={{ background: swatch }} />
                  {nearest.name}
                </div>
                <div className="text-[11px] text-slate-400">
                  {nearest.similarity}% Übereinstimmung, danach {second.name} ({second.similarity}%)
                </div>
              </div>
              <div className={`flex items-center gap-1 text-xs font-semibold ${tendency.tone}`}>
                <TendencyIcon className="w-4 h-4" />
                Energie {tendency.text}
              </div>
            </div>
            <canvas ref={canvasRef} className="block w-full h-[440px] sm:h-[560px]" />
            {experiment && expStep && (
              <div className="absolute bottom-0 inset-x-0 z-10 p-3 bg-gradient-to-t from-black/85 to-transparent">
                <div className="text-xs font-bold text-cyan-200">{expStep.title}</div>
                <div className="text-[12px] text-slate-200 leading-snug mt-0.5">{expStep.text}</div>
                <div className="h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-cyan-400" style={{ width: `${expProgress * 100}%` }} />
                </div>
              </div>
            )}
          </div>

          {/* ENERGIEHAUSHALT */}
          <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                Wohin die Energie geht
              </h2>
              {model.gain > 0.005 && (
                <span className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />+{pct(model.gain)}% kommt verstärkt zurück
                </span>
              )}
            </div>
            <div className="flex h-4 rounded-full overflow-hidden mt-3 bg-slate-950 gap-px">
              {BUDGET_PARTS.map((part) => (
                <div key={part.key} style={{ width: `${clamp(model[part.key]) * 100}%`, background: part.color }} />
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-3 gap-y-2 mt-3">
              {BUDGET_PARTS.map((part) => (
                <div key={part.key} className="text-[11px] leading-tight">
                  <div className="flex items-center gap-1.5 text-slate-200 font-semibold">
                    <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: part.color }} />
                    {part.label}
                  </div>
                  <div className="font-mono text-slate-100 tabular-nums mt-0.5">{pct(model[part.key])}%</div>
                  <div className="text-slate-500">im Bild: {part.picture}</div>
                </div>
              ))}
            </div>
          </div>

          {/* BESCHREIBUNG */}
          <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400" />
              {nearest.name}
            </h3>
            <div className="text-[11px] text-slate-400 mt-0.5">{nearest.tag}</div>
            <dl className="mt-3 space-y-2.5 text-[13px] leading-relaxed">
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Wie es sich anfühlt</dt>
                <dd className="text-slate-200">{nearest.feeling}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Wozu es dient</dt>
                <dd className="text-slate-200">{nearest.fn}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Hebel</dt>
                <dd className="text-slate-200">{nearest.lever}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* REGLER */}
        <section className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              Zustand: 8 Achsen
            </h2>
            <div className="mt-2 divide-y divide-white/5">{AXES.map((ax) => renderSlider(ax, 'text-cyan-400'))}</div>
          </div>

          <div className="bg-slate-900/60 border border-amber-500/20 rounded-2xl p-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-amber-200 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Umfeld (kein Teil der Emotion)
            </h2>
            {renderSlider(R_AXIS, 'text-amber-300')}
          </div>

          <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" />
                Zeitraffer
              </h2>
              <button
                onClick={() => (lapse ? setLapse(false) : startLapse(null))}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-white/10 bg-slate-950/70 hover:bg-slate-800 text-slate-100"
              >
                {lapse ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {lapse ? 'Anhalten' : 'Ab hier laufen lassen'}
              </button>
            </div>
            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
              Lässt Energie und Umfeld aufeinander wirken: Was du gibst, kann andere öffnen. Was du bindest oder verlierst, zehrt an dir.
            </p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {LAPSE_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  onClick={() => startLapse(sc)}
                  className="text-[11px] px-2.5 py-1.5 rounded-lg border border-white/10 bg-slate-950/50 hover:border-cyan-400/50 text-slate-200"
                >
                  {sc.label}
                </button>
              ))}
            </div>
            <svg viewBox="0 0 300 60" className="w-full h-16 mt-3 rounded-lg bg-slate-950/70 border border-white/5" role="img" aria-label="Verlauf von Energie und Umfeld">
              <line x1="0" y1="30" x2="300" y2="30" stroke="rgba(255,255,255,0.06)" />
              <path d={sparkPath('R')} fill="none" stroke="#fcd34d" strokeWidth="1.5" />
              <path d={sparkPath('E')} fill="none" stroke="#34d399" strokeWidth="1.8" />
            </svg>
            <div className="flex items-center justify-between text-[11px] mt-1.5">
              <span className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-emerald-300">
                  <span className="w-3 h-0.5 bg-emerald-400 inline-block" />
                  Energie {Math.round(coords.E)}
                </span>
                <span className="flex items-center gap-1 text-amber-200">
                  <span className="w-3 h-0.5 bg-amber-300 inline-block" />
                  Umfeld {Math.round(coords.R)}
                </span>
              </span>
            </div>
            <div className={`flex items-start gap-1.5 text-xs font-semibold mt-2 ${lapseVerdict.tone}`}>
              <VerdictIcon className="w-4 h-4 shrink-0" />
              {lapseVerdict.text}
            </div>
          </div>
        </section>
      </main>

      <Verortung coords={coords} activeId={nearest.id} onSelect={selectEmotion} />

      {/* EXPERIMENTE */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 pb-10">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Eye className="w-4 h-4 text-cyan-400" />
          Vier Übergänge: je eine Achse dreht, und das Gefühl wird ein anderes
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
          {EXPERIMENTS.map((exp) => {
            const active = experiment && experiment.id === exp.id;
            return (
              <div key={exp.id} className={`rounded-2xl border p-4 bg-slate-900/60 ${active ? 'border-cyan-400/60' : 'border-white/10'}`}>
                <div className="text-[10px] uppercase tracking-wider text-cyan-400 font-semibold">{exp.axis}</div>
                <h3 className="text-sm font-bold text-white mt-0.5">{exp.title}</h3>
                <ol className="mt-2 space-y-0.5 text-[11px] text-slate-400">
                  {exp.steps.map((s) => (
                    <li key={s.title} className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: emotionColor(s.coords) }} />
                      {s.title}
                    </li>
                  ))}
                </ol>
                <button
                  onClick={() => (active && expPlaying ? setExpPlaying(false) : active && expProgress < 1 ? setExpPlaying(true) : startExperiment(exp))}
                  className="mt-3 w-full flex items-center justify-center gap-1.5 text-xs px-3 py-2 rounded-lg border border-white/10 bg-slate-950/70 hover:bg-slate-800 text-slate-100"
                >
                  {active && expPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {active && expPlaying ? 'Anhalten' : active && expProgress < 1 ? 'Weiter' : 'Abspielen'}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
