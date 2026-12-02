// Räumliches Szenenmodell (Option D, Stufe 1) als reine Modellrechnung ohne DOM/Canvas.
// Baut auf sceneParams(), possibilityFan(), scaleModel() und feelingColor() auf.
//
// Kanalzuordnung (streng entkoppelt, eine Achse -> ein eigener räumlicher Kanal + Haushalt):
// - V (Valenz)      -> lightColor (Höhe up/down, Helligkeit L, Farbton mit E; keine Bewegungsharmonie nach Pollick 2001)
// - E (Energie)     -> rhythm (Takt, Schärfe/Ruck, statische Takt-Spurringe; plus Aviezer-Sättigungsbremse in lightColor)
// - M (Macht)       -> mass (Eigengröße, andere Größe, eigene Mulde/Kuppe, Höhenkontur-Ringe; Darwin-Gegenteil)
// - H (Ungewissheit)-> fan (Möglichkeitsfächer-Öffnung nach Susskind, Zweigzahl, Sichtweite)
// - A (Richtung v2) -> stream (Rückzug -100 / Verharren 0 / Annäherung +100 mit Spurpflicht über die Grenze)
// - T (Zeitrichtung)-> time (Vergangenheit links / Jetzt Mitte / Zukunft rechts mit Richtungsbögen)
// - B (Weite)       -> horizon (Grenzkreis-Radius und Wandstil eng bis offen)
// - C (Auslöser)    -> source (Innenschleife „ich“ vs. äußeres Ziel „der andere“)

import { feelingColor, oklch, type RGB } from './color';
import { clamp, lerp, smooth, type Coords } from './model';
import { MAX_BRANCHES, possibilityFan } from './possibility';
import { scaleModel } from './scale';
import { sceneParams, type SceneOptions } from './scene';

export interface GlowRingTrace {
  radiusFactor: number;
  width: number;
  alpha: number;
  dashed: boolean;
}

export interface ContourRing {
  radiusFactor: number;
  /** Signierte Höhenverschiebung: negativ = Mulde, positiv = Kuppe */
  depthOffset: number;
  alpha: number;
  dashed: boolean;
}

export interface FanBranchSpec {
  /** Relativer Winkel in Grad zur Zeitachse (0 = Hauptachse) */
  relativeAngleDeg: number;
  weight: number;
  reach: number;
  alpha: number;
}

export interface StreamTrace {
  fromFactor: number;
  toFactor: number;
  angleDeg: number;
  /** Tangentiale Auslenkung bei Verharren (0 bei radialen Grenzübertritten) */
  sweepDeg: number;
  /** -1 = Rückzug nach innen, 0 = Verharren, +1 = Annäherung nach außen */
  arrowDir: -1 | 0 | 1;
  width: number;
  alpha: number;
}

export interface TimeArcTrace {
  side: -1 | 0 | 1;
  offsetX: number;
  spreadDeg: number;
  alpha: number;
}

