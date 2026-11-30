// Kapitel 3: Sechs Gefühle aus einer einzigen Größe.
//
// Grundlage: Joffily & Coricelli 2013 (PLoS Comput Biol 9(6): e1003094, Abschnitte
// „Emotional valence“ und „Basic forms of emotion“). Die Größe ist die freie Energie,
// eine obere Schranke der Überraschung; vereinfacht: wie weit die Welt von dem abweicht,
// was man erwartet. Valenz ist ihre negative Änderung (−dF/dt): Wird die Abweichung
// kleiner, ist es angenehm, wird sie größer, unangenehm. Die Gefühle folgen aus den
// Vorzeichen der ersten und zweiten Ableitung:
//   dF > 0, d²F > 0: Furcht (steigt immer schneller)       dF > 0, d²F < 0: Kummer (steigt langsamer)
//   dF < 0, d²F < 0: Hoffnung (fällt immer schneller)      dF < 0, d²F > 0: Freude (fällt langsamer)
//   dF wechselt von + nach −: Erleichterung                dF wechselt von − nach +: Enttäuschung
// Im Original: fear, unhappiness, hope, happiness, relief, disappointment.
//
// Der Verlauf hier ist eine Sinuswelle (Setzung zur Anschauung): Sie durchläuft in
// einer Periode alle sechs Fälle.

import { emotionCoords } from './emotions';
import { ALL_KEYS, clamp, lerp, smooth, type Coords } from './model';

export const SURPRISE_KINDS = ['fear', 'unhappiness', 'relief', 'hope', 'happiness', 'disappointment'] as const;
export type SurpriseKind = (typeof SURPRISE_KINDS)[number];

const PI = Math.PI;
// Beginnt kurz nach einem Tiefpunkt (Furcht) und endet kurz nach dem nächsten (Enttäuschung)
const PHI0 = 1.5 * PI + 0.15;
const PHI1 = 3.5 * PI + 0.25;

export const phaseAt = (t: number) => lerp(PHI0, PHI1, clamp(t));
export const tAtPhase = (phi: number) => clamp((phi - PHI0) / (PHI1 - PHI0));

/** Überraschung F (0..1) und ihre Ableitungen nach der Zeit (bis auf einen positiven Faktor) */
export function surpriseAt(t: number) {
  const phi = phaseAt(t);
  return { F: 0.5 + 0.4 * Math.sin(phi), dF: Math.cos(phi), d2F: -Math.sin(phi) };
}

/**
 * Ab wann die Änderung als „kippt gerade“ gilt. Die Autoren setzen den Wechsel dort an,
 * wo die erste Ableitung durch null geht; damit er im Bild eine Breite hat, zählt hier
 * alles unter 30 % der größten Änderung dazu (Setzung).
 */
export const TURN_EPS = 0.3;

export function classify(dF: number, d2F: number): SurpriseKind {
  if (Math.abs(dF) < TURN_EPS) return d2F < 0 ? 'relief' : 'disappointment';
  if (dF > 0) return d2F > 0 ? 'fear' : 'unhappiness';
  return d2F < 0 ? 'hope' : 'happiness';
}

export const kindAt = (t: number) => {
  const { dF, d2F } = surpriseAt(t);
  return classify(dF, d2F);
};

/** Mitte jedes Falls auf der Kurve, für die Schritte des Kapitels */
export const KIND_T: Record<SurpriseKind, number> = {
  fear: tAtPhase(1.75 * PI),
  unhappiness: tAtPhase(2.25 * PI),
  relief: tAtPhase(2.5 * PI),
  hope: tAtPhase(2.75 * PI),
  happiness: tAtPhase(3.25 * PI),
  disappointment: tAtPhase(3.5 * PI)
};

// Das Bild darüber zeigt das nächstgelegene Gefühl des Atlas. Erleichterung und
// Enttäuschung sind bei den Autoren Übergänge: von Kummer zu Hoffnung und von Freude
// zu Furcht. Im Bild sind sie deshalb die Mitte zwischen diesen beiden.
const mid = (a: Coords, b: Coords) => {
  const out = {} as Coords;
  for (const key of ALL_KEYS) out[key] = (a[key] + b[key]) / 2;
  return out;
};
const FEAR = emotionCoords('furcht');
const SORROW = emotionCoords('trauer');
const HOPE = emotionCoords('hoffnung');
const JOY = emotionCoords('freude');
export const SURPRISE_EMOTION_IDS = { fear: 'furcht', unhappiness: 'trauer', hope: 'hoffnung', happiness: 'freude' } as const;

const ANCHORS: Array<[number, Coords]> = [
  [1.5 * PI, mid(JOY, FEAR)],
  [1.75 * PI, FEAR],
  [2.25 * PI, SORROW],
  [2.5 * PI, mid(SORROW, HOPE)],
  [2.75 * PI, HOPE],
  [3.25 * PI, JOY],
  [3.5 * PI, mid(JOY, FEAR)],
  [3.75 * PI, FEAR]
];

/** Zustand des Bildes an einer Stelle der Kurve */
export function surpriseCoords(t: number): Coords {
  const phi = phaseAt(t);
  let i = 0;
  while (i < ANCHORS.length - 2 && phi > ANCHORS[i + 1][0]) i++;
  const [p0, c0] = ANCHORS[i];
  const [p1, c1] = ANCHORS[i + 1];
  const k = smooth((phi - p0) / (p1 - p0));
  const out = {} as Coords;
  for (const key of ALL_KEYS) out[key] = lerp(c0[key], c1[key], k);
  return out;
}
