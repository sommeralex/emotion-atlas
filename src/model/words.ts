// Wörter verorten (F4): Gefühlswörter aus dem Gefühlsrad und Wörter, die es nur in manchen
// Sprachen gibt, mit Koordinaten auf den acht Achsen.
//
// FESTGESCHRIEBEN VOR F5. Die Koordinaten sind von Hand gesetzt (Setzungen, je Eintrag kurz
// begründet) und werden nicht verschoben, damit ein späteres Ergebnis passt. Jede Änderung
// ändert die Prüfsumme in tests/words.test.ts und ist damit im Verlauf sichtbar.
//
// Herkunft des Rads: deutsche Fassung unbekannter Herkunft (vom Auftraggeber geliefert).
// Teilweise deckungsgleich mit dem informell verbreiteten Rad, das G. Roberts zugeschrieben
// wird; Willcox 1982 hat andere Kerngefühle. Siehe PLAN.md, „Ergebnis F4“.
//
// Achsen: V unangenehm −100 … angenehm 100 · E leer 0 … Hochspannung 100 · M ausgeliefert 0 …
// überlegen 100 · H sicher 0 … völlig ungewiss 100 · A nach innen (annehmen) −100 … nach außen
// (verändern) 100 · T Vergangenheit −100 … Zukunft 100 · B nur ich 0 … alle 100 · C an mir −100 …
// Umstände 0 … am anderen 100.

import { EMOTIONS } from './emotions';
import { AXIS_KEYS, RANGE, axisDistance, type AxisCoords, type AxisKey } from './model';

/** Gefühl; Urteil über andere (sagt, was ein anderer getan hat); Zustand (Körper, Stimmung, Verhalten, kein Gefühl im engeren Sinn) */
export type WordKind = 'gefuehl' | 'urteil' | 'zustand';
export type WheelFamily = 'freude' | 'traurigkeit' | 'angst' | 'wut' | 'ueberraschung' | 'ekel';
/** 0 = innen (Kern), 1 = Mitte, 2 = außen */
export type WheelRing = 0 | 1 | 2;

export const WORD_KINDS: WordKind[] = ['gefuehl', 'urteil', 'zustand'];
export const WHEEL_FAMILIES: WheelFamily[] = ['freude', 'traurigkeit', 'angst', 'wut', 'ueberraschung', 'ekel'];

export interface WordPoint {
  readonly id: string;
  readonly kind: WordKind;
  /** Platz im Gefühlsrad; mehrere, wenn das Rad dasselbe Wort an mehreren Stellen führt */
  readonly wheel?: ReadonlyArray<{ family: WheelFamily; ring: WheelRing }>;
  /** Wörter aus einzelnen Sprachen: Sprachcode (ISO 639) */
  lang?: string;
  /** Wenn das Wort dasselbe meint wie ein Gefühl im Katalog (gleiche Koordinaten, bewusst) */
  catalog?: string;
  coords: AxisCoords;
}

const c = (V: number, E: number, M: number, H: number, A: number, T: number, B: number, C: number): AxisCoords => ({ V, E, M, H, A, T, B, C });
const fromCatalog = (id: string): AxisCoords => {
  const em = EMOTIONS.find((x) => x.id === id);
  if (!em) throw new Error(`Katalog-Gefühl fehlt: ${id}`);
  return { ...em.coords };
};
const w = (family: WheelFamily, ring: WheelRing): { family: WheelFamily; ring: WheelRing } => ({ family, ring });

