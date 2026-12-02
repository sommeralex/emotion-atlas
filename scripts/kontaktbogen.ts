// Erzeugt einen Kontaktbogen für Bildsprache Option D (Stufe 1: spaceScene -> 2D-SVG)
// zur Prüfung nach Gefühl über alle 8 Achsen (Darwin-Gegensätze), Haushalt/Umfeld/Reserve
// sowie Schlüsselgefühle und die fünf neuen Kataloggefühle in Fassung 2.
// Aufruf: npx tsx scripts/kontaktbogen.ts [--out <Datei>]  (ohne --out: Temp-Ordner des Systems; nie nach archiv/)

import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { rgba } from '../src/model/color';
import { EMOTIONS } from '../src/model/emotions';
import { AXIS_KEYS, NEUTRAL, RANGE, clamp, type AxisKey, type Coords } from '../src/model/model';
import { spaceScene, type SpaceScene } from '../src/model/space';

interface CardSpec {
  title: string;
  subtitle: string;
  coords: Coords;
  tag?: string;
}

const withCtx = (base: Partial<Coords>, r = 60, k = 80): Coords => ({
  ...NEUTRAL,
  ...base,
  R: base.R ?? r,
  K: base.K ?? k
});

const byId = (id: string, r = 60, k = 80): Coords => {
  const found = EMOTIONS.find((e) => e.id === id);
  if (!found) throw new Error(`Unbekanntes Gefühl: ${id}`);
  return { ...found.coords, R: r, K: k };
};

const AXIS_LABELS: Record<
  AxisKey,
  { name: string; min: string; mid: string; max: string; darwin: string }
> = {
  V: {
    name: 'V · Valenz',
    min: '−100 sehr unangenehm',
    mid: '0 neutral',
    max: '+100 sehr angenehm',
    darwin: 'Kern sinkt tief & dunkel vs. steigt hoch & hell (ohne Bewegungsharmonie nach Pollick 2001)'
  },
  E: {
    name: 'E · Energie',
    min: '0 ganz ruhig',
    mid: '40 Mitte',
    max: '100 hochgeladen',
    darwin: 'Eine weiche Ruhekontur vs. mehrfache dichte Takt-Spurringe'
  },
  M: {
    name: 'M · Macht',
    min: '0 ohnmächtig',
    mid: '50 ebenbürtig',
    max: '100 überlegen',
    darwin: 'Kleiner Kern in eingedrückter Mulde unter großem Gegenüber vs. großer Kern auf Kuppe über kleinem Gegenüber'
  },
  H: {
    name: 'H · Ungewissheit',
    min: '0 gewiss',
    mid: '40 neutral',
    max: '100 völlig ungewiss',
    darwin: 'Ein scharfer Strahl vs. weiter 8-Zweig-Susskind-Fächer'
  },
  A: {
    name: 'A · Richtung (Fassung 2)',
    min: '−100 Rückzug',
    mid: '0 verharren',
    max: '+100 Annäherung',
    darwin: 'Einwärts-Pfeile ziehen in den Schutz vs. ruhige Tangente vs. Auswärts-Pfeile über die Grenze'
  },
  T: {
    name: 'T · Zeitrichtung',
    min: '−100 Vergangenheit',
    mid: '0 Jetzt',
    max: '+100 Zukunft',
    darwin: 'Echo-Bögen nach links vs. zentrierter Ring vs. Richtungskeile nach rechts'
  },
  B: {
    name: 'B · Weite',
    min: '0 eng',
    mid: '40 Mitte',
    max: '100 weit offen',
    darwin: 'Dicke schließende Grenze mit Einwärts-Haken vs. weiter gestrichelter offener Horizont'
  },
  C: {
    name: 'C · Auslöser',
    min: '−100 „ich“',
    mid: '0 unklar',
    max: '+100 „der andere“',
    darwin: 'Rückschleife am eigenen Kern vs. Zielvektor mit Fadenkreuz auf dem Gegenüber'
  }
};

const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const n1 = (v: number) => v.toFixed(1);
const deg2rad = (deg: number) => (deg * Math.PI) / 180;

