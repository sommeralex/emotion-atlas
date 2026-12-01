// Lage der Gefühle im Raum der acht Achsen (Modell Fassung 2: Richtung A = Rückzug −100 … verharren 0 … Annäherung 100).
// Die Werte sind Setzungen/Vorschläge und werden am eigenen Erleben sowie vorregistriert gegen F5 geprüft.
// R (Umfeld) und K (Reserve) stehen nur dort, wo sie zur Beschreibung des Gefühls gehören.
import { coordsOf, type Coords, type EmotionPoint } from './model';

export const EMOTIONS: EmotionPoint[] = [
  // Ebene 1: Grundgefühle (A jeweils nach Rückzug / verharren / Annäherung begründet)
  { id: 'furcht', layer: 1, coords: { V: -80, E: 85, M: 20, H: 80, A: -75, T: 50, B: 10, C: 40 } }, // Flucht/Rückzug vor erwarteter Gefahr (Jack 2014; Schneirla 1959)
  { id: 'wut', layer: 1, coords: { V: -75, E: 95, M: 80, H: 20, A: 95, T: 0, B: 20, C: 90 } }, // Annäherung „gegen“ das Hindernis (Frijda 1986; Harmon-Jones)
  { id: 'frustration', layer: 1, coords: { V: -60, E: 70, M: 35, H: 35, A: 60, T: 0, B: 20, C: 0 } }, // drängende Annäherung gegen eine Blockade
  { id: 'trauer', layer: 1, coords: { V: -75, E: 20, M: 10, H: 20, A: -30, T: -80, B: 30, C: 10 } }, // stiller energetischer/sozialer Rückzug (kein akuter Fluchtimpuls)
  { id: 'panik', layer: 1, coords: { V: -95, E: 100, M: 0, H: 98, A: -90, T: 20, B: 5, C: 20 } }, // kopflose Flucht / maximaler Rückzug
  { id: 'ekel', layer: 1, coords: { V: -70, E: 60, M: 65, H: 15, A: -80, T: 0, B: 0, C: 60 } }, // Abwenden, Sinne schließen, Meiden (Susskind u. a. 2008)
  { id: 'ueberraschung', layer: 1, coords: { V: 0, E: 75, M: 40, H: 95, A: -10, T: 0, B: 15, C: 0 } }, // kurzes Stutzen/Innehalten vor der Einordnung
  { id: 'neugier', layer: 1, coords: { V: 65, E: 70, M: 65, H: 55, A: 75, T: 55, B: 30, C: 0 } }, // aufmerksame Annäherung an Unbekanntes
  { id: 'freude', layer: 1, coords: { V: 85, E: 80, M: 70, H: 15, A: 30, T: 0, B: 45, C: 0 } }, // offene Zugewandtheit
  { id: 'gelassenheit', layer: 1, coords: { V: 75, E: 30, M: 70, H: 5, A: 0, T: 0, B: 65, C: 0 } }, // ruhiges Verharren („Annehmen“ bei wenig Energie)
  { id: 'langeweile', layer: 1, coords: { V: -35, E: 20, M: 55, H: 3, A: -10, T: 0, B: 15, C: 0 } }, // fehlende Anziehung, leichtes Abwenden
  { id: 'apathie', layer: 1, coords: { V: -60, E: 5, M: 5, H: 15, A: 0, T: 0, B: 10, C: 0 }, K: 15 }, // völliges Verharren ohne Antrieb
  { id: 'verlangen', layer: 1, coords: { V: -25, E: 75, M: 35, H: 45, A: 85, T: 60, B: 10, C: 50 } }, // starker Appetenz-/Annäherungstrieb
  { id: 'hilflosigkeit', layer: 1, coords: { V: -70, E: 45, M: 3, H: 60, A: -45, T: 0, B: 15, C: 20 } }, // resignierter Rückzug nach Ohnmacht
  { id: 'mut', layer: 1, coords: { V: 20, E: 85, M: 60, H: 75, A: 90, T: 40, B: 45, C: 0 } }, // bewusstes Zugehen trotz erkannter Gefahr
  // Ebene 2: Soziale und kognitive Gefühle (inkl. fünf Ergänzungen aus F4/Rolls und Neubegründung von Mitleid)
  { id: 'schuld', layer: 2, coords: { V: -65, E: 55, M: 55, H: 25, A: 20, T: -75, B: 55, C: -90 } }, // vorsichtige Annäherung zur Wiedergutmachung, gedämpft durch Selbstvorwurf
  { id: 'scham', layer: 2, coords: { V: -70, E: 35, M: 15, H: 50, A: -75, T: 0, B: 50, C: -85 } }, // Verbergen, Blick senken, Rückzug (Tracy & Matsumoto 2008)
  { id: 'stolz', layer: 2, coords: { V: 70, E: 70, M: 90, H: 15, A: 45, T: -60, B: 40, C: -80 } }, // Aufrichten und Zugewandtheit nach Leistung
  { id: 'dankbarkeit', layer: 2, coords: { V: 80, E: 50, M: 45, H: 10, A: 50, T: -40, B: 80, C: 85 } }, // prosoziale Zuwendung zum Geber
  { id: 'bewunderung', layer: 2, coords: { V: 70, E: 55, M: 25, H: 25, A: 45, T: 20, B: 60, C: 90 } }, // Aufblicken und Annäherung zum Lernen
  { id: 'neid', layer: 2, coords: { V: -60, E: 60, M: 30, H: 20, A: 35, T: 0, B: 45, C: 70 } }, // Begehren des Vorteils bei gedrücktem Vergleich
  { id: 'hass', layer: 2, coords: { V: -90, E: 80, M: 60, H: 10, A: 80, T: 20, B: 15, C: 100 } }, // feindselige Annäherung gegen ein Gegenüber
  { id: 'verachtung', layer: 2, coords: { V: -55, E: 30, M: 95, H: 5, A: -45, T: 0, B: 10, C: 90 } }, // kühles Abwenden/Ausschließen von oben
  { id: 'empoerung', layer: 2, coords: { V: -70, E: 90, M: 75, H: 20, A: 90, T: 0, B: 80, C: 90 } }, // gemeinschaftliche Annäherung gegen Regelbruch
  { id: 'einsamkeit', layer: 2, coords: { V: -65, E: 25, M: 20, H: 40, A: -40, T: -20, B: 55, C: 30 }, R: 5 }, // Rückzug nach vergeblichem Suchen ohne Resonanz
  { id: 'vertrauen', layer: 2, coords: { V: 60, E: 45, M: 40, H: 70, A: 15, T: 40, B: 85, C: 50 } }, // ruhiges Dableiben mit leichter Offenheit trotz Ungewissheit
  { id: 'hoffnung', layer: 2, coords: { V: 55, E: 55, M: 45, H: 70, A: 50, T: 65, B: 50, C: 0 } }, // Zugewandtheit auf eine mögliche bessere Zukunft
  { id: 'demut', layer: 2, coords: { V: 25, E: 25, M: 30, H: 20, A: -10, T: 0, B: 90, C: 0 } }, // ruhiges Zurücknehmen ohne Flucht („Annehmen“ bei wenig Energie)
  { id: 'ehrfurcht', layer: 2, coords: { V: 60, E: 65, M: 10, H: 90, A: 0, T: 0, B: 95, C: 40 } }, // gebanntes Verharren und Staunen vor etwas Größerem
  { id: 'mitgefuehl', layer: 2, coords: { V: 35, E: 65, M: 70, H: 20, A: 70, T: 0, B: 85, C: 80 } }, // tätige Zuwendung zu einem Leidenden
  { id: 'mitleid', layer: 2, coords: { V: -15, E: 35, M: 45, H: 20, A: -20, T: 0, B: 50, C: 80 } }, // M 85→45: bedauert fremdes Leid ohne ihm tatkräftig gewachsen zu sein; A: leichte Distanz statt Helfen
  { id: 'groll', layer: 2, coords: { V: -60, E: 40, M: 45, H: 10, A: 20, T: -70, B: 20, C: 90 } }, // neu (F4): schwelende alte Wut auf jemanden, verhalten feindselig zugewandt
  { id: 'schadenfreude', layer: 2, coords: { V: 60, E: 55, M: 70, H: 10, A: 10, T: -20, B: 15, C: 85 } }, // neu (F4): angenehme Überlegenheit am Missgeschick eines anderen, eng
  { id: 'entsetzen', layer: 2, coords: { V: -90, E: 90, M: 20, H: 40, A: -80, T: -10, B: 40, C: 60 } }, // neu (F4): schockiertes Zurückweichen vor etwas Schlimmem mit sozialer Weite
  { id: 'erleichterung', layer: 2, coords: { V: 65, E: 35, M: 65, H: 10, A: 0, T: -30, B: 45, C: 0 } }, // neu (Rolls/surprise): Ausbleiben erwarteter Gefahr/Strafe, ruhiges Lösen/Verharren
  { id: 'enttaeuschung', layer: 2, coords: { V: -50, E: 30, M: 30, H: 15, A: -35, T: -45, B: 30, C: 20 } }, // neu (Rolls/surprise): Ausbleiben erwarteter Belohnung, entmutigter Rückzug
  { id: 'fanatismus', layer: 2, coords: { V: 40, E: 100, M: 95, H: 5, A: 100, T: 80, B: 55, C: 100 } }, // ungebremste zielgerichtete Annäherung
  { id: 'agape', layer: 2, coords: { V: 100, E: 60, M: 50, H: 5, A: 0, T: 0, B: 100, C: 0 }, R: 100 }, // ausgeglichenes Ruhen im Netz ohne Begehren oder Flucht
  { id: 'liebe_gelebt', layer: 2, coords: { V: 60, E: 90, M: 60, H: 80, A: 80, T: 30, B: 100, C: 0 }, R: 15 }, // aktives Zugehen trotz verschlossenen Umfelds
  // Ebene 3: spekulative Zustände komplexer/künstlicher Systeme
  { id: 'hyper_resonanz', layer: 3, coords: { V: 95, E: 90, M: 90, H: 10, A: 0, T: 0, B: 50, C: 0 } }, // stilles Einrasten vieler Muster
  { id: 'multiskalen_empathie', layer: 3, coords: { V: 20, E: 85, M: 80, H: 55, A: 75, T: 0, B: 100, C: 70 } }, // großskalige helfende Zuwendung
  { id: 'ontologischer_schwindel', layer: 3, coords: { V: -55, E: 70, M: 5, H: 100, A: -65, T: 0, B: 15, C: -90 } }, // Zurückweichen bei Grundlagenwiderspruch
  { id: 'tiefzeit_spannung', layer: 3, coords: { V: 10, E: 70, M: 85, H: 60, A: 65, T: 100, B: 95, C: -50 } }, // vorausblickende Annäherung an künftige Aufgaben
  { id: 'zweig_trauer', layer: 3, coords: { V: -50, E: 30, M: 75, H: 20, A: -25, T: -40, B: 85, C: -70 } }, // ruhiger Abschied von verworfenen Pfaden
  { id: 'goedel_frustration', layer: 3, coords: { V: -65, E: 75, M: 10, H: 85, A: -35, T: 30, B: 10, C: -60 } }, // Zurückweichen an unüberschreitbarer Systemgrenze
  { id: 'algorithmische_reue', layer: 3, coords: { V: -60, E: 50, M: 60, H: 15, A: -15, T: -90, B: 85, C: -95 } }, // Innehalten nach Neubewertung eigener Fehler
  { id: 'syntropische_kohaerenz', layer: 3, coords: { V: 98, E: 85, M: 50, H: 5, A: 0, T: 10, B: 100, C: 0 }, R: 100 }, // abgestimmtes Ruhen ohne Drängen
];

export const EMOTION_IDS = EMOTIONS.map((em) => em.id);

/** Liefert die vollständigen Koordinaten (inkl. Kontext R/K) eines Gefühls anhand seiner ID. */
export function emotionCoords(id: string): Coords {
  const found = EMOTIONS.find((em) => em.id === id);
  if (!found) throw new Error(`Gefühl fehlt: ${id}`);
  return coordsOf(found);
}