const WORD_DATA = [
  // ---------------------------------------------------------------- FREUDE
  // Kern und „freudig“ sind dasselbe Wort in zwei Formen; Lage wie Freude im Katalog.
  { id: 'freude', kind: 'gefuehl', wheel: [w('freude', 0), w('freude', 1)], catalog: 'freude', coords: fromCatalog('freude') },
  { id: 'stolz', kind: 'gefuehl', wheel: [w('freude', 1)], catalog: 'stolz', coords: fromCatalog('stolz') },
  // Frieden mit sich und anderen: ruhig, nichts zu verändern, eher „uns“ als „ich“
  { id: 'friedlich', kind: 'gefuehl', wheel: [w('freude', 1)], coords: c(70, 20, 60, 10, -20, 0, 60, 0) },
  // wie Freude, aber nach außen gezeigt und gesellig
  { id: 'froehlich', kind: 'gefuehl', wheel: [w('freude', 1)], coords: c(80, 75, 60, 15, 20, 0, 50, 0) },
  // zuversichtliche Erwartung: Zukunft, weniger ungewiss als Hoffnung, mehr Zutrauen
  { id: 'optimistisch', kind: 'gefuehl', wheel: [w('freude', 1)], coords: c(65, 55, 60, 35, 40, 75, 40, 0) },
  // Wert eines anderen sehen: wie Dankbarkeit, aber auf die Gegenwart gerichtet
  { id: 'wertschaetzend', kind: 'gefuehl', wheel: [w('freude', 1)], coords: c(70, 40, 55, 10, 10, 0, 70, 75) },
  // „außer sich“: höchste Valenz und Energie, die Grenze des Ichs lockert sich etwas
  { id: 'ekstatisch', kind: 'gefuehl', wheel: [w('freude', 2)], coords: c(98, 100, 65, 30, 10, 0, 55, 0) },
  // Freude über etwas, das eingetreten ist, oft durch andere
  { id: 'erfreut', kind: 'gefuehl', wheel: [w('freude', 2)], coords: c(70, 55, 55, 10, 0, -20, 40, 30) },
  // gelesen als „strahlend, glänzend“ (Übersetzung unsicher): man glänzt durch eigenes Tun
  { id: 'glanzvoll', kind: 'gefuehl', wheel: [w('freude', 2)], coords: c(80, 80, 85, 10, 40, 0, 30, -50) },
  // Sieg, gerade errungen, über etwas oder jemanden: sehr überlegen, eigenes Verdienst
  { id: 'triumphierend', kind: 'gefuehl', wheel: [w('freude', 2)], coords: c(85, 95, 95, 10, 60, -20, 25, -60) },
  // Zuneigung zu jemandem: Weite „uns“, Auslöser der andere
  { id: 'liebevoll', kind: 'gefuehl', wheel: [w('freude', 2)], coords: c(85, 50, 55, 15, 30, 0, 75, 70) },
  { id: 'hoffnungsvoll', kind: 'gefuehl', wheel: [w('freude', 2)], catalog: 'hoffnung', coords: fromCatalog('hoffnung') },
  // herzlich-gesellig mit einem Hauch Überlegenheit
  { id: 'jovial', kind: 'gefuehl', wheel: [w('freude', 2)], coords: c(65, 60, 75, 10, 30, 0, 55, 20) },
  // Spiel: angenehme Ungewissheit, aktiv
  { id: 'verspielt', kind: 'gefuehl', wheel: [w('freude', 2)], coords: c(75, 70, 55, 40, 30, 0, 40, 0) },
  // Streben nach vorn: Zukunft, nach außen; im Rad unter Freude und Überraschung, dasselbe Wort
  { id: 'eifrig', kind: 'gefuehl', wheel: [w('freude', 2), w('ueberraschung', 2)], coords: c(50, 80, 60, 40, 80, 60, 30, 0) },
  // Genug haben: ruhig, annehmen, was ist
  { id: 'zufrieden', kind: 'gefuehl', wheel: [w('freude', 2)], coords: c(65, 25, 65, 5, -30, -10, 40, 0) },
  { id: 'dankbar', kind: 'gefuehl', wheel: [w('freude', 2)], catalog: 'dankbarkeit', coords: fromCatalog('dankbarkeit') },

  // ----------------------------------------------------------- TRAURIGKEIT
  { id: 'traurigkeit', kind: 'gefuehl', wheel: [w('traurigkeit', 0)], catalog: 'trauer', coords: fromCatalog('trauer') },
  // Stimmung bzw. Krankheitsbild, kein einzelnes Gefühl: kaum Energie, ausgeliefert, Schuld eher bei sich
  { id: 'depressiv', kind: 'zustand', wheel: [w('traurigkeit', 1)], coords: c(-80, 5, 5, 20, -40, -30, 10, -40) },
  // Verzweiflung ist aufgewühlt: hohe Energie, kein Ausweg in Sicht, man sucht noch
  { id: 'verzweiflung', kind: 'gefuehl', wheel: [w('traurigkeit', 1)], coords: c(-90, 60, 5, 70, -30, 20, 15, 10) },
  { id: 'gelangweilt', kind: 'gefuehl', wheel: [w('traurigkeit', 1)], catalog: 'langeweile', coords: fromCatalog('langeweile') },
  { id: 'einsam', kind: 'gefuehl', wheel: [w('traurigkeit', 1)], catalog: 'einsamkeit', coords: fromCatalog('einsamkeit') },
  // Urteil: jemand ist gegangen; das Gefühl darunter ist meist Trauer oder Angst
  { id: 'verlassen', kind: 'urteil', wheel: [w('traurigkeit', 1)], coords: c(-75, 40, 15, 40, -40, -30, 40, 85) },
  { id: 'schuldig', kind: 'gefuehl', wheel: [w('traurigkeit', 1)], catalog: 'schuld', coords: fromCatalog('schuld') },
  // Leere: wenig Energie und wenig Gefühl, nahe der Apathie
  { id: 'leer', kind: 'gefuehl', wheel: [w('traurigkeit', 2)], coords: c(-50, 5, 20, 20, -20, 0, 15, 0) },
  // düstere Vorahnung: unangenehm, Blick nach vorn, ungewiss
  { id: 'duester', kind: 'gefuehl', wheel: [w('traurigkeit', 2)], coords: c(-55, 25, 30, 40, -20, 40, 20, 0) },
  { id: 'elend', kind: 'gefuehl', wheel: [w('traurigkeit', 2)], coords: c(-85, 25, 10, 30, -50, 0, 10, 0) },
  // Gewissheit, dass es schlecht ausgeht: Zukunft, aber kaum ungewiss
  { id: 'hoffnungslos', kind: 'gefuehl', wheel: [w('traurigkeit', 2)], coords: c(-80, 15, 5, 10, -60, 80, 15, 0) },
  // Fehlen eines Gefühls gegenüber etwas: nahe der Mitte, kaum Energie
  { id: 'gleichgueltig', kind: 'zustand', wheel: [w('traurigkeit', 2)], coords: c(-10, 10, 50, 10, 0, 0, 5, 0) },
  { id: 'apathisch', kind: 'zustand', wheel: [w('traurigkeit', 2)], catalog: 'apathie', coords: fromCatalog('apathie') },
  // abgeschnitten sein; nahe an einsam, etwas mehr Umstände als Gefühl
  { id: 'isoliert', kind: 'gefuehl', wheel: [w('traurigkeit', 2)], coords: c(-55, 25, 25, 35, -35, -10, 40, 30) },
  { id: 'vernachlaessigt', kind: 'urteil', wheel: [w('traurigkeit', 2)], coords: c(-60, 35, 20, 25, -20, -20, 40, 90) },
  { id: 'ignoriert', kind: 'urteil', wheel: [w('traurigkeit', 2)], coords: c(-60, 45, 25, 20, 20, 0, 40, 95) },
  // im Rad unter Traurigkeit und Angst, dasselbe Wort
  { id: 'vergessen', kind: 'urteil', wheel: [w('traurigkeit', 2), w('angst', 2)], coords: c(-60, 30, 15, 30, -30, -30, 45, 90) },
  // Reue nimmt an, was war: wie Schuld, aber nach innen statt auf Wiedergutmachung gerichtet
  { id: 'reuevoll', kind: 'gefuehl', wheel: [w('traurigkeit', 2)], coords: c(-65, 35, 50, 15, -30, -90, 45, -90) },
  // im Rad unter Traurigkeit und Angst; dasselbe Wort wie Scham
  { id: 'beschaemt', kind: 'gefuehl', wheel: [w('traurigkeit', 2), w('angst', 2)], catalog: 'scham', coords: fromCatalog('scham') },

  // ------------------------------------------------------------------ ANGST
  // Die Familie „Angst“ entspricht der Furcht im Katalog (Furcht vor etwas)
  { id: 'angst', kind: 'gefuehl', wheel: [w('angst', 0)], catalog: 'furcht', coords: fromCatalog('furcht') },
  { id: 'besorgt', kind: 'gefuehl', wheel: [w('angst', 1)], coords: c(-45, 50, 40, 70, 30, 60, 40, 0) },
  // Furcht, die sich verkriechen will statt zu fliehen
  { id: 'veraengstigt', kind: 'gefuehl', wheel: [w('angst', 1)], coords: c(-80, 80, 15, 75, -20, 40, 10, 40) },
  // ungerichtete Angst: ungewiss, Zukunft, kein klarer Auslöser
  { id: 'aengstlich', kind: 'gefuehl', wheel: [w('angst', 1)], coords: c(-55, 60, 30, 80, -10, 60, 15, 0) },
  // Unsicherheit über sich selbst
  { id: 'unsicher', kind: 'gefuehl', wheel: [w('angst', 1)], coords: c(-35, 40, 25, 75, -20, 20, 35, -30) },
  { id: 'abgelehnt', kind: 'urteil', wheel: [w('angst', 1)], coords: c(-70, 45, 15, 30, -40, -20, 50, 90) },
  // „horrified“ (Mitte, unübersetzt) und „entsetzt“ (außen) sind dasselbe Wort
  { id: 'entsetzt', kind: 'gefuehl', wheel: [w('angst', 1), w('angst', 2)], coords: c(-90, 90, 20, 40, -50, -10, 40, 60) },
  // körperliche Anspannung, eher Zustand als Gefühl
  { id: 'angespannt', kind: 'zustand', wheel: [w('angst', 2)], coords: c(-35, 70, 40, 60, 30, 30, 20, 0) },
  { id: 'unwohl', kind: 'gefuehl', wheel: [w('angst', 2)], coords: c(-35, 35, 40, 50, 0, 0, 20, 0) },
  // Schreck: im Rad unter Angst und Überraschung, dasselbe Wort; sehr ungewiss, plötzlich
  { id: 'erschrocken', kind: 'gefuehl', wheel: [w('angst', 2), w('ueberraschung', 1)], coords: c(-40, 90, 30, 90, -30, -10, 5, 0) },
  // Überwältigt von zu viel (Angst); getrennt von „überwältigt“ unter Überraschung
  { id: 'ueberwaeltigt_angst', kind: 'gefuehl', wheel: [w('angst', 2)], coords: c(-60, 80, 5, 85, -60, 0, 20, 0) },
  { id: 'nervoes', kind: 'gefuehl', wheel: [w('angst', 2)], coords: c(-30, 70, 35, 70, 20, 40, 15, 0) },
  { id: 'ausgeschlossen', kind: 'urteil', wheel: [w('angst', 2)], coords: c(-65, 40, 20, 30, -10, 0, 50, 90) },
  // Grauen: Furcht vor dem, was kommt, lähmend
  { id: 'grauen', kind: 'gefuehl', wheel: [w('angst', 2)], coords: c(-85, 60, 10, 70, -40, 60, 15, 20) },

  // -------------------------------------------------------------------- WUT
  // Kern „Wut“ und „wütend“ sind dasselbe Wort; Lage wie Wut im Katalog
  { id: 'wut', kind: 'gefuehl', wheel: [w('wut', 0), w('wut', 1)], catalog: 'wut', coords: fromCatalog('wut') },
  // Angriffslust: weniger unangenehm als Wut, ganz nach außen
  { id: 'aggressiv', kind: 'gefuehl', wheel: [w('wut', 1)], coords: c(-55, 95, 80, 20, 100, 0, 10, 80) },
  { id: 'irritiert', kind: 'gefuehl', wheel: [w('wut', 1)], coords: c(-35, 55, 60, 30, 40, 0, 15, 50) },
  // Urteil über eine Kränkung; man zieht sich eher zurück (Schmollen)
  { id: 'beleidigt', kind: 'urteil', wheel: [w('wut', 1)], coords: c(-55, 50, 40, 15, -20, -20, 30, 90) },
  { id: 'neidisch', kind: 'gefuehl', wheel: [w('wut', 1)], catalog: 'neid', coords: fromCatalog('neid') },
  { id: 'hasserfuellt', kind: 'gefuehl', wheel: [w('wut', 1)], catalog: 'hass', coords: fromCatalog('hass') },
  { id: 'bedroht', kind: 'urteil', wheel: [w('wut', 2)], coords: c(-75, 80, 15, 70, 20, 40, 20, 90) },
  // Angst, an einen anderen zu verlieren: ungewiss, gegen den Dritten gerichtet
  { id: 'eifersuechtig', kind: 'gefuehl', wheel: [w('wut', 2)], coords: c(-65, 75, 30, 60, 60, 20, 35, 85) },
  // aufgebracht (Wut); getrennt von „aufgeregt“ unter Überraschung
  { id: 'aufgeregt_wut', kind: 'gefuehl', wheel: [w('wut', 2)], coords: c(-45, 85, 50, 40, 70, 0, 20, 50) },
  { id: 'frustriert', kind: 'gefuehl', wheel: [w('wut', 2)], catalog: 'frustration', coords: fromCatalog('frustration') },
  // Kränkung als Schmerz (Gefühl), nicht nur als Urteil
  { id: 'gekraenkt', kind: 'gefuehl', wheel: [w('wut', 2)], coords: c(-65, 40, 25, 20, -40, -20, 35, 85) },
  // Groll (Ekel) und grollend (Wut) sind dasselbe Wort: alte Wut auf jemanden
  { id: 'groll', kind: 'gefuehl', wheel: [w('wut', 2), w('ekel', 2)], coords: c(-60, 40, 45, 10, 30, -70, 20, 90) },
  // Bitterkeit: verfestigte Enttäuschung, vergangen, wenig Kraft zur Veränderung
  { id: 'bitter', kind: 'gefuehl', wheel: [w('wut', 2)], coords: c(-65, 30, 30, 10, -10, -60, 25, 60) },
  { id: 'rasend', kind: 'gefuehl', wheel: [w('wut', 2)], coords: c(-90, 100, 70, 30, 100, 0, 10, 90) },

  // ----------------------------------------------------------- ÜBERRASCHUNG
  { id: 'ueberraschung', kind: 'gefuehl', wheel: [w('ueberraschung', 0)], catalog: 'ueberraschung', coords: fromCatalog('ueberraschung') },
  // freudig aufgeregt: angenehme Erwartung
  { id: 'aufgeregt', kind: 'gefuehl', wheel: [w('ueberraschung', 1)], coords: c(50, 90, 55, 60, 40, 50, 30, 0) },
  // überwältigt von etwas Großem (Überraschung): nahe an Ehrfurcht
  { id: 'ueberwaeltigt', kind: 'gefuehl', wheel: [w('ueberraschung', 1)], coords: c(60, 85, 15, 70, -60, 0, 50, 40) },
  { id: 'erstaunt', kind: 'gefuehl', wheel: [w('ueberraschung', 1)], coords: c(40, 70, 40, 80, -40, 0, 30, 30) },
  // innerlich bewegt durch andere
  { id: 'bewegt', kind: 'gefuehl', wheel: [w('ueberraschung', 1)], coords: c(50, 55, 35, 40, -50, 0, 65, 60) },
  { id: 'verwirrt', kind: 'gefuehl', wheel: [w('ueberraschung', 1)], coords: c(-30, 55, 30, 95, -20, 0, 15, 0) },
  { id: 'begeistert', kind: 'gefuehl', wheel: [w('ueberraschung', 2)], coords: c(85, 90, 65, 40, 60, 40, 50, 40) },
  // die Leistung eines anderen: nahe an Bewunderung
  { id: 'beeindruckt', kind: 'gefuehl', wheel: [w('ueberraschung', 2)], coords: c(55, 55, 35, 30, -20, 0, 40, 85) },
  // sprachlos kann angenehm oder unangenehm sein: Valenz offen
  { id: 'sprachlos', kind: 'gefuehl', wheel: [w('ueberraschung', 2)], coords: c(0, 70, 15, 90, -70, 0, 30, 30) },
  { id: 'ehrfurcht', kind: 'gefuehl', wheel: [w('ueberraschung', 2)], catalog: 'ehrfurcht', coords: fromCatalog('ehrfurcht') },
  { id: 'verbluefft', kind: 'gefuehl', wheel: [w('ueberraschung', 2)], coords: c(20, 70, 35, 90, -30, 0, 15, 20) },
  { id: 'geruehrt', kind: 'gefuehl', wheel: [w('ueberraschung', 2)], coords: c(60, 45, 35, 25, -50, 0, 65, 70) },
  { id: 'angeregt', kind: 'gefuehl', wheel: [w('ueberraschung', 2)], coords: c(55, 70, 60, 50, 40, 20, 30, 20) },
  // eine Erwartung ist zerbrochen: jetzt gewiss, eher Vergangenheit
  { id: 'desillusioniert', kind: 'gefuehl', wheel: [w('ueberraschung', 2)], coords: c(-50, 25, 35, 20, -40, -40, 35, 40) },
  { id: 'bestuerzt', kind: 'gefuehl', wheel: [w('ueberraschung', 2)], coords: c(-65, 60, 20, 50, -40, -10, 40, 40) },
  { id: 'schockiert', kind: 'gefuehl', wheel: [w('ueberraschung', 2)], coords: c(-60, 90, 20, 85, -50, -10, 30, 40) },

  // ------------------------------------------------------------------- EKEL
  { id: 'ekel', kind: 'gefuehl', wheel: [w('ekel', 0)], catalog: 'ekel', coords: fromCatalog('ekel') },
  // Verhalten (Meiden), kein Gefühl im engeren Sinn; Wegrücken verändert die Lage (wie Flucht bei Furcht)
  { id: 'vermeidend', kind: 'zustand', wheel: [w('ekel', 1)], coords: c(-45, 40, 45, 25, 40, 20, 10, 50) },
  // „schrecklich fühlen“: allgemein schlecht, Auslöser unklar
  { id: 'schrecklich', kind: 'gefuehl', wheel: [w('ekel', 1)], coords: c(-75, 50, 30, 30, 20, 0, 15, 40) },
  { id: 'uebelkeit', kind: 'zustand', wheel: [w('ekel', 1)], coords: c(-70, 40, 30, 20, -20, 0, 0, 30) },
  // Missbilligung: Urteil von oben über das Tun eines anderen, mit Bezug auf eine Norm (Weite)
  { id: 'missbilligung', kind: 'gefuehl', wheel: [w('ekel', 1)], coords: c(-40, 35, 75, 10, 40, 0, 40, 90) },
  { id: 'empoerung', kind: 'gefuehl', wheel: [w('ekel', 1)], catalog: 'empoerung', coords: fromCatalog('empoerung') },
  { id: 'abneigung', kind: 'gefuehl', wheel: [w('ekel', 1)], coords: c(-50, 35, 55, 10, 40, 0, 10, 80) },
  { id: 'zoegerlich', kind: 'gefuehl', wheel: [w('ekel', 2)], coords: c(-20, 35, 35, 65, -10, 40, 15, 0) },
  { id: 'widerwaertig', kind: 'gefuehl', wheel: [w('ekel', 2)], coords: c(-80, 65, 50, 15, 70, 0, 5, 70) },
  // beschreibt den anderen („er ist abscheulich“): Urteil über andere
  { id: 'abscheulich', kind: 'urteil', wheel: [w('ekel', 2)], coords: c(-80, 55, 65, 10, 60, 0, 15, 85) },
  { id: 'uebel', kind: 'zustand', wheel: [w('ekel', 2)], coords: c(-65, 35, 30, 20, -20, 0, 0, 20) },
  { id: 'krank', kind: 'zustand', wheel: [w('ekel', 2)], coords: c(-60, 15, 15, 40, -40, 0, 0, 0) },
  { id: 'verachtung', kind: 'gefuehl', wheel: [w('ekel', 2)], catalog: 'verachtung', coords: fromCatalog('verachtung') },
  { id: 'widerwille', kind: 'gefuehl', wheel: [w('ekel', 2)], coords: c(-55, 40, 40, 20, 30, 0, 10, 60) },
  { id: 'abscheu', kind: 'gefuehl', wheel: [w('ekel', 2)], coords: c(-85, 60, 55, 15, 70, 0, 10, 80) },
  // etwas gegen den eigenen Willen tun: man fügt sich (nach innen), leicht unangenehm
  { id: 'widerwillig', kind: 'gefuehl', wheel: [w('ekel', 2)], coords: c(-35, 30, 30, 20, -30, 20, 15, 50) },

  // --------------------------------------------- WÖRTER AUS EINZELNEN SPRACHEN
  // Freude am Unglück eines anderen (van Dijk & Ouwerkerk 2014; Ekman, Atlas of Emotions)
  { id: 'schadenfreude', kind: 'gefuehl', lang: 'de', coords: c(60, 55, 70, 10, 0, -20, 15, 85) },
  // Mitfreude am Glück eines anderen, Gegenstück zu Schadenfreude und Neid (Pali; Lomas 2016)
  { id: 'mudita', kind: 'gefuehl', lang: 'pi', coords: c(75, 45, 50, 10, -20, 0, 85, 80) },
  // Sehnen nach Abwesendem, das vielleicht nie wiederkommt; bittersüß (Silva 2012)
  { id: 'saudade', kind: 'gefuehl', lang: 'pt', coords: c(-20, 30, 20, 50, -50, -70, 40, 60) },
  // Sehnsucht nach einem unerreichbaren Ideal; zwischen den Zeiten (Scheibe, Freund & Baltes 2007)
  { id: 'sehnsucht', kind: 'gefuehl', lang: 'de', coords: c(-10, 50, 25, 75, 20, 20, 30, 20) },
  // sich auf das Wohlwollen eines anderen verlassen dürfen (Doi 1971)
  { id: 'amae', kind: 'gefuehl', lang: 'ja', coords: c(50, 30, 25, 15, -40, 0, 45, 80) },
  // Mitgefühl, Liebe und Traurigkeit für jemanden in Not (Ifaluk; Lutz 1988)
  { id: 'fago', kind: 'gefuehl', lang: 'ifk', coords: c(-10, 45, 60, 30, 40, 0, 70, 85) },
  // berechtigte Wut über einen Verstoß gegen die Regeln der Gemeinschaft (Ifaluk; Lutz 1988)
  { id: 'song', kind: 'gefuehl', lang: 'ifk', coords: c(-55, 65, 70, 10, 70, 0, 70, 90) },
  // drängende, zornige Lebenskraft, die zum Handeln treibt (Ilongot; Rosaldo 1980)
  { id: 'liget', kind: 'gefuehl', lang: 'ilk', coords: c(-30, 100, 80, 40, 100, 0, 30, 60) },
  // seelischer Schmerz und Sehnen ohne klaren Gegenstand (Wierzbicka 1999)
  { id: 'toska', kind: 'gefuehl', lang: 'ru', coords: c(-60, 30, 15, 70, -40, 0, 40, 0) },
  // stellvertretende Scham für das Verhalten eines anderen (Krach u. a. 2011)
  { id: 'fremdschaemen', kind: 'gefuehl', lang: 'de', coords: c(-50, 45, 50, 20, -40, 0, 45, 90) },
  // plötzlich bewegt durch Verbundenheit (Fiske, Seibt & Schubert 2019)
  { id: 'kama_muta', kind: 'gefuehl', lang: 'sa', coords: c(80, 60, 40, 30, -40, 0, 80, 70) },
  // stolze Freude über das, was die eigenen Kinder erreichen (Jiddisch; Ekman, Atlas of Emotions)
  { id: 'naches', kind: 'gefuehl', lang: 'yi', coords: c(85, 55, 55, 10, 0, -10, 60, 90) },
  // Stolz, eine Schwierigkeit gemeistert zu haben (Italienisch; Ekman, Atlas of Emotions)
  { id: 'fiero', kind: 'gefuehl', lang: 'it', coords: c(90, 90, 90, 20, 70, -20, 25, -80) }
] as const satisfies readonly WordPoint[];