function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = deg2rad(deg);
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function arrowHead(x1: number, y1: number, x2: number, y2: number, size: number): string {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const a1 = ang + Math.PI * 0.78;
  const a2 = ang - Math.PI * 0.78;
  return `M ${n1(x2 + size * Math.cos(a1))} ${n1(y2 + size * Math.sin(a1))} L ${n1(x2)} ${n1(y2)} L ${n1(x2 + size * Math.cos(a2))} ${n1(y2 + size * Math.sin(a2))}`;
}

function projectSvg(scene: SpaceScene): string {
  const W = 320;
  const H = 228;
  const cx = W / 2;
  const groundY = 122;
  const cy = groundY - scene.lightColor.elevation * 34;
  const coreR = Math.max(5.5, 11 * scene.mass.coreScale);
  const horizonR = 26 + scene.horizon.b * 58;
  const coreColor = rgba(scene.lightColor.rgb, 0.96);
  const glowColor = rgba(scene.lightColor.rgb, 0.45);
  const strokeMain = `rgb(${scene.lightColor.rgb.join(',')})`;

  const parts: string[] = [];

  // Hintergrundfläche der Bühne
  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" rx="12" fill="#0b101b"/>`);

  // 1. Nebel (Haushalt fog) über dem Umfeld
  if (scene.budget.fogOpacity > 0.03) {
    parts.push(
      `<circle cx="${cx}" cy="${groundY}" r="${n1(horizonR + 46)}" fill="rgba(148,163,184,${(scene.budget.fogOpacity * 0.24).toFixed(3)})"/>`,
      `<circle cx="${cx}" cy="${groundY}" r="${n1(horizonR + 22)}" fill="rgba(148,163,184,${(scene.budget.fogOpacity * 0.16).toFixed(3)})"/>`
    );
  }

  // 2. Höhenlinien / Mulde-Kuppe-Profil (Macht M: Darwin-Gegenteil)
  const wellDip = -scene.mass.ownWellDepth * 20; // >0 = nach unten eingedrückte Mulde, <0 = Kuppe nach oben
  const otherDip = -scene.mass.otherRidge * 14;
  const baseLineY = groundY + 34;
  parts.push(
    `<path d="M 28 ${baseLineY} C 92 ${baseLineY}, 115 ${n1(baseLineY + wellDip)}, ${cx} ${n1(baseLineY + wellDip)} C 205 ${n1(baseLineY + wellDip)}, 232 ${n1(baseLineY + otherDip)}, 292 ${baseLineY}" fill="none" stroke="rgba(148,163,184,0.38)" stroke-width="1.4" ${
      scene.mass.ownWellDepth < -0.15 ? 'stroke-dasharray="4 3"' : ''
    }/>`
  );
  for (const ring of scene.mass.contourRings) {
    const rx = (horizonR + 24) * ring.radiusFactor;
    const ry = rx * 0.32;
    const oy = baseLineY + ring.depthOffset * -10;
    const stroke = ring.depthOffset < 0 ? 'rgba(244,114,182,0.5)' : 'rgba(56,189,248,0.5)';
    parts.push(
      `<ellipse cx="${cx}" cy="${n1(oy)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="none" stroke="${ring.depthOffset === 0 ? 'rgba(148,163,184,0.28)' : stroke}" stroke-width="1" stroke-opacity="${ring.alpha.toFixed(2)}" ${
        ring.dashed ? 'stroke-dasharray="3 3"' : ''
      }/>`
    );
  }

  // 3. Sozialer Ring & primäres Gegenüber
  const otherAngle = -26;
  const otherDist = Math.max(horizonR + 18, 92);
  const [ox, oy] = polar(cx, groundY, otherDist, otherAngle);
  const otherR = Math.max(4, 7.5 * scene.mass.nodeScale);
  const nodeTotal = 12;
  const openCount = Math.round(nodeTotal * scene.context.openRatio);

  for (let i = 0; i < nodeTotal; i++) {
    const ang = -155 + (i / (nodeTotal - 1)) * 310;
    if (Math.abs(ang - otherAngle) < 16) continue;
    const [nx, ny] = polar(cx, groundY, horizonR + 22, ang);
    const isOpen = i < openCount;
    parts.push(
      isOpen
        ? `<circle cx="${n1(nx)}" cy="${n1(ny)}" r="3" fill="#0b101b" stroke="rgba(110,231,183,0.75)" stroke-width="1.3"/>`
        : `<circle cx="${n1(nx)}" cy="${n1(ny)}" r="2.7" fill="rgba(100,116,139,0.55)"/>`
    );
  }

  // Leck-Zugleinen (geschlossen/saugend) & Geben-Fäden (offen/wärmend)
  for (let i = 0; i < scene.budget.leakCables; i++) {
    const ang = 135 + i * 24;
    const [nx, ny] = polar(cx, groundY, horizonR + 22, ang);
    parts.push(`<line x1="${n1(cx)}" y1="${n1(cy)}" x2="${n1(nx)}" y2="${n1(ny)}" stroke="rgba(248,113,113,0.55)" stroke-width="1.2" stroke-dasharray="3 3"/>`);
  }
  for (let i = 0; i < scene.budget.giveThreads; i++) {
    const ang = -135 + i * 24;
    const [nx, ny] = polar(cx, groundY, horizonR + 22, ang);
    parts.push(`<line x1="${n1(cx)}" y1="${n1(cy)}" x2="${n1(nx)}" y2="${n1(ny)}" stroke="rgba(52,211,153,0.6)" stroke-width="1.3"/>`);
  }

  // 4. Horizont-Grenze (Weite B)
  const hStroke = scene.horizon.wallStyle === 'enclosing' ? 'rgba(226,232,240,0.72)' : scene.horizon.wallStyle === 'open' ? 'rgba(125,211,252,0.48)' : 'rgba(148,163,184,0.55)';
  const dash = scene.horizon.wallStyle === 'open' ? 'stroke-dasharray="7 6"' : '';
  parts.push(
    `<circle cx="${cx}" cy="${groundY}" r="${n1(horizonR)}" fill="none" stroke="${hStroke}" stroke-width="${scene.horizon.wallWidth.toFixed(1)}" ${dash}/>`
  );
  if (scene.horizon.wallStyle === 'enclosing') {
    for (let i = 0; i < scene.horizon.tickCount; i++) {
      const ang = (i * 360) / scene.horizon.tickCount;
      const [p1x, p1y] = polar(cx, groundY, horizonR, ang);
      const [p2x, p2y] = polar(cx, groundY, Math.max(8, horizonR - 7), ang);
      parts.push(`<line x1="${n1(p1x)}" y1="${n1(p1y)}" x2="${n1(p2x)}" y2="${n1(p2y)}" stroke="rgba(226,232,240,0.6)" stroke-width="1.2"/>`);
    }
  }

  // 5. Möglichkeitsfächer (H) orientiert nach Zeitrichtung (T), mit zartem Öffnungstrichter (Susskind)
  const baseFanDeg = scene.time.direction === 'past' ? 180 : scene.time.direction === 'future' ? 0 : -90;
  if (scene.fan.branches.length > 1) {
    const wedgeR = Math.max(46, Math.min(92, 34 + scene.fan.reach * 62));
    const half = scene.fan.openDeg / 2;
    const [w1x, w1y] = polar(cx, cy, wedgeR, baseFanDeg - half);
    const [w2x, w2y] = polar(cx, cy, wedgeR, baseFanDeg + half);
    const largeArc = scene.fan.openDeg > 180 ? 1 : 0;
    parts.push(
      `<path d="M ${n1(cx)} ${n1(cy)} L ${n1(w1x)} ${n1(w1y)} A ${n1(wedgeR)} ${n1(wedgeR)} 0 ${largeArc} 1 ${n1(w2x)} ${n1(w2y)} Z" fill="rgba(186,230,253,0.09)" stroke="rgba(186,230,253,0.22)" stroke-width="0.8"/>`
    );
  }
  for (const br of scene.fan.branches) {
    const len = 18 + br.reach * 86;
    const ang = baseFanDeg + br.relativeAngleDeg;
    const [fx, fy] = polar(cx, cy, len, ang);
    parts.push(
      `<line x1="${n1(cx)}" y1="${n1(cy)}" x2="${n1(fx)}" y2="${n1(fy)}" stroke="rgba(186,230,253,${br.alpha.toFixed(2)})" stroke-width="${(0.9 + br.weight * 1.6).toFixed(1)}" stroke-linecap="round"/>`
    );
  }

  // 6. Zeit-Spurbögen (Vergangenheit links vs Zukunft rechts)
  for (const arc of scene.time.traceArcs) {
    if (arc.side === 0) {
      parts.push(`<circle cx="${cx}" cy="${n1(cy)}" r="22" fill="none" stroke="rgba(165,243,252,0.32)" stroke-width="1"/>`);
    } else {
      const ax = cx + arc.offsetX * 76;
      const dirSign = arc.side;
      parts.push(
        `<path d="M ${n1(ax - dirSign * 7)} ${n1(cy - 14)} Q ${n1(ax + dirSign * 6)} ${n1(cy)} ${n1(ax - dirSign * 7)} ${n1(cy + 14)}" fill="none" stroke="rgba(125,211,252,${arc.alpha.toFixed(2)})" stroke-width="1.4"/>`
      );
    }
  }

  // 7. Richtung über die Grenze (A Fassung 2: Rückzug nach innen vs Verharren vs Annäherung nach außen)
  for (const tr of scene.stream.traces) {
    if (tr.arrowDir === 0) {
      const r = tr.fromFactor * horizonR;
      const [s1x, s1y] = polar(cx, groundY, r, tr.angleDeg);
      const [s2x, s2y] = polar(cx, groundY, r, tr.angleDeg + tr.sweepDeg);
      parts.push(`<path d="M ${n1(s1x)} ${n1(s1y)} A ${n1(r)} ${n1(r)} 0 0 1 ${n1(s2x)} ${n1(s2y)}" fill="none" stroke="rgba(226,232,240,${tr.alpha.toFixed(2)})" stroke-width="${tr.width.toFixed(1)}" stroke-linecap="round"/>`);
    } else {
      const rFrom = tr.fromFactor * horizonR;
      const rTo = tr.toFactor * horizonR;
      const [sx, sy] = polar(cx, groundY, rFrom, tr.angleDeg);
      const [ex, ey] = polar(cx, groundY, rTo, tr.angleDeg);
      const col = tr.arrowDir < 0 ? `rgba(147,197,253,${tr.alpha.toFixed(2)})` : `rgba(253,186,116,${tr.alpha.toFixed(2)})`;
      parts.push(
        `<line x1="${n1(sx)}" y1="${n1(sy)}" x2="${n1(ex)}" y2="${n1(ey)}" stroke="${col}" stroke-width="${tr.width.toFixed(1)}" stroke-linecap="round"/>`,
        `<path d="${arrowHead(sx, sy, ex, ey, 5)}" fill="none" stroke="${col}" stroke-width="1.5" stroke-linecap="round"/>`
      );
    }
  }

  // 8. Auslöser (C): Selbst-Rückschleife vs Fokus auf äußeres Gegenüber
  if (scene.source.selfLoop > 0.05) {
    const lr = coreR + 8;
    parts.push(
      `<path d="M ${n1(cx - 2)} ${n1(cy - lr)} A ${n1(lr)} ${n1(lr)} 0 1 0 ${n1(cx + lr)} ${n1(cy)}" fill="none" stroke="rgba(244,114,182,${(0.35 + 0.6 * scene.source.selfLoop).toFixed(2)})" stroke-width="2"/>`,
      `<path d="${arrowHead(cx + lr + 2, cy - 6, cx + lr, cy, 4.5)}" fill="none" stroke="rgba(244,114,182,0.9)" stroke-width="1.6"/>`
    );
  }
  if (scene.source.otherFocus > 0.05) {
    parts.push(
      `<line x1="${n1(cx)}" y1="${n1(cy)}" x2="${n1(ox)}" y2="${n1(oy)}" stroke="rgba(251,191,36,${(0.35 + 0.6 * scene.source.otherFocus).toFixed(2)})" stroke-width="1.7" stroke-dasharray="5 3"/>`,
      `<circle cx="${n1(ox)}" cy="${n1(oy)}" r="${n1(otherR + 5)}" fill="none" stroke="rgba(251,191,36,0.9)" stroke-width="1.5"/>`
    );
  }
  parts.push(`<circle cx="${n1(ox)}" cy="${n1(oy)}" r="${n1(otherR)}" fill="rgba(226,232,240,0.85)" stroke="#0f172a" stroke-width="1.2"/>`);

  // 9. Haushalt Schutzhülle & Kampfspitzen
  if (scene.budget.shellThickness > 0.4) {
    parts.push(
      `<circle cx="${cx}" cy="${n1(cy)}" r="${n1(coreR + 5)}" fill="none" stroke="rgba(196,181,253,0.75)" stroke-width="${scene.budget.shellThickness.toFixed(1)}" stroke-dasharray="10 4"/>`
    );
  }
  for (let i = 0; i < scene.budget.fightSpikes; i++) {
    const ang = (i * 360) / scene.budget.fightSpikes + 18;
    const [p1x, p1y] = polar(cx, cy, coreR + 2, ang);
    const [p2x, p2y] = polar(cx, cy, coreR + 13, ang);
    parts.push(`<line x1="${n1(p1x)}" y1="${n1(p1y)}" x2="${n1(p2x)}" y2="${n1(p2y)}" stroke="rgba(248,113,113,0.85)" stroke-width="1.7" stroke-linecap="round"/>`);
  }

  // 10. Energie-Spurringe (E) & Kern (V + M)
  for (const ring of scene.rhythm.glowRings) {
    parts.push(
      `<circle cx="${cx}" cy="${n1(cy)}" r="${n1(coreR * ring.radiusFactor)}" fill="none" stroke="${strokeMain}" stroke-opacity="${ring.alpha.toFixed(2)}" stroke-width="${ring.width.toFixed(1)}" ${
        ring.dashed ? 'stroke-dasharray="3 2"' : ''
      }/>`
    );
  }
  parts.push(`<circle cx="${cx}" cy="${n1(cy)}" r="${n1(coreR * 1.4)}" fill="${glowColor}"/>`);
  parts.push(`<circle cx="${cx}" cy="${n1(cy)}" r="${n1(coreR)}" fill="${coreColor}" stroke="#f8fafc" stroke-opacity="0.45" stroke-width="1"/>`);

  // 11. Reserve-Leiste (K) & Rückfluss am Boden der Karte
  const barW = 140;
  const barX = (W - barW) / 2;
  const barY = H - 18;
  const kPct = clamp(scene.context.reserveArc);
  const kCol = kPct < 0.25 ? '#f87171' : kPct < 0.55 ? '#fbbf24' : '#34d399';
  parts.push(
    `<rect x="${barX}" y="${barY}" width="${barW}" height="5" rx="2.5" fill="rgba(148,163,184,0.22)"/>`,
    `<rect x="${barX}" y="${barY}" width="${n1(barW * kPct)}" height="5" rx="2.5" fill="${kCol}" ${kPct < 0.25 ? 'fill-opacity="0.75"' : ''}/>`
  );
  if (scene.budget.gainGlow > 0.08) {
    parts.push(`<rect x="${barX - 2}" y="${barY - 2}" width="${n1(barW * kPct + 4)}" height="9" rx="4" fill="none" stroke="rgba(52,211,153,${(scene.budget.gainGlow * 0.5).toFixed(2)})" stroke-width="1.2"/>`);
  }

  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">${parts.join('')}</svg>`;
}