export interface SpaceScene {
  lightColor: {
    v: number;
    L: number;
    hue: number;
    chroma: number;
    /** Höhe des Kerns im Raum (-0.72 Trauer .. +0.72 Freude) */
    elevation: number;
    rgb: RGB;
    /** Aviezer-Bremse gegen Übersättigung bei höchster Erregung */
    peakGuard: number;
    /** Nach Pollick (2001) trägt Bewegung nur Erregung, nie Valenz-Harmonie */
    motionHarmony: false;
  };
  rhythm: {
    e: number;
    pulseHz: number;
    /** Ruck/Schärfe des Takts (Pollick 2001) */
    jerk: number;
    mode: 'calm' | 'steady' | 'charged';
    glowRings: GlowRingTrace[];
  };
  mass: {
    m: number;
    pw: number;
    polarity: 'yield' | 'balanced' | 'dominate';
    coreScale: number;
    nodeScale: number;
    /** Eigenes Höhenfeld: negativ = eingedrückte Mulde, positiv = aufgerichtete Kuppe */
    ownWellDepth: number;
    /** Höhenfeld am Gegenüber: positiv = überragend, negativ = herabgesetzt */
    otherRidge: number;
    pull: number;
    drain: number;
    contourRings: ContourRing[];
  };
  fan: {
    h: number;
    bits: number;
    mode: 'narrow' | 'mid' | 'wide';
    /** Öffnungswinkel in Grad nach Susskind: Gewissheit eng (~8°), Ungewissheit weit (~128°) */
    openDeg: number;
    reach: number;
    haze: number;
    branches: FanBranchSpec[];
  };
  stream: {
    a: number;
    mode: 'withdrawal' | 'still' | 'approach';
    crossingDir: -1 | 0 | 1;
    magnitude: number;
    traces: StreamTrace[];
  };
  time: {
    t: number;
    direction: 'past' | 'now' | 'future';
    axisX: number;
    tiltDeg: number;
    traceArcs: TimeArcTrace[];
  };
  horizon: {
    b: number;
    radius: number;
    polarity: 'tight' | 'mid' | 'wide';
    wallStyle: 'enclosing' | 'membrane' | 'open';
    wallWidth: number;
    tickCount: number;
  };
  source: {
    cz: number;
    polarity: 'self' | 'ambiguous' | 'other';
    selfLoop: number;
    otherFocus: number;
  };
  budget: {
    shell: number;
    fog: number;
    fight: number;
    bound: number;
    leak: number;
    avail: number;
    give: number;
    gain: number;
    shellThickness: number;
    fogOpacity: number;
    fightSpikes: number;
    leakCables: number;
    giveThreads: number;
    gainGlow: number;
  };
  context: {
    r: number;
    k: number;
    body: number;
    scale: number;
    openRatio: number;
    reserveArc: number;
    scaleInfo: ReturnType<typeof scaleModel>;
  };
  /** Grob-vor-fein-Reihenfolge für Übergänge nach Jack u. a. (2014) */
  coarseToFine: {
    coreAndDirection: { delay: number; span: number };
    powerAndBoundary: { delay: number; span: number };
    situationAndBudget: { delay: number; span: number };
  };
}

function buildGlowRings(e: number): GlowRingTrace[] {
  if (e < 0.25) {
    return [{ radiusFactor: 1.38, width: 1.4, alpha: 0.28, dashed: false }];
  }
  const count = e > 0.68 ? 4 : 2;
  return Array.from({ length: count }, (_, i) => ({
    radiusFactor: 1.24 + i * (0.14 + 0.08 * e),
    width: Math.max(0.8, 2.2 - i * 0.35),
    alpha: clamp(0.62 * e - i * 0.12),
    dashed: e > 0.68 && i % 2 === 1
  }));
}

function buildMassContours(ownWellDepth: number): ContourRing[] {
  const mag = Math.abs(ownWellDepth);
  if (mag < 0.12) {
    return [
      { radiusFactor: 0.55, depthOffset: 0, alpha: 0.24, dashed: false },
      { radiusFactor: 0.85, depthOffset: 0, alpha: 0.18, dashed: false }
    ];
  }
  return Array.from({ length: 4 }, (_, i) => {
    const f = 0.42 + i * 0.22;
    const falloff = 1 - i * 0.2;
    return {
      radiusFactor: f,
      depthOffset: ownWellDepth * falloff,
      alpha: clamp(0.25 + 0.5 * mag * falloff),
      dashed: ownWellDepth < 0
    };
  });
}

function buildFanBranches(h: number): {
  bits: number;
  openDeg: number;
  reach: number;
  branches: FanBranchSpec[];
} {
  // Feste Richtung (t=1) im Fächerkanal, damit T-Änderungen den Fächer-Kanal nicht berühren
  const raw = possibilityFan(h, 1, 0);
  const openDeg = lerp(8, 128, Math.pow(clamp(h), 0.85));
  const count = raw.branches.length;
  const branches: FanBranchSpec[] = raw.branches.map((br, i) => {
    const pos = count <= 1 ? 0 : (i / (count - 1)) * 2 - 1;
    return {
      relativeAngleDeg: pos * (openDeg / 2),
      weight: br.weight,
      reach: raw.reach,
      alpha: clamp(0.28 + br.weight * 0.9 * (count / MAX_BRANCHES + 0.55))
    };
  });
  return { bits: raw.bits, openDeg, reach: raw.reach, branches };
}