/** Alle ids als Typ: Die Wörterbücher müssen zu jedem Wort einen Text haben (src/i18n/types.ts) */
export type WordId = (typeof WORD_DATA)[number]['id'];
export const WORDS: ReadonlyArray<WordPoint & { readonly id: WordId }> = WORD_DATA;

export const WORD_IDS = WORDS.map((x) => x.id);

// ------------------------------------------------------------------ DETAILSTUFEN
// Abstraktion aus den Daten, nicht handverlesen: Stufe 1 = Kern des Rads, 2 = + Mitte,
// 3 = + außen, 4 = + Wörter aus einzelnen Sprachen.
export const WORD_LEVELS = [1, 2, 3, 4] as const;
export type WordLevel = (typeof WORD_LEVELS)[number];

export function wordLevel(word: WordPoint): WordLevel {
  if (!word.wheel?.length) return 4;
  return (Math.min(...word.wheel.map((p) => p.ring)) + 1) as WordLevel;
}

export type Word = (typeof WORDS)[number];

export function filterWords(level: WordLevel, kinds: readonly WordKind[] = WORD_KINDS): Word[] {
  return WORDS.filter((x) => wordLevel(x) <= level && kinds.includes(x.kind));
}

// -------------------------------------------------------------------- AUSWERTUNG