function renderCard(card: CardSpec): string {
  const scene = spaceScene(card.coords);
  const svg = projectSvg(scene);
  const meta = `Hülle ${Math.round(scene.budget.shell * 100)}% · Nebel ${Math.round(scene.budget.fog * 100)}% · Kampf ${Math.round(scene.budget.fight * 100)}% · Leck ${Math.round(scene.budget.leak * 100)}% · R ${Math.round(card.coords.R)} · K ${Math.round(card.coords.K)}`;
  return `<article class="card">
    <header>
      <div class="title">${esc(card.title)}${card.tag ? ` <span class="tag">${esc(card.tag)}</span>` : ''}</div>
      <div class="sub">${esc(card.subtitle)}</div>
    </header>
    ${svg}
    <footer>${esc(meta)}</footer>
  </article>`;
}

function parseOutArg(): string {
  const idx = process.argv.indexOf('--out');
  if (idx >= 0 && process.argv[idx + 1]) return resolve(process.argv[idx + 1]);
  return join(tmpdir(), 'kontaktbogen.html');
}

function main() {
  const outPath = parseOutArg();
  const axisSections = AXIS_KEYS.map((axis) => {
    const info = AXIS_LABELS[axis];
    const cards: CardSpec[] = [
      { title: info.min, subtitle: `${axis} = ${RANGE[axis].min}`, coords: withCtx({ [axis]: RANGE[axis].min }), tag: 'Min-Pol' },
      { title: info.mid, subtitle: `${axis} = ${NEUTRAL[axis]}`, coords: withCtx({}), tag: 'Mitte' },
      { title: info.max, subtitle: `${axis} = ${RANGE[axis].max}`, coords: withCtx({ [axis]: RANGE[axis].max }), tag: 'Max-Pol' }
    ];
    return `<section class="group">
      <h2>${esc(info.name)}</h2>
      <p class="darwin"><strong>Darwin-Prüfung:</strong> ${esc(info.darwin)}</p>
      <div class="grid cols-3">${cards.map(renderCard).join('')}</div>
    </section>`;
  }).join('');

  const householdCards: CardSpec[] = [
    {
      title: 'Schutz · Scham im engen Rückhalt',
      subtitle: 'Hülle dämpft bei niedriger Macht & schwacher Reserve',
      coords: withCtx({ V: -55, E: 25, M: 20, H: 35, A: -70, B: 20, C: -60 }, 15, 25),
      tag: 'Haushalt: shell'
    },
    {
      title: 'Nebel · Überlast bei leerer Reserve',
      subtitle: 'Wenig Reserve K=10, viel Ungewissheit H=85',
      coords: withCtx({ V: -60, E: 20, M: 30, H: 85, A: -40, T: 40, B: 25 }, 15, 10),
      tag: 'Haushalt: fog'
    },
    {
      title: 'Kampf · Wut im verschlossenen Umfeld',
      subtitle: 'Kampfspitzen + Zielstrahl bei niederem Rückhalt R=10, K=20',
      coords: byId('wut', 10, 20),
      tag: 'Haushalt: fight'
    },
    {
      title: 'Leck · Offen ohne Macht & Halt',
      subtitle: 'Gestrichelte Zugleinen saugen bei M=10, B=85, R=10, K=20',
      coords: withCtx({ V: -45, E: 35, M: 10, H: 60, A: -30, B: 85, C: 40 }, 10, 20),
      tag: 'Haushalt: leak'
    },
    {
      title: 'Geben & Rückfluss · Offenes Umfeld',
      subtitle: 'Offene Außenknoten nähren den Reservebalken (K=75, R=95)',
      coords: byId('freude', 95, 75),
      tag: 'Haushalt: give + gain'
    }
  ];

  const feelingCards: CardSpec[] = [
    { title: 'Furcht (Susskind offen)', subtitle: 'Rückzug A=−75, weiter Möglichkeitsfächer H=80', coords: byId('furcht'), tag: 'Paar 1a' },
    { title: 'Ekel (Susskind geschlossen)', subtitle: 'Rückzug A=−80, eng geschlossener Fächer H=25', coords: byId('ekel'), tag: 'Paar 1b' },
    { title: 'Stolz (Darwin hoch/groß)', subtitle: 'Kuppe, groß, gehoben, frei', coords: byId('stolz'), tag: 'Paar 2a' },
    { title: 'Scham (Darwin klein/Mulde)', subtitle: 'Mulde, klein, gesunken, Rückzug', coords: byId('scham'), tag: 'Paar 2b' },
    { title: 'Wut vs. Mut · Wut', subtitle: 'Gegen anderen C=+90, Kampf, rote/heiße Lage', coords: byId('wut'), tag: 'Paar 3a' },
    { title: 'Wut vs. Mut · Mut', subtitle: 'Zukunft T=+70, Annäherung A=+75, eigene Stärke', coords: byId('mut'), tag: 'Paar 3b' },
    { title: 'Trauer (Verharren niedrig)', subtitle: 'A=0 verharren, V=−75 gesunken', coords: byId('trauer'), tag: 'Kern' },
    { title: 'Gelassenheit', subtitle: 'V=+45 gehoben, E=15 ruhig, A=0 verharren', coords: byId('gelassenheit'), tag: 'Kern' },
    { title: 'Mitleid (Fassung 2)', subtitle: 'M=45, A=−20 (überarbeitet gegenüber Fassung 1)', coords: byId('mitleid'), tag: 'v2 neu begründet' },
    { title: 'Groll', subtitle: 'Leise Anspannung V=−65, E=45, A=+20', coords: byId('groll'), tag: 'F2 neu' },
    { title: 'Schadenfreude', subtitle: 'Angenehm überlegen über Missgeschick anderer (C=+85)', coords: byId('schadenfreude'), tag: 'F2 neu' },
    { title: 'Entsetzen', subtitle: 'Tiefer Schock, weite Ungewissheit, starker Rückzug', coords: byId('entsetzen'), tag: 'F2 neu' },
    { title: 'Erleichterung', subtitle: 'Vergangenheit T=−60, Spannung fällt, frei atmend', coords: byId('erleichterung'), tag: 'F2 neu' },
    { title: 'Enttäuschung', subtitle: 'Vergangenheit T=−50, leichte Trauer V=−55, Verharren', coords: byId('enttaeuschung'), tag: 'F2 neu' },
    { title: 'Neutral (Mitte)', subtitle: 'Kein Gefühl dominiert — ehrliche Null-Ansicht', coords: withCtx({}), tag: 'Referenz' }
  ];

  const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Emotion-Atlas 2.0 · Kontaktbogen Option D (Stufe 1)</title>
<style>
  :root { color-scheme: dark; }
  body { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; background: #070b14; color: #e2e8f0; line-height: 1.45; }
  main { max-width: 1240px; margin: 0 auto; padding: 28px 20px 64px; }
  h1 { margin: 0 0 8px; font-size: 24px; }
  h2 { margin: 0 0 4px; font-size: 16px; color: #7dd3fc; }
  .lead { margin: 0 0 22px; color: #94a3b8; font-size: 14px; max-width: 860px; }
  .group { margin-bottom: 30px; padding-bottom: 22px; border-bottom: 1px solid rgba(148,163,184,0.16); }
  .darwin { margin: 0 0 12px; font-size: 13px; color: #cbd5e1; }
  .grid { display: grid; gap: 14px; }
  .cols-3 { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
  .cols-4 { grid-template-columns: repeat(auto-fit, minmax(275px, 1fr)); }
  .card { background: #101727; border: 1px solid rgba(148,163,184,0.2); border-radius: 14px; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
  .title { font-weight: 700; font-size: 14px; display: flex; justify-content: space-between; gap: 8px; align-items: baseline; }
  .tag { font-size: 11px; padding: 2px 7px; border-radius: 999px; background: rgba(56,189,248,0.14); color: #7dd3fc; font-weight: 600; white-space: nowrap; }
  .sub { font-size: 12px; color: #94a3b8; }
  svg { width: 100%; height: auto; display: block; border-radius: 10px; border: 1px solid rgba(148,163,184,0.16); }
  footer { font-size: 11px; color: #64748b; }
</style>
</head>
<body>
<main>
  <h1>Kontaktbogen · Bildsprache Option D (Stufe 1)</h1>
  <p class="lead">Projektion aus <code>spaceScene()</code> (Fassung 2, mit Rückzug/Verharren/Annäherung, Darwin-Gegensätzen, Susskind-Fächer, Spurpflicht im Standbild, Haushalt, Umfeld R und Reserve-Balken K unten).</p>

  ${axisSections}

  <section class="group">
    <h2>Haushalt, Umfeld (R) &amp; Reserve (K)</h2>
    <p class="darwin"><strong>Prüffrage:</strong> Sind Schutzhülle, Nebel, Kampfspitzen, Zugleinen (Leck), grüne Geben-Fäden, offene/geschlossene Außenknoten und Reserve-Balken auf einen Blick lesbar?</p>
    <div class="grid cols-3">${householdCards.map(renderCard).join('')}</div>
  </section>

  <section class="group">
    <h2>Schlüsselgefühle, Forschungspaare &amp; Fassung 2 (inkl. 5 neuer Gefühle)</h2>
    <p class="darwin"><strong>Prüffrage:</strong> Trennen die Bilder Furcht vs. Ekel (Fächeröffnung), Stolz vs. Scham (Höhe + Mulde/Kuppe) und Wut vs. Mut (Farbe, Kampf vs. offene Kraft) ohne Legende?</p>
    <div class="grid cols-3">${feelingCards.map(renderCard).join('')}</div>
  </section>
</main>
</body>
</html>`;

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, 'utf8');
  const total = AXIS_KEYS.length * 3 + householdCards.length + feelingCards.length;
  console.log(`Kontaktbogen Option D (Stufe 1) geschrieben: ${outPath} (${total} Bilder)`);
}

main();