function buildStreamTraces(a: number): {
  mode: 'withdrawal' | 'still' | 'approach';
  crossingDir: -1 | 0 | 1;
  traces: StreamTrace[];
} {
  const mag = Math.abs(a);
  if (mag <= 0.15) {
    const mode = 'still' as const;
    return {
      mode,
      crossingDir: 0,
      traces: Array.from({ length: 4 }, (_, i) => ({
        fromFactor: 0.78,
        toFactor: 0.78,
        angleDeg: i * 90 + 22,
        sweepDeg: 34,
        arrowDir: 0,
        width: 1.6,
        alpha: 0.42
      }))
    };
  }
  const dir: -1 | 1 = a < 0 ? -1 : 1;
  const mode = dir < 0 ? ('withdrawal' as const) : ('approach' as const);
  const strokeCount = 6;
  const span = 0.74 * (0.45 + 0.55 * smooth(mag));
  const fromFactor = dir < 0 ? 0.54 + span : 0.42;
  const toFactor = dir < 0 ? 0.38 : 0.48 + span;
  return {
    mode,
    crossingDir: dir,
    traces: Array.from({ length: strokeCount }, (_, i) => ({
      fromFactor,
      toFactor,
      angleDeg: i * (360 / strokeCount) + (dir < 0 ? 15 : 0),
      sweepDeg: 0,
      arrowDir: dir,
      width: 1.6 + 1.8 * smooth(mag),
      alpha: clamp(0.38 + 0.56 * smooth(mag))
    }))
  };
}

function buildTimeArcs(t: number): {
  direction: 'past' | 'now' | 'future';
  traceArcs: TimeArcTrace[];
} {
  if (Math.abs(t) <= 0.15) {
    return {
      direction: 'now',
      traceArcs: [{ side: 0, offsetX: 0, spreadDeg: 360, alpha: 0.4 }]
    };
  }
  const side: -1 | 1 = t < 0 ? -1 : 1;
  const direction = side < 0 ? ('past' as const) : ('future' as const);
  const mag = Math.abs(t);
  return {
    direction,
    traceArcs: Array.from({ length: 3 }, (_, i) => ({
      side,
      offsetX: side * (0.28 + i * 0.24) * mag,
      spreadDeg: 68 - i * 14,
      alpha: clamp((0.68 - i * 0.16) * (0.4 + 0.6 * mag))
    }))
  };
}

/**
 * Erzeugt die entkoppelte räumliche Szenenbeschreibung nach Option D (Stufe 1).
 * Jede der acht Hauptachsen V E M H A T B C steuert genau ihren eigenen Kanal plus den Haushalt.
 */