/** Unterhalb dieses Abstands fallen zwei Wörter praktisch auf denselben Punkt (die Hälfte eines deutlichen Unterschieds auf einer Achse) */
export const SAME_POINT = 0.1;
/** Umkreis für die Dichte: so weit wie ein deutlicher Unterschied auf einer Achse */
export const DENSITY_RADIUS = 0.2;

const dist = (a: AxisCoords, b: AxisCoords) => axisDistance(a, b).dist;

export interface WordPair {
  a: WordId;
  b: WordId;
  dist: number;
}

/** Paare unter einem Abstand, nach Abstand sortiert. Wörter mit derselben Katalog-Lage zählen nur, wenn sie verschiedene Katalog-Gefühle meinen. */
export function closePairs(words: readonly Word[] = WORDS, below = SAME_POINT): WordPair[] {
  const out: WordPair[] = [];
  for (let i = 0; i < words.length; i++) {
    for (let j = i + 1; j < words.length; j++) {
      const d = dist(words[i].coords, words[j].coords);
      if (d < below) out.push({ a: words[i].id, b: words[j].id, dist: d });
    }
  }
  return out.sort((x, y) => x.dist - y.dist || x.a.localeCompare(y.a));
}

/** Wie viele andere Wörter im Umkreis liegen; die dichtesten zuerst */
export function density(words: readonly WordPoint[] = WORDS, radius = DENSITY_RADIUS) {
  return words
    .map((x) => ({ id: x.id, count: words.filter((y) => y !== x && dist(x.coords, y.coords) < radius).length }))
    .sort((x, y) => y.count - x.count || x.id.localeCompare(y.id));
}

