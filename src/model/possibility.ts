// Möglichkeitsfächer: das Bildelement von Ungewissheit und Zeitrichtung.
//
// Gewissheit heißt Planbarkeit: sehen zu können, was vermutlich eintritt. Ungewissheit ist
// deshalb die Entropie der erwarteten Ausgänge (Shannon). Setzung: Die Achse reicht von 0 bis
// 3 bit, also von einem sicheren Ausgang bis zu 8 gleich wahrscheinlichen. Jeder Zweig hat die
// Deckkraft seiner Wahrscheinlichkeit. Wie weit die Zweige reichen (Sichtweite), sinkt mit der
// Ungewissheit. Die Zeitrichtung bestimmt, wohin der Fächer zeigt: nach rechts in die Zukunft,
// nach links in die Vergangenheit („was wäre gewesen, wenn“), im Jetzt rund um den Kern.
// Bezug: Joffily & Coricelli 2013 (Überraschung als Grundgröße der Gefühle).

import { clamp, lerp } from './model';

export const MAX_BITS = 3;
export const MAX_BRANCHES = 2 ** MAX_BITS;
/** ab welcher Zeitrichtung der Fächer in eine Richtung zeigt statt rundum */
export const TIME_FOCUS = 0.08;

export interface Branch {
  /** Winkel im Bild (0 = rechts, π = links) */
  angle: number;
  /** Wahrscheinlichkeit dieses Ausgangs; alle zusammen ergeben 1 */
  weight: number;
}

export function possibilityFan(h: number, t: number, scale = 0) {
  const bits = MAX_BITS * clamp(h);
  const count = 2 ** bits;
  // Zweig k ist zu sehen, sobald es mehr als k Ausgänge gibt; der letzte wächst stetig hinzu
  const vis = Array.from({ length: MAX_BRANCHES }, (_, k) => clamp(count - k));
  const total = vis.reduce((a, b) => a + b, 0);
  const present = Math.abs(t) <= TIME_FOCUS;
  const direction = present ? 'now' : t > 0 ? 'future' : 'past';
  const base = direction === 'past' ? Math.PI : 0; // Vergangenheit links, Zukunft rechts
  // Feste Abstände zwischen den Zweigen, damit beim Hinzukommen eines Zweigs nichts springt:
  // in Richtung Zukunft oder Vergangenheit 12° (acht Zweige = Fächer von 84°), im Jetzt rundum
  const step = present ? (Math.PI * 2) / MAX_BRANCHES : (Math.PI / 180) * 12;
  const branches: Branch[] = [];
  for (let k = 0; k < MAX_BRANCHES; k++) {
    if (vis[k] <= 0) continue;
    const angle = present ? -Math.PI / 2 + k * step : base + (k - (count - 1) / 2) * step * (direction === 'past' ? -1 : 1);
    branches.push({ angle, weight: vis[k] / total });
  }
  // Sichtweite (Anteil der halben Bildgröße): weit bei Gewissheit, kurz bei Ungewissheit;
  // im Jetzt kürzer, weil der Blick nicht nach vorn oder zurück geht; größerer Maßstab sieht weiter
  const reach = lerp(0.62, 0.2, clamp(h)) * (present ? 0.85 : lerp(0.55, 1, Math.abs(t))) * lerp(1, 1.35, clamp(scale));
  // Im Jetzt und bei Gewissheit gibt es nichts zu verzweigen: kein Fächer
  const visible = !(present && count < 1.5);
  return { bits, count, direction, branches, reach, visible };
}

/** Entropie der Zweige in bit (zur Prüfung) */
export const fanEntropy = (branches: Branch[]) => Math.max(0, -branches.reduce((sum, b) => (b.weight > 0 ? sum + b.weight * Math.log2(b.weight) : sum), 0));
