// Ehrliche Benennung eines eingestellten Zustands (Name aus der Richtung, Stärke aus dem Abstand).
// Vorregistriert in PLAN.md und scripts/naming-eval.ts; verdeckt Lücken, Neutralnähe und Mischlagen nicht.
// Die Richtung ist eine Setzung: An crowd-enVent (F4c, 02.12.2026) traf der Abstand knapp besser.

import { EMOTIONS } from './emotions';
import { AXIS_KEYS, CLEAR_DIFFERENCE, NEUTRAL, RANGE, axisDistance, clamp, type AxisCoords, type EmotionPoint } from './model';

export const NAMING_THRESHOLDS = {
  /** Unterhalb dieses Abstands vom Neutralpunkt dominiert kein bestimmtes Gefühl */
  nearNeutral: 0.14,
  /** Sehr nahe an einem Katalogpunkt wird dieser eindeutig gewählt (nie als „zwischen“ verwischt) */
  exactCatalogDist: 0.06,
  /** Enge Nachbarschaft im euklidischen Raum, ab der „zwischen“ geprüft wird */
  nearClusterDist: 0.35,
  /** Ab diesem Richtungsunterschied (cos) zweier Gefühle gilt ein Zustand als „liegt zwischen“ */
  mixCosDiff: 0.04,
  mixDistDiff: CLEAR_DIFFERENCE / 2,
  /** Lücke im Katalog: schlechte Ausrichtung UND großer Abstand zu jedem bekannten Gefühl */
  gapCos: 0.65,
  gapDist: 0.48
} as const;

export const deltaFromNeutral = (c: AxisCoords): number[] =>
  AXIS_KEYS.map((k) => (c[k] - NEUTRAL[k]) / (RANGE[k].max - RANGE[k].min));

export const neutralDistance = (c: AxisCoords): number => Math.hypot(...deltaFromNeutral(c));

export function directionCosine(c1: AxisCoords, c2: AxisCoords): number {
  const v1 = deltaFromNeutral(c1);
  const v2 = deltaFromNeutral(c2);
  const m1 = Math.hypot(...v1);
  const m2 = Math.hypot(...v2);
  if (m1 < 1e-6 || m2 < 1e-6) return 0;
  return v1.reduce((sum, x, i) => sum + x * v2[i], 0) / (m1 * m2);
}

export type StateNaming =
  | {
      kind: 'neutral';
      primary: EmotionPoint;
      secondary: EmotionPoint;
      mag: number;
      strengthPct: number;
      showHint: boolean;
      dist: number;
    }
  | {
      kind: 'gap';
      primary: EmotionPoint;
      secondary: EmotionPoint;
      mag: number;
      cos: number;
      dist: number;
    }
  | {
      kind: 'between';
      primary: EmotionPoint;
      secondary: EmotionPoint;
      mag: number;
      strengthPct: number;
      dist: number;
    }
  | {
      kind: 'match';
      by: 'distance' | 'direction';
      primary: EmotionPoint;
      secondary: EmotionPoint;
      mag: number;
      strengthPct: number;
      cos: number;
      dist: number;
    };

export function nameState(c: AxisCoords): StateNaming {
  const mag = neutralDistance(c);
  const rankedDist = EMOTIONS.map((em) => ({ em, ...axisDistance(c, em.coords) })).sort((a, b) => a.dist - b.dist);
  const rankedDir = EMOTIONS.map((em) => ({
    em,
    cos: directionCosine(c, em.coords),
    dist: axisDistance(c, em.coords).dist
  })).sort((a, b) => b.cos - a.cos || a.dist - b.dist);

  const relStrength = (target: EmotionPoint) => {
    const tMag = neutralDistance(target.coords);
    return tMag > 1e-6 ? Math.round(clamp(mag / tMag) * 100) : Math.round(clamp(mag) * 100);
  };

  if (mag < NAMING_THRESHOLDS.nearNeutral) {
    const p = rankedDir[0];
    return {
      kind: 'neutral',
      primary: p.em,
      secondary: rankedDir[1].em,
      mag,
      strengthPct: relStrength(p.em),
      showHint: mag >= 0.04,
      dist: p.dist
    };
  }

  const bestDist = rankedDist[0];
  const secondDist = rankedDist[1];
  const bestDir = rankedDir[0];
  const secondDir = rankedDir[1];

  if (bestDir.cos < NAMING_THRESHOLDS.gapCos && bestDist.dist > NAMING_THRESHOLDS.gapDist) {
    return {
      kind: 'gap',
      primary: bestDist.em,
      secondary: bestDir.em,
      mag,
      cos: bestDir.cos,
      dist: bestDist.dist
    };
  }

  const exact = bestDist.dist < NAMING_THRESHOLDS.exactCatalogDist;
  const angle1 = Math.acos(Math.min(1, Math.max(-1, bestDir.cos)));
  const angle2 = Math.acos(Math.min(1, Math.max(-1, secondDir.cos)));
  // Punkt liegt praktisch direkt auf dem Strahl eines Gefühls (z. B. milde Furcht bei cos = 1,0 neben Panik bei 0,97)
  const onBestRay = bestDir.cos >= 0.992 && angle2 > Math.max(0.05, angle1 * 2.5);
  const nearTieByDir = !onBestRay && bestDir.cos - secondDir.cos < NAMING_THRESHOLDS.mixCosDiff;
  const nearTieByDist =
    !onBestRay &&
    bestDist.dist < NAMING_THRESHOLDS.nearClusterDist &&
    secondDist.dist - bestDist.dist < NAMING_THRESHOLDS.mixDistDiff &&
    bestDir.cos - secondDir.cos < 0.08;

  if (!exact && (nearTieByDir || nearTieByDist)) {
    const avgMag = (neutralDistance(bestDir.em.coords) + neutralDistance(secondDir.em.coords)) / 2;
    return {
      kind: 'between',
      primary: bestDir.em,
      secondary: secondDir.em,
      mag,
      strengthPct: avgMag > 1e-6 ? Math.round(clamp(mag / avgMag) * 100) : 100,
      dist: bestDist.dist
    };
  }

  const by = exact ? 'distance' : 'direction';
  const primary = exact ? bestDist.em : bestDir.em;
  const secondary =
    exact
      ? secondDist.em.id === primary.id
        ? bestDist.em
        : secondDist.em
      : secondDir.em.id === primary.id
        ? bestDir.em
        : secondDir.em;

  return {
    kind: 'match',
    by,
    primary,
    secondary,
    mag,
    strengthPct: relStrength(primary),
    cos: exact ? directionCosine(c, primary.coords) : bestDir.cos,
    dist: exact ? bestDist.dist : bestDir.dist
  };
}
