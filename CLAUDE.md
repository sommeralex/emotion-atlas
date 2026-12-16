# Regeln für dieses Projekt

Emotion-Atlas 2.0: Next.js (App Router) auf Vercel. Plan, Entscheidungen und offene Punkte stehen in `PLAN.md`; dort nachlesen, bevor etwas neu entschieden wird. Gespräche mit dem Auftraggeber auf Deutsch.

**Commit-Nachrichten:** Schreibe den Betreff und einen optionalen Nachrichtentext immer auf Englisch. Das gilt auch für selbst verfasste oder bearbeitete Merge-, Squash- und Revert-Nachrichten. Die Sprachregeln für Dokumentation, Oberfläche und Gespräche bleiben unverändert.

## Aufbau

- `src/model/`: reine Rechnung ohne React. `model.ts` (Achsen, Energiehaushalt, Zeitraffer), `color.ts`, `scene.ts` (Canvas-Szene, Optionen Körper und Maßstab), `emotions.ts` (Koordinaten), `experiments.ts`, `scale.ts` (Maßstabsmodus), `surprise.ts` (Kurve aus Kapitel 3), `story.ts` (Zielzustände der Scroll-Story), `bearer.ts` (Träger und Kapazität), `possibility.ts` (Möglichkeitsfächer), `words.ts` (Wörter verortet; Koordinaten festgeschrieben, Prüfsumme in `tests/words.test.ts`).
- `src/i18n/`: alle Texte. `types.ts` legt die Form fest, `de.ts` und `en.ts` füllen sie, `*-emotions.ts` enthalten die Gefühlstexte.
- `src/components/`: Oberfläche (`Story.tsx` Startseite, `Atlas.tsx` Werkzeug). `app/[lang]/`: Startseite (Scroll-Story), `app/[lang]/atlas/`: Atlas. `proxy.ts`: leitet `/` nach Sprache des Browsers um.
- `archiv/`: frühere Einzeldatei-Prototypen, nur zum Nachlesen; nicht bauen, nicht ändern.

## Sprachen (Internationalisierung)

- Kein sichtbarer Text im Code. Jeder Text kommt aus dem Wörterbuch (`dict`), auch Beschriftungen im Canvas, `aria-label`, `title` und Alternativtexte.
- Neuer Text: zuerst in `src/i18n/types.ts` aufnehmen, dann in **allen** Sprachdateien füllen. Der Typ erzwingt Vollständigkeit; `npm run test` prüft die Gefühlstexte.
- Deutsch und Englisch sind fest. Eine weitere Sprache braucht: Eintrag in `LOCALES` (`src/i18n/config.ts`), eine Datei nach dem Muster von `en.ts`, einen Eintrag in `dictionaries.ts`.
- Zahlen und Platzhalter über `fmt()` und `toLocaleString(lang)`, nie durch Zusammenkleben von Satzteilen.

## Farbschema: hell, dunkel, automatisch

- Drei Einstellungen: hell, dunkel, automatisch (folgt dem System). Die Wahl wird in `localStorage` (`theme`) gespeichert; automatisch ist der Ausgangswert.
- Farben nur über die Tokens in `app/globals.css` (`bg-page`, `bg-surface`, `bg-sunken`, `border-line`, `text-ink`, `text-ink-2`, `text-muted`, `text-faint`, `text-accent`, `bg-accent-soft`, `text-accent-ink`, `text-warm`, `bg-warm-soft`, `text-good`, `text-bad`). Keine festen Tailwind-Farben wie `slate-900` außerhalb der Bühne.
- Die Bühne (`bg-stage`) folgt dem Farbschema: weiß im Hell-Modus, dunkel im Dunkel-Modus. Beschriftungen verwenden Theme-Tokens. Canvas-Farben wechseln über die Zeichenpalette in `scene.ts`; Gefühlston, Achsen und Geometrie bleiben gleich.
- Jede Änderung in beiden Schemata ansehen.

## Mobil und Touch

