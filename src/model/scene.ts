// Die Szene: ein Bild aus fünf Elementen, jedes eine Funktion der Achsen.
//   Kern   = Energie, die verfügbar bleibt (Ring darum: Reserve)
//   Hülle  = Abwehr (je enger die Weite, desto dicker der Panzer)
//   Strom  = wohin die Kraft fließt (Richtung, Auslöser)
//   Nebel und Asche = was in Ungewissheit und Kampf verbraucht wird
//   Fäden  = was zu anderen geht und (bei offenem Umfeld) verstärkt zurückkommt
// Es gibt keinen Zufallsgenerator: alle Streuungen stammen aus festen Zahlenfolgen.

import { oklch, rgba, type RGB } from './color';
import { clamp, derive, lerp, smooth, type Coords, type Model } from './model';

const TAU = Math.PI * 2;
const frac = (x: number) => x - Math.floor(x);
const wrapPi = (x: number) => x - TAU * Math.round(x / TAU);

// DAS UMFELD: 70 ANDERE IN DREI KREISEN (5 / 15 / 50)
// Die Kreisgrößen folgen den Schichten, in denen Menschen Beziehungen pflegen
// (engster Kreis, Vertraute, weiterer Kreis). Feste Positionen, kein Zufall.
const GOLD = 0.6180339887;
const RINGS: Array<{ n: number; r: number; size: number }> = [
  { n: 5, r: 0.36, size: 5.2 },
  { n: 15, r: 0.6, size: 3.5 },
  { n: 50, r: 0.86, size: 2.2 }
];
interface SceneNode {
  ring: number;
  ang: number;
  r: number;
  size: number;
  thr: number;
  seed: number;
  parent: number;
}
const NODES: SceneNode[] = [];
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
const LATERAL: Array<[number, number]> = [];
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
  trem: number;
}

export const newPhases = (): Phases => ({ pulse: 0, flow: 0, orbit: 0, noise: 0, fall: 0, link: 0, fight: 0, trem: 0 });

/** Schreitet die Phasen um dt Sekunden voran. Alle Tempi sind Funktionen der Achsen. */
export function advancePhases(ph: Phases, m: Model, dt: number, reducedMotion: boolean) {
  const d = dt * (reducedMotion ? 0.4 : 1);
  ph.pulse += TAU * m.pulseHz * d;
  ph.flow += m.a * (0.06 + 0.34 * m.e) * d;
  ph.orbit += (0.04 + 0.38 * m.e) * (1 - 0.75 * Math.abs(m.a)) * d;
  ph.noise += (0.35 + 1.3 * m.e) * d;
  ph.fight += (0.5 + 1.2 * m.e) * d;
  ph.link += (0.15 + 0.5 * m.e) * d;
  ph.fall += d;
  ph.trem += reducedMotion ? 0 : TAU * 7 * dt;
}

export interface SceneLabels {
  self: string;
  other: string;
}

export function drawScene(ctx: CanvasRenderingContext2D, w: number, h: number, sc: Coords, ph: Phases, labels: SceneLabels) {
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
    const ang = n.ang;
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
      const closedA = baseA * (1 - p.open);
      ctx.fillStyle = `rgba(108,116,134,${closedA.toFixed(3)})`;
      ctx.fillRect(-sz * 0.8, -sz * 0.8, sz * 1.6, sz * 1.6);
      ctx.strokeStyle = `rgba(176,184,202,${(0.85 * closedA).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.strokeRect(-sz * 0.8, -sz * 0.8, sz * 1.6, sz * 1.6);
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
  const contour = (th: number) => {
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
    // Ungewissheit: Streuung der Bahnen; bei offener Weite stärker, weil dort keine Hülle sie zeigt
    const jitter = m.h * lerp(0.07, 0.14, b) * U;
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
      const ember: RGB = [Math.round(lerp(light[0], 132, cool)), Math.round(lerp(light[1], 136, cool)), Math.round(lerp(light[2], 146, cool))];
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

  // --- Reserve: ein Ring um den Kern, sobald sie angezapft ist --------------
  if (m.k < 0.99) {
    const gr = rc * 3.4 + 6;
    ctx.beginPath();
    ctx.arc(coreX, coreY, gr, 0, TAU);
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(coreX, coreY, gr, -Math.PI / 2, -Math.PI / 2 + TAU * m.k);
    ctx.strokeStyle = rgba(light, 0.85);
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
    const p = pts[0];
    ctx.beginPath();
    ctx.arc(p.x, p.y, 8 + NODES[0].size * nodeScale, 0, TAU);
    ctx.strokeStyle = `rgba(226,232,240,${(0.7 * cPos).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = `rgba(226,232,240,${(0.75 * cPos).toFixed(3)})`;
    ctx.fillText(labels.other, p.x, p.y - 14 - NODES[0].size * nodeScale);
  }
}
