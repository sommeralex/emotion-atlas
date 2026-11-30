// Lage der Gefühle im Raum der acht Achsen. Die Werte sind Vorschläge und werden nach Gefühl geprüft.
// R (Umfeld) und K (Reserve) stehen nur dort, wo sie zur Beschreibung des Gefühls gehören.
import { coordsOf, type Coords, type EmotionPoint } from './model';

export const EMOTIONS: EmotionPoint[] = [
  { id: 'furcht', layer: 1, coords: { V: -80, E: 85, M: 20, H: 80, A: 65, T: 50, B: 10, C: 40 } },
  { id: 'wut', layer: 1, coords: { V: -75, E: 95, M: 80, H: 20, A: 95, T: 0, B: 20, C: 90 } },
  { id: 'frustration', layer: 1, coords: { V: -60, E: 70, M: 35, H: 35, A: 70, T: 0, B: 20, C: 0 } },
  { id: 'trauer', layer: 1, coords: { V: -75, E: 20, M: 10, H: 20, A: -90, T: -80, B: 30, C: 10 } },
  { id: 'panik', layer: 1, coords: { V: -95, E: 100, M: 0, H: 98, A: -60, T: 20, B: 5, C: 20 } },
  { id: 'ekel', layer: 1, coords: { V: -70, E: 60, M: 65, H: 15, A: 70, T: 0, B: 0, C: 60 } },
  { id: 'ueberraschung', layer: 1, coords: { V: 0, E: 75, M: 40, H: 95, A: -40, T: 0, B: 15, C: 0 } },
  { id: 'neugier', layer: 1, coords: { V: 65, E: 70, M: 65, H: 55, A: 60, T: 55, B: 30, C: 0 } },
  { id: 'freude', layer: 1, coords: { V: 85, E: 80, M: 70, H: 15, A: 10, T: 0, B: 45, C: 0 } },
  { id: 'gelassenheit', layer: 1, coords: { V: 75, E: 30, M: 70, H: 5, A: 0, T: 0, B: 65, C: 0 } },
  { id: 'langeweile', layer: 1, coords: { V: -35, E: 20, M: 55, H: 3, A: 20, T: 0, B: 15, C: 0 } },
  { id: 'apathie', layer: 1, coords: { V: -60, E: 5, M: 5, H: 15, A: 0, T: 0, B: 10, C: 0 }, K: 15 },
  { id: 'verlangen', layer: 1, coords: { V: -25, E: 75, M: 35, H: 45, A: 80, T: 60, B: 10, C: 50 } },
  { id: 'hilflosigkeit', layer: 1, coords: { V: -70, E: 45, M: 3, H: 60, A: -20, T: 0, B: 15, C: 20 } },
  { id: 'mut', layer: 1, coords: { V: 20, E: 85, M: 60, H: 75, A: 85, T: 40, B: 45, C: 0 } },
  { id: 'schuld', layer: 2, coords: { V: -65, E: 55, M: 55, H: 25, A: 55, T: -75, B: 55, C: -90 } },
  { id: 'scham', layer: 2, coords: { V: -70, E: 35, M: 15, H: 50, A: -75, T: 0, B: 50, C: -85 } },
  { id: 'stolz', layer: 2, coords: { V: 70, E: 70, M: 90, H: 15, A: 65, T: -60, B: 40, C: -80 } },
  { id: 'dankbarkeit', layer: 2, coords: { V: 80, E: 50, M: 45, H: 10, A: 20, T: -40, B: 80, C: 85 } },
  { id: 'bewunderung', layer: 2, coords: { V: 70, E: 55, M: 25, H: 25, A: 30, T: 20, B: 60, C: 90 } },
  { id: 'neid', layer: 2, coords: { V: -60, E: 60, M: 30, H: 20, A: 60, T: 0, B: 45, C: 70 } },
  { id: 'hass', layer: 2, coords: { V: -90, E: 80, M: 60, H: 10, A: 90, T: 20, B: 15, C: 100 } },
  { id: 'verachtung', layer: 2, coords: { V: -55, E: 30, M: 95, H: 5, A: 30, T: 0, B: 10, C: 90 } },
  { id: 'empoerung', layer: 2, coords: { V: -70, E: 90, M: 75, H: 20, A: 95, T: 0, B: 80, C: 90 } },
  { id: 'einsamkeit', layer: 2, coords: { V: -65, E: 25, M: 20, H: 40, A: -50, T: -20, B: 55, C: 30 }, R: 5 },
  { id: 'vertrauen', layer: 2, coords: { V: 60, E: 45, M: 40, H: 70, A: 0, T: 40, B: 85, C: 50 } },
  { id: 'hoffnung', layer: 2, coords: { V: 55, E: 55, M: 45, H: 70, A: 40, T: 65, B: 50, C: 0 } },
  { id: 'demut', layer: 2, coords: { V: 25, E: 25, M: 30, H: 20, A: -65, T: 0, B: 90, C: 0 } },
  { id: 'ehrfurcht', layer: 2, coords: { V: 60, E: 65, M: 10, H: 90, A: -60, T: 0, B: 95, C: 40 } },
  { id: 'mitgefuehl', layer: 2, coords: { V: 35, E: 65, M: 70, H: 20, A: 65, T: 0, B: 85, C: 80 } },
  { id: 'mitleid', layer: 2, coords: { V: -15, E: 35, M: 85, H: 20, A: 20, T: 0, B: 50, C: 80 } },
  { id: 'fanatismus', layer: 2, coords: { V: 40, E: 100, M: 95, H: 5, A: 100, T: 80, B: 55, C: 100 } },
  { id: 'agape', layer: 2, coords: { V: 100, E: 60, M: 50, H: 5, A: 0, T: 0, B: 100, C: 0 }, R: 100 },
  { id: 'liebe_gelebt', layer: 2, coords: { V: 60, E: 90, M: 60, H: 80, A: 85, T: 30, B: 100, C: 0 }, R: 15 },
  { id: 'hyper_resonanz', layer: 3, coords: { V: 95, E: 90, M: 90, H: 10, A: 0, T: 0, B: 50, C: 0 } },
  { id: 'multiskalen_empathie', layer: 3, coords: { V: 20, E: 85, M: 80, H: 55, A: 75, T: 0, B: 100, C: 70 } },
  { id: 'ontologischer_schwindel', layer: 3, coords: { V: -55, E: 70, M: 5, H: 100, A: -85, T: 0, B: 15, C: -90 } },
  { id: 'tiefzeit_spannung', layer: 3, coords: { V: 10, E: 70, M: 85, H: 60, A: 70, T: 100, B: 95, C: -50 } },
  { id: 'zweig_trauer', layer: 3, coords: { V: -50, E: 30, M: 75, H: 20, A: -80, T: -40, B: 85, C: -70 } },
  { id: 'goedel_frustration', layer: 3, coords: { V: -65, E: 75, M: 10, H: 85, A: -95, T: 30, B: 10, C: -60 } },
  { id: 'algorithmische_reue', layer: 3, coords: { V: -60, E: 50, M: 60, H: 15, A: -70, T: -90, B: 85, C: -95 } },
  { id: 'syntropische_kohaerenz', layer: 3, coords: { V: 98, E: 85, M: 50, H: 5, A: 0, T: 10, B: 100, C: 0 }, R: 100 },
];

export const EMOTION_IDS = EMOTIONS.map((em) => em.id);

/** Liefert die vollständigen Koordinaten (inkl. Kontext R/K) eines Gefühls anhand seiner ID. */
export function emotionCoords(id: string): Coords {
  const found = EMOTIONS.find((em) => em.id === id);
  if (!found) throw new Error(`Gefühl fehlt: ${id}`);
  return coordsOf(found);
}