- Jede Seite funktioniert ab 360 px Breite ohne waagrechtes Scrollen.
- Jedes Bedienelement hat mindestens 44 × 44 px Trefferfläche (`min-h-11`, `min-w-11`). Kleine Punkte in Grafiken bekommen eine unsichtbare größere Trefferfläche.
- Atlas: Die Bühne bleibt beim Bedienen sichtbar (Handy oben fest, Desktop eigene Spalte); die Werkzeuge liegen in einer Ebene Reiter (`Tabs.tsx`, WAI-ARIA). Ansichten und Ebenen innerhalb eines Reiters sind Umschalter (`Segmented.tsx`, `aria-pressed`), keine zweite Reiterebene. Kein `overflow-hidden` an Vorfahren der festen Bühne (zerstört `sticky`), `overflow-x-clip` verwenden.
- Bild und erklärende Texte haben getrennte Layoutflächen. Auf schmalen Geräten bündelt das Menütoggle die Seitennavigation und Einstellungen; die Werkzeuge bleiben direkt erreichbar.
- Nichts darf nur über Hover erreichbar sein. Hover und `title` dürfen nur ergänzen; alles geht auch per Tippen und per Tastatur.
- Schieberegler nutzen die Klasse `atlas-range` (große Griffe, senkrechtes Wischen scrollt die Seite).
- `prefers-reduced-motion` wird beachtet (die Szene läuft dann langsamer, ohne Zittern).
- Prüfen bei 390 px (Handy), 768 px (Tablet), 1024 und 1280 px (schmale Werkzeugspalte neben der Bühne) und 1440 px (Desktop). Lange deutsche Wörter in schmalen Spalten: `min-w-0 break-words hyphens-auto`.
- Der Sprachschalter ist ein normaler Link, kein `next/link`, damit beim Sprachwechsel `<html lang>` sauber neu geladen wird. Das Theme-Skript (`src/components/themeScript.ts`) läuft blockierend im `<head>` des Root-Layouts, damit ein gewähltes Schema nicht aufblitzt; das ist nur sicher, solange das Root-Layout nie im Browser neu gezeichnet wird, also solange der Sprachschalter eine echte Seitennavigation bleibt. „auto“ greift zusätzlich über `@media (prefers-color-scheme: dark)` in `app/globals.css`.
- Entwicklungsserver über die Netzwerkadresse (z. B. Handy im WLAN): `next.config.ts` gibt die eigenen IPv4-Adressen frei; nach Änderungen an der Konfiguration den Server neu starten.

## Modell und Bild

- Eine Achse, ein Element: Valenz = Licht, Energie = Takt, Macht = Gewicht, Ungewissheit = Möglichkeitsfächer (Entropie, `possibility.ts`), Richtung = Strömung, Zeitrichtung = Blickrichtung (wohin der Fächer zeigt, Erinnerungsspur), Weite = Grenze, Auslöser = Ziel. Dazu sechs Regeln: Energie ist Takt und Menge für alles; die Weite gibt den Raum vor; der Haushalt bestimmt, wie viel zu sehen ist; der Farbton (Valenz und Energie) ist die einzige geteilte Größe; Richtung und Auslöser gelten für alles Gerichtete (Strom samt Lichtspur und geneigtem Schein des Kerns, Funken, Kraftfluss der Macht); Ungewissheit und Zeitrichtung teilen sich den Möglichkeitsfächer (wie viele und wie weit gegenüber wohin). Das Zeichnen liest nur aus `sceneParams()`; `tests/scene.test.ts` prüft das. Neue Kopplungen nur mit Eintrag in diese Regeln.
- Gewöhnung, Reserve und Körper sind Dynamik: Im Zeitraffer zeigt das Bild das Empfundene (`felt`), nicht die eingestellte Lage.
- Jedes gezeichnete Element steht in `SCENE_ELEMENTS` (scene.ts) und in der Legende (`legend.ts`, `dict.legend`); ein Test prüft das.
- Jede sichtbare Größe im Bild ist eine Funktion der Achsen. Kein `Math.random`, keine Bewegung ohne Achsenbezug. Neue Bildmerkmale immer mit Achse und Begründung einführen und in der Lesehilfe (`dict.axes[...].picture`) beschreiben.
- Die Farbe eines Gefühls folgt aus Valenz und Energie (Richtung auf dem Rad), nicht aus der Richtung der Kraft.
- Umfeld (R) und Reserve (K) sind Kontext, keine Achsen des Gefühls; sie fließen nicht in den Abstand zwischen Gefühlen ein. Ebenso Körper und Maßstab (Eigenschaften dessen, der fühlt); ihre Wirkung im Bild steht in `dict.story.guide`.
- Aussagen der Story-Texte, die vom Modell abhängen (z. B. was am nächsten liegt, wie ein Zeitraffer ausgeht), sind in `tests/story.test.ts` abgesichert. Wer Koordinaten ändert, prüft dort.
- Ehrlich formulieren: Der Atlas „zeigt, was am nächsten liegt“; er „leitet“ kein Gefühl „her“. Gewichte und Koordinaten sind Setzungen und werden so bezeichnet. Die dritte Ebene ist als spekulativ gekennzeichnet.
- Quellen in der Oberfläche nur, wenn sie im Plan geprüft oder als „zu prüfen“ geführt sind.

## Texte