/** Das nächste Gefühl aus dem Katalog zu jedem Wort */
export function nearestCatalog(word: WordPoint) {
  let best = { id: EMOTIONS[0].id, dist: Infinity };
  for (const em of EMOTIONS) {
    const d = dist(word.coords, em.coords);
    if (d < best.dist) best = { id: em.id, dist: d };
  }
  return best;
}

/** Festes Gitter: jede Achse an drei Stellen (Rand, Mitte, Rand), 3^8 = 6561 Punkte. Kein Zufall. */
export function grid3(): AxisCoords[] {
  const levels = (key: AxisKey) => [RANGE[key].min, (RANGE[key].min + RANGE[key].max) / 2, RANGE[key].max];
  let points: AxisCoords[] = [{} as AxisCoords];
  for (const key of AXIS_KEYS) {
    const next: AxisCoords[] = [];
    for (const p of points) for (const v of levels(key)) next.push({ ...p, [key]: v });
    points = next;
  }
  return points;
}

/** Lücken: Gitterpunkte, die am weitesten vom nächsten Wort entfernt sind */
export function gaps(words: readonly WordPoint[] = WORDS, count = 5) {
  return grid3()
    .map((p) => {
      let best = Infinity;
      let nearest = '';
      for (const x of words) {
        const d = dist(p, x.coords);
        if (d < best) {
          best = d;
          nearest = x.id;
        }
      }
      return { coords: p, dist: best, nearest };
    })
    .sort((x, y) => y.dist - x.dist)
    .slice(0, count);
}

