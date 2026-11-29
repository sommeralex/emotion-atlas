# Regeln für dieses Projekt

Emotion-Atlas 2.0: Next.js (App Router) auf Vercel. Plan, Entscheidungen und offene Punkte stehen in `PLAN.md`; dort nachlesen, bevor etwas neu entschieden wird. Gespräche mit dem Auftraggeber auf Deutsch.

## Aufbau

- `src/model/`: reine Rechnung ohne React. `model.ts` (Achsen, Energiehaushalt, Zeitraffer), `color.ts`, `scene.ts` (Canvas-Szene), `emotions.ts` (Koordinaten), `experiments.ts`.
- `src/i18n/`: alle Texte. `types.ts` legt die Form fest, `de.ts` und `en.ts` füllen sie, `*-emotions.ts` enthalten die Gefühlstexte.
- `src/components/`: Oberfläche. `app/[lang]/`: Seiten je Sprache. `proxy.ts`: leitet `/` nach Sprache des Browsers um.
- `archiv/`: frühere Einzeldatei-Prototypen, nur zum Nachlesen; nicht bauen, nicht ändern.

## Sprachen (Internationalisierung)

- Kein sichtbarer Text im Code. Jeder Text kommt aus dem Wörterbuch (`dict`), auch Beschriftungen im Canvas, `aria-label`, `title` und Alternativtexte.
- Neuer Text: zuerst in `src/i18n/types.ts` aufnehmen, dann in **allen** Sprachdateien füllen. Der Typ erzwingt Vollständigkeit; `npm run test` prüft die Gefühlstexte.
- Deutsch und Englisch sind fest. Eine weitere Sprache braucht: Eintrag in `LOCALES` (`src/i18n/config.ts`), eine Datei nach dem Muster von `en.ts`, einen Eintrag in `dictionaries.ts`.
- Zahlen und Platzhalter über `fmt()` und `toLocaleString(lang)`, nie durch Zusammenkleben von Satzteilen.

## Farbschema: hell, dunkel, automatisch

- Drei Einstellungen: hell, dunkel, automatisch (folgt dem System). Die Wahl wird in `localStorage` (`theme`) gespeichert; automatisch ist der Ausgangswert.
- Farben nur über die Tokens in `app/globals.css` (`bg-page`, `bg-surface`, `bg-sunken`, `border-line`, `text-ink`, `text-ink-2`, `text-muted`, `text-faint`, `text-accent`, `bg-accent-soft`, `text-accent-ink`, `text-warm`, `bg-warm-soft`, `text-good`, `text-bad`). Keine festen Tailwind-Farben wie `slate-900` außerhalb der Bühne.
- Ausnahme, bewusst: Die Bühne (`bg-stage`, das Canvas-Bild) ist in beiden Schemata dunkel, weil die Szene ein leuchtendes Bild ist. Texte auf der Bühne verwenden feste helle Farben.
- Jede Änderung in beiden Schemata ansehen.

## Mobil und Touch

- Jede Seite funktioniert ab 360 px Breite ohne waagrechtes Scrollen.
- Jedes Bedienelement hat mindestens 44 × 44 px Trefferfläche (`min-h-11`, `min-w-11`). Kleine Punkte in Grafiken bekommen eine unsichtbare größere Trefferfläche.
- Nichts darf nur über Hover erreichbar sein. Hover und `title` dürfen nur ergänzen; alles geht auch per Tippen und per Tastatur.
- Schieberegler nutzen die Klasse `atlas-range` (große Griffe, senkrechtes Wischen scrollt die Seite).
- `prefers-reduced-motion` wird beachtet (die Szene läuft dann langsamer, ohne Zittern).
- Prüfen bei 390 px (Handy), 768 px (Tablet), 1024 und 1280 px (schmale Spalten des Dreispalten-Layouts) und 1440 px (Desktop). Lange deutsche Wörter in schmalen Spalten: `min-w-0 break-words hyphens-auto`.
- Entwicklungsserver über die Netzwerkadresse (z. B. Handy im WLAN): `next.config.ts` gibt die eigenen IPv4-Adressen frei; nach Änderungen an der Konfiguration den Server neu starten.

## Modell und Bild

- Jede sichtbare Größe im Bild ist eine Funktion der Achsen. Kein `Math.random`, keine Bewegung ohne Achsenbezug. Neue Bildmerkmale immer mit Achse und Begründung einführen und in der Lesehilfe (`dict.axes[...].picture`) beschreiben.
- Die Farbe eines Gefühls folgt aus Valenz und Energie (Richtung auf dem Rad), nicht aus der Richtung der Kraft.
- Umfeld (R) und Reserve (K) sind Kontext, keine Achsen des Gefühls; sie fließen nicht in den Abstand zwischen Gefühlen ein.
- Ehrlich formulieren: Der Atlas „zeigt, was am nächsten liegt“; er „leitet“ kein Gefühl „her“. Gewichte und Koordinaten sind Setzungen und werden so bezeichnet. Die dritte Ebene ist als spekulativ gekennzeichnet.
- Quellen in der Oberfläche nur, wenn sie im Plan geprüft oder als „zu prüfen“ geführt sind.

## Texte

- Freundlich, klar, in ganzen Sätzen; keine Fachwörter ohne Erklärung. Begriffe müssen ohne Vorwissen stimmen (z. B. „angenehm/unangenehm“ statt „stimmig/schmerzhaft“).

## Prüfen vor jedem Commit

```
npm run test        # Modell und Vollständigkeit der Texte
npm run build       # Typen und statische Seiten
```

Danach die Seite mit `npm run start` im Browser ansehen: beide Sprachen, beide Schemata, Handybreite.