- Freundlich, klar, in ganzen Sätzen; keine Fachwörter ohne Erklärung. Begriffe müssen ohne Vorwissen stimmen (z. B. „angenehm/unangenehm“ statt „stimmig/schmerzhaft“).

## Digital Experience ist ein Freigabekriterium

- Der Einstieg muss für Menschen ohne Fachwissen funktionieren: Was kann ich jetzt tun, was ändert sich, wie komme ich zurück? Schreibe zuerst „Wie angenehm oder unangenehm fühlt es sich an?“ und erkläre „Valenz“ dort, wo der Begriff gebraucht wird. Eine Grafik erklärt ihren Effekt auch in Text; sie darf auf weißer Fläche nicht verblassen oder auf dem Handy über Beschriftungen liegen.
- Lernen durch Ausprobieren: Wer im Atlas etwa einen Regler ändert, sieht und versteht, was im Modell anders wird und was das Modell nicht wissen kann. Fiktive Beispiele und persönliche Reflexion klar unterscheiden. Die persönliche Reflexion bleibt freiwillig und kann übersprungen oder beendet werden; keine Punkte, Serien, Ranglisten oder Deutung als Diagnose.
- Neue oder geänderte Nutzungswege erst nach einer realistischen Erstnutzung abnehmen: Handy und Tastatur, sichtbarer Fokus, 44 × 44 CSS-Pixel für Hauptaktionen, heller und dunkler Modus, DE/EN sowie eine gleichwertige Darstellung bei reduzierter Bewegung. Auch Abbruch, Zurück und eine fehlende oder nicht lesbare Grafik prüfen; in der Abnahme festhalten, was tatsächlich beobachtet wurde. Keine pauschalen Barrierefreiheitsversprechen.

## Fragen an den Auftraggeber

- Jede Frage an den Auftraggeber nennt die Optionen **und die bevorzugte Option mit kurzer Begründung**. Keine offenen Fragen ohne Empfehlung.
- Was sich aus dem Ziel (ein umfassendes, rational ableitbares Modell, danach die bestmögliche Darstellung) und den Quellen entscheiden lässt, entscheidet die KI selbst und begründet es im Plan, statt zu fragen.

## Dialoge festhalten

- **Feste Regel:** Spannende Dialoge, offene Fragen, Kontroversen und Überarbeitungen zwischen Auftraggeber und KI werden fortlaufend festgehalten – immer mit **Datum**, **Thema/Schlagworten**, dem **gerade aktiven KI-Modell** (in menschenlesbarem Namen, z. B. „Gemini 4 Hydrogen“, „Claude Opus 5.5“), der **Frage/These**, der **Antwort/Synthese** und dem **Ergebnis für Modell oder Plan**.
- **Auswahl durch die KI:** Die KI entscheidet eigenständig, welche Momente wirklich spannend und aufhebenswert sind (z. B. echte Widersprüche, Modellkorrekturen, überraschende Grenzen zwischen Mensch und Maschine, philosophische oder gestalterische Durchbrüche – keine bloßen Routine- oder Arbeitsprotokolle).
- Diese Sammlung speist einen eigenen Bereich des Atlas (`/[lang]/dialoge`, siehe `PLAN.md`), der nach Themen geordnet, nach Modell/Thema filterbar und durchsuchbar ist. Alle Inhalte kommen über `src/i18n/` bzw. strukturierte Daten zweisprachig (DE/EN).

## Prüfen vor jedem Commit

```
npm run test        # Modell und Vollständigkeit der Texte
npm run build       # Typen und statische Seiten
```

Danach die Seite mit `npm run start` im Browser ansehen: beide Sprachen, beide Schemata, Handybreite.

## Bilder zeigen

- Bildschirmfotos, die der Auftraggeber ansehen soll, kommen nach `bilder/` im Projekt (nie nach `archiv/`, nie nur nach `/private/tmp/…`). Der Ordner ist lokal und wird nicht versioniert.
- Dateiname: `JJJJ-MM-TT-thema-stand.png`.
- In der Antwort jedes Bild als anklickbaren Link relativ zum Projekt angeben, z. B. `[Spur nachher](bilder/2026-12-02-spur-nachher.png)`, und dazusagen, wie man es sonst öffnet: im Explorer des Editors unter `bilder/`, oder im Terminal `open bilder`.

## Produktphasen im ABCThinking-Ökosystem

Bei neuen oder geänderten Produktvorhaben Phase (P1/P2/P3), Status und Beleg getrennt halten. [Repo-Zuordnung und Abnahmekriterien](PRODUCT_PHASES.md). Bestehende Planung und Priorisierung bleiben unverändert.