/** Wie gut die Familien des Rads im Raum zusammenliegen: mittlerer Abstand innerhalb gegenüber zwischen den Familien */
export function familyCohesion(words: readonly WordPoint[] = WORDS) {
  const wheel = words.filter((x) => x.wheel?.length);
  return WHEEL_FAMILIES.map((family) => {
    const inside = wheel.filter((x) => x.wheel!.some((p) => p.family === family));
    const outside = wheel.filter((x) => !x.wheel!.some((p) => p.family === family));
    let si = 0;
    let ni = 0;
    for (let i = 0; i < inside.length; i++)
      for (let j = i + 1; j < inside.length; j++) {
        si += dist(inside[i].coords, inside[j].coords);
        ni++;
      }
    let so = 0;
    let no = 0;
    for (const x of inside)
      for (const y of outside) {
        so += dist(x.coords, y.coords);
        no++;
      }
    const within = ni ? si / ni : 0;
    const between = no ? so / no : 0;
    return { family, within, between, ratio: between ? within / between : 0 };
  });
}

/** Für jede Familie: wie viele ihrer Wörter den nächsten Nachbarn (unter den Wörtern des Rads) in einer anderen Familie haben */
export function crossFamilyNeighbours(words: readonly WordPoint[] = WORDS) {
  const wheel = words.filter((x) => x.wheel?.length);
  const families = (x: WordPoint) => new Set(x.wheel!.map((p) => p.family));
  return WHEEL_FAMILIES.map((family) => {
    const inside = wheel.filter((x) => families(x).has(family));
    const crossing = inside.filter((x) => {
      let best: WordPoint | null = null;
      let bestD = Infinity;
      for (const y of wheel) {
        if (y === x) continue;
        const d = dist(x.coords, y.coords);
        if (d < bestD) {
          bestD = d;
          best = y;
        }
      }
      return best ? !families(best).has(family) : false;
    });
    return { family, words: inside.length, crossing: crossing.length };
  });
}