export function spaceScene(coords: Coords, options: SceneOptions = {}): SpaceScene {
  const sc = sceneParams(coords, options);
  const { v, L } = sc.licht;
  const { e, pulseHz } = sc.takt;
  const { pw, coreScale: pwCore, nodeScale: pwNode, pull, drain } = sc.gewicht;
  const m = clamp(coords.M / 100);
  const { h } = sc.unschaerfe;
  const { a } = sc.stroemung;
  const { t } = sc.zeit;
  const { b } = sc.grenze;
  const { cz } = sc.ziel;
  const budgetBase = sc.haushalt;
  const ctx = sc.kontext;

  // Aviezer-Sättigungsbremse bei extremer Erregung: Farbe kippt nicht in Neon-Einheit
  const peakGuard = e <= 0.85 ? 1 : 1 - 0.18 * smooth((e - 0.85) / 0.15);
  const fc = feelingColor(v, e);
  const chroma = fc.Ch * peakGuard;
  const rgb = oklch(L, chroma, fc.hue);

  const ownWellDepth = clamp((m - 0.5) * 2, -1, 1);
  const polarityMass: SpaceScene['mass']['polarity'] = m < 0.35 ? 'yield' : m > 0.65 ? 'dominate' : 'balanced';

  const fanBuilt = buildFanBranches(h);
  const streamBuilt = buildStreamTraces(a);
  const timeBuilt = buildTimeArcs(t);

  const horizonPolarity: SpaceScene['horizon']['polarity'] = b < 0.35 ? 'tight' : b > 0.65 ? 'wide' : 'mid';
  const sourcePolarity: SpaceScene['source']['polarity'] = cz < -0.15 ? 'self' : cz > 0.15 ? 'other' : 'ambiguous';

  return {
    lightColor: {
      v,
      L,
      hue: fc.hue,
      chroma,
      elevation: clamp(v * 0.72, -1, 1),
      rgb,
      peakGuard,
      motionHarmony: false
    },
    rhythm: {
      e,
      pulseHz,
      jerk: smooth(e) * (0.4 + 0.6 * smooth(Math.max(0, e - 0.3) / 0.7)),
      mode: e < 0.25 ? 'calm' : e > 0.68 ? 'charged' : 'steady',
      glowRings: buildGlowRings(e)
    },
    mass: {
      m,
      pw,
      polarity: polarityMass,
      coreScale: pwCore,
      nodeScale: pwNode,
      ownWellDepth,
      otherRidge: -ownWellDepth,
      pull,
      drain,
      contourRings: buildMassContours(ownWellDepth)
    },
    fan: {
      h,
      bits: fanBuilt.bits,
      mode: h < 0.25 ? 'narrow' : h > 0.65 ? 'wide' : 'mid',
      openDeg: fanBuilt.openDeg,
      reach: fanBuilt.reach,
      haze: clamp(h),
      branches: fanBuilt.branches
    },
    stream: {
      a,
      mode: streamBuilt.mode,
      crossingDir: streamBuilt.crossingDir,
      magnitude: Math.abs(a),
      traces: streamBuilt.traces
    },
    time: {
      t,
      direction: timeBuilt.direction,
      axisX: clamp(t, -1, 1),
      tiltDeg: clamp(t, -1, 1) * 32,
      traceArcs: timeBuilt.traceArcs
    },
    horizon: {
      b,
      radius: lerp(0.24, 0.9, b),
      polarity: horizonPolarity,
      wallStyle: b < 0.35 ? 'enclosing' : b > 0.65 ? 'open' : 'membrane',
      wallWidth: lerp(3.4, 1.2, b),
      tickCount: b < 0.35 ? 12 : b > 0.65 ? 6 : 0
    },
    source: {
      cz,
      polarity: sourcePolarity,
      selfLoop: cz < -0.1 ? smooth(-cz) : 0,
      otherFocus: cz > 0.1 ? smooth(cz) : 0
    },
    budget: {
      ...budgetBase,
      shellThickness: clamp(budgetBase.shell * 14),
      fogOpacity: clamp(budgetBase.fog * 0.85),
      fightSpikes: budgetBase.fight > 0.08 ? Math.round(lerp(3, 9, budgetBase.fight)) : 0,
      leakCables: budgetBase.leak > 0.06 ? Math.round(lerp(1, 5, budgetBase.leak)) : 0,
      giveThreads: budgetBase.give > 0.06 ? Math.round(lerp(1, 5, budgetBase.give)) : 0,
      gainGlow: clamp(budgetBase.gain * 1.4)
    },
    context: {
      ...ctx,
      openRatio: ctx.r,
      reserveArc: ctx.k,
      scaleInfo: scaleModel(ctx.scale)
    },
    coarseToFine: {
      coreAndDirection: { delay: 0, span: 0.38 },
      powerAndBoundary: { delay: 0.22, span: 0.45 },
      situationAndBudget: { delay: 0.42, span: 0.58 }
    }
  };
}