/** Liegt ein Gitterpunkt in einer Ecke (jede Achse am Rand)? */
export const isCorner = (p: AxisCoords) => AXIS_KEYS.every((key) => p[key] === RANGE[key].min || p[key] === RANGE[key].max);

/** Mittlere Zahl der Nachbarn im Umkreis, getrennt nach Art des Worts */
export function densityByKind(words: readonly WordPoint[] = WORDS, radius = DENSITY_RADIUS): Record<WordKind, number> {
  const counts = new Map(density(words, radius).map((d) => [d.id, d.count]));
  const out = {} as Record<WordKind, number>;
  for (const kind of WORD_KINDS) {
    const of = words.filter((x) => x.kind === kind);
    out[kind] = of.length ? of.reduce((s, x) => s + (counts.get(x.id) ?? 0), 0) / of.length : 0;
  }
  return out;
}

/** Halton-Folge: gleichmäßig verteilte Vergleichspunkte im Würfel der acht Achsen, ohne Zufall */
export function uniformPoints(count: number): AxisCoords[] {
  const primes = [2, 3, 5, 7, 11, 13, 17, 19];
  const halton = (i: number, base: number) => {
    let f = 1;
    let r = 0;
    while (i > 0) {
      f /= base;
      r += f * (i % base);
      i = Math.floor(i / base);
    }
    return r;
  };
  return Array.from({ length: count }, (_, i) => {
    const p = {} as AxisCoords;
    AXIS_KEYS.forEach((key, j) => {
      p[key] = RANGE[key].min + halton(i + 1, primes[j]) * (RANGE[key].max - RANGE[key].min);
    });
    return p;
  });
}

/** Median des Abstands zum nächsten Nachbarn */
export function medianNearest(points: readonly AxisCoords[]): number {
  const nn = points.map((p, i) => Math.min(...points.filter((_, j) => j !== i).map((q) => dist(p, q))));
  const sorted = [...nn].sort((x, y) => x - y);
  return sorted[Math.floor(sorted.length / 2)] ?? 0;
}
