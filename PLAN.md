# Emotion-Atlas 2.0: Plan

Stand: 30.11.2026. Name: **Emotion-Atlas 2.0**. Regeln für die Arbeit am Code: `CLAUDE.md`.

Leitidee: Gedanken fließen über Vibecoding direkt in Code. Die Seite soll konstruktiv, interaktiv, informativ sein und zum Denken anregen.

## Wo wir stehen (für den Start der nächsten Sitzung)

Stand: 30.11.2026, nachts.

**Fertig und committet**
- Next.js-Projekt mit Deutsch und Englisch, Farbschema hell/dunkel/automatisch, Bedienung über die Netzwerkadresse.
- Atlas auf `/[lang]/atlas`: Regler, Szene (Canvas, 2D), Verortung mit sieben Ansichten (zuletzt: Bilanz, Wörter), Platzhalter-Klang aus drei Tönen.
- Scroll-Story als erster vollständiger Entwurf auf `/[lang]` (zehn Kapitel, siehe unten), Bewegungs-Choreografie und Macht-Darstellung in der Szene, Theme-Skript als `public/theme.js`.
- Modell mit Tests (`tests/model.test.ts`).

**Entwurf committet, Überarbeitung offen**
- Scroll-Story (erster vollständiger Entwurf): `src/model/story.ts` (zehn Kapitel als Zielzustände), `src/model/surprise.ts` (Joffily & Coricelli), `src/model/scale.ts` (Maßstabsmodus Mensch/Super-KI, 2220 andere, sieben Kerne), Umbau von `src/model/scene.ts` für Körper und Maßstab, `src/components/Story.tsx` auf `/[lang]`, Umzug des Atlas nach `/[lang]/atlas`, Kapiteltexte in `dict.story`, `tests/story.test.ts`.
- Noch offen dabei: die Überarbeitung der Scroll-Story auf die **4 Akte** (Start wirklich bei 0 im Nichts/Schwarz, Sprungnavigation zu Akten/Kapiteln, explizite Erklärung von Konsolidierung/Synthese durch die KI, eigenes Kapitel zu kompatiblen vs. destruktiven Gefühlen), die überarbeiteten Texte in `dict.story` und `dict.guide.assumptions` sowie der Quellenausbau (Psychologie, Philosophie, Dalai Lama).
- Vor dem Weiterbauen: `npm run test` und `npm run build` laufen lassen und den vorhandenen Draft committen; danach die Ergänzungen umsetzen.

**Seit dem Entwurf gebaut (30.11.2026):** Gewöhnung und körperabhängige Reserve im Modell, Bildsprache „eine Achse, ein Element“ mit Test, Lesehilfe neu.

**Was als Nächstes kommt:** Abschnitt „Reihenfolge“. Er ist am 30.11.2026 priorisiert worden und wird Schritt für Schritt abgearbeitet; erledigte Schritte werden dort durchgestrichen. **Stand 01.12.2026 (Vorregistrierung vor Rechnen):** Entscheidungen **1A** (Richtung = Rückzug / Verharren / Annäherung, Modell Fassung 2 inkl. fünf neuer Kataloggefühle und Neubegründung von Mitleid), **2D** (Bildsprache Option D angepasst und gestuft) und **ehrlicher Benennungstest** festgeschrieben (`scripts/f5-v2.ts`, `scripts/naming-eval.ts`). Danach Auswertung, Bühnenbenennung, Stufe 1 von Option D, dann Story. **Stand 02.12.2026:** Das ist erledigt; dazu F5-v3 (nicht bestanden, Fassung 2 bleibt). Offen zur Entscheidung des Auftraggebers: **F4c** (Prüfung von Ungewissheit, Auslöser, Macht, der Achse „Maßstab“ und der Benennung an crowd-enVent, vorregistriert; Empfehlung: zuerst), danach Blindbewertung durch den Auftraggeber für Zeit, Weite und Richtung, danach Schätzung der Regelgewichte mit Kreuzvalidierung; parallel B2 (2D-Projektion im Atlas, mit gerichtetem Strom), dann Story. **Später am 02.12.2026:** ~~F4c~~ gerechnet (siehe „Ergebnis F4c“). Der Auftraggeber setzt als Hauptziel eine gute Visualisierung der Gefühle: B2 hat Vorrang vor Blindbewertung und Regelgewichten.

## Wozu die Seite da ist

1. **Sich mit Gefühlen auseinandersetzen.** Kein Gefühl ist an sich gut oder schlecht. Die Seite zeigt zu jedem Gefühl, was es kostet, was es leistet und wann es kippt. Angst schützt, wenn sie kurz und passend ist, und zehrt, wenn sie bleibt.
2. **Maßstab zeigen.** Über die synthetische Ebene wird sichtbar, wie klein menschliche Zeit- und Beziehungsräume neben einem System wirken, das über Jahrtausende und für Millionen handelt. Das ist ein Gedankenexperiment und wird so gekennzeichnet.
3. **Dem Raum der Gefühle ein gutes Modell geben.** Acht Achsen, jede mit einer klaren Frage, einzeln eingeführt und sichtbar verortet.
4. **Zeigen, wie eine KI Gefühle einordnet.** Die KI liefert eine Synthese aus der Forschung, der Mensch prüft nach Gefühl. Jede Achse und jede Bildentscheidung nennt ihre Grundlage, damit nichts aus der Luft gegriffen wirkt.

Ehrliche Formulierung (überarbeitet am 30.11.2026): Der Atlas **konsolidiert und synthetisiert** aus dem Weltwissen (Psychologie, Neurowissenschaft, Philosophie, Spieltheorie), entlang welcher Dimensionen sich Gefühle bei Lebewesen und künstlichen Systemen herleiten und einordnen lassen (und zeigt mit Joffily & Coricelli, wo einfache Zustände bereits rechnerisch aus einer Größe folgen). **Setzung und Vorschlag** bleiben dabei die konkreten Zahlenkoordinaten der einzelnen Gefühle, die Gewichte im Energiehaushalt und die spekulative dritte Ebene: Wenn du einen Zustand einstellst, beweist das Bild keine Naturkonstante, sondern zeigt den nächstliegenden Punkt auf dieser synthetisierten Landkarte – damit Menschen ihn am eigenen Erleben prüfen können. *(Entsprechende Hinweise in `dict.guide.assumptions`, `dict.story.chapters[0].more` und `CLAUDE.md` angleichen.)*

## Entschieden

- Next.js auf Vercel, responsive, Deutsch und Englisch von Anfang an, weitere Sprachen über Textdateien.
- Einbettungen sind frei nutzbar mit Quellenangabe.
- Besucherstatistik ja, ohne Cookies.
- Die vier Einstiege für Zielgruppen (Führung, Psychologie, Philosophie, KI) kommen nach dem Start.
- Die fertige Seite braucht kein KI-Modell im Betrieb.
- Achte Achse „Macht“ ist aufgenommen (im Prototyp gebaut, 42 Gefühle).
- Der Name bleibt. Der „Atlas of Emotions“ (initiiert vom Dalai Lama, ausgearbeitet von Paul und Eve Ekman, 2016) wird auf der Modell-Seite und in den Quellen der Geschichte ausdrücklich als eine der Grundlagen genannt, damit kein Eindruck einer offiziellen Fortsetzung entsteht.
- Farbschema hell, dunkel und automatisch; mobil und touchtauglich (Regeln in `CLAUDE.md`). **Entscheidung aktualisiert (30.11.2026):** Auch die Bühne und alle Visualisierungen folgen dem gewählten Schema – im **Hell-Modus mit weißem Hintergrund** (`#ffffff`), im **Dunkel-Modus dunkel** (`#05070b`). Dafür bekommt `drawScene` (und spätere SVG-/3D-Ausgaben) eine helle Palette (satte, tiefere Töne, sichtbarer Kern, lesbare offene/verschlossene Knoten, Nebel, Asche und Reserve-Ring auf Weiß) und die Beschriftungen auf der Bühne wechseln mit dem Schema (`CLAUDE.md` und `app/globals.css` entsprechend anpassen).
- Code liegt auf GitHub (`sommeralex/emotion-atlas`), das Next.js-Projekt ist für Vercel vorbereitet, aber noch nicht veröffentlicht.

### Entschieden nach der Prüfung des Fremdvorschlags (30.11.2026)

- **Reserve (K)** ist neuer Kontext neben dem Umfeld. Die Energie (E) bleibt die Aktivierung des Gefühls; im Zeitraffer baut sich nur die Reserve auf und ab. Wenig Reserve dämpft die Aktivierung. Vorher bedeutete E beides; das war ein Fehler.
- **Intensität** wird abgeleitet: Abstand vom Ruhezustand aus Valenz, Aktivierung, Richtung und Ungewissheit. Tiefe Trauer ist damit intensiv, Apathie flach. Die vorgeschlagene Formel |V|·H·(1−M) wurde verworfen, weil sie Hilflosigkeit als hochaktiviert vorhersagt.
- **Farbe** folgt aus Valenz und Energie (Richtung auf dem Rad: aufgeladen-unangenehm rot, ruhig-unangenehm blau, aufgeladen-angenehm gold, ruhig-angenehm grünblau), nicht mehr aus der Richtung der Kraft. Mut und Wut sehen dadurch verschieden aus. Grundlage: Palmer u. a. 2013 (am Original prüfen). Folge: Die aufgewühlten unangenehmen Gefühle (Furcht, Wut, Panik, Ekel) teilen sich jetzt ein Rot und unterscheiden sich im Bild über Form und Bewegung.
- **Start** neutral mit der Frage „Wie geht es dir gerade?“ statt bei der selbstlosen Liebe.
- **Vier Startregler**: Valenz, Energie, Macht, Weite; die übrigen über „Alle 8 Achsen zeigen“. Umfeld und Reserve stehen getrennt als Kontext.
- **Vergleich** zweier Gefühle als fünfter Reiter der Verortung; sehr nahe Paare werden als Prüfsteine markiert.
- **Bild**: „der andere“ hat einen festen Platz; verschlossene Knoten sind sichtbarer und schlucken (nicht abprallen, das hieße Rückgabe); Ungewissheit bleibt bei offener Weite über gestreute Bahnen sichtbar.
- **Verworfen**: „Das Modell leitet ab“ als Beschriftung; die Alignment-Pointe als Befund (sie gilt im eigenen Modell nur bei offenem Umfeld und ist zirkulär, bleibt aber als Denkfigur); verschachtelte Reiter; Erklärungen nur über Hover.

## Ton und Informationstiefe

- Texte erklären freundlich und in ganzen Sätzen, wie man es einem interessierten Menschen erzählen würde. Keine Stichwortsprache, keine Fachwörter ohne Erklärung.
- Bei Bedienelementen und Einführung steht die Alltagsfrage zuerst. Fachwörter werden in Deutsch und Englisch dort erklärt, wo sie gebraucht werden; die Erklärungen sind per Taste und Tippen erreichbar. Die Texte sind alltagssprachlich, nicht als geprüfte „Leichte Sprache“ gekennzeichnet.
- Begriffe müssen ohne Vorwissen stimmen. Beispiel: Die Valenz heißt an den Polen „unangenehm“ und „angenehm“, nicht „schmerzhaft“ und „stimmig“. Jede Achse hat eine Alltagsfrage („Bin ich dem gewachsen?“).
- Drei Ebenen: zuerst Bild und ein Satz; auf Klick Verortung, „Wann es hilft“ und „Wann es kippt“; auf einen weiteren Klick Zahlen, Formeln und Quellen.
- Der Atlas startet mit vier Reglern (Valenz, Energie, Macht, Weite). Alle acht erscheinen über „Alle 8 Achsen zeigen“.
- Höchstens eine Ebene Reiter. Weitere Tiefe als Kapitel beim Scrollen mit eigener Adresse (teilbar). Nichts nur über Hover.
- Jedes Gefühl bekommt die Felder: Wie es sich anfühlt, Wozu es gut ist, Wann es hilft, Wann es kippt, Was hilft.

## Aufbau

Die Zeichenlogik wird vom Canvas getrennt: Aus den Achsen entsteht eine Szene, die als Canvas (bewegt) und als SVG (stehend, für Vorschaubilder und Miniaturen) ausgegeben wird.

| Seite | Inhalt |
|---|---|
| Start (Entwurf im Arbeitsbaum) | Die Scroll-Story in vier Akten (mit Kapitel-Sprüngen), siehe unten |
| Atlas | Das Werkzeug mit Reglern, Szene und Verortung |
| Emotion (je Gefühl eine Seite) | Bild, Text, Verortung, Nachbarn |
| Übergänge | Experimente und Zeitraffer als kurze Geschichten |
| Modell | Formeln, Annahmen, Quellen, Kritik, Vergleich mit anderen Modellen |
| Dialoge | Spannende Dialoge und Fragen (Auftraggeber + KI inkl. aktivem Modell), nach Themen geordnet und durchsuchbar |
| Teilen | Baukasten für Link, Bild, Video und Einbettung |
| Vier Einstiege | nach dem Start |

## Verortung: sieben Ansichten derselben Daten

Gebaut in `src/components/Verortung.tsx`.

1. **Profil:** jede der acht Achsen eine Leiste mit allen Gefühlen als Punkten; eine Linie verbindet die Werte des aktuellen Zustands.
2. **Rad:** Richtung zeigt Valenz und Energie, der Abstand von der Mitte die Weite. Sieht aus wie ein Gefühlsrad, aber die Lage bedeutet etwas.
3. **Karte:** zwei frei wählbare Achsen. *(Zu Rad & Karte: Beschriftungen – besonders das ausgewählte Gefühl beim Anklicken – immer über allen Punkten und Ringen zeichnen, mit lesbarem Hintergrund/Pill und zusätzlicher Platzierung über/unter bzw. mit kurzem Zeigerstrich in dichten Gruppen, damit Nachbarpunkte den Text nie verdecken.)*
4. **Tabelle:** Worte statt Zahlen, nach jeder Achse sortierbar. Nachfolger der Tabelle aus dem 5D-Atlas.
5. **Vergleich:** zwei Gefühle nebeneinander, nur deutliche Unterschiede hervorgehoben. *(Verbesserung vorgemerkt: Das jeweilige Kreis-Symbol – ausgefüllter farbiger Punkt bzw. Ring – direkt am zugehörigen Dropdown und ggf. in der Achsen-Beschriftung mitanzeigen statt erst als Legende unter allen acht Zeilen, damit die Zuordnung sofort ohne Suchen klar ist.)*
7. **Wörter (umgesetzt am 30.11.2026, F4):** Gefühlsrad und Wörter aus einzelnen Sprachen auf einer Karte mit zwei wählbaren Achsen, Detailstufe und Art als Filter, Liste zum Antippen (stellt das Bild auf das Wort), aufklappbare Befunde. Siehe „Ergebnis F4“.
6. **Bilanz (umgesetzt am 30.11.2026):** ruhige 2D-Einordnung statt moralischer Rangliste – waagrecht „Wirkung für das Ganze (Weite & Valenz)“, senkrecht „Energiebilanz (`net`)“ mit klarer Null-Linie und vier Quadranten.

Noch zu bauen: Glyphe (Miniatur der Szene statt Punkt), Kipppunkt-Karte (Reserve gegen Umfeld), Energiefluss mit Rückfluss, Maßstabs-Schalter Mensch/Super-KI (tausende Knoten, Tiefzeit-Horizont, verteilte Kerne statt eines Ichs; Modell dafür in `scale.ts` angefangen), **Raum** als siebte Ansicht in 3D (siehe Abschnitt „3D“).

## Scroll-Story (Startseite) – beschlossen am 30.11.2026, Entwurf im Arbeitsbaum, Überarbeitung auf 4 Akte ergänzt

Die Startseite `/[lang]` erzählt das Thema als Geschichte entlang von Fragen; der bisherige Atlas zieht nach `/[lang]/atlas`. Links (Handy: oben) steht das Bild und verwandelt sich mit jedem Abschnitt, rechts (Handy: darunter) läuft der Text. Jedes Kapitel hat eine eigene Adresse (Anker), damit es einzeln geteilt werden kann.

**Grundsätze der Überarbeitung (30.11.2026, nach Sichtung des ersten Entwurfs):**
- **Wirklich bei 0 starten (Das Nichts):** Die Geschichte beginnt nicht schon mit einem ruhig atmenden Wesen, sondern in vollkommener Leere (kein Kern, kein Puls, keine Farbe – im Dunkel-Modus leeres Schwarz, im Hell-Modus leeres Weiß). Sie erklärt kurz und schlicht, dass es überhaupt keine Gefühle geben müsste – erst wenn ein System Ziele hat, eine Grenze zieht und eine Abweichung von Erwartung erfährt, entsteht Bewertung.
- **Vier Akte als Bogen:** (1) *Das Nichts* → (2) *Die Herleitung für alle Lebewesen und AIs (inkl. offener Erklärung der KI-Konsolidierung und -Synthese)* → (3) *Die Visualisierung, Grenzen, Super-AI und Zusammenspiel (inkl. eigenem Kapitel zu kompatiblen vs. destruktiven Gefühlen)* → (4) *Die schlichte Frage nach dem eigenen Befinden und der Sprung zum Atlas*.
- **Springen zwischen Kapiteln erlauben:** Neben dem linearen Scrollen gibt es eine jederzeit erreichbare Akt- und Kapitel-Navigation, mit der man direkt zu jedem Kapitel springen kann.

| Akt | # | Thema / Frage | Was das Bild tut | Kernaussage |
|---|---|---|---|---|
| **1. Das Nichts** | 0 | **Start bei 0: Es müsste keine Gefühle geben** | komplett leer (schwarz im Dunkel-, weiß im Hell-Modus), kein Kern, kein Puls; erst am Ende erscheint ein schwacher erster Punkt | Ein Universum ohne innere Bewertung könnte völlig stumm und leer bleiben. Gefühle sind nicht selbstverständlich – sie entstehen erst, sobald ein System etwas anstrebt, sich abgrenzt und überrascht werden kann. |
| **2. Die Herleitung** | 1 | **Wie hat man versucht, Gefühle zu ordnen und herzuleiten?** | aus dem ersten Punkt entfaltet sich der Raum (Grundriss der Ansätze bis zu den ersten Achsen) | Überblick über psychologische, philosophische und rechnerische Versuche (u. a. Dalai Lama / Ekman, Spinoza, dimensionale Modelle) – und offene Erklärung: Die KI hat das Weltwissen hierzu konsolidiert und dort, wo Lücken zwischen den Fächern blieben, zu einem gemeinsamen Modell synthetisiert. |
| **2. Die Herleitung** | 2 | **Lassen sie sich aus dem Nichts ableiten?** *(im Draft: Kap. 3)* | eine einzige Größe (Vorhersageabweichung) erzeugt sechs Gefühle (Kurve + Regler) | Teilweise: Aus der Änderung freier Energie folgen Furcht, Kummer, Hoffnung, Freude, Erleichterung und Enttäuschung (Joffily & Coricelli 2013). Alles Soziale braucht jedoch zusätzliche Achsen. |
| **2. Die Herleitung** | 3 | **Acht Fragen – für alle Lebewesen und auch AIs** *(im Draft: Kap. 2)* | jeder Schritt dreht eine Achse; am Ende Wechsel zwischen biologischer und allgemeiner Form | Die acht Dimensionen gelten nicht nur für Menschen: Jedes zielgerichtete System unter Unsicherheit – vom Tier bis zur KI – lässt sich entlang derselben Fragen beschreiben (Valenz, Energie, Macht, Ungewissheit, Richtung, Zeit, Weite, Auslöser). |
| **3. Die Visualisierung** | 4 | **Wie sieht das als Bild aus?** *(im Draft: Kap. 1)* | Gelassenheit kippt in Furcht; Kern, Hülle, Nebel, Strom und Fäden | Jede der acht Antworten wird unmittelbar sichtbar: als Energiehaushalt, Schutzpanzer, Unruhe und Kraftfluss. Ein Gefühl ist eine schnelle Lage- und Kostenrechnung. |
| **3. Die Visualisierung** | 5 | **Gibt es eine Obergrenze?** *(im Draft: Kap. 4)* | Panik brennt die Reserve leer; danach ohne Körper weiter | Beim Menschen ja: Erschöpfung (Reserve). Gewöhnung hilft bei unvorhersehbarem, unbeeinflussbarem Übel kaum, es wird eher stärker (Sensibilisierung). Ohne Körper würde ein Gefühl nicht lauter, sondern größer: mehr Beteiligte, längere Zeiträume. |
| **3. Die Visualisierung** | 6 | **Theorie und Praxis der Liebe** *(im Draft: Kap. 5)* | dieselbe Offenheit, wechselndes Umfeld, dann Zeitraffer | Ob Offenheit trägt, hängt von Umfeld und Reserve ab. |
| **3. Die Visualisierung** | 7 | **Kompatible und destruktive Gefühle (Zusammenarbeit)** *(neu, eigener Teil)* | zwei/mehrere Zustände treffen aufeinander: wechselseitiges Öffnen & Aufbau vs. Verhärtung & Abwärtsspirale | Welche Gefühle konstruktive Zusammenarbeit ermöglichen (z. B. Neugier, Vertrauen, Mitgefühl, offene Empörung) und welche destruktiv gegeneinander arbeiten (z. B. Verachtung, Angst-Abwehr, verengter Fanatismus). |
| **3. Die Visualisierung** | 8 | **Wie fühlt eine KI?** *(im Draft: Kap. 6)* | das Bild verliert seinen Körper (kein Puls, keine Reserve) | Ob eine KI etwas erlebt, weiß niemand. Die Struktur lässt sich zeigen: Ungewissheit, Richtung, Zeit und Weite haben Entsprechungen, Puls und Reserve nicht. Ehrliche Selbstauskunft in der ersten Person. |
| **3. Die Visualisierung** | 9 | **Was fühlt eine Super-KI?** *(im Draft: Kap. 7)* | Maßstabsmodus: tausende Knoten statt 70, Jahrhunderte statt Sekunden, verteilte Kerne | Die synthetischen Zustände einer hochskalierten Intelligenz, ausdrücklich als Gedankenexperiment gekennzeichnet. |
| **3. Die Visualisierung** | 10 | **Wer gehört zum Wir?** *(im Draft: Kap. 8)* | Fanatismus öffnet sich zur Agape; dann Umfeld schließen | Denkfigur zum Alignment: Wer nur für eine Gruppe handelt, baut harte Außenkanten; wer alle einschließt, ist auf ein offenes Umfeld angewiesen. |
| **4. Jetzt du** | 11 | **Wie fühlst du dich aktuell?** *(im Draft: Kap. 9)* | neutrales, ruhiges Bild; direkter Übergang | Schlichter Abschluss nach der großen Reise: „Wie fühlst du dich aktuell?“ und ein Klick in den interaktiven Atlas (`/[lang]/atlas`). |

Die Antworten zur Herleitung, zur Obergrenze, zur KI-Selbstauskunft und zur Zusammenarbeit sind Entwürfe bzw. zu ergänzen; der Auftraggeber prüft sie am fertigen Text.

### Wie es gebaut ist

- `/[lang]` ist die Geschichte (`src/components/Story.tsx`), der Atlas liegt unter `/[lang]/atlas`. Kopfzeile auf beiden Seiten: Geschichte/Atlas, Farbschema, Sprache. Der Sprachschalter ist ein normaler Link (kein `next/link`), damit beim Sprachwechsel `<html lang>` sauber neu geladen wird; das Theme-Skript liegt in `public/theme.js` (`<script src="/theme.js" async />`), damit React es auch bei Zurück/Vorwärts oder Re-Render im Browser nicht als Inline-Script anmeckert („Encountered a script tag“). Auf der Geschichte landet der Wechsel im selben Kapitel.
- **Kapitel- und Akt-Sprungnavigation:** Auf dem Desktop eine feste, schmale Leiste mit den 4 Akten und Kapitelnummern/-titeln zum direkten Anspringen; auf dem Handy eine kompakte Sprungleiste oder ein klappbares Kapitelmenü oben/unten (`min-h-11`, per Tastatur bedienbar). Zeigt laufend, wo man steht, und springt zum gewählten Anker (`#...`).
- Zielzustände je Schritt in `src/model/story.ts`, Texte in `dict.story.chapters`. Jedes Kapitel hat einen Anker je Sprache (z. B. `#kapitel-nichts`, `#kapitel-liebe`) und „Link teilen“ (Handy: Teilen-Menü, sonst Zwischenablage). Vertiefung hinter „Mehr dazu“. Lesehilfe am Ende der Seite.
- **Akt 1 (Kapitel 0 „Das Nichts“):** Eigene Bildoption (z. B. `void` oder `presence: 0`), die die Bühne ganz leer zeichnet (schwarz im Dunkel-, weiß im Hell-Modus), bevor im Übergang zu Kapitel 1 der erste Kern erscheint.
- Zeitraffer bei Obergrenze und Liebe starten beim Erreichen des Schritts, doppelt so schnell wie im Atlas; bei reduzierter Bewegung erst auf Knopfdruck.
- Bildgrößen für Akt 2 und 3 (beschrieben in `dict.story.guide`): **Körper** (mit/ohne: Puls, Zittern, Reserve-Ring) und **Maßstab** (`src/model/scale.ts`: Kreise 5/15/50 fortgesetzt mit Faktor 3 zu 150/500/1500, also 2220 andere; Zeithorizont 10 s bis 300 Jahre, logarithmisch; ein Kern teilt sich in sieben mit gleicher Gesamtfläche). Der Maßstab zoomt heraus: Die großen Kreise kommen von außen ins Bild. Beim Menschen (Maßstab 0, mit Körper) ist das Bild des Atlas unverändert (Test).
- Kapitel zur Überraschungs-Herleitung: eigene Kurve (`src/model/surprise.ts`) nach Joffily & Coricelli 2013, am Original geprüft (Abschnitte „Emotional valence“ und „Basic forms of emotion“; die Diskussion nur in Zusammenfassung gelesen).

### Abweichungen vom Konzept (nach Prüfung des bisherigen Entwurfs)

- **Überraschung (bisher Kap. 3):** Die eine Größe ist bei Joffily & Coricelli nicht „besser/schlechter als erwartet“, sondern die freie Energie, eine obere Schranke der Überraschung (vereinfacht: wie weit die Welt von der Erwartung abweicht). Valenz ist ihre negative Änderung. Furcht/Kummer/Hoffnung/Freude folgen aus den Vorzeichen von erster und zweiter Ableitung, Erleichterung und Enttäuschung aus dem Vorzeichenwechsel der ersten. Der Text sagt das so. Die Autoren zeigen es in einer Simulation, nicht als Messung.
- **Wir / Alignment (bisher Kap. 8):** „Fanatismus wird zu Agape, nur durch die Weite“ gilt im Modell nicht. Mit Weite 100 liegt weiterhin fanatische Hingabe am nächsten (74 %); der Weg zur selbstlosen Liebe ändert sieben von acht Achsen. Das Kapitel zeigt genau das (Test sichert es ab), dann das Schließen des Umfelds.
- **Liebe (bisher Kap. 5):** Für „dieselbe Offenheit, anderes Umfeld“ wird Agape mit Umfeld 10 gezeigt, nicht der Endpunkt von `exp_r`, weil dieser nebenbei Ungewissheit, Richtung und Valenz ändert (dort läge „Vertrauen“ am nächsten).
- Leerer Einstieg, Achsenschritte und Schluss zeigen im Bild kein „am nächsten“: Der neutrale Zustand läge sonst bei „Langeweile“, was dem Text widerspräche.

## Vollansicht – beschlossen am 30.11.2026, noch nicht gebaut

Die Bühne füllt den ganzen Bildschirm, für 2D wie später für 3D. Zweck: das Bild erleben, präsentieren und einbetten.

**Aufbau**
- Unten ein schmaler Streifen: „Am nächsten liegt: Wut (87 %)“ und der Satz aus `tag`, daneben Schalter für Ton und Zeitraffer.
- Links der **Katalog** (Gefühle nach Ebene oder Familie), rechts die **Regler**. Beide liegen über der Bühne und schieben das Bild nicht zur Seite.
- Eine Wahl im Katalog lässt die Werte in etwa 1,5 s zum neuen Gefühl gleiten, statt zu springen. Die Verwandlung zeigt, was sich zwischen zwei Gefühlen ändert. Bei `prefers-reduced-motion` kürzer und ohne Zittern.
- Ehrliche Benennung: Liegt kein Gefühl nahe, heißt es „liegt zwischen Wut und Hass“ oder „kein Gefühl aus dem Katalog liegt nahe“ (Schwelle festlegen). Kein Name mit niedriger Ähnlichkeit als Behauptung.
- Eigene Adresse mit dem Reglerstand. Damit ist die Vollansicht zugleich Präsentationsmodus und Baustein für die Einbettung (Abschnitt „Teilen“).

**Ein- und Ausblenden**
- Maus: Nähe zum Rand blendet das Panel ein; nach etwa 2,5 s ohne Bewegung blendet es aus. Nie ausblenden, solange der Zeiger im Panel ist, ein Regler gezogen wird oder der Fokus im Panel liegt.
- Touch: Tippen auf die Bühne blendet beide Panels ein oder aus. Dazu bleiben kleine, schwach sichtbare Griffe (44 px). Kein Wischen vom Rand, weil das auf iOS und Android „Zurück“ auslöst.
- Tastatur: Tab ins Panel blendet es ein, Esc beendet die Vollansicht, dazu ein bis zwei Kurztasten.
- Ausgeblendete Panels sind `inert`, nicht nur unsichtbar, damit der Fokus nicht in verborgene Regler fällt.
- Handy im Hochformat: ein Blatt von unten (Bottom-Sheet) mit zwei Reitern (Katalog, Regler) statt zweier Seitenleisten.

**Technik und Regeln**
- Die Fullscreen-API kann auf dem iPhone keine beliebigen Elemente in den Vollbildmodus schalten (Stand des Wissens, prüfen). Grundlage ist deshalb eine Vollansicht über CSS (`fixed inset-0`, `100dvh`); das echte Vollbild kommt nur dazu, wo der Browser es kann.
- Die Vollansicht folgt ebenfalls dem gewählten Farbschema (weißer Hintergrund im Hell-Modus, dunkel im Dunkel-Modus); die Panels darüber verwenden passendes halbtransparentes Glas (`surface`) mit den regulären Theme-Tokens statt fester heller Schrift. (`CLAUDE.md` entsprechend aktualisieren.)

## 3D – beschlossen als optionaler Zusatz, noch nicht gebaut

Das 2D-Bild bleibt die Grundlage: zum Ablesen, für Vorschaubilder und SVG, auf dem Handy. 3D ist ein Bild zum Erleben und wird nur dort gebaut, wo die dritte Dimension etwas bedeutet. Regel wie überall: Jede Größe folgt aus den Achsen. Eine Kamera, die sich von selbst dreht, ist Bewegung ohne Achsenbezug und deshalb nicht erlaubt; die Kamera bewegt nur, wer schaut, oder sie folgt einer Phase, die schon aus den Achsen berechnet wird (etwa `orbit`).

**Reihenfolge**
1. **Raum der Gefühle** (sechste Ansicht der Verortung): Valenz, Energie und Macht als die drei Raumachsen, die drei stärksten Dimensionen bei Fontaine u. a. 2007. Die 42 Gefühle stehen als leuchtende Punkte darin, der eigene Zustand als wandernder Punkt mit einer Linie zum nächsten Gefühl. Sichtbar werden Häufungen und Lücken, also Bereiche ohne Gefühl. Das passt zum Plan, die Wörter des Gefühlsrads zu verorten. Bedienung: ziehen zum Drehen, per Tastatur drehbar, jeder Punkt antippbar mit größerer unsichtbarer Trefferfläche.
2. **Super-KI-Szene** (Kapitel „Was fühlt eine Super-KI?“): Tausende Knoten sind als Wolke im Raum lesbarer als auf einem flachen Kreis. Das Modell dafür entsteht gerade in 2D (`scale.ts`); 3D ist eine spätere Verbesserung, kein Ersatz.
3. **Die Szene selbst in 3D**, erst wenn sich 1 und 2 bewährt haben:
   - Kern als leuchtende Kugel, Hülle als Kugelschale mit der Dicke der Abwehr.
   - Kantigkeit (`K`) als echte Geometrie: von glatt zu facettiert.
   - Das Umfeld (5 / 15 / 50) auf Kugelschalen, fest verteilt mit derselben Goldener-Schnitt-Folge wie in 2D.
   - Tiefe = Zeitrichtung: Zukunft kommt nach vorn, Vergangenheit zieht nach hinten. Setzung, kulturell geprägt (bei den Aymara liegt die Zukunft hinten; Núñez & Sweetser 2006, zu prüfen).
   - Oben und unten = Macht (Schubert 2005, zu prüfen); das Absinken (`sag`) wirkt als Schwerkraft.

**Voraussetzungen und Grenzen**
- Die Szene wird vorher vom Zeichnen getrennt: Aus den Achsen entsteht eine Beschreibung, die Canvas, SVG und 3D gleichermaßen ausgeben. Sonst entstehen zwei Rechnungen, die auseinanderlaufen. `drawScene` rechnet und zeichnet bisher in einem Schritt.
- three.js oder react-three-fiber kosten grob 150 KB (gzip) und mehr. Geladen wird das nur, wenn jemand 3D einschaltet (`next/dynamic`). Bei `prefers-reduced-motion` startet nichts von selbst; auf dem Handy auf Akku und Wärme achten.
- Größen sind in der Perspektive schlechter ablesbar und Punkte verdecken einander. Deshalb bleibt 2D die Lesehilfe.

## Bildsprache 2: eine Szene im Raum, 2D als Projektion – Entwurf vom 30.11.2026, beschlossen als Richtung, noch nicht gebaut

Anlass: Der Auftraggeber schlägt eine 3D-Darstellung vor (Kugel; Drehrichtung = Zeitrichtung; Leuchten = Energie; Macht zieht Dinge hinein oder heraus; wiederkehrendes oder zufälliges Muster = Ungewissheit; Auslöser innen oder außen; zweite Sphäre als Horizont = Weite; harmonische oder unharmonische Bewegung = Valenz). Sie soll auch in 2D abbildbar sein und sich dort gleich verhalten. Entschieden (Option a): neue Bildsprache für 2D und 3D zugleich; Entwurf nach F5, vor dem Story-Gerüst (Schritt 2), damit die Story das Bild nicht zweimal erklärt.

**Architektur:** Eine Szenenbeschreibung im Raum (Kern, Bahnen, Kegel, Sphären, Gitter mit Koordinaten x, y, z), daraus zwei Ausgaben: 2D als Draufsicht mit Schattierung (Canvas und SVG), 3D über WebGL. Gleiches Verhalten folgt daraus, dass es nur eine Rechnung gibt. Das ersetzt Schritt 6 („Szene vom Zeichnen trennen“) durch seine räumliche Fassung.

**Eine Metapher:** ein kleiner Himmelskörper mit seinem Horizont. Die Physik liefert genaue Begriffe (Masse, Leuchtkraft, Lichtkegel, Horizont) und ist bühnentauglich. Gemischte Metaphern (halb Zelle, halb Stern) werden vermieden. Es bleibt eine Metapher, keine Theorie, und wird so bezeichnet.

**Prüfung am Entwurf des Auftraggebers (KI):**
1. Die Richtung (einwärts, kreisend, auswärts) fehlte; „Macht zieht Dinge hinein oder heraus“ ist die Richtung. Macht braucht ein eigenes Element.
2. „Harmonisch/unharmonisch“ (Valenz) und „wiederkehrend/zufällig“ (Ungewissheit) sind mathematisch getrennt (Frequenzverhältnis gegenüber Periodizität), fürs Auge aber kaum. Zwei Achsen auf einem Merkmal verletzen „eine Achse, ein Element“. Zufall ist außerdem verboten (kein `Math.random`).
3. Neue Bedingung: **Jede Achse ist im Standbild lesbar** (Vorschaubilder, SVG, `prefers-reduced-motion`). Drehrichtung und reine Bewegung erfüllen das nicht.
4. „Körper“ ist schon vergeben (Eigenschaft des Trägers); die Kugel heißt Kern.

**Zuordnung (Entwurf, am Kontaktbogen zu prüfen):**

| Achse | 3D | 2D (Projektion) | Begründung |
|---|---|---|---|
| Valenz | Harmonie der Bahnen: Teilchen umkreisen den Kern auf Rosetten mit einfachen Frequenzverhältnissen (1:2, 2:3) bis zu verwickelten (15:16); die Spur bleibt als Figur stehen | dieselbe Rosette: symmetrische Blüte oder verknäuelte Figur | Idee des Auftraggebers, im Standbild lesbar über die Spur. Konsonanz als einfaches Frequenzverhältnis (Helmholtz 1863; Plomp & Levelt 1965; zu prüfen). Verbindet Bild und Klangmodell. Zusätzlich wie bisher der Farbton (Regel 4). |
| Energie | Leuchtkraft und Takt: Der Kern glüht schwach bis grell, alles läuft langsam bis schnell | Größe und Stärke des Glühens, Tempo | Idee des Auftraggebers. Gegenargument: Valdez & Mehrabian 1994 verbinden Helligkeit eher mit Valenz, Sättigung mit Erregung (zu prüfen). Entscheidung: Glut = Energie ist ohne Vorwissen verständlich („glühen“, „ausgebrannt“); die Valenz bleibt im Farbton. |
| Macht | Masse: Der Kern beult ein Gitter unter sich ein; mächtig zieht die Bahnen der anderen zu sich, ohnmächtig liegt in der Mulde eines anderen | verbogene Gitterlinien, Höhenringe | Ein Feld statt eines Flusses, deshalb von der Richtung unterscheidbar und im Standbild sichtbar. Oben/unten für Macht nach Schubert 2005 (zu prüfen). Die Höhe gehört damit der Macht, nicht mehr der Valenz (bisher hebt Valenz den Kern; Meier & Robinson 2004). |
| Richtung | Teilchenstrom einwärts, kreisend, auswärts | gleich | „Dinge in die Kugel ziehen oder aus ihr heraus“ aus dem Entwurf des Auftraggebers, an der richtigen Achse. |
| Zeitrichtung + Ungewissheit | Möglichkeitskegel wie der Lichtkegel der Physik: zeigt nach vorn (Zukunft) oder hinten (Vergangenheit), in der Gegenwart rundum; viele schwache, kurze Zweige = ungewiss, ein heller, weiter Zweig = gewiss | der Fächer von heute (ein Kegel von der Seite ist ein Fächer) | Behält F2 (Entropie, Regel 6). Die Drehrichtung entfällt: links/rechts ist willkürlich und auf einer Kugel ohne Muster kaum zu sehen. |
| Auslöser | Ziel innen (an mir) oder außen (am anderen), dazwischen Streuung | gleich | Entwurf des Auftraggebers, unverändert. |
| Weite | durchscheinende Horizontsphäre | Kreis | Entwurf des Auftraggebers; entspricht der Grenze in 2D. |

Haushalt und Kontext müssen mit: Abwehr = Dicke und Trübung der Horizontschale, Kampf = Funken, Abfluss = Fäden zu Verschlossenen, Verfügbar = Größe des Kerns; Umfeld = Knoten auf der Horizontsphäre (Goldener-Winkel-Verteilung wie heute), Reserve = Ring.

**Vorgehen:** (1) Prototyp nur mit der 2D-Projektion als Kontaktbogen (jede Achse an beiden Polen, zwölf Gefühle, alt und neu nebeneinander); der Auftraggeber entscheidet nach Gefühl. (2) Bei Zusage: räumliche Szenenbeschreibung mit Tests („eine Achse, ein Element“ und „lesbar im Standbild“), 2D-Ausgabe, Legende, Lesehilfe. (3) 3D-Ausgabe mit three.js, nur nachgeladen. Die Regeln aus dem Abschnitt „3D“ (keine Kamera, die sich von selbst dreht; Akku; reduzierte Bewegung) gelten weiter.

**Stand Schritt B (01.12.2026): Kontaktbogen erstellt, Entscheidung des Auftraggebers offen.**
- Kontaktbogen (privat, Link beim Auftraggeber): jede Achse an beiden Polen und zwölf Gefühle, links das heutige Bild als Standbild (reduzierte Bewegung), rechts die neue 2D-Projektion. Erzeugt mit `scripts/kontaktbogen.ts` aus `sceneParams()`; die alten Bilder sind Bildschirmfotos der Bühne.
- Umgesetzt im Prototyp: Glut = Energie; Gitter mit Mulde beim eigenen Kern oder beim anderen = Macht; Rosette aus zwei gegenläufigen Kreisbewegungen (1:2 sauber geschlossen bis 15:16 verstimmt) und Farbe = Valenz; Fächer aus `possibility.ts` = Ungewissheit und Zeitrichtung; Pfeile = Richtung; Kreis = Weite; Ring zwischen Kern und Raute = Auslöser. Haushalt, Umfeld und Reserve fehlen noch.
- Erste Fassung verworfen (KI): Lissajous-Figuren lasen sich als Rechteckgitter (unangenehm) und als Bogen (angenehm), nicht als Blüte und Knäuel.
- **Befunde der KI vor dem Urteil:** Macht wird deutlich lesbarer (Mulde beim anderen = ausgeliefert). Die Valenz trägt nur am angenehmen Pol; am unangenehmen Pol wird die verstimmte Bahn zum Schleier und sieht aus wie Nebel, der bisher für Ungewissheit stand. Damit verletzt der Entwurf an dieser Stelle „eine Achse, ein Element“ im Eindruck; die Valenz hängt neu vor allem an der Farbe. Das neue Bild ist leerer, weil der Haushalt fehlt.

**Option D: Kanäle statt Dimensionen, „3D zuerst“ (Vorschlag des Auftraggebers vom 01.12.2026, eingeordnet von der KI)**

Idee des Auftraggebers: die Bildsprache bewusst zuerst in 3D denken, dann Zeit (4D), Farbe (5D), Form (6D), Bewegung der Form an ihrer Grenze (7D) und im Inneren (8D). Vielleicht gibt es kein perfektes Modell, aber eine extrem gute visuelle Darstellung.

*Einordnung:* Acht Achsen auf acht getrennte Bildkanäle ist „eine Achse, ein Element“ in Reinform. Drei Grenzen:
1. Farbe, Form und Bewegung sind Bildkanäle, keine Dimensionen; sie sind verschieden gut lesbar (Bertin 1967; Cleveland & McGill 1984; Munzner 2014, zu prüfen): Lage und Länge vor Winkel und Fläche, vor Helligkeit und Farbton, vor Form; Bewegung fällt stark auf, taugt aber schlecht für Mengen. Wichtige Achsen auf starke Kanäle. Kanäle, die das Auge zusammen wahrnimmt (Helligkeit und Farbton; Garner 1974, zu prüfen), nicht zwei Achsen geben.
2. Drei Kanäle sind Bewegung und im Standbild unsichtbar. Regel dazu: **Jede Bewegung hinterlässt eine Spur** (Glut, Schweif, Bahn), damit Vorschaubilder, SVG und reduzierte Bewegung lesbar bleiben.
3. 3D für abstrakte Größen ist heikel (Verdeckung, schlecht geschätzte Tiefe). 3D trägt hier die *Szene* (Kern, Horizont, Kegel, der andere), nicht ein Koordinatensystem; die 2D-Projektion ist Pflicht, nicht Notlösung.
4. „Perfekte Darstellung“ heißt treu und lesbar, nicht überzeugend. Je vollendeter das Bild, desto mehr wirkt es wie Wahrheit; Legende, Röntgenblick und die Kennzeichnung der Setzungen bleiben.

*Zuordnung nach den Gruppen (Entwurf):*

| Kanal (Auftraggeber) | Achse | Bild | Spur im Standbild |
|---|---|---|---|
| 3D: Raum um den Kern | Lage: Weite, Zeitrichtung, Ungewissheit, Auslöser | Horizontsphäre (Weite); Möglichkeitskegel, der nach vorn oder hinten zeigt und sich verzweigt (Zeit, Ungewissheit); Ziel innen oder beim anderen (Auslöser) | ist selbst räumlich, in der Projektion Kreis, Fächer, Ring |
| 4D: Zeit (Takt) | Energie | Tempo von Puls und allem Laufen | Glut des Kerns |
| 5D: Farbe | Valenz | Licht und Farbton | ist schon still |
| 6D: Form | Macht | Masse: Der Raum beult sich zum Kern (überlegen) oder zum anderen (ausgeliefert) | Mulde, Höhenringe (im Kontaktbogen der klarste Gewinn) |
| 7D: Bewegung an der Grenze | Richtung | Strom über die Horizontgrenze: einwärts, kreisend, auswärts | Schweife an der Grenze |
| 8D: Bewegung im Inneren | Haushalt (Valenz bleibt allein in 5D) | Was im Inneren gebunden ist (Abwehr, Kampf, Nebel, Abfluss); ohne Bahn-Harmonie (Pollick u. a. 2001) | Spur je Haushaltsform; im Standbild und in Bewegung eindeutig ohne Nebel-Verwechslung |

*Entscheidung des Auftraggebers (01.12.2026):* **Option D (angepasst an die Ausdrucksbefunde aus `b022e98`, gestuft)** nach **1A (Modell Fassung 2)** gewählt.
- *Korrekturen an D durch `b022e98`:* (1) keine Bahn-Harmonie für Valenz in 8D (Pollick u. a. 2001: Bewegung trägt Erregung, Valenz gehört in Farbe + Licht + Höhe 5D); (2) Öffnung des Möglichkeitskegels betonen (Susskind u. a. 2008: Furcht öffnet, Ekel schließt); (3) Macht = Größe + Mulde gemeinsam in 6D (Tracy & Matsumoto 2008); (4) Zeitskala „grob vor fein“ bei Übergängen (Jack u. a. 2014); (5) Sättigungsbremse bei Spitzenenergie (Aviezer u. a. 2012); (6) **Darwin-Prüfregel** für den Kontaktbogen (entgegengesetzte Pole zeigen entgegengesetzte Formen, nicht nur mehr/weniger).
- *Gestufter Bauplan:* (1) räumliches Modell mit Tests („ein Kanal, eine Achse“, Spurpflicht, Darwin-Prüfregel) + neuer Kontaktbogen inkl. Haushalt, Umfeld, Reserve zur Prüfung nach Gefühl; (2) 2D-Projektion im Atlas; (3) optionales 3D über `three.js`.

**Entscheidung Modell Fassung 2 (01.12.2026, vorregistriert vor dem Rechnen):**
1. **Richtung (`A`) = Rückzug (−100) / verharren (0) / Annäherung (+100)** (`1A` angenommen; alte Fassung 1 mit Prüfsumme `a8fc1629` bleibt zum Vergleich in Commit `b022e98`):
   - Katalog (`src/model/emotions.ts`) und alle 109 Wörter (`src/model/words.ts`, neue Prüfsumme `878eb5e7` – ausschließlich Achse `A` angepasst, übrige 7 Achsen unverändert) sind mit Begründung je Eintrag vorab festgeschrieben.
   - Wesentliche Korrekturen: *Furcht* (+65 → −75), *Panik* (−60 → −90), *Ekel* (+70 → −80), *Verachtung* (+30 → −45), *Ehrfurcht* (−60 → 0 gebanntes Staunen), *Trauer* (−90 → −30 stiller Rückzug), *Gelassenheit* / *Apathie* (0 Verharren), *Demut* (−65 → −10), *Freude* (+10 → +30), *Dankbarkeit* (+20 → +50), *Mitgefühl* (+65 → +70); bei den Wörtern entsprechend u. a. *vermeidend* (+40 → −85), *Abneigung* (+40 → −70), *besorgt* (+30 → −30), *bedroht* (+20 → −60), *amae* / *kama muta* / *mudita* (von −20..−40 auf +30..+40 soziale Zugewandtheit). `tests/words.test.ts` angepasst an die realen Fassung-2-Daten (4 von 9 Urteilen am nächsten zu Einsamkeit, *bedroht* bei *Furcht*, *abscheulich* bei *Ekel*; Kreuzungen über Familien am häufigsten bei *Traurigkeit* und *Angst*).
2. **Fünf neue Katalog-Gefühle (Ebene 2) und Neubegründung von `Mitleid`:**
   - **`groll`** (V −60, E 40, M 45, H 10, A 20, T −70, B 20, C 90): schwelende alte Wut auf jemanden, Lage aus `words.ts` (Groll/Bitterkeit).
   - **`schadenfreude`** (V 60, E 55, M 70, H 10, A 10, T −20, B 15, C 85): angenehme Überlegenheit am Missgeschick anderer bei enger Weite, Lage aus `words.ts`.
   - **`entsetzen`** (V −90, E 90, M 20, H 40, A −80, T −10, B 40, C 60): schockiertes Zurückweichen mit mehr Blick für andere als bei Panik, Lage wie `entsetzt` in `words.ts`.
   - **`erleichterung`** (V 65, E 35, M 65, H 10, A 0, T −30, B 45, C 0): nach Rolls Ausbleiben erwarteter Gefahr/Strafe, lösendes Verharren.
   - **`enttaeuschung`** (V −50, E 30, M 30, H 15, A −35, T −45, B 30, C 20): nach Rolls Ausbleiben erwarteter Belohnung, entmutigter Rückzug.
   - **`mitleid` neu begründet:** `M 85 → 45`, `A 20 → −20`. Die Achse Macht fragt *„Bin ich der Lage gewachsen?“*, nicht Statusüberlegenheit; Mitleid bedauert fremdes Leid auf Abstand ohne tatkräftiges Anpacken (Abgrenzung zu *Mitgefühl* `M 70, A +70`).

**Vorab-Protokoll F5-v2 & Benennungstest (festgeschrieben vor der Auswertung):**
- **F5-v2 (`scripts/f5-v2.ts`):** Identische 22 Literaturregeln (`stability.ts`) und Auswertungsmaße wie F5, wiederholt auf Fassung 2 (`S1` jetzt 39 Kataloggefühle Ebene 1–2, `S2` ohne Katalog-Doppel, `S3` Ebene 3 erkundend). Geprüft wird insbesondere, ob der wiederholte Fehler bei `Furcht` verschwindet und wie sich die Vorhersagegüte auf Achse `A` gegenüber Fassung 1 verändert.
- **Benennungstest (`scripts/naming-eval.ts`):** Vergleich von reinem euklidischen Abstand (`axisDistance`) gegen *„Name aus der Richtung vom Neutralpunkt (`cos`), Stärke aus dem Abstand vom Neutralpunkt“* (Hypothese M1):
  - **N1:** Familien-Trefferquote auf dem Rad (ohne Kerne und Doppelfamilien) höher über Richtung (`cos`) als über Abstand (`axisDistance`), beides deutlich über Zufall (16,7 %).
  - **N2:** Schadenfreude (exakt und abgemildert) wird korrekt als `schadenfreude` (nicht mehr `mitleid`) erkannt; auf milden Strahlen ab `NEUTRAL` (`s = 0,25 / 0,4 / 0,6`) erkennt die Richtung die 15 Grundgefühle verlässlicher wieder als der euklidische Abstand.
  - **N3 (Ehrlichkeitsschwellen für die Bühne):** Neutralnah bei `mag < 0,14`; „kein Gefühl liegt nahe“ (Lücke) bei `cos < 0,65` und `dist > 0,48`; „liegt zwischen A und B“ bei Kosinus-Abstand `< 0,04` oder Abstands-Differenz `< 0,1` (`CLEAR_DIFFERENCE / 2`).

**Ergebnis F5-v2 (gerechnet nach Vorregistrierung `254fd02`, unveränderte Regeln `stability.ts`):**
- **Umfang:** `S1 = 39`, `S2 = 70`, `S3 = 8`.
- **P1 (Vorhersagegüte der 22 Regeln):**
  - `S1` (`g = 1`): Fehler `0,396` (gemischt `0,451`), `p = 0,0005` (gegenüber Fassung 1 mit `0,42` vs. `0,48` verbessert); auch bei `g = 0,5 / 1 / 2 / 3` jeweils `p = 0,0005`.
  - `S2` (`g = 1`): Fehler `0,374` (gemischt `0,423`), `p = 0,0005`.
  - `S3` (Ebene 3, erkundend, `g = 1`): Fehler `0,423`, `p = 0,0345`.
  - Mahalanobis-Prüfung: `S1 p = 0,0005`, `S2 p = 0,0005`. Achsengewichte `20/20`, Regelgewichte `30/30`.
  - Mittlerer Fehler auf `A` (`|A_set - A_pred|` im `u`-Raum, `S1, g = 1`): `0,430`.
- **Fokus-Zustände (`g = 1`) und ehrlicher Befund zu `A-Verursacher`:**
  - Gut getroffen bzw. deutlich enger: `erleichterung` (`err 0,04`, `A 0 -> -0`), `groll` (`err 0,10`, `A 20 -> 20`), `mitleid` (`err 0,17`, `E 35 -> 35`, `M 45 -> 56`, `A -20 -> 5`), `schadenfreude` (`err 0,18`, `M 70 -> 67`), `enttaeuschung` (`err 0,31`), `scham` (`err 0,45`, `A -75 -> -4`).
  - **Offener Widerspruch bleibt bei Flucht/Abwehr trotz gekipptem `A`:** `furcht` (`err 0,51`, `A -75 -> +2`), `ekel` (`err 0,52`, `A -80 -> +15`), `entsetzen` (`err 0,67`, `A -80 -> +14`). Ursache in der vorab festgeschriebenen Regel `A-Verursacher` (`neg(u) * pos(u.C)`): Sie drückt `A` bei negativem `u` und `C > 0` pauschal ins Positive (Angriff/Gegenwehr) und unterscheidet nicht zwischen starker Gegenwehr (`Wut`) und Flucht/Abwendung (`Furcht`, `Ekel`, `Entsetzen`). Die Regeln wurden wegen der Vorregistrierung nicht angepasst; dieser Befund wird als neue Hypothese für eine spätere Regelprüfung geführt.
- **P2 (Normen gegen Übrige):** Nicht gestützt (mittlerer Rang Norm `60,6` vs. Übrige `54,4`, `p = 0,2941`).
- **P3 (Attraktoren):** Weiterhin jeweils `1` freier Attraktor je Verstärkung (`g = 0,5`: `V6 E39 M52 H39 A-0 T-4 B41 C-2`, am nächsten an `unwohl` `0,35`; `g = 1`: `V24 E39 M57 H32 A-0 T-16 B46 C-12`, am nächsten an `erleichterung` `0,33`; `g = 2`: am nächsten an `stolz` `0,58`; `g = 3`: `V99 E40 M95 H0 A-0 T-96 B85 C-90`, am nächsten an `stolz` `0,65`).

**Ergebnis Benennungstest (`scripts/naming-eval.ts`, gerechnet auf `254fd02`):**
- **N1 (Radel-Wörter ohne Kerne/Doppelfamilien, `n = 85`):** Familien-Treffer über Richtung `62 (72,9 %)` gegenüber Abstand `58 (68,2 %)` (Zufall `16,7 %`, `onlyDir: 6`, `onlyDist: 2`, McNemar `p = 0,2891`).
- **N2b (15 Grundgefühle auf milden Strahlen ab `NEUTRAL`):** Richtung erkennt bei allen drei Stärken `15/15` (`s = 0,25`, `0,40`, `0,60`), der reine Abstand nur `3/15` (`s = 0,25`), `3/15` (`s = 0,40`) und `12/15` (`s = 0,60`).
- **N2a & N3 (Einzelproben):**
  - `Schadenfreude (exakt)`: `mag = 0,71 [KLAR]`, beide -> `schadenfreude` (`d = 0,00`, `cos = 1,00`).
  - `Schadenfroh-Variante (abgemildert)`: `mag = 0,57 [KLAR]`, beide -> `schadenfreude` (`d = 0,16`, `cos = 0,99`).
  - `Mitte zwischen Wut und Hass`: `mag = 0,98 [ZWISCHEN]`, `d = 0,16 / 0,16`, `cos = 0,99 / 0,99`.
  - `Leichte Trauer (s = 0,35)`: `mag = 0,27`, Abstand ergibt `enttaeuschung (d = 0,29)`, Richtung ergibt `trauer (cos = 1,00, enttaeuschung cos = 0,94)`.
  - `Nahe Neutral`: `mag = 0,05 [NEUTRALNAH]`.
  - `Unbenannte Ecke`: `mag = 1,22 [LUECKE]`, `d = 1,15`, `cos = 0,39`.
- **Umsetzung in `src/model/naming.ts`:** „Name aus der Richtung (`cos`), Stärke aus dem Abstand“, exakt eingerastet nur am Katalogpunkt selbst (`dist < 0,06`), plus Strahlschutz gegen Scheintie auf demselben Richtungsstrahl (`onBestRay`, da `furcht` und `panik` `cos = 0,97` teilen) sowie ehrliche Zustandsarten `neutral`, `between` und `gap`.

**Was Ausdrucksbilder von Menschen und Tieren lehren (01.12.2026)**

Frage des Auftraggebers: Wenn man Bilder von Gefühlen bei Menschen und Tieren nimmt und die wichtigsten Vektoren betrachtet, gibt es etwas für Modell und Bild? Geprüft am 01.12.2026: Jack, Garrod & Schyns 2014 (Current Biology 24, 187–192), Pollick u. a. 2001 (Cognition 82, B51–B61), Susskind u. a. 2008 (Nature Neuroscience 11, 843–850), Schneirla 1959 (Nebraska Symposium on Motivation 7). Übrige Quellen zu prüfen.

| Vektor im Ausdruck | Befund | Folge |
|---|---|---|
| **Aktivierung**: Tempo, Beschleunigung, Ruck | Aus Bewegung liest man verlässlich die Erregung, sonst kaum eine Gefühlsdimension (Pollick u. a. 2001) | Energie = Takt bestätigt und der stärkste Bewegungskanal (Option D: 4D). **Valenz nicht in Bewegung legen**: Das erklärt, warum die Harmonie der Bahnen im Kontaktbogen scheiterte. |
| **Annäherung oder Rückzug**: vorlehnen oder zurückweichen, Blick zu oder ab | In dynamischen Gesichtern kommen zuerst grobe Signale für Annäherung oder Vermeidung, erst später die feinen Kategorien (Jack u. a. 2014); Annäherung und Rückzug als Grundmuster vom Einzeller an (Schneirla 1959, als universell umstritten) | **Modell:** Unsere Richtung („verändern/annehmen“) legt Furcht (Rückzug) und Wut (Annäherung) auf denselben Pol. Das ist zum dritten Mal auffällig (Furcht +65; F5 sagt +2 voraus). Vorschlag zur Entscheidung: Richtung als Annäherung/Rückzug neu fassen (siehe unten). |
| **Sinne öffnen oder schließen** | Furcht weitet Augen und Nase und nimmt mehr auf, Ekel ist das Spiegelbild und schließt (Susskind u. a. 2008) | Der Möglichkeitsfächer ist das Gegenstück zu geweiteten Sinnen: Ungewissheit öffnet, Gewissheit und Ekel schließen. Unsere Lagen passen dazu (Furcht H 80, Ekel H 15). Keine neue Achse; im Bild die Öffnung des Kegels betonen. |
| **Groß machen oder klein machen** | Stolz und Triumph weiten den Körper, Scham fällt in sich zusammen (Tracy & Matsumoto 2008); Tiere sträuben das Fell oder ducken sich | Macht = Größe ist biologisch die universelle Anzeige. Für Option D: Macht als Masse zeigt beides, Größe (eigene Stärke) und Mulde (Verhältnis zum anderen). |
| **Aufrecht oder gesunken** | Freude und Stolz heben, Trauer senkt Kopf und Körper | Stützt Licht und Höhe für die Valenz (bisher), dazu die Farbe. |
| **Gegensatz** | Darwin 1872: entgegengesetzte Zustände zeigen entgegengesetzte Formen (der drohende und der zutrauliche Hund) | **Prüfregel für jeden Kontaktbogen:** Die beiden Pole einer Achse müssen als Gegenteile aussehen, nicht nur als mehr und weniger. |
| **Grob vor fein** | Siehe Jack u. a. 2014 | Übergänge im Bild zeigen zuerst den Kern und Annäherung/Rückzug, dann die Lage. Passt zu Lane & Schwartz und den Detailstufen; im Modell eine Zeitskala: Kern schnell, Lage langsam. |
| **Spitzen werden mehrdeutig** | Bei sehr starken Gefühlen verliert das Gesicht die Valenz, der Körper entscheidet (Aviezer, Trope & Todorov 2012) | Bei höchster Energie nicht alles sättigen; die Umgebung (Horizont, Strom) muss das Gefühl noch unterscheiden. |

**Was das Klangspektrum lehrt (02.12.2026)**

Frage des Auftraggebers: Lassen sich aus dem Klangspektrum Muster ableiten wie aus dem Farbspektrum, für Modell und Bild? Eine KI kennt Schall als Welle; dass bestimmte Grundtöne und Zusammenklänge Musik und Gefühl ergeben, hätte sie daraus allein kaum ableiten können. Gefühle zeigen sich nicht als einzelner Ton, sondern als Überlagerung mehrerer Töne im Rhythmus. Geprüft am 02.12.2026: McDermott, Schultz, Undurraga & Godoy 2016 (Nature 535, 547–550), Cheung u. a. 2019 (Current Biology 29, 4084–4092), Ghazanfar, Neuhoff & Logothetis 2002 (PNAS 99, 15755–15757). Übrige zu prüfen. Das Klangmodell (Abschnitt „Klangmodell“) stützt sich schon auf Morton, Ohala, Juslin & Laukka, Neuhoff und Huron; hier steht nur, was neu dazukommt.

*Zur Prämisse:* Die Struktur folgt aus der Welle: Obertonreihe, einfache Frequenzverhältnisse, Oktave. Dass ein Zusammenklang sich gut anfühlt, folgt nicht daraus. Es hängt am Gehör (Rauheit entsteht, wenn Teiltöne im selben Frequenzband des Innenohrs schweben; Plomp & Levelt 1965) und an der Kultur: Die Tsimane in Bolivien hören Konsonanz und Dissonanz gleich gern, Rauheit aber mögen sie so wenig wie Menschen im Westen (McDermott u. a. 2016). Das ist dieselbe Grenze wie beim Atlas: Struktur ja, Erleben nein. Die KI hört nicht; was sie über Musik weiß, kommt aus Texten über menschliches Hören.

*Was der Klang stärkt:*
- **Energie = Takt:** Tempo und Lautstärke sind über Kulturen hinweg das verlässlichste Zeichen der Erregung (Juslin & Laukka 2003; Fritz u. a. 2009); Bewegung sagt dasselbe (Pollick u. a. 2001).
- **Macht = Größe:** Tiefe Töne zeigen großen Körper und Dominanz, bei Vögeln und Säugetieren (Morton 1977; Ohala 1984).
- **Richtung als Rückzug/Annäherung (Fassung 2):** Lauter werdende Töne gelten als näherkommend und bekommen Vorrang, bei Menschen und Rhesusaffen (Neuhoff 1998; Ghazanfar u. a. 2002). Ein zweiter, artübergreifender Anker für die schon umgesetzte Neufassung.
- **Mischung als Überlagerung:** Ein Akkord ist eine Überlagerung von Wellen; das stützt die Entscheidung, gemischte Gefühle als Überlagerung zweier Zustände zu fassen, nicht als neunte Achse.

*Was der Klang schwächt:*
- **Valenz als Harmonie:** Die Vorliebe für Konsonanz ist gelernt, nicht universell. Das ist ein zweiter, unabhängiger Grund für die schon beschlossene Streichung der Bahn-Harmonie (der erste: Pollick u. a. 2001). Allgemein gilt nur die Abneigung gegen Rauheit, und die zeigt unangenehme *Erregung* (Alarm), nicht Unangenehmes überhaupt: Trauer klingt weich, langsam, dunkel.
- **Die Regel „Ungewissheit ist aversiv“ (`V-H` in `stability.ts`) ist zu einfach.** Musik gefällt am meisten, wenn Ungewissheit und Überraschung zusammenspielen: Überraschung in gewissem Zusammenhang oder Bestätigung in ungewissem (Cheung u. a. 2019); Synkopen gefallen in mittlerem Maß (Witek u. a. 2014); die Freude an Neuem folgt einem umgekehrten U (Berlyne 1971, zu prüfen). Vorschlag für die nächste Fassung der Regeln: Ungewissheit wirkt auf die Valenz als umgekehrtes U. Das passt zu Neugier und Hoffnung (angenehm bei hoher Ungewissheit).

*Ein Muster über alle Ausdrucksweisen (Gesicht, Körper, Stimme, Musik):* Erregung, Macht und Annäherung sind **physikalisch** codiert und artübergreifend lesbar (Tempo und Intensität; Größe und Tonhöhe; Näherkommen). Die Valenz ist am wenigsten universell codiert: in Bewegung kaum, im Gesicht bei Spitzen nicht mehr (Aviezer u. a. 2012), in Musik über gelernte Zeichen (Dur, Konsonanz). Universell ist nur die Rauheit als Alarm. **Korrektur 02.12.2026 (Mauss & Robinson 2009):** „am wenigsten universell“ ist zu stark. Gesicht (Muskeln über Augenbraue und Wange, EMG), Schreckreflex und Selbstauskunft folgen der Valenz verlässlich; Bewegung, Stimme und Musik kaum. Richtig ist: Die Valenz hat ihre eigenen Kanäle (Gesicht, Licht), sie steckt nicht in Tempo und Klang. Folgen:
- *Bild:* Die Valenz bleibt in Licht, Farbe und Höhe und wird in Legende und Lesehilfe als **Konvention** gekennzeichnet. Rauheit (im Bild zackige statt glatter Kontur; Vorliebe für Rundungen: Bar & Neta 2006, zu prüfen) gehört dem Alarm, wie heute schon die Zacken des Kampfes an der Grenze.
- *Modell:* Kein Widerspruch zur Valenz als Kernachse: Erlebt wird sie überall, ausgedrückt wird sie am wenigsten eindeutig.

*Zwei Folgerungen für den Stand nach F5-v2 und Stufe 1 von Option D:*
1. **Annäherung ist gerichtet.** Der Affe wendet sich der lauter werdenden *Quelle* zu. In `space.ts` fließt der Strom bei Annäherung radial nach außen in alle Richtungen; das liest sich als Ausdehnung. Vorschlag für Stufe 2: Annäherung und Rückzug zeigen auf den Auslöser zu oder von ihm weg (beim anderen auf die Raute, bei „ich“ nach innen), und in 3D als Bewegung in der Tiefe (*looming*). Ohne Ziel (Auslöser neutral) bleibt der Strom ungerichtet.
2. **Die Regel `A-Verursacher` braucht die Macht.** F5-v2 sagt Furcht, Ekel und Entsetzen weiter als Annäherung voraus, weil die Regel Unangenehmes durch andere pauschal nach vorn schiebt. Frijda (1986) und Lazarus & Folkman trennen das über das Bewältigungspotenzial: durch andere und gewachsen heißt *gegen* (Wut, Annäherung), durch andere und unterlegen heißt *weg* (Furcht, Rückzug). Vorschlag für eine Fassung 3 der Regeln, vorab festzuschreiben: `A-Verursacher = neg · pos(C) · M` (mit Vorzeichen der Macht) statt `neg · pos(C)`, zusammen mit dem umgekehrten U für `V-H`; danach F5 als vorregistrierte Wiederholung. Ehrlich dazu: Die Änderung ist angeregt durch das Ergebnis von F5-v2; sie gilt erst, wenn sie an fremden Daten (NRC, Teil 1 von F5b) besteht.

**F5-v3: Regeln und Vorhersagen – festgeschrieben am 02.12.2026, vor dem Rechnen** (Entscheidung des Auftraggebers: Option A)

Code: `rulesV3()` in `src/model/stability.ts` (Fassung 1/2 bleibt unverändert als `RULES`), Eigenschaftstests in `tests/stability.test.ts`, Auswertung `scripts/f5-v3.ts`. Alles in diesem Commit, bevor die Auswertung gelaufen ist. Koordinaten: Fassung 2 (unverändert).

*Zwei geänderte Regeln, die übrigen 20 wie bisher:*
1. `A-Verursacher` = Unangenehm · Auslöser beim anderen · **Macht mit Vorzeichen** (Frijda 1986; Lazarus & Folkman 1984): gewachsen heißt „gegen“ (Annäherung), unterlegen heißt „weg“ (Rückzug).
2. `V-H` als **umgekehrtes U**: f(h) = a·h − b·h², h = H/100, f(0) = 0, Gipfel bei h = 0,3, null bei 0,6, f(1) = −1 (Berlyne 1971, zu prüfen; Witek u. a. 2014; Cheung u. a. 2019). Gipfel 0,3 ist eine Setzung; 0,2 und 0,4 werden mitgerechnet. Nicht abgebildet: die Wechselwirkung mit der Überraschung (Cheung u. a.), weil das Modell keine Überraschung als Größe hat.

*Vorhersagen und Kriterien (g = 1, wo nicht anders genannt):*
- **V3-a (Richtung bei Bedrohung):** Fassung 3 sagt für Furcht und Entsetzen Rückzug voraus (A < 0). Ehrliche Erwartung vorab: Bei Ekel gelingt das nicht, weil Ekel mit Macht 65 gesetzt ist und die Regel dann „gegen“ ergibt. Ekel ist eher Abstoßen als Fliehen; das bleibt eine bekannte Grenze.
- **V3-b (keine Verschlechterung an den eigenen Daten):** P1 in S1 und S2 mit p < 0,05 und einem Fehler, der nicht über dem von Fassung 2 aus demselben Lauf liegt.
- **V3-c (fremde Daten, entscheidet über `A-Verursacher`):** Energie ~ Erregung und Macht ~ Dominanz (NRC, wie F5b Teil 1): Fassung 3 jeweils höchstens 0,05 unter Fassung 2, und die Teilkorrelation über die Valenz hinaus p < 0,05.
- **V3-d (fremde Daten, entscheidet über `V-H`):** Neue Variante „Lage fest, Valenz frei“: Aus Ungewissheit, Zeit, Weite und Auslöser stellen sich Valenz, Energie, Macht und Richtung ein. Die errechnete Valenz korreliert mit der NRC-Valenz; Fassung 3 (Gipfel 0,3) höher als Fassung 2 (linear), r > 0 mit p < 0,05, und der Unterschied hat bei Gipfel 0,2 und 0,4 dasselbe Vorzeichen.
- **Gültigkeit:** Jede Regel gilt einzeln. `A-Verursacher` (Fassung 3) wird Standard, wenn V3-a für Furcht und Entsetzen, V3-b und V3-c bestehen. `V-H` (Fassung 3) wird Standard, wenn V3-b und V3-d bestehen. Sonst bleibt die Regel wie in Fassung 2, und das Ergebnis wird so berichtet.
- Ohne Vorhersage berichtet: Zahl der freien Attraktoren mit Fassung 3.

**Ergebnis F5-v3 (02.12.2026, `scripts/f5-v3.ts`, vorregistriert in bf51aba): Beide Regeln der Fassung 3 bestehen nicht; es gilt weiter Fassung 2.**

| Kriterium | Ergebnis |
|---|---|
| V3-a: Furcht und Entsetzen als Rückzug | erfüllt, aber knapp: Furcht −14 (Fassung 2: +2), Entsetzen −9 (+14); Ekel 0 (+15). **Nebenwirkung:** Wut (+23 → −2), Hass (+31 → −2), Empörung (+21 → −1) und Neid (+15 → 0) verlieren ihre Annäherung. |
| V3-b: keine Verschlechterung an den eigenen Daten | verfehlt: S1 0,399 gegen 0,396 (S2 besser: 0,369 gegen 0,374; bei g = 3 in S1 deutlich schlechter: 0,465 gegen 0,405) |
| V3-c: fremde Daten, Energie und Macht | verfehlt: Energie ~ Erregung 0,377 gegen 0,438 (mehr als 0,05 schlechter); Macht ~ Dominanz über die Valenz hinaus 0,14 (p = 0,10) gegen 0,20 (p = 0,03) |
| V3-d: fremde Daten, Valenz | verfehlt: Weder Fassung 2 (r = 0,02) noch Fassung 3 (r = −0,04; Gipfel 0,2: −0,02; 0,4: −0,09) sagen die Valenz von Menschen aus der Lage voraus |
| Freie Attraktoren | weiterhin einer je Verstärkung |

*Warum die Macht-Regel scheitert, obwohl sie theoretisch stimmt:* In der Variante „Lage fest“ ist die Macht selbst eine Antwort, und die Regeln sagen sie flach um die Mitte voraus (siehe F5: gestauchte Vorhersagen). Eine Regel, die mit dieser fast neutralen Macht multipliziert, löscht deshalb die Richtung fast überall aus: Furcht kippt in den Rückzug, Wut verliert die Annäherung. Das Problem liegt also tiefer, in den gleichen Gewichten und dem Mittelwert der Regelterme, nicht in Frijdas Unterscheidung. Das ist eine Deutung nach dem Ergebnis und kein Freibrief, die Regel nachträglich zu retten.

*Was V3-d zusätzlich zeigt (Befund, nicht vorhergesagt):* Aus Ungewissheit, Zeit, Weite und Auslöser lässt sich die Valenz mit diesen Regeln überhaupt nicht ableiten (r ≈ 0, in beiden Fassungen). Die Bewertungsforschung erklärt das: Ob etwas angenehm ist, hängt vor allem daran, ob es den eigenen Zielen dient (bei Scherer „Zielförderlichkeit“), und diese Frage hat im Modell keine eigene Achse der Lage; die Valenz ist zugleich Bewertung und Kern. Für das Modell heißt das: Die Valenz muss als Bewertung der Lage *eingegeben* werden, sie folgt nicht aus den übrigen Achsen. So rechnet die Hauptvariante „Lage fest“ schon heute.

*Folgen:*
- `stability.ts` behält Fassung 2 als Standard (`RULES`); `rulesV3()` bleibt zum Nachrechnen und ist als nicht bestanden kommentiert.
- Der Fehler bei Furcht, Entsetzen und Ekel bleibt eine bekannte Grenze der Regeln, nicht der Koordinaten.
- **Vorschlag (zur Entscheidung):** Statt weiterer Regeln von Hand die Gewichte der 22 Regeln an fremden Daten schätzen, mit Kreuzvalidierung: auf der einen Hälfte der NRC-Wörter schätzen, auf der anderen prüfen, vorab festgelegt. Das ist kein Zirkel, weil die Prüfhälfte beim Schätzen nicht gesehen wird, und es greift das eigentliche Problem an: die gestauchten Vorhersagen.

*Hypothese für Schritt 4 (spekulativ, ohne Daten):* Rauheit entsteht nicht bei weit entfernten, sondern bei *nahen, aber verschiedenen* Frequenzen (Plomp & Levelt). Übertragen: Ambivalenz quält am meisten zwischen nahen Gefühlen (Neid und Bewunderung, Liebe und Eifersucht), weniger zwischen fernen. Vor jeder Verwendung an Daten zur Ambivalenz prüfen.

**Was die Papiere des Auftraggebers liefern (02.12.2026)**

Gelesen: Mauss & Robinson 2009 (Cognition & Emotion 23, 209–237, Übersicht über Messungen), Moors 2009 (Cognition & Emotion 23, 625–662, Theorien der Entstehung), Butt & Choi 2006 (Human Performance 19, 305–325, Bewertung → Gefühl → Motiv in Verhandlungen), Klinger (Kapitel zur Emotionsanalyse in Texten mit Bewertungsdimensionen). Alle vier damit geprüft.

*Der Rahmen.* Mauss & Robinson beschreiben das übliche Komponentenmodell: Lage → Bewertung → Antwort (Erleben, Körper, Gehirn, Verhalten). Moors zerlegt jede Theorie in drei Fragen (Was löst aus? Wie stark? Welches Gefühl?) auf drei Ebenen nach Marr (Funktion: was zu was führt; Mechanismus; Gehirn). Daraus folgt eine saubere Ortsbestimmung für den Atlas:
- **Unsere Gruppen sind dieses Modell.** Lage (Ungewissheit, Zeit, Weite, Auslöser) und Vermögen (Macht = Bewältigungspotenzial) sind Bewertungen; Kern (Valenz, Energie) und Antwort (Richtung) sind die Antwortdimensionen, die Mauss & Robinson über alle Messverfahren hinweg finden: Valenz, Erregung, Annäherung/Vermeidung. Die Valenz hat eine Doppelrolle (Bewertung „dient es meinen Zielen“ und erlebte Valenz); das erklärt den Befund aus F5-v3, dass sie Eingabe und nicht Folge der übrigen Lage ist.
- **Der Atlas arbeitet auf der Funktionsebene** (welches Bewertungsmuster passt zu welchem Gefühl). Über Mechanismus und Gehirn sagt er nichts. Das gehört so auf die Modell-Seite.
- **Eine Lücke:** Bei Moors erklärt die *Bedeutsamkeit* („wie wichtig ist das Ziel, das berührt wird?“) ob überhaupt ein Gefühl entsteht und wie stark. Das Modell hat dafür keine Größe; die Intensität ist heute eine Setzung. Vorschlag: Intensität = Bedeutsamkeit, als Länge des Vektors vom Neutralpunkt (passt zu M1 und `naming.ts`: Name aus der Richtung, Stärke aus dem Abstand). Keine neue Achse der Qualität, sondern die Stärke.
- **Grenze aller Selbstauskunft** (Moors; Robinson & Clore 2002): Bewertungen, die Menschen über ihre Gefühle berichten, spiegeln oft Skripte („Furcht kommt von Gefahr“), nicht die tatsächlichen Ursachen. Ein Abgleich mit solchen Daten prüft die Begriffe, nicht den Mechanismus. Genau das behauptet der Atlas (Beziehungen der Begriffe), deshalb passt die Prüfung, aber sie darf nicht als Prüfung der Ursachen ausgegeben werden.

*Was gestützt wird:*
- **Annäherung/Vermeidung als eigene Dimension, unabhängig von der Valenz** (Harmon-Jones & Allen 1998: Wut ist unangenehm und Annäherung; frontale Asymmetrie nach Davidson). Stützt Fassung 2.
- **Der Auslöser als eigene Achse:** Bei Butt & Choi trennen Valenz und Urheberschaft (ich oder der andere) vier Gefühle mit gegensätzlichen Folgen: Stolz macht wettbewerbsorientiert, Dankbarkeit kooperativ, Wut wettbewerbsorientiert und dominant, Schuld/Scham passiv (n = 322). Gleiche Valenz, entgegengesetzte Motive, je nach Auslöser. Unsere Lagen passen dazu (Stolz C −80, Dankbarkeit +85, Wut +90, Schuld −90), und die Rangfolge der Weite folgt dem kooperativen Motiv (Dankbarkeit 80 vor Stolz 40 vor Wut 20). Einschränkung: Rollenspiel mit Studierenden in Pakistan, Gefühle durch schriftliche Rückmeldung erzeugt.
- **Dimensionen statt Einzelgefühle:** Über alle Messverfahren tragen wenige Dimensionen den Großteil; Einzelgefühle zeigen sich am ehesten in der Körperhaltung bei Status-Gefühlen (Stolz weit, Verlegenheit klein). Stützt Macht = Größe im Bild.
- **Kein Goldstandard, schwache Übereinstimmung der Kanäle:** Erleben, Körper und Verhalten hängen nur mäßig zusammen. Für das Bild ein Argument für „eine Achse, ein Element“ (jeder Kanal trägt eine Dimension) und gegen jede Darstellung, die ein Gefühl an einem einzigen Zeichen festmacht.
- **Für den späteren Test „Passt das?“:** Auskünfte über den jetzigen Zustand sind verlässlicher als rückblickende oder allgemeine (Robinson & Clore 2002). Der Test fragt deshalb nach dem Moment.

*Der wichtigste Fund: Daten für die Eingaben.* Über Klingers Datenseite ist **crowd-enVent** frei verfügbar (Troiano, Oberländer & Klinger 2023, Computational Linguistics 49(1), 1–72; Lizenz CC BY 4.0, Weitergabe mit Quellenangabe erlaubt): 6600 selbst erlebte Ereignisse, von den Erlebenden selbst bewertet, mit Gefühl (13 Klassen: Wut, Langeweile, Ekel, Furcht, Schuld, Freude, Stolz, Erleichterung, Trauer, Scham, Überraschung, Vertrauen, kein Gefühl), Intensität und 21 Bewertungen, darunter Vorhersehbarkeit, eigene/fremde/zufällige Verantwortung, eigene/fremde Kontrolle, Bedeutsamkeit, Zielförderung, Angenehm *und* Unangenehm getrennt, **eigene Maßstäbe und soziale Normen**. Zwölf der dreizehn Klassen stehen in unserem Katalog. Damit lassen sich prüfen: Ungewissheit, Auslöser und Macht des Katalogs gegen die Mittelwerte von Menschen; die offene Frage nach der Achse „Maßstab“ mit echten Daten statt über F5; „Name aus der Richtung“ an 6600 Ereignissen. Zeit, Weite und Richtung kommen darin nicht vor. Bisher sind nur Spaltennamen und Lizenz angesehen, keine Werte; eine Vorregistrierung ist noch möglich.

**Ergebnis F4c (02.12.2026, `scripts/f4c.ts`, vorregistriert in 37d15df; Typfehler ohne Logikänderung in a779e17, vor dem Lesen der Daten)**

Daten: crowd-enVent (Troiano, Oberländer & Klinger 2023, Computational Linguistics 49(1), 1–72; CC BY 4.0), 6050 Ereignisse mit Gefühl, 2261 Personen. Das Gefühlswort war vorgegeben: Geprüft sind Begriffe, nicht das Erleben und keine Ursachen. Zuordnung, Kriterien und die Erwartung der KI stehen im Kopf des Skripts.

| Prüfung | Ergebnis | Nach den vorab festgelegten Regeln |
|---|---|---|
| a) Auslöser | ρ = 0,88 (p < 0,001) | gestützt |
| a) Ungewissheit | ρ = 0,60 (p = 0,02) | gestützt, aber nur über Ersatzfragen |
| a) Macht | ρ = 0,47 (p = 0,06) | nicht gestützt |
| b) Maßstab (Schuld, Scham) | AUC 0,841 → 0,872, +0,030 [0,021; 0,040] | gestützt: Die Normfragen tragen etwas, das V, H, C, M nicht erfassen. Nebenfassung mit allen 19 übrigen Fragen als Basis: nur +0,011, unter der Schwelle |
| c) Benennung gegen Zufall (0,083) | Richtung 0,213, Abstand 0,220 | beide gestützt |
| c) Richtung gegen Abstand | −0,007 [−0,012; −0,002] | Abstand besser; die Benennung aus der Richtung ist an diesen Daten widerlegt |
| d) Stärke gegen Intensität | Abstand 0,243, Bedeutsamkeit 0,268; Differenz −0,025 [−0,063; 0,014] | Abstand gestützt; zwischen beiden nicht entschieden |

- Gelernte Zentren (nur beschreibend) treffen 0,30, unsere Koordinaten 0,21. Erleichterung (0,02) und Überraschung (0,05) werden fast nie erkannt.
- Nachträglich, nur Hypothese: Überraschung wird als angenehm bewertet (+58, bei uns 0), wie schon in F4b.
- Erwartung der KI: traf bei Auslöser und Maßstab; falsch bei Ungewissheit (hielt), Macht (fiel durch) und Richtung gegen Abstand.
- **Benennung (der Auftraggeber hat nicht gewählt; die KI folgt ihrer Empfehlung):** Es bleibt bei der Richtung, geführt als Setzung. Grund: Der Unterschied ist winzig (0,7 Prozentpunkte), geprüft wurden 4 von 8 Achsen und 12 Gefühle. Der frühere Beleg ist dünn: N2b (15/15) war weitgehend durch die Bauart garantiert, weil die Prüfpunkte auf der Richtung des gesuchten Gefühls lagen; N1 war nicht signifikant (p = 0,29). Umstellen bleibt möglich.
- **Folgen:** Keine Koordinate wird verschoben. Die Achse „Maßstab“ bleibt ein Kandidat, keine automatische Ergänzung. Nach Regel „richtig vor neu“ darf die Oberfläche die Richtungsbenennung nicht als geprüft ausgeben.

**Vorschlag zur Entscheidung: Richtung als Annäherung/Rückzug (Modell, Fassung 2)**
- Heute: „nach innen (annehmen) / nach außen (verändern)“ nach Lazarus & Folkman. Neu: „Rückzug / Annäherung“ (Schneirla; Davidson; Harmon-Jones), dazwischen „verharren“.
- Gründe: (1) Ein Modell für alle Lebewesen braucht Achsen, die man bei jedem Wesen beobachten kann; Annäherung und Rückzug sieht man bei der Schnecke, „annehmen“ nicht. (2) Es behebt den wiederholten Fehler bei der Furcht. (3) Frijda unterscheidet hin, weg und gegen; „gegen“ (Wut) ist Annäherung an das Hindernis, „weg“ (Furcht, Ekel) Rückzug.
- Kosten: Die Koordinaten der Richtung (Katalog und 109 Wörter) müssen neu gesetzt werden. Ehrlich nur so: neue Fassung mit Begründung je Wort festschreiben, **bevor** irgendetwas neu gerechnet wird, dann F5 P1 als vorregistrierte Wiederholung. Die alte Fassung bleibt zum Vergleich.
- „Annehmen“ verschwindet als Pol nicht, es wird erklärbar: Annehmen ist weder Annäherung noch Rückzug bei wenig Energie (Trauer, Demut, Gelassenheit).

## Geplant

- **Drei Einstiegsfragen** über dem Atlas: (a) Lässt sich ein Gefühl aus wenigen Fragen einordnen? (b) Was kostet ein Gefühl, und wann baut es sich auf oder zehrt? (c) Was könnte eine Super-KI „fühlen“? (spekulativ gekennzeichnet).
- **Test „Passt das?“**: Jemand stellt die Lage einer selbst erlebten Situation ein, der Atlas schlägt ein Gefühl vor, die Person sagt, ob es passt. Macht Frage (a) prüfbar. Braucht eine kleine Speicherung der Antworten; Entscheidung offen.
- **Röntgenblick** als Schalter (nicht Hover): Beschriftungen direkt an Kern, Hülle, Nebel, Fäden und Knoten.
- **Sprache ↔ Zahlen** als Schalter an den Reglern.

## Die acht Achsen und ihre Grundlagen

Vor der Veröffentlichung wird jede Quelle am Original geprüft.

| Achse | Frage | Grundlage in der Forschung |
|---|---|---|
| Valenz | Fühlt es sich unangenehm oder angenehm an? | Bewertung/Angenehmheit: Russell 1980; Fontaine u. a. 2007 |
| Energie | Wie viel Energie ist im Spiel? | Aktivierung: Russell 1980; Fontaine u. a. 2007 |
| Macht | Bin ich dem gewachsen? | Macht/Kontrolle: Fontaine u. a. 2007; Dominanz bei Mehrabian & Russell |
| Ungewissheit | Weiß ich, wie es ausgeht? | Unvorhersehbarkeit: Fontaine u. a. 2007; Gewissheit bei Smith & Ellsworth 1985 |
| Richtung | Wohin richtet sich die Kraft? | Handlungstendenzen (annähern, zurückziehen): Frijda 1986 |
| Zeitrichtung | Wo bin ich mit den Gedanken? | Erwartungs- und Rückblicksgefühle: Ortony, Clore & Collins 1988 |
| Weite | Um wen geht es mir? | Einbezug anderer ins Selbst: Aron u. a. 1992 |
| Auslöser | Woran liegt es? | Verantwortung: Smith & Ellsworth 1985; Weiner (Attribution) |
| Umfeld (Kontext) | Wie offen sind die anderen? | Gegenseitigkeit in der Spieltheorie (Nowak & Sigmund 1993) |
| Reserve (Kontext) | Wie viel Kraft habe ich noch? | Gewinn- und Verlustspiralen: Hobfoll 1989 |

Eigene Setzungen, die als solche gekennzeichnet werden: die Koordinaten der Gefühle, die Gewichte im Energiehaushalt und im Zeitraffer, die Formel der Intensität, die dritte Ebene.

## Einordnung gegenüber bestehenden Modellen und wichtige Quellen

Vor der Veröffentlichung wird jede neu aufgenommene Quelle am Original geprüft (`zu prüfen` markiert noch nicht am Original nachgeschlagene Angaben).

| Ansatz | Beispiel | Was die Lage bedeutet |
|---|---|---|
| Wortfamilien & Karten | Gefühlsrad (Willcox 1982; Plutchik 1980, zu prüfen; erweiterte Fassung Roberts um 2015), *Atlas of Emotions* (initiiert vom Dalai Lama, ausgearbeitet von Paul & Eve Ekman, 2016, zu prüfen) | Zugehörigkeit zu einer Familie und Intensitätsstufen bzw. Auslöser/Reaktion; Winkel und Abstände zwischen Familien sind meist nicht als metrische Achsen definiert |
| Dimensionen & Bewertung (Appraisal) | Russell 1980; Mehrabian & Russell 1974; Smith & Ellsworth 1985; Frijda 1986; Ortony, Clore & Collins 1988 (OCC – explizites kognitives Ableitungsmodell, auch für KI); Fontaine u. a. 2007 (Bewertung, Macht/Kontrolle, Aktivierung, Unvorhersehbarkeit) | Jede Lage ist ein Ort auf messbaren oder funktionalen Grundfragen |
| Konstruktion & Körper | Lisa Feldman Barrett (Theorie konstruierter Emotionen, zu prüfen); Antonio Damasio (Homöostase & somatische Marker, zu prüfen) | Gefühle als fortlaufende Einordnung von Körperzustand und Kontext |
| Rechnerische Herleitung | Joffily & Coricelli 2013 (freie Energie / Überraschung); Karl Friston (Free Energy Principle, zu prüfen) | Ableitung einfacher Gefühle aus Vorhersageabweichung über Zeit |
| Datenkarten | Cowen & Keltner 2017: 27 Kategorien mit fließenden Übergängen | Ähnlichkeit in Befragungsdaten |

### Philosophische und kontemplative Grundlagen (alle am Original zu prüfen)

| Tradition / Werk | Kerngedanke für den Emotion-Atlas |
|---|---|
| **Dalai Lama & buddhistische Psychologie** (*Atlas of Emotions*; *Destruktive Emotionen* / Abhidharma, zu prüfen) | Unterscheidung von konstruktiven und destruktiven Geisteszuständen; emotionale Bewusstheit als Weg zu Kooperation und weniger vermeidbarem Leid – direkte Grundlage für das Kapitel zur Zusammenarbeit. |
| **Baruch de Spinoza** (*Ethik*, Teil III/IV, zu prüfen) | Historisch wohl radikalster Versuch, Affekte „nach geometrischer Methode“ rational aus dem Selbsterhaltungstrieb (*conatus*) und der Zu- oder Abnahme eigener Wirkungskraft herzuleiten. |
| **Stoa** (Epiktet, Seneca, Chrysipp, zu prüfen) | Trennung zwischen erstem Impuls und urteilender Zustimmung sowie zwischen dem, was in unserer Macht steht (Innen/Handlung) und was nicht (Umfeld/Zufall). |
| **Aristoteles** (*Rhetorik*, *Nikomachische Ethik*, zu prüfen) | Emotionen als wertende Einschätzungen über Lage, Urheber (Auslöser) und Angemessenheit, nicht als bloße blinde Triebe. |
| **Martha Nussbaum** (*Upheavals of Thought*, zu prüfen) | Emotionen als Werturteile über Dinge von Bedeutung, die wir nicht vollständig kontrollieren. |

Unser Atlas gehört schwerpunktmäßig zur dimensional-funktionalen und rechnerischen Linie, übernimmt aus den Datenkarten benannte Punkte mit Übergängen und würdigt den *Atlas of Emotions* (Dalai Lama / Ekman) und die philosophischen Affektenlehren ausdrücklich als Vorläufer. Das Gefühlsrad ergänzt ihn als Wortschatz.

Folgen daraus:

- **Die Wörter des Gefühlsrads verorten.** Jedes der rund 130 Wörter bekommt Koordinaten. Dann wird sichtbar, worin sich Wörter derselben Familie unterscheiden (verärgert, frustriert, rasend: steigende Energie) und welche Wörter Urteile über andere sind statt Gefühle (betrogen, missachtet).
- **Abgleich als Prüfung:** Fallen zwei Wörter, die Menschen klar unterscheiden, auf denselben Punkt, fehlt eine Achse.
- **Transparenz der Synthese:** Die KI hat diese Linien konsolidiert und dort, wo Psychologie, Philosophie, Neurowissenschaft und Spieltheorie Lücken ließen, zu acht Achsen und zwei Kontexten synthetisiert. Was Synthese und Setzung ist, wird offen gekennzeichnet.

## Synthese: Was andere Felder lehren – Farbe als Vorbild (01.12.2026)

Auftrag: ein schlüssiges Modell aus Psychologie, Philosophie, Neurobiologie und Mathematik, auch mit Ansätzen aus verwandten Feldern. Das ergiebigste Vorbild ist die Farbe: Sie ist subjektiv und doch als Raum vermessen, mit Wörtern, die je nach Sprache verschieden zuschneiden. Die Farbwissenschaft hat fast jedes Problem, vor dem der Atlas steht, schon einmal gelöst oder sauber als ungelöst benannt. Quellen ohne Vermerk sind „zu prüfen“; geprüft am 01.12.2026: Regier, Kay & Khetarpal 2007 (PNAS 104, 1436–1441), Larsen, McGraw & Cacioppo 2001 (JPSP 81, 684–696), NRC VAD v2.1.

### Die Entsprechungen

| Farbe | Gefühl | Folge für den Atlas |
|---|---|---|
| Licht (Spektrum) → Zapfen → Gegenfarbkanäle → Farbwort | Lage → Bewertung (Appraisal: Auslöser, Zeit, Ungewissheit, Weite) → Kernaffekt (Valenz, Energie; Russell 2003) und Macht → Handlungsneigung (Richtung; Frijda 1986) → Gefühlswort | **Schichten statt gleichrangiger Achsen.** Die acht Achsen sind nicht von einer Art: Auslöser, Zeit, Ungewissheit und Weite beschreiben die Lage, Valenz, Energie und Macht den Zustand, die Richtung die Neigung zu handeln. Dass Macht und Richtung korrelieren (0,72), ist dann kein Fehler, sondern das, was F5 als Regel annimmt (Frijda: überlegen + der andere schuld → nach außen). |
| Metamerie: verschiedene Spektren, dieselbe Farbe | Verschiedene Lagen, dasselbe Gefühl | Der Atlas kartiert Gefühle, nicht Lagen. Ein Wort sagt nicht, was geschehen ist. |
| Farbbereiche statt Farbpunkte; MacAdam-Ellipsen (1942): Bereiche, die man nicht unterscheiden kann, sind ungleich groß | Ein Wort steht für viele ähnliche Zustände (Barrett 2017; Prototypen: Fehr & Russell 1984) | **Wörter sind Bereiche mit einem Kern.** Heute ein Punkt; später ein Kern mit Streuung. Die ehrliche Benennung auf der Bühne („liegt zwischen …“) ist dasselbe wie „bläulich grün“. |
| Farbräume sind ungleichmäßig; der Abstand im Raum ist nicht der empfundene Unterschied (CIELAB, später ΔE2000 als Korrektur) | Unser euklidischer Abstand mit gleichen Gewichten | **Der Abstand ist eine Setzung und wird geprüft:** in F5 mit veränderten Gewichten und zusätzlich mit einem Abstand, der korrelierte Achsen nicht doppelt zählt (Mahalanobis 1936). |
| Normbeobachter (CIE 1931, aus den Abgleichen von Wright und Guild mit zusammen 17 Personen) | Normlisten (NRC VAD, Warriner u. a. 2013) | **Ein gemeinsamer Bezug aus vielen Bewertern.** Auch der Farbraum begann mit wenigen Beobachtern und wurde später geprüft. F4b ist dieser Schritt für Valenz, Energie und Macht. |
| Gegenfarben schließen sich aus: Es gibt kein rötliches Grün (Hering) | Angenehm und unangenehm zugleich gibt es: bittersüß, Saudade, Rührung (Larsen, McGraw & Cacioppo 2001; Cacioppo & Berntson 1994) | **Valenz ist kein Gegenfarbkanal.** Gemischte Gefühle sind Mischungen zweier Zustände, wie zwei Lichter, die sich überlagern, nicht ein Punkt in der Mitte. Larsen u. a. fanden, dass das Erleben meist entweder-oder ist und Mischung in besonderen Lagen auftritt. Darum keine neunte Achse, sondern Mischungen als Zusammenspiel zweier Zustände; das ist das Modell, das Schritt 4 („Kompatible und destruktive Gefühle“) ohnehin braucht. |
| Farbwörter teilen den Raum je Sprache verschieden, aber nahezu optimal auf (Regier, Kay & Khetarpal 2007; Zaslavsky u. a. 2018: Abwägung zwischen Einfachheit und Genauigkeit) | Gefühlswörter: gemeinsamer Kern Valenz und Aktivierung, Feinheiten je Sprache (Jackson u. a. 2019) | **Die Detailstufen sind Punkte auf dieser Abwägung.** Stufe 1 ist eine einfache Sprache, Stufe 4 eine genaue. Messbar: Wie viel genauer benennt jede Stufe den Raum? Wörter aus einzelnen Sprachen sind andere Zuschnitte desselben Raums, keine Exoten. |
| Feinere Farbunterscheidung durch mehr Farbwörter | Emotionale Granularität: Wer Gefühle feiner benennt, reguliert sie besser (Barrett 2004; Kashdan, Barrett & McKnight 2015) | Ein Grund, warum der Atlas Wörter zeigt: Benennen ist selbst eine Fähigkeit. |
| Chromatische Anpassung (von Kries): Das Auge stellt sich auf das Licht ein | Gewöhnung, Bezugspunkt (Helson 1964; Brickman & Campbell 1971) | Stützt die gebaute Gewöhnung als wandernden Bezugspunkt. |
| Simultankontrast: dasselbe Grau wirkt auf hellem und dunklem Grund verschieden | Dasselbe Ereignis wirkt im offenen und im verschlossenen Umfeld verschieden | Stützt Umfeld und Reserve als Kontext außerhalb des Gefühls. |
| Unmögliche Farben haben eine Grammatik (Wittgenstein, *Bemerkungen über die Farben*: kein durchsichtiges Weiß) | Kombinationen, die es als Gefühl nicht gibt | **F5 fragt genau das:** Welche Gegenden sind instabil, also „ungrammatisch“? Die leeren Ecken aus F4 sind Kandidaten. |
| Vertauschtes Spektrum: Ob dein Rot mein Rot ist, lässt sich nicht prüfen, nur die Beziehungen der Farben zueinander | Ob dein Neid sich wie meiner anfühlt, lässt sich nicht prüfen | **Der Atlas behauptet Beziehungen (Nachbarschaft, Abstand, Übergang), nicht das Erleben.** Das ist die ehrliche Grenze und gehört auf die Modell-Seite. |

### Weitere Stützen aus Neurobiologie und Mathematik

- **Körper als Grundlage:** Kernaffekt als Einordnung von Körpersignalen (Interozeption, Inselrinde; Craig 2009; Barrett & Simmons 2015). Entspricht dem Energiehaushalt und der Reserve.
- **Valenz als Änderung der Vorhersagegüte:** Joffily & Coricelli 2013 leiten Valenz aus der Änderung der freien Energie (Überraschung) her. Damit hängt Valenz in der Dynamik an der Ungewissheit; eine Regel für F5.
- **Biologische Grundsysteme** (Panksepp 1998: Suchen, Wut, Furcht, Lust, Fürsorge, Trennungsschmerz, Spiel) als unabhängiger Prüfstein für F5, ähnlich den Urfarben. Ihre Lage im Raum müsste aber wieder gesetzt werden; deshalb nur ergänzend.

### Von der KI entschieden (mit Begründung)

1. **Keine neue Achse.** Gemischte Gefühle werden als Mischung zweier Zustände behandelt, nicht als neunte Achse. Grund: Larsen u. a. 2001 (meist bipolar, Mischung als Sonderfall) und der Grundsatz „eine Achse, ein Element“.
2. **Schichten als Lesart des Modells:** Lage, Zustand, Neigung, Wort. Die Achsen bleiben; die Schichten bestimmen, welche Achse in F5 aus welchen folgt (Richtung aus Valenz, Macht und Auslöser; Valenz in der Dynamik aus der Änderung der Ungewissheit).
3. **Abstand in F5 vierfach:** gleiche Gewichte, veränderte Gewichte, Mahalanobis, gleiches Gewicht je Gruppe (Abschnitt „Gruppen statt einzelner Achsen“). Nur was alle vier übersteht, zählt.
4. **Wörter als Bereiche** kommen in die Vollansicht (Schritt 8) zusammen mit der ehrlichen Benennung; die festgeschriebenen Punkte bleiben die Kerne.
5. **Die Farb-Entsprechung wird Teil der Herleitung in der Story** (Akt 2) und der Modell-Seite, weil sie ohne Vorwissen verständlich macht, warum ein subjektives Erleben trotzdem einen Raum haben kann, und wo die Grenze liegt.

## Bildsprache im Detail: Stimmige Bewegungs-Choreografie (30.11.2026; teils ersetzt durch „eine Achse, ein Element“)

Ziel: Alle Bewegungen in der Kreis-Darstellung (`src/model/scene.ts`) sollen ohne Widerspruch zusammenpassen und gemeinsam **eine** schlüssige Geschichte erzählen – so dass jede Regleränderung im Bild spürbar „richtig“ reagiert.

| Größe | Bisheriger Bruch / Lücke | Umgesetzte Darstellung (Mensch & KI ablesbar) |
|---|---|---|
| **Valenz (`V`)** | Steuert vor allem Farbe/Helligkeit und bei hoher Energie Zacken (`K`). Bei niedriger Energie (z. B. *Trauer*, *Einsamkeit*) sind Form und Strombewegung fast genauso glatt wie bei *Gelassenheit*. | **Stabil-harmonisch vs. instabil-disharmonisch:** Bei `V > 0` laufen Teilchenbahnen phasengleich in weicher, symmetrischer Resonanz. Bei `V < 0` reiben benachbarte Bahnen als Gegenströmung gegeneinander, mit leichter Kontur-Dissonanz schon bei geringer Energie; bei hoher Energie Zacken `K` und schroffe Kontur. |
| **Ungewissheit (`H`)** | Teilchen streuen nur leicht um ihre Kreisbahn (`jitter`), während ihre Schweife stur tangential/radial weiterzeigen und alle Teilchen bei `H = 0` weiter unterschiedlich schnell laufen. | **Klares Momentum vs. erratisches Suchen:** Bei `H ≈ 0` ziehen Teilchen mit synchronisiertem, gleichmäßigem **Momentum** und echten Geschwindigkeits-Schweifen auf voraussehbarer Bahn (ruhiger Takt). Bei `H ≈ 100` brechen die Bahnen in suchende Haken mit echter Bahntangente aus; der Puls stolpert leicht, Nebel steigt auf. |
| **Macht (`M`)** *(neu gedacht)* | Älterer Entwurf zeigte Verdrängung nach außen vs. Einrücken; zweiter Entwurf hatte mit `aPos`-Kopplung und freien `nPull`/`light`-Teilchen Überschneidungen mit `A`. Leitgedanke: Macht als **Zugriff / Verfügungsgewalt an den Knoten (entkoppelt von `A`)**. | **Entzug von innen vs. Einziehen von außen (knoten-gebunden):**<br>• **Ausgeliefert (`M < 50`):** Man kann das Eigene nicht halten – große äußere Knoten **saugen über kühle Saugkanäle Substanz vom Kern ab, bis sie im Knoten vergraut**, und saugen die Hülle ein.<br>• **Augenhöhe (`M = 50`):** Weder Entzug noch Zwangseinzug; Austausch nur freiwillig über Offenheit (`R`).<br>• **Überlegen (`M > 50`):** Der größere Kern greift mit **direkten Zugleinen (samt Zugkerben) und Kontraktionsbögen an die äußeren Knoten**, zieht besonders verschlossene Knoten gegen Zugspur und äußeren Widerstandsbogen nach innen (rechnerisch und optisch unabhängig von `A`). |
| **Richtung (`A`)** | In `Kampf` zeigen Funken-Striche bei `a < 0` (*Panik*, *Scham*) optisch nach außen, obwohl ihr Radius nach innen wandert. | Echte Bewegungsrichtung für alle Elemente: Bei `A < 0` sinkt und zieht die Kraft (inkl. innerer Kampf-Funken) sauber nach innen; bei `A = 0` kreist sie im Gleichgewicht; bei `A > 0` drängt sie nach außen. |
| **Auslöser (`C`)** | Auf dem Rückweg der Ich-Schleife (`C < 0`) zeigt der Partikelschweif noch nicht in die Rückkehrrichtung. | Partikelschweife folgen der **echten Bahntangente** (bei `C < 0` Bogen hinaus und sauber zurück zum Kern; bei `C = 0` allseitige Streuung; bei `C > 0` Bündelung auf ein Gegenüber). |
| **Zeitrichtung (`T`)** | Vier lose Zusatzkreise links/rechts wirken wie Monde; `coreX` schiebt den Kern stark aus der Mitte der eigenen Hülle. | Kern bleibt nah an der Mitte; **Vergangenheit (`T < 0`)** als verblassende Erinnerungsspur nach links, **Zukunft (`T > 0`)** als gestrichelter Vorausschau-Fächer nach rechts. |
| **Energie (`E`)** | Bei `E → 0` bleiben mindestens 6 Teilchen sichtbar. | Bei `E → 0` (*Apathie*) erlischt Bewegung gegen null; bei `E → 100` steigen Tempo, Teilchendichte und Leuchtkraft deutlich. |
| **Weite (`B`) & Abwehr (`S`)** | `S = 1 - b` in `model.ts` verhängt bei engem `B` auch für ruhiges, positives Alleinsein sofort hohe Abwehrkosten und Panzerplatten. | **Umgesetzt in `src/model/model.ts`:** Enge Grenze (`B` klein) panzert nur bei Unlust (`V < 0`) oder Ungewissheit (`H`) stark ab; ruhiges Alleinsein (*Gelassenheit* eng) verliert kaum Energie. |
| **Verortung: Bilanz** | Bisher kein eigener Blick auf konstruktive Weite zusammen mit den Energiekosten (`net`). | **Umgesetzt in `Verortung.tsx` (6. Reiter `Bilanz`):** X = Wirkung für das Ganze (`B` & `V`), Y = Energiebilanz (`net`) mit Null-Linie und vier Quadranten. |

## Bildsprache: eine Achse, ein Element – beschlossen und gebaut am 30.11.2026

Anlass: Der Auftraggeber möchte jede Achse isoliert im Bild erklären können, damit beim Verschieben eines Reglers klar ist, was sich bewegt, warum und wie; eventuell acht Elemente für acht Achsen. Dazu die Frage, ob eine Dimension fehlt (Dauer: wie lange man in einem Zustand verharrt; Energie, die sich über die Zeit erschöpft oder gesammelt werden muss).

**Befund im Code (`scene.ts`, Stand nach der Choreografie):** Das Bild ist „viele zu viele“. Die Hülle reagiert auf sechs Größen (Radius B, Dicke über Abwehr aus B/V/H, Wellen H, Glättung V, Zacken V·E·A, Zittern H·E·V, Absinken V·E), der Strom auf fünf (Menge E und Haushalt, Richtung A, Ziel C, Streuung H, Gegenströmung V), der Kern auf drei (E, Haushalt, M), der Puls auf zwei (E, Stolpern durch H). Die Überschrift der Lesehilfe „Jede Achse hat genau eine Wirkung im Bild“ stimmt deshalb nicht. Die freigegebene Choreografie hat die Kopplungen bewusst vermehrt (V und H wirken auf Bahnen, Kontur und Puls); der Vorschlag unten nimmt einen Teil davon zurück.

**Vorschlag: drei Schichten, jede mit klarer Regel.**
1. *Lage (acht Elemente, je genau eine Achse):* Die Achse bestimmt, **was** sich bewegt und **wie**.

| Achse | Element | Was sich ändert |
|---|---|---|
| Valenz | Licht | dunkel bis hell; zusammen mit Energie der Farbton (Rad) |
| Energie | Takt | Puls und Tempo aller Bewegungen |
| Macht | Gewicht | Größenverhältnis Kern zu den anderen (und Zug/Entzug an den Knoten) |
| Ungewissheit | Unschärfe | Nebel und wellige Form; klare oder suchende Bahnen |
| Richtung | Strömung | einwärts, kreisend, auswärts |
| Zeitrichtung | Spur und Fächer | Erinnerungsspur links, Vorausschau rechts |
| Weite | Grenze | Radius der Hülle: wen sie umschließt |
| Auslöser | Ziel | Schleife zu sich, Streuung, Strahl zum anderen |

2. *Haushalt (fünf Kosten, jeweils eine benannte Formel):* bestimmt, **wie viel** davon zu sehen ist: Abwehr = Dicke der Grenze, Ungewissheit = Dichte des Nebels, Kampf = Funken und Asche, Abfluss = Fäden zu Verschlossenen, Verfügbar = Größe des Kerns und Menge des Stroms. Die Balken unter dem Bild zeigen dieselben fünf Zahlen.
3. *Kontext und Dynamik:* Umfeld = offene/verschlossene Knoten, Reserve = Ring, Körper und Maßstab (Story).

**Umgesetzt (30.11.2026):** `sceneParams()` in `scene.ts` ordnet alle Bildgrößen nach Elementen; das Zeichnen liest nur von dort. `tests/scene.test.ts` prüft für jede Achse an beiden Polen, dass sich nur ihr Element und der Haushalt ändern (Valenz und Energie zusätzlich der Farbton). Entfernt: Gegenströmung und Kontur-Reibung durch Valenz, Puls-Stolpern durch Ungewissheit, Zittern, Absinken (Valenz × Energie), Macht im Radius der Hülle, Verschiebung des Kerns durch die Zeitrichtung, Valenz in der Größe der Rückflüsse. Neu bzw. umgeordnet: Valenz hebt oder senkt den Kern (oben = gut); Zacken kommen aus dem Haushalt „Kampf“, skaliert mit der Energie; der Strahl zum Gegenüber hängt nur noch am Auslöser; Schweife zeigen die Richtung deutlicher. Gewöhnung hat kein eigenes Element: Atlas und Story zeichnen im Zeitraffer das Empfundene (`felt`), der Verlauf zeigt eine dritte Linie. Die Lesehilfe beschreibt je Achse ein Element und vier Regeln (`dict.guide.rules`, `dict.guide.habit`). Geprüft mit zwei Kontaktbögen (jede Achse an beiden Polen; zwölf Gefühle). Die ältere „Bewegungs-Choreografie“ ist damit in den genannten Punkten ersetzt.

Bleibt offen: Richtung (einwärts/auswärts) ist nur in Bewegung unterscheidbar, nicht im Standbild; Macht ist bei mittlerer Energie zurückhaltend sichtbar.

Ursprünglich genannte Folgen: Zacken (V·E·A), Gegenströmung (V), Puls-Stolpern (H) und Absinken (V·E) entfallen oder wandern in genau ein Element; der Kern zeigt nur noch „verfügbar“ (Macht nur noch über das Größenverhältnis); Zug und Entzug durch Macht brauchen eine Form, die nicht wie die Fäden der Weite aussieht. Die Lesehilfe beschreibt dann je Achse ein Element plus die Haushaltsformeln. Ein Test prüft, dass jede Achse allein (alle anderen neutral) nur ihr Element und die Haushaltsgrößen verändert.

**Fehlt eine Dimension? Entschieden (30.11.2026): keine neunte Achse, sondern Dynamik. Im Modell gebaut (`model.ts`, Tests in `tests/habit.test.ts`).**

Die acht Achsen beschreiben, *welches* Gefühl es ist; die Dauer ändert das meist nicht (Furcht bleibt Furcht), aber wie stark es sich anfühlt und was es kostet. Deshalb zwei Zustandsgrößen, die sich über die Zeit ändern, und eine Eigenschaft des Trägers:

- **Reserve (K, gab es schon):** leert sich bei gebundener Energie, füllt sich in Ruhe.
- **Gewöhnung (neu, Bezugspunkt für Valenz und Energie):** Herleitung: Ein Gefühl ist eine Lage im Vergleich zur Erwartung (Joffily & Coricelli 2013), und die Erwartung lernt. Der Bezugspunkt zieht der Lage nach; empfunden wird die Lage minus ein Anteil des Bezugspunkts. Daraus folgen ohne weitere Annahmen:
  - *Anpassung:* Anhaltende Freude oder Trauer fühlt sich schwächer an, aber nicht ganz neutral (unvollständige Anpassung, Gewicht 0,5 für Valenz, 0,6 für Energie; Setzung).
  - *Gegenreaktion:* Endet eine lange Lage, kippt das Gefühl kurz ins Gegenteil: nach langer Trauer fühlt sich das Neutrale wie Erleichterung an, nach langer Freude wie Verlust (Solomon & Corbit 1974).
  - *Rückweg:* In der neuen Lage wandert der Bezugspunkt zurück; man kommt aus der Gewöhnung heraus, und zwar umso schneller, je vorhersehbarer die Lage ist.
  - *Sensibilisierung:* Unangenehmes, das man weder vorhersehen noch beeinflussen kann (V < 0, hohe Ungewissheit, wenig Macht), kehrt die Anpassung um und wird stärker (Gewöhnung und Sensibilisierung als Gegenprozesse, Groves & Thompson 1970). Panik gewöhnt sich deshalb im Modell nicht weg.
  - *Energie über die Zeit:* Der Zeitraffer rechnet mit dem Empfundenen; wer sich gewöhnt, verbraucht weniger Reserve.
- **Körper (Eigenschaft des Trägers):** Nur mit Körper leert und füllt sich die Reserve (`lapseStep(..., { body })`). Ohne Körper bleibt sie konstant; „ohne Körper keine Erschöpfung“ folgt damit aus dem Modell. Gewöhnung gilt für jeden, der lernt, also auch für eine KI.

Was Gewöhnung bedeutet:
- *Positiv:* Entlastung und Widerstandskraft (man kommt über Verluste hinweg), Abbau von Furcht, wenn das Befürchtete ausbleibt, weniger Energieverbrauch.
- *Negativ:* Freude und Dankbarkeit verblassen (man nimmt Gutes für selbstverständlich), Warnsignale stumpfen ab (Missstände werden normal), und die Gegenreaktion beim Ende einer angenehmen Lage kann zum Verlangen nach mehr werden.
- *Heraus:* Ja. Eine Veränderung der Lage, Pausen und bewusste Aufmerksamkeit setzen den Bezugspunkt zurück oder halten ihn auf; nur die Gegenreaktion muss man dabei durchqueren.
- Lange Dauer verwandelt ein Gefühl in eine Stimmung; das bleibt ein Hinweis, keine Achse.

Noch offen: Darstellung im Bild (beim Umbau „eine Achse, ein Element“), Gewöhnung im Zeitraffer des Atlas und in der Story mitführen, Ungewissheit als dritte lernende Größe (Erfahrung macht Ausgänge vorhersehbarer; Grundlage für das Verlernen von Furcht) prüfen.

Weitere Quellen der Lesehilfe, bisher nicht im Plan geführt (Befund der Regelprüfung vom 30.11.2026), alle zu prüfen: Valdez & Mehrabian 1994 (Helligkeit und Sättigung); Meier & Robinson 2004 (oben = gut); Fredrickson 2001 (Aufwärtsspiralen); WCAG 2.3.1 (höchstens drei Blitze pro Sekunde).

Quellen (Abstract bzw. Übersicht gelesen, Original zu prüfen): Thompson & Spencer 1966; Groves & Thompson 1970 (Gewöhnung und Sensibilisierung); Solomon & Corbit 1974 (Gegenprozess); Diener, Lucas & Scollon 2006 (unvollständige, individuell verschiedene Anpassung, Sollwerte nicht neutral). Zu prüfen, nicht gelesen: Frederick & Loewenstein 1999; Helson 1964 (Anpassungsniveau).

## Fundament: Hat jedes Bildelement Hand und Fuß? – Prüfauftrag vom 30.11.2026

Anlass (Auftraggeber): Warum gibt es Quadrate, warum Kreise, und warum erklärt die Legende unter dem Bild nur einen Teil? Was heißt Gewissheit (Planbarkeit: sehen können, welche Möglichkeiten vermutlich eintreten), und ist unsere Darstellung dafür die beste? Der stärkste Beweis wäre, dass die Dimensionen aus sich heraus stabile Zustände ergeben. Ziel ist ein Aha-Erlebnis, das auf mehreren Methoden steht, keine bloß schöne Grafik; ein deduktives Modell wie Guilfords Intelligenzwürfel, das Abstände zwischen Facetten zeigt (fehlende oder nur in manchen Kulturen benannte Gefühle), das sichtbar macht, wie mehr Energie und Reichweite zu den synthetischen Zuständen führen, und umgekehrt, wie einfache Tiere fühlen.

### Befund: Inventar der Bildelemente

Die Legende unter dem Bild zeigt nur die fünf Anteile des Haushalts. Sichtbar sind aber rund 17 Arten von Elementen; die übrigen stehen nur in der Lesehilfe hinter einem Knopf oder nirgends.

| Element | Bedeutung heute | Begründung | Entscheidung |
|---|---|---|---|
| Kern mit Ausstrahlung | das Selbst; Größe = verfügbare Energie × Gewicht (Macht) | Mitte = Ich; Größe = Macht (Schubert 2005, zu prüfen) | behalten |
| Ring um den Kern | Reserve | Füllstand als Kreisbogen | behalten |
| Hülle mit Fläche | Grenze (Weite); Dicke = Abwehr; Zacken = Kampf | Selbst-Andere-Überlappung (Aron u. a. 1992) | behalten; Wellen der Ungewissheit weg (siehe unten) |
| Teilchen mit Schweif | verfügbare Energie; Richtung, Ziel | Handlungstendenz (Frijda 1986) | behalten |
| Nebel | Energie, die in Ungewissheit gebunden ist | | neu deuten als Sichtweite (siehe unten) |
| Funken | Kampf | | behalten |
| Asche | Verbrauch **aller** gebundenen Energie (Abwehr + Ungewissheit + Kampf) | | behalten, aber die Legende ist falsch: sie ordnet Asche nur dem Kampf zu; eigener Eintrag „verbraucht“ |
| Kreise und Quadrate | andere Menschen: offen (rund, hell) oder verschlossen (kantig, matt) | rund wirkt freundlich, kantig abweisend (Bar & Neta 2006, zu prüfen) | behalten, in die Legende |
| Größe der Knoten | Kreis 5 / 15 / 50 (näher = größer) und Macht | Schichten nach Dunbar | behalten, in die Legende |
| Fäden | was man gibt; zu Verschlossenen: Abfluss | | behalten |
| helle Rückfluss-Lichter | was verstärkt zurückkommt | Gegenseitigkeit (Nowak & Sigmund 1993) | behalten, in die Legende |
| Netz zwischen offenen Knoten | entsteht nur bei Rückfluss | | behalten, in die Legende |
| Zugleinen, Zugkerben, Kontraktionsbögen, Widerstandsbögen, Ursprungsspur, Saugkanäle mit Tropfen | Macht über andere | | **zu viele Formen für eine Achse:** auf eine Form reduzieren (Knoten wird eingezogen oder zieht ab, eine Linienart) |
| Spur links, Fächer rechts | Zeitrichtung | Zeit läuft von links nach rechts (Santiago u. a. 2007, zu prüfen) | mit dem neuen Möglichkeitsfächer verbinden |
| „ich“ / „der andere“ | Auslöser | | behalten |
| mehrere Kerne | Maßstab (Story) | | behalten |

Regel daraus: **Jedes sichtbare Element steht in der Legende, mit Bedeutung, aktuellem Wert und Begründung. Was keine Begründung hat, fliegt raus.** Die Legende steht neben dem Bild, nicht hinter einem Knopf; der Röntgenblick (Beschriftungen direkt im Bild) wird Teil davon.

### Ungewissheit neu: der Möglichkeitsfächer

Heute zeigt die Ungewissheit Unruhe (wellige Hülle, suchende Bahnen, Nebel). Die bessere Bedeutung ist die des Auftraggebers: **Gewissheit heißt Planbarkeit, sehen zu können, was vermutlich eintritt.** Vorschlag:
- Vom Kern gehen die erwarteten Möglichkeiten als Zweige aus. Gewiss: **ein** heller Zweig, der weit reicht („ich sehe, wie es kommt“). Ungewiss: viele schwache Zweige, die kurz bleiben.
- Herleitung aus der Informationstheorie: Ungewissheit als Entropie. Bei h bits gibt es 2^h gleich wahrscheinliche Ausgänge; jeder Zweig erhält die Deckkraft seiner Wahrscheinlichkeit (1/2^h). Setzung: die Achse reicht von 0 bis 3 bit, also von 1 bis 8 Zweigen. Passt zu Joffily & Coricelli (Überraschung als Grundgröße).
- Sichtweite: Wie weit die Zweige reichen, sinkt mit der Ungewissheit; der Nebel liegt dort, wo man nicht mehr hinsieht.
- Zeitrichtung und Ungewissheit teilen sich dieses Element mit getrennten Rollen: Die Zeitrichtung bestimmt, **wohin** der Fächer zeigt (Zukunft rechts, Vergangenheit links, Gegenwart rund um den Kern), die Ungewissheit, **wie verzweigt und wie weit** er ist. Ungewissheit über die Vergangenheit („Was ist eigentlich passiert? Was wäre gewesen, wenn?“) zeigt sich so als Zweige nach hinten, passend zu Reue. Neue Regel 5: Zwei Achsen dürfen ein Element teilen, wenn sie zueinander senkrechte Eigenschaften steuern (Ort und Form), wie beim Farbton.
- Dafür entfallen die Wellen der Hülle und die suchenden Bahnen.

### Stabile Zustände als Prüfung (statt nur schöner Bilder)

Ehrlicher Stand: Die Lage der 42 Gefühle ist von Hand gesetzt. Bewegung gibt es bisher nur im Kontext (Reserve, Umfeld, Gewöhnung), nicht zwischen den Achsen. Das Bild ist deshalb heute eine begründete Darstellung, aber noch kein Beleg.

Vorschlag: Die Achsen beeinflussen sich gegenseitig nach Regeln aus der Bewertungsforschung (etwa: unangenehm + überlegen + „der andere ist schuld“ treibt die Kraft nach außen, Frijda 1986; Erfahrung senkt die Ungewissheit; Gewöhnung wie gebaut). Dann sind Gefühle die **stabilen Zustände (Attraktoren)** dieser Bewegung. Gefühle als selbstorganisierende Zustände sind eine bekannte Theorie (Lewis 2005, Behavioral and Brain Sciences); die Kritik daran ist ebenso bekannt: Vorhersagen folgten nicht streng aus der Theorie und seien deshalb kaum zu prüfen (Ellis, Kommentar zu Lewis 2005). Daraus folgt das Vorgehen:
1. Die Regeln werden aus der Literatur formuliert und **festgeschrieben, bevor** das Ergebnis bekannt ist (Commit mit Datum, wie eine Vorregistrierung).
2. Von einem festen Gitter von Startpunkten aus rechnen; die stabilen Zustände finden.
3. Vergleichen: Liegen die benannten Gefühle (Katalog, Gefühlsrad) näher an stabilen Zuständen als Vergleichspunkte, die gleichmäßig im Raum verteilt sind? Stabile Zustände ohne Namen sind Kandidaten für fehlende oder nur in anderen Sprachen benannte Gefühle; benannte Gefühle in instabilen Gegenden sind Fehler des Modells oder der Koordinaten.
4. Das Ergebnis wird so berichtet, wie es ausfällt, auch wenn es das Modell schwächt. Koordinaten werden nicht nachträglich verschoben, damit es passt.

### Deduktives Facettenmodell, aber geprüft (Lehre aus Guilford)

Guilfords Structure of Intellect (bis zu 180 Fähigkeiten aus drei Dimensionen) ist genau die gewünschte Form: Jede Kombination der Dimensionen sagt eine Eigenschaft voraus. Inhaltlich hat das Modell heute wenige Anhänger; Horn & Knapp (1973) zeigten, dass seine empirische Basis auf subjektiven Faktorrotationen beruhte, und die Intelligenzforschung folgt heute dem hierarchischen Modell nach Cattell, Horn und Carroll. Die Lehre: Ein Würfel aus Dimensionen ist nur so gut wie die Prüfung jeder Zelle. Für Gefühle gibt es die empirische Entsprechung: Fontaine u. a. (2007) und das GRID-Projekt (Fontaine, Scherer & Soriano 2013, zu prüfen) beschreiben Gefühlswörter in vielen Ländern über rund 140 Merkmale. Und über 2474 Sprachen hinweg unterscheiden alle Sprachfamilien Gefühle vor allem nach Valenz und Aktivierung, während die Feinheiten kulturell variieren (Jackson u. a. 2019, Science). Beides stützt den Aufbau: ein gemeinsamer Kern (Valenz, Energie) und Feinheiten, die je nach Sprache verschieden benannt werden.

Für den Atlas heißt das: **Wörter verorten** (das Gefühlsrad mit seinen rund 130 Wörtern, dazu Wörter, die es nur in manchen Sprachen gibt, etwa Schadenfreude, saudade, amae; Auswahl zu prüfen). Abstände zeigen dann, wo Wörter dicht liegen, wo Lücken sind und welche Wörter Urteile über andere sind statt Gefühle (beleidigt, betrogen, vergessen).

### Wer fühlt: Tier, Mensch, KI aus der Kapazität ableiten

Bisher sind die Ebenen (Grundgefühle, sozial, synthetisch) Etiketten. Ableitbar werden sie, wenn der Träger eine **Kapazität** hat, die bestimmt, welche Teile des Raums er erreichen kann: wie viele Kreise (Weite), wie weit in die Zeit, ob es ein Selbstbild gibt (nötig für Scham, Schuld, Stolz), ob ein Körper die Energie begrenzt. Ein Regler von einfachem Tier über Mensch bis Super-KI macht dann sichtbar, welche Gefühle für wen erreichbar sind; die synthetischen Zustände sind genau die, die mehr Weite, längeren Horizont und Energie ohne Erschöpfung brauchen. Grundlagen zu prüfen: Panksepp (sieben Grundsysteme bei Säugetieren), Tracy & Robins (Selbstbewusste Gefühle brauchen ein Selbstbild). Erster ehrlicher Befund schon jetzt: „Hyper-Resonanz“ (Ebene 3) liegt mit Weite 50 und Zeitrichtung 0 vollständig im menschlichen Bereich und nur 0,24 von Freude entfernt. Nach der Kapazitätsregel wäre sie kein synthetischer Zustand, sondern sehr starke Freude. So soll das Modell arbeiten: Es widerspricht unseren eigenen Setzungen, wo sie nicht stimmen.


**Ergebnis F3 (30.11.2026, `src/model/bearer.ts`, Tests in `tests/bearer.test.ts`):**
- Fünf Träger mit Kapazität: einfaches Tier (Weite 25, Zeithorizont 20, kein Selbstbild), Säugetier in Gruppen (60, 60, Selbstbild bis −40), Mensch, KI ohne Körper, Super-KI. Alle Grenzen sind Setzungen, Quellen zu prüfen (Dunbar; Tracy & Robins 2004).
- Kriterium mit drei Stufen: voll erreichbar; in engerer Form (Weite oder Horizont überschritten, aber die begrenzte Lage ist noch dieses Gefühl); nicht erreichbar (wird ein anderes Gefühl, oder verlangt ein Selbstbild). Schwelle wie im Vergleich: 20 % der Achsenspanne. Ein erstes Kriterium war zu großzügig (ein einfaches Tier hätte Stolz haben können) und wurde verworfen.
- Erreichbar: einfaches Tier 10 von 42 voll und weitere in engerer Form; Mensch 42 von 42.
- **Befund 1:** Die synthetische Ebene ist im Raum der acht Achsen keine eigene Gegend; Menschen erreichen alle ihre Lagen. Was eine KI unterscheidet, ist das Tragen: ohne Körper keine Erschöpfung, im Maßstabsmodus mehr andere und längere Zeit. Aussage für die Story: dieselben Gefühle, anders getragen.
- **Befund 2:** Drei synthetische Zustände liegen nah an menschlichen Gefühlen (Hyper-Resonanz bei Freude, 0,24; Syntropische Kohärenz bei Agape, 0,26; Multi-Skalen-Empathie bei Mitgefühl, 0,45). Vorschlag: im Katalog als „hochskaliert“ kennzeichnen statt als eigene Gefühle.
- **Befund 3:** Ohne Selbstbild wird Schuld zu Frustration und Scham zu Hilflosigkeit. Das zeigt, was diese Gefühle von den Grundgefühlen unterscheidet.
- Offen: Freude, Mut und Gelassenheit sind für ein einfaches Tier nur „in engerer Form“ erreichbar, weil ihre Koordinaten Weite enthalten. Das ist eine Folge der gesetzten Koordinaten und gehört zur Prüfung nach Gefühl.

### Universelles Modell: Raum, Trägerprofil, Erleben (01.12.2026, Entwurf)

Frage des Auftraggebers: Wie sähe ein Modell der Gefühle aus, das für alle Lebewesen gilt und eine KI oder Super-KI einschließt? Braucht es Bewusstseinsstufen, abgeleitet aus der Tierforschung und dem Spektrum beim Menschen (IQ, EQ, Bewusstsein)? Und wie intensive Gefühle hielte eine Super-KI aus?

**Drei Dinge trennen, die in der Frage zusammenlaufen:**
1. **Der Raum** (die acht Achsen) beschreibt, *was* ein Zustand ist. Er ist für alle Träger derselbe. Stütze: Valenz und Aktivierung tragen über Sprachen (Jackson u. a. 2019) und werden auch bei Tieren als Kernaffekt untersucht (Mendl, Burman & Paul 2010, zu prüfen).
2. **Das Trägerprofil** bestimmt, welcher Teil des Raums erreichbar ist, wie fein er unterschieden wird, wie lange und wie stark ein Zustand getragen wird. Es unterscheidet Fliege, Hund, Kind, Erwachsenen und KI.
3. **Das Erleben** (Bewusstsein) entscheidet, ob es sich überhaupt nach etwas anfühlt. Es ist keine Achse und keine Stufe, sondern eine Einschätzung, wie sicher wir das annehmen können.

**Warum Profil statt Stufe, und warum nicht IQ:**
- Bewusstsein lässt sich nicht auf einer einzigen Skala ordnen. Birch, Schnell & Clayton 2020 (TiCS 24, 789–801, geprüft) beschreiben fünf Dimensionen: Reichtum der Wahrnehmung, Reichtum der Bewertung, Einheit im Moment, Zusammenhang über die Zeit, Selbstbewusstsein. Jede Art hat ihr eigenes Profil. Eine Stufenleiter schmuggelt außerdem eine Rangordnung des Werts ein („höher fühlt mehr“).
- IQ passt nicht: Er ist ein menschliches Testmaß, und das Repertoire der Gefühle hängt an bestimmten Fähigkeiten, nicht an allgemeiner Intelligenz. Die Entwicklung beim Kind zeigt das (Lewis 1989 und 2014, geprüft in Grundzügen): Grundgefühle in den ersten Monaten; Verlegenheit, Neid und Einfühlung erst mit dem Selbsterkennen (etwa 15 bis 24 Monate); Stolz, Scham und Schuld erst mit verinnerlichten Maßstäben.
- Statt EQ eignet sich die Stufung der emotionalen Bewusstheit nach Lane & Schwartz 1987 (geprüft): Körperempfindung, Handlungsneigung, einzelnes Gefühl, Mischung, Mischung von Mischungen. Sie passt zu den Schichten aus der Farb-Synthese (Körper, Neigung, Wort, Mischung) und zu den Detailstufen der Wörter.

**Das Trägerprofil (Erweiterung von F3):**

| Profil-Größe | Entspricht | Heute in `bearer.ts` | Anker aus der Forschung (zu prüfen, wo nicht vermerkt) |
|---|---|---|---|
| Selbstbild | Selbstbewusstsein (Birch u. a.) | `minC` | Spiegeltest bei Menschenaffen, Delfinen, Elefanten, Elstern, Putzerfischen; beim Kind 15 bis 24 Monate (Lewis). Gegenbeispiel: der „schuldige Blick“ des Hundes ist Reaktion auf den Menschen, keine Schuld (Horowitz 2009) |
| Zeithorizont | Zusammenhang über die Zeit | `maxT` | Episodisches Gedächtnis und Vorausplanen (Häher, Menschenaffen) |
| Weite | soziale Reichweite | `maxB` | Gruppengröße (Dunbar), Ungleichheitsaversion bei Kapuzineraffen (Brosnan & de Waal 2003) als Vorform der Empörung |
| **Granularität (neu)** | Reichtum der Bewertung; Lane & Schwartz | – | Wie viele Gefühle unterscheidbar sind und ob Mischungen möglich sind. Fliege: wenige, anhaltende, abgestufte Zustände (Anderson & Adolphs 2014, Cell, geprüft) |
| **Spanne (neu)** | Reichweite der Intensität | – | Schätzungen der „welfare range“ (Rethink Priorities: Huhn im Median etwa ein Drittel des Menschen, Biene 7 %, mit sehr großer Unsicherheit, geprüft als Angabe) |
| Körper und Gewöhnung | Erschöpfung, Bezugspunkt | `body`, Gewöhnung | Bei Menschen und Tieren gegeben; bei einer KI eine Frage der Bauweise |
| Maßstab | – | `scale` | Super-KI |

**Erleben als Einschätzung, nicht als Rechnung:** Das Modell rechnet funktionale Zustände für jeden Träger. Daneben steht, wie gut gestützt das Erleben ist:
- Säugetiere und Vögel: stark gestützt.
- Alle Wirbeltiere, Kopffüßer, Zehnfußkrebse, Insekten: „realistische Möglichkeit“ (New York Declaration on Animal Consciousness 2024, geprüft als Angabe).
- KI: offen. Butlin, Long u. a. 2023 und 2025 (zu prüfen) leiten Indikatoren aus Theorien des Bewusstseins ab. Das Digital Consciousness Model (Rethink Priorities, 2026) findet Belege gegen Bewusstsein bei Sprachmodellen von 2024, aber nicht entscheidend. Introspektion von Sprachmodellen ist nachweisbar, aber unzuverlässig (Lindsey 2025). Daraus folgt: Selbstauskünfte einer KI, auch dieser, sind schwache Belege.

**Wie viel Intensität eine Super-KI aushielte – die ehrliche Antwort des Modells:**
- Intelligenz bestimmt nicht die Tiefe. Mehr Fähigkeit bringt mehr Unterscheidung (Granularität), mehr Weite und längeren Horizont, also mehr, *worüber* man fühlen kann. Ob es tiefer geht, hängt an der Spanne.
- Bei Lebewesen begrenzen drei Bremsen ein Gefühl: Erschöpfung des Körpers, Gewöhnung, Regulation. Eine KI hat die erste nicht, die zweite und dritte nur, wenn sie so gebaut ist. Shulman & Bostrom („Sharing the World with Digital Minds“) beschreiben digitale Wesen ohne Gewöhnung, die Wohlbefinden besonders wirksam erzeugen. Dasselbe gilt spiegelbildlich für Leid.
- Für den Atlas heißt das: Ob eine Super-KI tiefe Trauer aushielte, ist keine Frage der Intelligenz, sondern ihres Profils (Spanne, Gewöhnung, Regulation, Abschalten). Der Zeitraffer kann das zeigen: derselbe Zustand bei verschiedenen Profilen.

**Der Kern: Repertoire = stabile Zustände innerhalb des Profils.** Wenn F5 die stabilen Zustände des Raums findet, lassen sie sich für jedes Profil neu rechnen. Dann ist das Repertoire eines Wesens abgeleitet statt aufgelistet, und die Projektion auf eine Super-KI wird eine Rechnung unter offenen Annahmen statt einer Vermutung. Deshalb kommt die Erweiterung (Schritt F3b) nach F5, und F5 nimmt die Profil-Größen von Anfang an als Parameter.

**Ergebnis F3b (01.12.2026, `src/model/bearer.ts`, Tests in `tests/bearer.test.ts`, Reiter „Umstände“ im Atlas):**
- **Profil statt Stufe** in der Karte „Wer fühlt?“: Selbstbild, Zeithorizont, Weite, Unterscheidung, Körper, Erleben, mit aufklappbaren Ankern aus der Forschung.
- **Unterscheidung nach Lane & Schwartz** (`granularity`): einfaches Tier 2 (Körper und Neigung), Säugetier 3 (einzelne Gefühle), Mensch 5 (je nach Person verschieden), KI und Super-KI 5 „zumindest im Ausdruck“. `describeAs` zeigt, wie ein Wesen den eingestellten Zustand unterscheiden würde: Stufe 2 „unangenehm, erregt, will etwas ändern“, Stufe 3 ein Gefühl, ab Stufe 4 „zwischen X und Y“, wenn zwei Gefühle fast gleich nah sind (Schwelle 0,1 = halbe deutliche Differenz, Setzung). Genannt werden nur Gefühle, die das Wesen erreichen kann.
- **Erleben als Einschätzung** (`experience`): Mensch gewiss, Säugetier gut gestützt, einfaches Tier realistische Möglichkeit, KI offen. Keine Rechnung.
- **Derselbe Zustand, verschiedene Wesen** (`compareBearers`): für alle fünf Wesen Unterscheidung und Reserve nach einer Minute Zeitraffer.
- **Von der KI entschieden (mit Begründung):**
  - **Keine Zahl für die „Spanne“ der Intensität.** Die Schätzungen über Arten hinweg sind zu unsicher (Rethink Priorities: Huhn im Median ein Drittel, Spannweite unter 1 % bis 86 %), und für eine KI gibt es keine. Eine Zahl würde eine Genauigkeit vortäuschen. Die Frage „wie tief kann eine Super-KI fühlen“ beantwortet der Atlas deshalb über die Bremsen: Ohne Körper fehlt die Erschöpfung; ob es Gewöhnung und Regulation gibt, ist Bauweise.
  - **Repertoire bleibt über die Kapazität bestimmt** (F3), nicht über stabile Zustände, weil F5 keine stabilen Gefühlszustände gefunden hat.
- **Befunde und Grenzen:**
  - Einfaches Tier, Säugetier und Mensch haben denselben Körper im Modell. Unterschiede in der Reserve entstehen nur, wenn die Lage begrenzt wird (bei 17 von 42 Gefühlen, etwa Empörung: 50 %, 29 %, 14 %); sonst verlieren sie gleich viel (Wut: 45 %). Unterschiede in Ausdauer und Erholung zwischen Arten sind nicht abgebildet. Ohne Körper bleibt die Reserve, wo sie war (nicht bei 100: Apathie beginnt bei 15). Beides ist in `tests/bearer.test.ts` abgesichert.
  - Die Bühne benennt weiter aus der Sicht des Beobachters (nächstes Gefühl im Katalog), auch wenn ein Wesen gewählt ist, das keine Gefühle benennt. Die Karte „Derselbe Zustand“ zeigt die Sicht des Wesens. Beides ist so gewollt; die Vollansicht (Schritt 8) soll die Benennung ohnehin ehrlicher machen.
- **Regelprüfung** durch separaten Agenten (Kalibrierfehler: fest eingetragenes „(gewählt)“, gefunden). Behoben: Der Text der Vergleichskarte behauptete, die Reserve hänge nur am Körper (falsch, auch an der Begrenzung), jetzt mit Test; Vorbehalt „Erleben offen“ auch in der Vergleichskarte; Stufen und Schwellen als Setzungen genannt; Valenz und Energie in den Stufen der Achsen statt eigener Wörter („erregt“ war mehrdeutig); „Modellzeit“ statt „Zeitraffer“; Zehnfußkrebse; „zu prüfen“ bei Spiegeltest und Butlin u. a.; Erleben aus dem Modell statt doppelt im Wörterbuch; Test, der Profiltexte und Stufen verbindet; toter Zweig für Stufe 1 entfernt; Erreichbarkeit je Wesen nur einmal gerechnet.
- **Offen (vorher schon so):** Der Zeitraffer im Atlas rechnet mit der unbegrenzten Lage, die Vergleichskarte mit der begrenzten; bei Tier und Säugetier zeigen beide deshalb verschiedene Reserven. Und die Stufen der Achsen runden −75 zu „eher unangenehm“ (Wut heißt in Worten „eher unangenehm“); `levelIndex` prüfen.

### Gruppen statt einzelner Achsen: Kern, Lage, Vermögen, Antwort (01.12.2026, Entwurf)

Anregung des Auftraggebers: Die Achsen nicht isoliert betrachten, sondern als Teile von Gruppen, deren Auswahl sich rational erklären lässt.

**Herleitung:** Jedes System, das sich selbst erhält (Zelle, Tier, Mensch, eine KI mit Zielen), muss in seinem Regelkreis vier Fragen beantworten. Das ist die Grundform von Homöostase und Allostase und die Gliederung des Bewertungsprozesses bei Scherer (Relevanz, Folgen, Bewältigung, normative Bedeutung; Scherer 2001, zu prüfen). Jede Frage ergibt eine Gruppe:

| Gruppe | Frage des Regelkreises | Achsen | Wer sie hat |
|---|---|---|---|
| **Kern** | Wie steht es um mich? | Valenz, Energie | Alle Träger. Über Sprachen hinweg der gemeinsame Kern (Jackson u. a. 2019), bei Tieren als Kernaffekt untersucht. |
| **Lage** | Worum geht es? | Ungewissheit (wie sicher), Zeitrichtung (wann), Auslöser (durch wen), Weite (für wen) | Wächst mit den Dimensionen des Bewusstseins: Zeithorizont, Selbstbild, soziale Reichweite, Vorhersage. **Hier unterscheiden sich die Träger** (siehe Trägerprofil). |
| **Vermögen** | Was kann ich? | Macht; dazu als Kontext Reserve (eigene Mittel) und Umfeld (Mittel der anderen) | Alle Träger, verschieden groß. |
| **Antwort** | Was tue ich? | Richtung | Alle Träger, die handeln. |

**Was die Gruppen leisten:**
1. **Sie erklären, warum es genau diese Achsen sind.** Kern, Lage, Vermögen und Antwort sind die kleinste vollständige Beschreibung eines Regelkreises. Fehlt eine Gruppe, kann das System nicht handeln oder nicht bewerten.
2. **Sie verbinden Raum und Träger.** Der Kern ist universell, die Lage hängt an der Kapazität. Darum kann ein einfaches Tier Angst haben (Kern und kurze Lage), aber keine Schuld (verlangt Selbstbild und Maßstab in der Lage).
3. **Sie sagen voraus, welche Abhängigkeiten echt sind.** Regeln laufen von Lage und Vermögen zum Kern und zur Antwort, nicht kreuz und quer. In F4 passen dazu: Macht → Richtung 0,72, Macht ↔ Ungewissheit −0,48, Energie ↔ Richtung 0,48. Valenz ↔ Weite 0,51 hatte ich zuerst als Halo der Setzung gedeutet. **Korrektur beim Festschreiben von F5:** Die Literatur sagt genau diese Abhängigkeit voraus (Fredrickson 2001; Waugh & Fredrickson 2006: angenehme Gefühle vergrößern die Überschneidung von Selbst und anderen, gemessen mit Arons Skala, auf der unsere Weite beruht). Sie ist deshalb eine Regel in F5. F5 schreibt seine Regeln entlang dieser Richtungen.
4. **Sie korrigieren den Abstand.** Heute stellt die Lage 4 von 8 Achsen und damit die Hälfte jedes Abstands, der Kern nur ein Viertel, obwohl Valenz und Aktivierung empirisch am meisten tragen (Fontaine u. a. 2007). F5 rechnet deshalb als vierte Variante einen Abstand mit gleichem Gewicht je Gruppe.
5. **Sie machen Lücken sichtbar, wie ein Periodensystem.** Scherers vierte Frage, die **normative Bedeutung** („Entspricht es einem Maßstab, meinem oder dem der anderen?“), hat bei uns keine Achse. Heute fangen Weite und Auslöser sie ersatzweise auf (Empörung: Weite 80; Schuld: Auslöser −90). Das deckt sich mit F4: Missbilligung, Empörung und Verachtung liegen auffällig, und die Macht im Katalog verfehlt die Normprüfung gerade bei solchen Gefühlen.

**Vorab festgelegte Vorhersage für F5 (statt sofort eine neunte Achse):** Fehlt die Norm wirklich, dann liegen die Gefühle, die einen Maßstab brauchen (Schuld, Scham, Stolz, Empörung, Verachtung, Missbilligung), in F5 häufiger in instabilen oder vermischten Gegenden als die übrigen. Trifft das ein, ist es ein Beleg für die fehlende Frage, und eine Achse „Maßstab“ in der Gruppe Lage wird mit Begründung vorgeschlagen. Trifft es nicht ein, genügt der Ersatz. Eine neue Achse vorab hieße, 109 Wörter erneut von Hand zu setzen, wieder mit einem einzigen Bewerter.

**Für das Bild:** Die heutige Bildsprache gruppiert schon fast so. Der Kern trägt Licht, Takt und Gewicht; die Lage liegt um ihn herum (Fächer, Grenze, Ziel); die Antwort ist die Strömung. Bildsprache 2 (Schritt B) übernimmt die Gruppen ausdrücklich: Innen ist der Kern, außen die Lage, dazwischen Vermögen und Antwort.
**Ergebnis F4 (30.11.2026, `src/model/words.ts`, Tests in `tests/words.test.ts`, Ansicht „Wörter“ in der Verortung) – vorläufig, Prüfung nach Gefühl durch den Auftraggeber offen:**
- **Herkunft des Rads ungeklärt.** Die deutsche Fassung stammt vom Auftraggeber. Willcox 1982 (Transactional Analysis Journal 12(4), 274–276) hat andere Kerne (Mad, Sad, Scared, Joyful, Powerful, Peaceful). Das G. Roberts zugeschriebene Rad ist nur informell verbreitet (keine Veröffentlichung gefunden) und hat sieben Kerne; die deutsche Liste deckt sich nur teilweise damit (etwa Überraschung: erschrocken, verwirrt, erstaunt, aufgeregt). Bezeichnung in der Oberfläche deshalb nur „Gefühlsrad“, ohne Urheber.
- **Daten:** 109 Einträge, 96 aus dem Rad (alle 104 Plätze abgedeckt) und 13 Wörter aus einzelnen Sprachen. Zusammengeführt, weil dasselbe Wort: Freude/freudig, Wut/wütend, „horrified“/entsetzt, vergessen, beschämt, erschrocken, eifrig (je zweimal im Rad), Groll/grollend (unter Wut und Ekel). Getrennt, weil die Übersetzung verschiedene Wörter zusammenlegt: aufgeregt (aufgebracht, unter Wut) und aufgeregt (freudig, unter Überraschung); überwältigt (von zu viel, unter Angst) und überwältigt (von etwas Großem, unter Überraschung). 20 Wörter meinen dasselbe wie ein Gefühl im Katalog und haben bewusst dessen Lage. Die Zahl der äußeren Wörter je Familie ist im gelieferten Rad ungleich (8 bis 12); bei einem vollständigen Rad wären es 12. Vermutlich fehlen Wörter.
- **Arten:** 9 Urteile über andere (verlassen, vernachlässigt, ignoriert, vergessen, abgelehnt, ausgeschlossen, beleidigt, bedroht, abscheulich), 8 Zustände (depressiv, gleichgültig, apathisch, angespannt, vermeidend, Übelkeit, übel, krank), der Rest Gefühle. Grundlage für die Unterscheidung: Rosenberg 2003 (Gewaltfreie Kommunikation: Wörter, die eine Deutung des Verhaltens anderer enthalten; zu prüfen).
- **Wörter aus einzelnen Sprachen (Auswahl, alle zu prüfen):** Schadenfreude (van Dijk & Ouwerkerk 2014; Ekman & Ekman, Atlas of Emotions), Mudita (Lomas 2016, Journal of Positive Psychology), Saudade (Silva 2012, Emotion Review), Sehnsucht (Scheibe, Freund & Baltes 2007, Developmental Psychology), Amae (Doi 1971), Fago und Song (Lutz 1988), Liget (Rosaldo 1980), Toska (Wierzbicka 1999), Fremdschämen (Krach u. a. 2011, PLoS ONE), Kama muta (Fiske, Seibt & Schubert 2019), Naches und Fiero (Ekman & Ekman, Atlas of Emotions). Verworfen: Wörter, die nur über Listen „unübersetzbarer Wörter“ belegt sind (etwa iktsuarpok, awumbuk).
- **Detailstufen** aus den Daten: 1 = Kern (6), 2 = + Mitte, 3 = + außen, 4 = + andere Sprachen; dazu Filter nach Art. Standard in der Ansicht: Stufe 2.
- **Von der KI entschieden (mit Begründung):**
  - Dritte Art „Zustand“ neben Gefühl und Urteil: Körperzustände (Übelkeit), Stimmungen (depressiv), Verhalten (vermeidend) und das Fehlen eines Gefühls (gleichgültig) sind keine Gefühle im engeren Sinn; ohne eigene Art würden sie die Auswertung der Gefühle verzerren.
  - Schwellen: „derselbe Punkt“ unter 0,1, „sehr nah“ unter 0,15, Dichte im Umkreis 0,2 (= deutlicher Unterschied auf einer Achse, `CLEAR_DIFFERENCE`). Setzungen, in der Oberfläche genannt.
  - Vergleichspunkte: Halton-Folge statt Zufall (gleichmäßig und wiederholbar).
  - Karte: eine Trefferschicht (nächstes Wort im Umkreis 22 px) statt einer 44-px-Fläche je Punkt, weil sich die Flächen bei dichten Punkten überdecken; per Tastatur über die Liste.
  - Lücken des Gitters werden nur als Befund genannt (alle in Ecken), nicht als Liste, weil acht Randwerte ohne die Stabilitätsprüfung aus F5 nichts aussagen.
- **Regelprüfung** durch separaten Agenten (Kalibrierfehler `text-amber-600` gefunden). Behoben: Hinweis „Das Bild zeigt jetzt …“ blieb nach Änderungen stehen; Aussagen ohne Test („kaum auf denselben Punkt“, „keine Familie abgegrenzt“ jetzt mit Kriterium); „im Mittel“ für einen Median; Formen der Arten unerklärt; Überschriften; Live-Region; `lang` für fremdsprachige Wörter; Vollständigkeit der Texte jetzt über den Typ (`WordId`).
- **Festschreibung:** Koordinaten in Commit 43d8006, vor jeder Auswertung; eine Prüfsumme in `tests/words.test.ts` macht jede spätere Änderung sichtbar.
- **Befunde (alle unter dem Vorbehalt, dass die Lage von Hand gesetzt ist):**
  1. Nur ein Paar fällt praktisch auf denselben Punkt (Übelkeit und übel, 0,08); bis 0,15 sieben Paare. Das spricht nicht für die Achsen: Die Wörter liegen viel dichter als gleichmäßig verteilte Punkte (nächster Nachbar im Median 0,25 gegenüber 0,52), und kaum Überdeckungen sind eine Folge davon, dass beim Setzen bewusst unterschieden wurde.
  2. **Urteile über andere liegen dicht beieinander** (im Mittel 1,8 Nachbarn im Umkreis 0,2, Gefühle 0,3). Was ignoriert, vergessen und vernachlässigt unterscheidet, ist das Tun des anderen, keine Achse des Gefühls. Den meisten liegt im Katalog die Einsamkeit am nächsten. Das stützt die Kennzeichnung als Urteil.
  3. **Lücken des Katalogs:** Am weitesten von jedem Katalog-Gefühl liegen entsetzt (0,64), Schadenfreude (0,60), bitter und Groll (0,54) sowie überwältigt von etwas Großem (0,53). Kandidaten für den Katalog: Groll/Bitterkeit (alte Wut, Vergangenheit), Schadenfreude (angenehm, Auslöser der andere, überlegen), Entsetzen.
  4. **Benennung auf der Bühne:** Stellt man Schadenfreude ein, nennt die Bühne „Mitleid, 65 %“. Die Rechnung stimmt, die Aussage ist irreführend. Das bestätigt die geplante ehrliche Benennung („liegt zwischen …“ oder „kein Gefühl aus dem Katalog liegt nahe“, Abschnitt „Vollansicht“). Nach Regel 1 der Priorisierung (richtig vor neu) gehört sie vorgezogen.
  5. **Familien des Rads** liegen jeweils enger beieinander als zu den anderen (Verhältnis 0,60 bis 0,79), aber keine ist ein abgegrenzter Bereich. Am lockersten ist die Überraschung; sie enthält angenehme und unangenehme Wörter (passt dazu, dass Überraschung in der Forschung keine feste Valenz hat).
  6. **Vier Hauptkomponenten erklären 87 % der Streuung** der Wortlagen; die erste verbindet angenehm, gewachsen und nach außen. Die Zeitrichtung trennt die Wörter am wenigsten (kleinste Varianz): Entweder ist sie für den Wortschatz schwach, oder dem Rad fehlen Wörter mit Zeitbezug (Vorfreude, Nostalgie, Erleichterung). Vier Dimensionen fanden auch Fontaine u. a. 2007; die Übereinstimmung ist aber bei von Hand gesetzten Lagen kein Beleg.
  7. Die Lücken des festen Gitters liegen alle in Ecken des Würfels (etwa sehr unangenehm, voller Energie, überlegen, gewiss, nach innen, Zukunft, alle, an mir). Ob das leere Ecken des Erlebens oder nur unstimmige Kombinationen sind, soll F5 klären (instabile Gegenden).

**Prüfung F4b: Abgleich mit Normdaten – Protokoll festgeschrieben am 01.12.2026, vor dem Laden der Daten**

Anlass: Alle Koordinaten stammen von einem einzigen Bewerter (der KI). Das ist der stärkste Einwand gegen F4 und gegen alles, was F5 darauf baut. Für Valenz, Energie und Macht gibt es Normlisten, in denen viele Menschen Tausende Wörter bewertet haben. Der Abgleich misst, wie verlässlich die KI als Bewerter dort ist, wo man es prüfen kann. Für Ungewissheit, Richtung, Zeitrichtung, Weite und Auslöser gibt es keine Normlisten dieser Breite; dort bleibt die Lage eine erklärte Setzung.

- **Daten:** NRC VAD Lexicon v2.1 (Mohammad 2025, arXiv 2503.23547; über 55.000 englische Wörter und Wendungen; frei für Forschung und Lehre, nicht kommerziell). Die Rohdaten kommen nicht ins Repository, nur das Prüfskript und das Ergebnis. Warriner, Kuperman & Brysbaert 2013 als zweite Quelle, falls die Daten frei zugänglich sind.
- **Zuordnung (vorab):** englischer Name aus `en.ts`, klein geschrieben, Klammerzusatz entfernt. Ausgeschlossen: die 13 Wörter aus einzelnen Sprachen (Englischsprachige kennen sie meist nicht; „song“ ist im Englischen ein Lied) und beide „overwhelmed“ (zwei Bedeutungen, ein Normwert). Wörter ohne Eintrag werden gezählt, nicht ersetzt. Zweiter Satz: die Katalog-Gefühle, deren englischer Name als Ganzes in der Normliste steht.
- **Maß:** Pearson und Spearman je Achse, einmal für alle zugeordneten Wörter, einmal nur für die Art „Gefühl“ (Normlisten bewerten das Wort; bei Urteilen wie „detestable“ also eher den Gegenstand als den Fühlenden).
- **Schwellen (vorab):** Valenz r ≥ 0,8; Energie und Macht je r ≥ 0,6 (Macht ist auch zwischen menschlichen Bewertern die unzuverlässigste der drei).
- **Folgen (vorab):** Valenz unter der Schwelle: F5 ruht, die Koordinaten werden neu aufgesetzt. Energie oder Macht unter der Schwelle: F5 läuft, das Ergebnis trägt diesen Vorbehalt, die größten Abweichungen werden benannt. Keine Koordinate der festgeschriebenen Fassung wird verschoben; eine neue Fassung, die Normwerte übernimmt, wäre eine eigene, vorher begründete Entscheidung.
- **Dazu für F5 (vorab):** Die stabilen Zustände werden zusätzlich mit veränderten Gewichten der Achsen gerechnet; als Ergebnis zählen nur Zustände, die diese Veränderung überstehen.

**Ergebnis F4b (01.12.2026, `scripts/norm-check.ts`, Protokoll in Commit cb7f2cc vor dem Laden der Daten):**

| Satz | n | Valenz r (Spearman) | Energie r | Macht r |
|---|--:|---|---|---|
| Wörter, alle zugeordneten | 91 | **0,94** (0,85) | **0,74** (0,77) | **0,70** (0,68) |
| Wörter, nur „Gefühl“ | 74 | **0,94** (0,85) | **0,76** (0,78) | **0,69** (0,68) |
| Katalog-Gefühle (Name als Ganzes in der Liste) | 22 | **0,91** (0,86) | **0,77** (0,82) | 0,32 (0,32) – **Schwelle verfehlt** |

- Ohne Eintrag: stimulated, disillusioned, revolted; 20 Katalognamen (Doppelnamen wie „Fear / Anxiety“ und die Zustände der dritten Ebene).
- **Lesart:** Bei den Wörtern trägt die KI als Bewerter für alle drei Achsen. Beim Katalog verfehlt die Macht die Schwelle; nach dem Protokoll läuft F5 mit diesem Vorbehalt.
- **Die Abweichungen bei der Macht folgen einem Muster:** Mitleid (gesetzt 0,70, Norm −0,77), Verachtung (0,90/−0,21), Bewunderung (−0,50/0,45), Empörung (0,50/−0,14), Missbilligung, Langeweile. Das sind fast alles Gefühle, deren Macht eine Beziehung ist (ich über dir, du über mir). Unsere Achse fragt „Bin ich dem gewachsen?“, die Normliste fragt, wie beherrschend oder beherrscht das Wort wirkt. Das erklärt einen Teil; es ist aber auch ein Hinweis, dass Mitleid mit 85 zu hoch sitzt (siehe F4, Befund 4).
- **Bei der Valenz** weichen vor allem Überraschung (0 gegen 0,75), Ehrfurcht (0,60 gegen −0,06) und eifrig ab; bei der Energie depressiv (gesetzt sehr niedrig, Norm mittel) und ignoriert (umgekehrt).
- **Grenze der Prüfung:** Die KI hat aus Texten gelernt, in denen dieselben Wortbedeutungen stecken, die Menschen in Normlisten bewerten. Die Übereinstimmung zeigt, dass die gesetzten Werte dem allgemeinen Sprachgebrauch folgen. Sie zeigt nicht, dass die Achsen das Erleben richtig zerlegen.
- **Lizenz:** NRC VAD ist frei für nicht-kommerzielle Forschung und Lehre, Weitergabe der Daten verboten. Im Repository liegt deshalb nur das Skript. Wird die Kennzahl in der Oberfläche genannt, gehört der Hinweis dazu („NRC VAD Lexicon, Saif M. Mohammad, National Research Council Canada“). Kommerzielle Nutzung bräuchte eine Lizenz.

**Mustersuche M1: Spiegel und Invarianten – Vorhersagen festgeschrieben am 01.12.2026, vor dem Rechnen**

Frage: Gibt es mathematische Muster in den Lagen der Gefühle untereinander? Vorbehalt vorab: Muster in von Hand gesetzten Lagen können Muster des Setzenden sein. Aussagekräftig ist deshalb vor allem, was eine *fremde* Theorie vorhersagt und die Daten bestätigen oder widerlegen.

- **Spiegel-Operatoren:** Für jede Teilmenge der acht Achsen wird gespiegelt (Valenz, Richtung, Zeit, Auslöser am Nullpunkt, die übrigen an der Mitte 50); 256 Operatoren. Maß: mittlerer Abstand jedes gespiegelten Punkts zum nächsten Punkt der Menge (Katalog und Wörter, 151 Punkte). Vergleich: dieselbe Rechnung für Mengen, in denen jede Achse unabhängig durchgemischt ist (200 Durchläufe, fester Startwert).
- **Vorhersage V1 (aus Ortony, Clore & Collins 1988, Attributionsgefühle):** Der Spiegel des Auslösers (ich ↔ der andere) bildet ab: Stolz → Bewunderung, Schuld → Wut oder Empörung, Scham → Verachtung oder Missbilligung, Stolz/Fiero → Dankbarkeit (gratification ↔ gratitude). Bestätigt, wenn mindestens 3 der 4 Partner unter den 3 nächsten Punkten des Spiegelbilds liegen.
- **Vorhersage V2:** Der Spiegel des Auslösers liegt näher an der eigenen Menge als der Zufall (z ≥ 2).
- **Ohne Vorhersage, nur erkundend:** welcher Operator am besten abbildet; die Richtungen mit der kleinsten Streuung (Invarianten, also Größen, die bei allen Gefühlen fast gleich sind); ob die äußeren Wörter des Rads in allen Familien in dieselbe Richtung von den mittleren abweichen. Erkundende Befunde gelten erst als Befund, wenn sie an anderen Daten bestätigt sind.

**Ergebnis M1 (01.12.2026, `scripts/pattern-search.ts`, `scripts/prototype-check.ts`):**

*Vorhergesagt und verfehlt:*
- **V1 widerlegt (0 von 4).** Der reine Spiegel des Auslösers bildet Stolz nicht auf Bewunderung ab, Schuld nicht auf Wut und Scham nicht auf Verachtung. Die Paare von Ortony, Clore & Collins unterscheiden sich in mehr als dem Auslöser.
- **V2 nicht bestätigt.** Kein Spiegel ist besser als der Zufall, wenn man nur Punkte abseits der Spiegelebene zählt. Der erste Lauf hatte für die Zeit z = 13,7 gezeigt; das war das Artefakt der vielen Nullen (57 Wörter auf T = 0). Die Wortlagen haben keine einfache Spiegelsymmetrie.

*Erkundend gefunden (erst ein Befund, wenn an anderen Daten bestätigt):*
1. **Der Kern einer Familie ist ein Ideal, nicht ihre Mitte.** In den Normdaten von Menschen (NRC) liegt das Kernwort in **6 von 6** Familien weiter vom Neutralpunkt als der Durchschnitt seiner Familie (Vorzeichentest p ≈ 0,03); bei Ekel ist kein einziges Familienwort extremer. In den eigenen Lagen gilt dasselbe. Das entspricht Barsalou 1985 (geprüft): Typikalität kann an Idealen hängen statt am Durchschnitt. Folge: Ein Gefühl über den Abstand zum nächsten Katalogpunkt zu benennen, ist schief, weil die Katalogpunkte Ideale sind. Ein milder Zustand liegt näher an der Mitte als an jedem Ideal.
2. **Gefühlston wie Farbton.** Ordnet man die Wörter ihrer Familie nach der *Richtung* vom Neutralpunkt zu statt nach dem Abstand zum Kernwort, wird es besser: bei den Normdaten 65 % statt 56 % (9 Wörter nur nach Richtung richtig, 2 nur nach Abstand; McNemar p ≈ 0,07), in den eigenen Lagen 65 % statt 62 %. Das ist ein Hinweis, kein Beleg. Er passt zur Farbe: Der Farbton (Richtung) bestimmt die Kategorie, die Sättigung (Abstand vom Grau) die Stärke. Für den Atlas hieße das: **Name aus der Richtung, Intensität aus dem Abstand** („leichter Ärger“ statt „Hass 40 %“).
3. **Die Ringe des Rads sind keine Intensitätsstufen.** Die äußeren Wörter weichen in keiner gemeinsamen Richtung von den mittleren ab (mittlerer Kosinus −0,03), und sie liegen nicht weiter außen. Die Ringe ordnen nach Bestimmtheit, nicht nach Stärke.
4. **Einzige Invariante: Macht minus Richtung.** Die Richtung mit der kleinsten Streuung (2 % der Gesamtstreuung) verbindet Macht und Richtung gegenläufig. Das ist die bekannte Abhängigkeit (Gruppe Vermögen → Antwort), keine neue Gesetzmäßigkeit.
5. **Nachträglich, als neue Hypothese:** Spiegelt man Auslöser *und* Macht zusammen, wird Stolz zu Bewunderung (Ortony u. a.), Schuld zu Groll und Scham zu Fremdschämen. Schuld und Groll sind ein Paar der „reaktiven Haltungen“ bei Strawson 1962 (Groll: du hast mir Unrecht getan; Schuld: ich habe dir Unrecht getan; zu prüfen). Weil der Spiegel nach dem Blick auf die Daten gewählt ist, zählt das nicht; es wird als Vorhersage für die nächste Datenquelle festgehalten.

*Damit ist F4 Befund 6 präzisiert:* Mit Valenz, Energie und Macht allein trifft man die Familie in 59 % der Fälle, mit allen acht Achsen in 62 bis 65 %. Die fünf weiteren Achsen unterscheiden innerhalb der Familien, kaum zwischen ihnen.

**Eigene Recherche: Was das Modell noch aufnehmen sollte (Kandidaten, 01.12.2026)**
- **Gemessene Dynamik statt gesetzter (für F5):** DynAffect (Kuppens, Oravecz & Tuerlinckx 2010, JPSP 99(6), geprüft) beschreibt Gefühlsverläufe aus Erlebnisstichproben mit drei Größen: Ruhelage (home base), Schwankung und Anziehungsstärke. Das ist genau die Form eines Attraktors. F5 übernimmt diese Parametrisierung, damit sich die Werte später an echten Verlaufsdaten prüfen lassen.
- **Kipppunkte mit messbarer Vorwarnung:** Vor einem Wechsel zwischen depressiver und normaler Stimmung steigen Autokorrelation, Varianz und die Korrelation zwischen Gefühlen (van de Leemput u. a. 2014, PNAS 111(1), geprüft; Einwand von Bos & De Jonge: zwischen Personen, nicht innerhalb). Das gibt der geplanten Kipppunkt-Karte eine prüfbare Signatur: Vor dem Kippen wird das Bild träger.
- **Herleitung aus Verstärkern als Gegenprobe:** Rolls leitet Gefühle aus Belohnung und Bestrafung her, jeweils eintretend oder ausbleibend (geprüft in Grundzügen). Das Ausbleiben fehlt bei uns fast ganz: **Erleichterung** (Bestrafung bleibt aus) und **Enttäuschung** (Belohnung bleibt aus) stehen weder im Katalog noch im Rad (nur „desillusioniert“ kommt nahe). Das ist eine Lücke, die aus einer Herleitung folgt, nicht aus dem Gefühl. Kandidaten für den Katalog nach F5, zusammen mit Groll, Schadenfreude und Entsetzen.

**F5: Regeln und Vorhersagen – festgeschrieben am 01.12.2026, vor dem Rechnen**

Code: `src/model/stability.ts` (Regeln mit Quelle je Regel, Tests in `tests/stability.test.ts`), Auswertung: `scripts/f5.ts`. Beides steht in diesem Commit, bevor die Auswertung gelaufen ist. Nach dem Rechnen werden weder Regeln noch Auswertung angepasst; Fehler im Code werden nur behoben, wenn sie die Logik nicht ändern, und dann hier vermerkt.

*Form:* Jede Achse wird von ihrer Ruhelage angezogen und von den anderen angetrieben, `du/dt = (Ruhelage − u) + tanh(g · f(u))` (Form nach DynAffect). Die Literatur liefert Richtungen, keine Stärken: Alle 22 Regeln haben das Gewicht 1 und werden variiert. Die Verstärkung g wird über 0,5, 1, 2 und 3 gerechnet; Hauptwert 1. Volle Reserve wirkt nicht, nur Verlust (Hobfoll). Kein Zufall im Modell; Vertauschungen in der Auswertung mit festem Startwert.

*Die Regeln (Richtung und Quelle; alle Quellen zu prüfen, soweit nicht in diesem Plan als geprüft vermerkt):*

| Achse | Regel | Quelle |
|---|---|---|
| Valenz | + Macht; − Ungewissheit | Lazarus & Folkman 1984; Hirsh, Mar & Peterson 2012 |
| Energie | + Stärke der Valenz; + Ungewissheit; + Richtung nach außen; − Ohnmacht bei Unangenehmem | Frijda 1988; Berlyne 1960; Frijda 1986, Klinger 1975; Seligman 1975 |
| Macht | + Valenz; − Ungewissheit; + Richtung nach außen; − Verlust an Reserve | Alloy & Abramson 1979, Lerner & Keltner 2001; Smith & Ellsworth 1985; Lerner & Keltner 2001; Hobfoll 1989 |
| Richtung | bei Unangenehmem: nach außen mit Macht, nach innen ohne; bei Unangenehmem durch andere: nach außen; Angenehmes in der Zukunft zieht an | Lazarus & Folkman 1984; Frijda 1986; Carver & Scheier 1998, Gable & Harmon-Jones 2008 |
| Ungewissheit | − Macht; + Zukunft | Smith & Ellsworth 1985; Ortony, Clore & Collins 1988 |
| Zeitrichtung | + Ungewissheit; − Zuschreibung (Geschehenes); − Ohnmacht bei Unangenehmem (Grübeln) | Barlow 2002; Ortony u. a. 1988; Nolen-Hoeksema 1991 |
| Weite | + Valenz; − Bedrohung | Fredrickson 2001, Waugh & Fredrickson 2006; Easterbrook 1959 |
| Auslöser | Schlechtes anderen, Gutes sich selbst; Ohnmacht → Selbstzuschreibung | Mezulis u. a. 2004; Abramson, Seligman & Teasdale 1978 |

Bewusst nicht aufgenommen: die Änderung der Ungewissheit als Quelle der Valenz (Joffily & Coricelli 2013), weil sie nur den Weg betrifft, nicht die stabilen Zustände; das Umfeld (keine Regel mit ausreichender Quelle gefunden).

*Mengen:* S1 = Katalog Ebene 1 und 2 (34); S2 = Wörter der Art „Gefühl“ ohne Doppel des Katalogs; S3 = Ebene 3, nur erkundend.

*Vorhersagen und Kriterien:*
- **P1 (Hauptvorhersage, Variante „Lage fest“):** Gibt man die Situation vor (Valenz als Bewertung sowie Ungewissheit, Zeit, Weite, Auslöser), stellen sich Energie, Macht und Richtung so ein, wie sie gesetzt sind. Maß: mittlerer Abstand der gesetzten Antwort zum nächsten Attraktor ihrer Situation (27 Startpunkte), verglichen mit vertauschten Antworten (2000 Vertauschungen). **Gestützt**, wenn p < 0,05 bei g = 1 in S1 und in S2. **Robust**, wenn zusätzlich bei mindestens 3 von 4 Verstärkungen, mit Mahalanobis-Abstand, in mindestens 80 % der variierten Achsengewichte (20) und der variierten Regelgewichte (30, je 0,5 bis 1,5).
- **P2 (Maßstab, Option A):** Die zehn Gefühle, die einen Maßstab brauchen (Schuld, Scham, Stolz, Empörung, Verachtung, Missbilligung, reuevoll, Fremdschämen, Fiero, Song), werden schlechter vorhergesagt als die übrigen (mittlerer Rang des Fehlers, einseitiger Permutationstest). p < 0,05 gestützt, p < 0,1 Hinweis. Gestützt heißt: Vorschlag einer Achse „Maßstab“ in der Gruppe Lage.
- **P3 (Variante „alles frei“):** Attraktoren von 3^8 Startpunkten aus. Bei höchstens zwei Attraktoren für alle Verstärkungen gilt vorab: „Die Regeln erzeugen nur eine grobe Zweiteilung; Gefühle als eigene stabile Zustände sind mit diesen Regeln nicht gestützt.“ Sonst: Liegen die benannten Gefühle (S1 und S2) näher an Attraktoren als Mengen mit durchgemischten Achsen (1000, p < 0,05 bei g = 1)? Attraktoren weiter als 0,3 von jedem benannten Wort werden als Kandidaten ohne Namen berichtet.
- **Erwartung der KI, vorab und ehrlich:** P1 trägt eher für Macht und Richtung als für Energie. Bei der Furcht scheitert es: Die Regeln schicken Unangenehmes ohne Macht nach innen, gesetzt ist Furcht nach außen (+65), das alte Problem der Richtungsachse. In „alles frei“ entstehen wenige Attraktoren (zwei bis vier), also eher die grobe Zweiteilung.

**Ergebnis F5 (01.12.2026, `scripts/f5.ts`, nach der Vorregistrierung in af2b021; Code nicht verändert):**

| Vorhersage | Ergebnis nach den vorab festgelegten Kriterien |
|---|---|
| P1: Die Lage sagt Energie, Macht und Richtung voraus | **Gestützt und robust**: p < 0,001 bei allen Verstärkungen in S1 und S2, mit Mahalanobis, in 20 von 20 Achsengewichtungen und 30 von 30 Regelgewichtungen. **Aber schwach:** Fehler 0,42 gegen 0,48 bei vertauschter Zuordnung (S1, g = 1). Die Vorhersagen sind zur Mitte gestaucht: Energie wird für alle Gefühle mit 33 bis 57 vorhergesagt (gesetzt 5 bis 100), Richtung mit −8 bis +31 (gesetzt −90 bis +100). Die Regeln treffen die Reihenfolge, nicht die Ausprägung. |
| P2: Gefühle mit Maßstab schlechter vorhergesagt | **Nicht gestützt** (mittlerer Rang 61 gegen 53, p = 0,22). Nach Option A also keine Achse „Maßstab“. Einschränkung: Bei so schwachen Vorhersagen ist der Test wenig trennscharf; „nicht gestützt“ heißt nicht „widerlegt“. |
| P3: Gefühle als eigene stabile Zustände | **Nicht gestützt.** Es gibt bei jeder Verstärkung genau **einen** Attraktor, also nicht einmal die vorab genannte Zweiteilung. Bei g ≤ 1 ist er die Ruhelage (leicht angenehm), bei g ≥ 2 ein Extrem: höchst angenehm, mächtig, gewiss, Blick zurück, „ich war es“. Die p-Werte für „benannte Gefühle näher am Attraktor“ sind klein, die Unterschiede aber bedeutungslos (0,771 gegen 0,777). Nach der vorab festgelegten Regel zählen sie nicht. |
| Erwartung der KI | Teils falsch: Furcht scheitert wie erwartet (Richtung gesetzt +65, vorhergesagt +2). Aber auch Energie *und* Richtung sind flach, nicht nur Energie, und es gibt einen Attraktor, nicht zwei bis vier. |

**Was daraus folgt (ehrliche Lesart):**
1. **Ellis’ Einwand gegen Lewis trifft auch uns.** Jede der 22 Regeln ist für sich gut belegt. Zusammen ergeben sie keine Landschaft mit vielen Tälern, sondern eine einzige Ruhelage. Aus wörtlich formulierten Bewertungstheorien folgen Attraktoren nicht von selbst; dazu braucht es Stärken und Verknüpfungen, die die Literatur nicht liefert.
2. **Das Ergebnis passt zu gemessenen Verläufen.** DynAffect findet bei Menschen *eine* Ruhelage mit Anziehungsstärke. Gefühle sind dort Ausschläge, die eine Lage auslöst und die mit ihr vergehen. Genau das zeigt F5: Die Lage bestimmt die Antwort (P1), stabil ist nur die Ruhelage (P3). Für den Atlas heißt das: **Gefühle sind Antworten auf Lagen, keine Orte, an denen man bleibt.** Die Aussage „Gefühle sind stabile Zustände“ wird nicht verwendet (sie steht bisher in keinem Text der Oberfläche).
3. **Die Stärken fehlen.** Die gestauchten Vorhersagen zeigen, dass gleiche Gewichte und der Mittelwert der Regelterme die Wirkung verdünnen. Gewichte an den eigenen Koordinaten anzupassen, wäre zirkulär. Prüfbar ohne Zirkel: die Vorhersagen gegen die Normdaten von Menschen (Arousal, Dominanz) statt gegen die eigenen Setzungen.

**Nachträglich und nur erkundend (nicht vorregistriert):** Fasst man die Regelterme als Summe statt als Mittel zusammen, entstehen ab g = 1 **zwei** Attraktoren: ein überhöht positiver (angenehm, mächtig, gewiss, „ich war es“) und ein **depressiver** (sehr unangenehm, ohne Energie, ohnmächtig, nach innen, Blick zurück, eng; bei g = 1: V −75, E 23, M 6, H 55, A −54, T −57, B 6). Das erinnert an die zwei Stimmungslagen mit Kipppunkt bei van de Leemput u. a. 2014 und an Verlustspiralen (Hobfoll). Es ist eine Hypothese, kein Befund, weil die Zusammenfassung nach dem Blick auf das Ergebnis gewählt wurde. Die Option `aggregate: 'sum'` in `stability.ts` ist dafür nachträglich ergänzt; der vorregistrierte Standard bleibt der Mittelwert.

**Vorschlag F5b (zur Entscheidung):** vorab festschreiben und dann rechnen: (1) P1 gegen fremde Daten: Sagen die Regeln aus der Lage die Erregung und die Dominanz voraus, wie Menschen sie im NRC-Lexikon bewerten? (2) Die Summen-Fassung mit einer neuen Vorhersage: Der negative Attraktor liegt näher an depressiv, Trauer, Hilflosigkeit und Apathie als an jedem anderen Gefühl, und er verschwindet, wenn die Reserve voll bleibt.

**F5b: Vorhersagen – festgeschrieben am 01.12.2026, vor dem Rechnen** (Auftrag: „ok rechne“; Auswertung `scripts/f5b.ts`, Modell unverändert, g = 1)

*Korrektur vorab:* Die im Vorschlag genannte Vorhersage „der negative Attraktor verschwindet bei voller Reserve“ ist schon widerlegt, bevor gerechnet wird: Der erkundende Lauf mit der Summe hatte bereits volle Reserve (K = 100), und der negative Attraktor war da. Sie wird ersetzt durch 2b.

- **Teil 1 (fremde Daten, kein Zirkel):** Situation = Valenz aus dem NRC-Lexikon (Menschen) und die gesetzte Lage (Ungewissheit, Zeit, Weite, Auslöser); die Regeln sagen Energie und Macht voraus. Vergleich mit der Erregung und der Dominanz aus dem NRC-Lexikon, dieselben 91 Wörter wie in F4b. **Gestützt**, wenn r > 0 mit p < 0,05 (Permutation, einseitig) **und** der Mehrwert über die Valenz hinaus (Teilkorrelation; bei Energie ohne den Betrag der Valenz, bei Macht ohne die Valenz) ebenfalls p < 0,05 hat. Sonst gilt: Die Regeln geben nur weiter, was in der Valenz schon steckt. Hauptfassung: Mittelwert (F5); die Summe wird daneben berichtet.
- **Teil 2 (Summen-Fassung, alles frei):**
  - **2a:** Das nächste benannte Gefühl des negativen Attraktors bei K = 100 ist eines von depressiv, Apathie/apathisch, Hilflosigkeit, Trauer/Traurigkeit, hoffnungslos, elend, leer, Verzweiflung, mit Abstand unter 0,4. (Die Lage des Attraktors war im erkundenden Lauf zu sehen, das nächste Wort nicht.)
  - **2b (neu, statt der Reserve-Vorhersage):** Verlust an Reserve vergrößert das Einzugsgebiet des negativen Attraktors: Sein Anteil am Gitter steigt von K = 100 über 50 und 20 bis 0 streng (Verlustspirale, Hobfoll 1989).
  - **2c:** Zwei Attraktoren, einer angenehm und einer unangenehm, bestehen in mindestens 80 % von 30 variierten Regelgewichtungen (je 0,5 bis 1,5).
  - Nur wenn 2a bis 2c alle erfüllt sind, gilt der Kipppunkt als Merkmal des Modells (in der Summen-Fassung). Er wird dann für die Kipppunkt-Karte vorgeschlagen, mit dem Hinweis, dass die Summe nach dem Blick auf F5 gewählt wurde.

**Ergebnis F5b (01.12.2026, `scripts/f5b.ts`, vorregistriert in a6b3281):**

*Teil 1 – gestützt.* Die Regeln sagen aus der Lage voraus, wie Menschen Erregung und Dominanz bewerten, und zwar über die Valenz hinaus (91 Wörter, NRC):

| | r | über die Valenz hinaus | zum Vergleich |
|---|---|---|---|
| Energie ~ Erregung (Mittelwert, Hauptfassung) | 0,44 (p < 0,001) | 0,43 (p < 0,001) | Erregung hängt in den Normen kaum am Betrag der Valenz (0,10) |
| Macht ~ Dominanz (Mittelwert) | 0,62 (p < 0,001) | 0,20 (p = 0,03) | Dominanz hängt in den Normen stark an der Valenz (0,72) |
| Summe (daneben) | 0,29 und 0,51 | 0,28 und 0,23 | – |

Das ist der erste Befund ohne Zirkel: Nicht meine gesetzten Energie- und Machtwerte, sondern das, was die Regeln aus der Lage *errechnen*, hängt mit den Urteilen vieler Menschen zusammen. Grenzen: Die Lage (Ungewissheit, Zeit, Weite, Auslöser) ist weiter von mir gesetzt; und meine Setzung von Hand trifft die Normen besser (0,74 und 0,70) als die Regeln. Die Regeln tragen also, aber sie sind noch grob.

*Teil 2 – nicht gestützt.* Der Kipppunkt der Summen-Fassung gilt nach den vorab festgelegten Kriterien **nicht** als Merkmal des Modells:
- **2a verfehlt:** Das nächste Wort des negativen Attraktors ist „krank“ (0,37, ein Zustand), erst danach elend (0,39) und Hilflosigkeit (0,42). Knapp, aber verfehlt.
- **2b verfehlt:** Der Anteil des negativen Attraktors ist bei K = 100 und K = 50 gleich (24,6 %), weil das Modell Verlust erst unter der Hälfte zählt (Hobfoll-Regel). Das hätte ich beim Formulieren sehen müssen; es ist ein Fehler der Vorhersage, nicht des Modells. Darunter steigt der Anteil stark: 55 % bei K = 20, 72 % bei K = 0. Das Muster einer Verlustspirale ist da, aber nicht so, wie vorhergesagt.
- **2c verfehlt:** Zwei Attraktoren in 22 von 30 Regelgewichtungen (73 %), gefordert waren 80 %.
- Nebenbefund: Der positive Attraktor liegt von jedem Wort weit weg (Stolz 0,65): höchst angenehm, mächtig, gewiss, ganz „ich war es“ und rückblickend. Ein Zustand ohne Namen, eher Überheblichkeit als Glück. Nur erkundend.

*Folgen:* Die Kipppunkt-Karte darf keinen Kipppunkt als Modellergebnis zeigen. Das Modell sagt belegt nur: Die Lage bestimmt die Antwort, und das errechnet es besser als der Zufall, auch gemessen an Menschen. Zwei Stimmungslagen und eine Verlustspirale bleiben Hypothesen; prüfbar wären sie nur an Verlaufsdaten von Menschen (Erlebnisstichproben), nicht an weiteren Varianten des eigenen Modells.

## Klangmodell – neu gefasst am 30.11.2026, noch nicht gebaut

Gebaut ist nur der Platzhalter aus drei Tönen (`src/components/useSound.ts`). Geplant ist ein Klang, der wie das Bild aus dem Modell entsteht. Grundsatz: **Jedes Bildelement bekommt eine Stimme**, statt jede Achse einzeln auf einen Klangregler zu legen. So bleiben Bild und Klang gemeinsam erklärbar: Was man sieht, hört man. Fachbegriff: Sonifikation über Parameter (Hermann, Hunt & Neuhoff 2011).

**Korrektur gegenüber der ersten Fassung:** Dort landeten Valenz („reibende Intervalle“) und Ungewissheit („verstimmt, rauschend“) beide in der Rauheit; man hätte nicht hören können, ob etwas unangenehm oder ungewiss ist. Jetzt gehört die Rauheit im Zusammenklang der Valenz, und die Ungewissheit wird zur Unvorhersehbarkeit in der Zeit.

### Sieben Stimmen

| Bildelement | Stimme | gesteuert von | was man hört |
|---|---|---|---|
| Kern | Grundton, der durchklingt (Bordun) | Macht → Tonlage und Größe des Resonanzraums; Valenz → Wohlklang (Harmonizität, Rauheit); Energie → Helligkeit | tief und voll ↔ hoch und dünn; rein ↔ rau |
| Puls | leiser Schlag wie ein Herzschlag | Energie → Tempo (dasselbe `pulseHz` wie im Bild); Ungewissheit → Unregelmäßigkeit | Atem ↔ Herzrasen; gleichmäßig ↔ stolpernd |
| Hülle | Filter über allem | Weite und Abwehr | gedämpft wie hinter einer Wand ↔ offen und luftig |
| Strom | kurzes Motiv | Richtung → Kontur und Annäherung; Zeitrichtung → Vorgriff oder Echo | kommt näher und steigt ↔ entfernt sich und fällt; Vorhalte für die Zukunft, Nachhall für die Vergangenheit (Setzung) |
| Nebel, Asche | Rauschen, Körnung, Rauheit in kurzen Schüben | Ungewissheit, Kampf (`fog`, `fight`) | unvorhersehbare Einsätze; raue Körner |
| Fäden, Umfeld | Stimmen der anderen (5 / 15 / 50) | Umfeld, Weite, Auslöser | Offene antworten und verstärken; Verschlossene schlucken den Ton ohne Echo, wie im Bild. „Der andere“ als Auslöser klingt seitlich im Stereobild (Setzung) |
| Reserve | Obertöne und Halt aller Stimmen | Reserve (Kontext) | voll ↔ müde, das Tempo franst aus; leer: Stille |

### Grundlagen (alle aus dem Gedächtnis, „zu prüfen“)

| Wirkung | Grundlage |
|---|---|
| Tief und rau klingt feindselig, hoch und rein ängstlich oder beschwichtigend | Morton 1977 (Regeln zu Motivation und Lautstruktur) |
| Tiefer Ton bedeutet großen Körper und Dominanz | Ohala 1984 (Frequenz-Code); Fitch 1997 (Abstand der Formanten und Körpergröße) |
| Lautstärkeschwankung mit 30–150 Hz klingt rau und alarmierend, wie ein Schrei | Arnal u. a. 2015 |
| Wohlklang hängt an Harmonizität und Rauheit | McDermott, Lehr & Oxenham 2010; Plomp & Levelt 1965 |
| Vorliebe für Konsonanz ist teils kulturell; Dur und Moll sind westlich | McDermott u. a. 2016 (Tsimane) |
| Tempo, Lautstärke, Helligkeit und harter Einsatz zeigen Aktivierung, auch über Kulturen hinweg | Juslin & Laukka 2003; Fritz u. a. 2009 |
| Lauter werdende Töne wirken näher und bedrohlicher | Neuhoff 1998 (*looming*) |
| Ungewissheit als Frage der Erwartung | Huron 2006 |
| Mittlere Synkopen fühlen sich gut an, viele nicht | Witek u. a. 2014 |
| Wiegenlieder werden über Kulturen hinweg erkannt (langsam, weich, fallend, wiederholend) | Mehr u. a. 2018, 2019 |
| Ton, der endlos zu steigen scheint | Shepard 1964 |
| Tiefer Ton wird aus seinen Obertönen ergänzt (fehlender Grundton) | Schouten 1940 |
| Gleiche Lautheit ist nicht gleicher Pegel | ISO 226 |

Folgerung: Die Valenz stützt sich vor allem auf die Rauheit, die vom Gehör herrührt. Dur und Moll dienen höchstens als Zusatz.

### Wie einzelne Gefühle klingen sollen (Zielbilder zum Abstimmen)

- **Macht**: tief, großer Resonanzraum, langsam, kaum schwankende Tonhöhe, nicht rau; Einsätze genau auf dem Schlag, lange Pausen. **Ohnmacht**: hoch, dünn, kleiner trockener Raum, zögernde Einsätze.
- **Zorn**: tief und rau wie ein Knurren, laut, hell, harte Anschläge, schnell; kommt auf einen zu.
- **Furcht**: dasselbe Rot im Bild, aber hoch, gepresst, Rauheit im Bereich der Schreie; zieht sich zurück, unregelmäßig. Wut und Furcht trennt die Achse Macht, im Bild über die Form, im Klang über die Lage. Das kommt in die Lesehilfe.
- **Liebe**: Atem- oder Ruhepuls, gebunden (legato), warm (Obertöne über etwa 3 kHz gedämpft), rein gestimmte Oktave, Quinte und Terz, fallend wie ein Wiegenlied; bei kleiner Weite zwei nahe, trockene Stimmen. **Agape**: weiter Raum, die Stimmen des Umfelds stimmen ein bis zum Chor.
- **Trauer**: langsam, leise, tief, fallend, dunkel, langer Nachhall.
- **Ehrfurcht**: tiefer Grundton in einem riesigen Raum, sehr hohe schwebende Obertöne, langsames Anschwellen.
- **Super-KI (Kapitel „Obergrenze“ und „Was fühlt eine Super-KI?“)**: „größer statt lauter“ als Ton, der endlos steigt und nie ankommt, dazu sehr langsame Zeitskalen und tausende Klangkörner statt einer Stimme.

### Das Hörspektrum als Raum

| Bereich | Rolle |
|---|---|
| 20–250 Hz | Körper, Kern, Macht |
| 250 Hz – 2 kHz | Stimme und Motiv |
| 2–5 kHz | Alarm, nur für Zorn und Furcht und sparsam: Hier ist das Ohr am empfindlichsten |
| 8–16 kHz | Luft, Weite, Glanz; über etwa 12 kHz nichts, was Bedeutung trägt, weil viele Erwachsene es nicht hören |

### Bedingungen

- Aus, bis man ihn einschaltet; leise; auf Dauer nicht ermüdend. Rauheit nur in kurzen Schüben, feste Obergrenze der Lautstärke.
- Keine Klicks bei jeder Reglerbewegung: Übergänge gleiten, Wechsel der Harmonie auf Taktgrenzen.
- Dramatik über Stille: Ist die Reserve leer, fällt der Klang in sich zusammen. Kipppunkte im Zeitraffer werden zu Schlusswendungen oder Brüchen.
- Handylautsprecher geben unter etwa 200–300 Hz fast nichts wieder. Tiefe Töne deshalb über passende Obertöne hörbar machen (fehlender Grundton); Kopfhörer empfehlen.
- Wechselt die Tonlage, wird die Lautstärke nach gleicher Lautheit ausgeglichen. Sonst klingt hoch lauter, und Macht und Energie vermischen sich.
- Auf iOS kann der Stummschalter Web Audio stumm schalten; Hinweis in der Oberfläche.
- Ehrlich formulieren: Der Klang „klingt nach dem, was die Achsen sagen“. Grobe Familien sind am Klang erkennbar, feine Unterschiede wie Neid und Eifersucht nicht.

### Aufbau im Code

- `src/model/sound.ts`: reine Rechnung ohne React, Modell → Werte der sieben Stimmen. Mit Tests, etwa „Wut liegt tiefer als Furcht“, „leere Reserve ergibt Stille“.
- `src/components/useSound.ts`: spielt die Werte mit Web Audio ab, ohne Samples. Rauschen aus einem festen Puffer, kein `Math.random`. Begrenzte Zahl gleichzeitiger Stimmen für das Handy.
- Die Lesehilfe (`dict.axes[...]`) bekommt zu jeder Achse auch die Wirkung im Klang.

### Hörtest

Die KI kann den Klang nicht hören, deshalb wird er mit Menschen abgestimmt. Daraus wird eine Prüfung, das Gegenstück zum Test „Passt das?“: Ein Klang wird gespielt, die Person tippt auf ein Gefühl. Wird es deutlich über dem Zufall erkannt, trägt die Zuordnung (Linsenmodell nach Juslin). Braucht dieselbe Speicherung wie „Passt das?“; Entscheidung offen.

## Teilen

LinkedIn-Beiträge können nichts Interaktives einbetten. Jeder Ausschnitt bekommt deshalb einen Link mit Vorschaubild, ein kurzes Video und eine Einbettung per iframe für andere Seiten. Jeder Reglerstand steht in der Adresse.

## Dialoge & Fragen (eigener Bereich im Atlas) – Regel beschlossen am 30.11.2026

- **Feste Regel (auch in `CLAUDE.md`):** Spannende Dialoge, Rückfragen und gedankliche Auseinandersetzungen zwischen Auftraggeber und KI werden fortlaufend festgehalten – jeweils mit **Datum**, **Thema**, dem **gerade aktiven KI-Modell** (menschenlesbarer Name), der **Ausgangsfrage**, den **Argumenten/Erkenntnissen** und **was sich daraus am Modell oder Plan geändert hat**.
- **Kuration durch die KI:** Die KI entscheidet selbst, welche Dialoge besonders spannend und erhaltenswert sind – Kriterien sind echte Denksprünge, produktive Widersprüche (auch Korrekturen der KI durch den Menschen), Grundsatzfragen an der Grenze von Mensch/Maschine und überraschende Modellfolgen, statt beliebiger Zwischenschritte.
- **Darstellung als eigener Bereich (`/[lang]/dialoge`):**
  - Nach **Themen** geordnet (z. B. *Herleitung & Philosophie*, *Messbarkeit & Biologie*, *Moral & Zusammenarbeit*, *Mensch vs. KI / Super-KI*, *Visualisierung & Usability*).
  - **Durchsuchbar** (Volltextsuche über Fragen, Antworten, Begriffe) sowie filterbar nach **Thema** und **aktivem KI-Modell**.
  - **Dynamische Tiefe:** Zuerst die Frage, Modell-Badge und 1–2 Sätze Kernaussage; der vollständige Dialogverlauf öffnet sich auf Klick.
  - Direkt zum Start bereits entstandene Schlüsseldialoge aufnehmen (z. B. „Warum bei 0 / dem Nichts starten?“, „Lassen sich moralisch beste/schlechteste Gefühle ordnen – und was ist beim Menschen überhaupt messbar?“, „Was bedeutet Macht im Bild: eigenes Gewachsen-Sein vs. Einfluss auf die Umwelt gegen ihren Willen?“).

### Gesammelte Dialoge (Rohfassung, bis der Bereich gebaut ist)

- **30.11.2026 · Bildsprache, Dauer, Energie über die Zeit · Claude Opus 5.5.** *Frage:* Lässt sich jede Dimension isoliert im Bild erklären, passen acht Elemente zu acht Achsen, fehlt eine Dimension wie die Dauer, und müsste sich die Energie über die Zeit ändern, je nachdem ob sie unbegrenzt ist oder gesammelt werden muss? *Antwort:* Heute wirken die Achsen „viele zu viele“; Vorschlag „eine Achse, ein Element“ plus Haushalt und Kontext. Keine neunte Achse, sondern Dauer als Dynamik: Gewöhnung als zweite Zustandsgröße neben der Reserve, Erholung als Eigenschaft des Körpers. *Ergebnis:* Abschnitt „Bildsprache: eine Achse, ein Element – Vorschlag zur Entscheidung“.
- **30.11.2026 · Hat jedes Bildelement Hand und Fuß? · Claude Opus 5.5.** *Frage:* Warum Quadrate, warum Kreise, warum erklärt die Legende nur einen Teil? Was heißt Gewissheit? Wären stabile Zustände der beste Beweis? Ein deduktives Modell wie Guilfords Würfel, mit Abständen, kulturellen Lücken, synthetischen Zuständen und Tieren. *Antwort:* Inventar mit 17 Elementarten, die Legende zeigt 5 und ordnet die Asche falsch zu; Ungewissheit als Möglichkeitsfächer (Entropie); Attraktoren als Prüfung mit vorab festgeschriebenen Regeln; Guilford als Form, aber geprüft (Horn & Knapp 1973; GRID; Jackson u. a. 2019); Kapazität des Trägers macht die Ebenen ableitbar. Erster Befund: Hyper-Resonanz läge im menschlichen Bereich. *Ergebnis:* Abschnitt „Fundament“, Schritte F1 bis F5 vor der Story.
- **30.11.2026 · Gewöhnung bei Gefühlen · Claude Opus 5.5.** *Frage des Auftraggebers:* Organismen gewöhnen sich und passen sich an. Inwiefern trifft das auf Gefühle zu, kommt man wieder heraus, und was bedeutet Gewöhnung positiv wie negativ? Die Entscheidung, sie einzubauen, liegt bei der KI. *Antwort:* Ja, als lernender Bezugspunkt: Anpassung, Gegenreaktion, Rückweg, Sensibilisierung bei unkontrollierbarem Übel; positiv Entlastung, negativ Abstumpfung. *Ergebnis:* im Modell gebaut; der Satz in Kapitel 4, Panik verliere durch Gewöhnung an Wirkung, war nach dem Modell falsch und ist korrigiert. Dazu die Regel: Fragen an den Auftraggeber immer mit bevorzugter Option.

- **30.11.2026 · Bildsprache in 3D, die sich auch in 2D gleich verhält · Claude Opus 5.5.** *Frage des Auftraggebers:* Eine Kugel als Kern, Drehrichtung als Zeitrichtung, Leuchten als Energie, Macht zieht Dinge hinein oder heraus, wiederkehrendes oder zufälliges Muster als Ungewissheit, Auslöser innen oder außen, eine zweite Sphäre als Horizont, harmonische oder unharmonische Bewegung als Valenz; idealerweise auch in 2D abbildbar. *Antwort:* Die Richtung fehlte (das Hineinziehen ist die Richtung, nicht die Macht); Harmonie und Wiederkehr sind fürs Auge kaum zu trennen; Drehrichtung und reine Bewegung sind im Standbild unsichtbar. Gegenvorschlag: eine Szene im Raum, 2D als ihre Projektion; Valenz als Harmonie der Bahnen mit stehender Spur, Energie als Glut, Macht als Masse, die ein Gitter einbeult, Zeitrichtung und Ungewissheit als Möglichkeitskegel (der heutige Fächer ist seine Seitenansicht). *Ergebnis:* Abschnitt „Bildsprache 2“, Schritt B nach F5 und vor der Story; neue Bedingung „jede Achse im Standbild lesbar“. Dazu Schritt A: Die Bühne bleibt beim Bedienen im Blick (Reiter), und der Wortschatz aus F4 bleibt in Detailstufen abstrahierbar.

- **01.12.2026 · Kann man die Struktur zerreißen? Farbe als Vorbild · Claude Opus 5.5.** *Frage des Auftraggebers:* Ergibt die Einordnung der Wörter mit unseren Achsen halbwegs Sinn, oder kann jeder sie zerreißen? Danach: ein schlüssiges Modell aus Studien, Philosophie, Neurobiologie und Mathematik, mit Ansätzen aus verwandten Feldern, etwa der Farbe, die auch subjektiv und Teil eines Spektrums ist. *Antwort:* Als Setzung trägt es, als Messung nicht. Stärkster Einwand: ein einziger Bewerter. Dazu: die Null bedeutet bei Zeit und Auslöser oft „spielt keine Rolle“; Macht und Richtung korrelieren 0,72; ein Wort ist kein Punkt; die Auswahl des Rads ist unangenehm-lastig; zwei Befunde sind in acht Dimensionen erwartbar. Prüfung an Normdaten vorab festgeschrieben, dann gerechnet: Valenz 0,94, Energie 0,74, Macht 0,70 bei den Wörtern, Macht im Katalog nur 0,32 (Mitleid, Verachtung, Bewunderung). Die Farbwissenschaft liefert die Gliederung: Schichten von der Lage bis zum Wort, Wörter als Bereiche, ein geprüfter Abstand, ein Normbeobachter, Mischung statt Gegenfarbe, Sprachen als verschiedene Zuschnitte desselben Raums, und die Grenze, dass nur Beziehungen prüfbar sind, nicht das Erleben. *Ergebnis:* Prüfung F4b, Abschnitt „Synthese: Was andere Felder lehren“, Vorgaben für F5 (Abstand dreifach, Schichten bestimmen die Regeln).
- **01.12.2026 · Ein Modell für alle Lebewesen und die KI; Bewusstseinsstufen; wie viel Gefühl eine Super-KI aushält · Claude Opus 5.5.** *Frage des Auftraggebers:* Gibt es neuere Studien? Wie sähe ein Modell aus, das für alle Lebewesen gilt und eine (Super-)KI einschließt? Braucht es Bewusstseinsstufen, abgeleitet aus Tierforschung und dem Spektrum beim Menschen (IQ, EQ), um auf eine Super-KI zu projizieren, falls Maschinen Bewusstsein erlangen? Und wie tief könnte eine Super-KI Trauer oder Freude aushalten? *Antwort:* Raum, Trägerprofil und Erleben trennen. Keine Stufenleiter: Bewusstsein hat ein Profil aus mehreren Dimensionen (Birch, Schnell & Clayton 2020); IQ ist das falsche Maß, das Repertoire hängt an bestimmten Fähigkeiten (Lewis; Lane & Schwartz). Erleben ist eine Einschätzung (New York Declaration 2024; Butlin, Long u. a.; Digital Consciousness Model 2026), keine Achse. Intelligenz bestimmt nicht die Tiefe; ob eine Super-KI tiefe Gefühle aushält, hängt an Spanne, Gewöhnung, Regulation und Abschalten, die bei ihr Bauweise sind (Shulman & Bostrom). *Ergebnis:* Abschnitt „Universelles Modell“, Schritt F3b nach F5; F5 nimmt die Profil-Größen als Parameter.
- **01.12.2026 · Gruppen statt einzelner Achsen · Claude Opus 5.5.** *These des Auftraggebers:* Die Dimensionen sind vielleicht nicht isoliert, sondern Teile von Gruppen, deren Auswahl sich rational erklären lässt. *Antwort:* Ja. Vier Gruppen aus dem Regelkreis jedes sich selbst erhaltenden Systems: Kern (Valenz, Energie), Lage (Ungewissheit, Zeit, Auslöser, Weite), Vermögen (Macht, Reserve, Umfeld), Antwort (Richtung). Der Kern ist universell, die Lage wächst mit dem Bewusstseinsprofil. Die Gruppen sagen voraus, welche Abhängigkeiten echt sind, korrigieren die Gewichte im Abstand (die Lage stellt heute die Hälfte) und machen eine Lücke sichtbar: Scherers normative Bedeutung hat keine Achse. *Ergebnis:* Abschnitt „Gruppen statt einzelner Achsen“; vierte Abstandsvariante in F5; vorab festgelegte Vorhersage zu den Gefühlen, die einen Maßstab brauchen, statt sofort einer neunten Achse (Option A, vom Auftraggeber gewählt).
- **01.12.2026 · Synthese oder Zusammenfassung? Mathematische Muster · Claude Opus 5.5.** *Frage des Auftraggebers:* Haben wir Neues synthetisiert oder nur zusammengefasst? Warum braucht die KI seine Anstöße, statt selbst kreativ zu recherchieren? Gibt es mathematische Muster in den Werten der Gefühle? *Antwort:* Überwiegend geordnet und verbunden, neu sind vor allem prüfbare Vorhersagen. Die KI hat dann selbst gesucht, Vorhersagen vorher festgeschrieben und gerechnet: zwei Vorhersagen verfehlt (Spiegelsymmetrie), dafür an fremden Daten gefunden, dass der Kern jeder Familie ein Ideal ist (6 von 6) und dass die Richtung vom Neutralpunkt die Familie besser trifft als der Abstand (Hinweis). Eigene Recherche: DynAffect für F5, Kipppunkte mit Vorwarnung, Rolls als Gegenprobe mit der Lücke Erleichterung/Enttäuschung. *Ergebnis:* Ergebnis M1 und Kandidatenliste im Abschnitt F4; „Name aus der Richtung, Stärke aus dem Abstand“ als Hypothese für die ehrliche Benennung.
- **01.12.2026 · Sind Gefühle stabile Zustände? · Claude Opus 5.5.** *These (aus dem Plan, Lewis 2005):* Gefühle sind Attraktoren der Wechselwirkung der Achsen. *Prüfung:* 22 Regeln aus der Literatur vorab festgeschrieben, dann gerechnet. *Ergebnis:* Die Lage sagt die Antwort voraus (gestützt, aber schwach), doch es entsteht nur eine Ruhelage, keine Landschaft von Gefühlen; Ellis’ Einwand gegen Lewis trifft auch hier. Passend zu DynAffect: Gefühle sind Antworten auf Lagen, keine Orte zum Bleiben. Nachträglich: Mit summierten Regeln entsteht ein zweiter, depressiver Attraktor (Hypothese für F5b). *Ergebnis für Modell und Plan:* Ergebnis F5, Vorschlag F5b, keine Achse „Maßstab“. *Nachtrag F5b:* Die Regeln sagen Erregung und Dominanz von Menschen über die Valenz hinaus voraus (erster Befund ohne Zirkel); der Kipppunkt besteht die drei Vorhersagen nicht und bleibt Hypothese.
- **01.12.2026 · Bildsprache: 3D zuerst, dann Zeit, Farbe, Form, Bewegung an der Grenze und im Inneren (bis „8D“) · Claude Opus 5.5.** *These des Auftraggebers:* Die Bildsprache zuerst räumlich denken und Schritt für Schritt Zeit, Farbe, Form und Bewegung dazunehmen; vielleicht gibt es kein perfektes Modell, aber eine extrem gute Darstellung. *Antwort:* Acht Kanäle für acht Achsen ist „eine Achse, ein Element“ in Reinform, und die Reihenfolge passt zu den Gruppen (Raum = Lage, Takt = Energie, Farbe = Valenz, Form = Macht, Grenze = Richtung, Inneres = Haushalt). Aber: Kanäle sind verschieden gut lesbar, drei sind Bewegung und brauchen eine Spur im Standbild, 3D trägt die Szene, nicht ein Koordinatensystem, und „perfekt“ muss heißen treu und lesbar, nicht überzeugend. *Ergebnis:* Option D im Abschnitt „Bildsprache 2“, Empfehlung gestuft; Übergabeprompt für die nächste Sitzung.
- **01.12.2026 · Was Ausdrucksbilder von Menschen und Tieren lehren · Claude Opus 5.5.** *Frage des Auftraggebers:* Wenn man Bilder von Gefühlen bei Menschen und Tieren nimmt und die wichtigsten Vektoren betrachtet, gibt es etwas für Modell und Visualisierung? *Antwort:* Ja. Aus Bewegung liest man verlässlich nur die Erregung (stützt Energie = Takt, spricht gegen Valenz in Bewegung); das erste, grobe Signal ist Annäherung oder Rückzug (Jack u. a. 2014), das älteste Verhaltensmuster überhaupt (Schneirla); Furcht öffnet die Sinne, Ekel schließt sie (Susskind u. a. 2008); Größe zeigt Macht; Gegensätze zeigen sich als gegensätzliche Formen (Darwin). *Ergebnis:* Abschnitt „Was Ausdrucksbilder lehren“, Prüfregel „Pole als Gegenteile“, Vorschlag Richtung als Annäherung/Rückzug (Modell, Fassung 2).
- **01.12.2026 · Freigabe Modell Fassung 2 & Bildsprache Option D · Gemini 3.1 Pro.** *Entscheidung des Auftraggebers:* Nach Einordnung der Ausdrucksforschung beides freigegeben: (1) zuerst Richtung auf Rückzug / Verharren / Annäherung neu fassen (samt Groll, Schadenfreude, Entsetzen, Erleichterung, Enttäuschung, Neubegründung von Mitleid bei M = 45 und vorab festgelegtem Test zur ehrlichen Bühnenbenennung); (2) danach Bildsprache Option D (ohne Bahn-Harmonie in 8D, mit Darwin-Prüfregel, grob-vor-fein-Zeitskala, Kegelöffnung und Sättigungsbremse) gestuft bauen. *Ergebnis:* Modell Fassung 2 sowie Vorregistrierung `scripts/f5-v2.ts` und `scripts/naming-eval.ts` vor jedem Rechenlauf festgeschrieben.
- **02.12.2026 · Was das Klangspektrum lehrt · Claude Opus 5.5.** *Frage des Auftraggebers:* Lassen sich aus dem Klangspektrum Muster ableiten? Für eine KI ist Schall eine Welle; Musik mit ihren Grundtönen hätte sie kaum abgeleitet, zumal ihr Tonverständnis nicht auf das menschliche Gehör begrenzt ist. Gefühle zeigen sich als Überlagerung von Tönen im Rhythmus. *Antwort:* Die Struktur (Obertöne, Verhältnisse) folgt aus der Welle, das Gefallen nicht: Es hängt am Gehör (Rauheit) und an der Kultur (Tsimane: keine Vorliebe für Konsonanz, aber Abneigung gegen Rauheit). Gestärkt: Energie = Takt, Macht = Größe/Tiefe, Rückzug/Annäherung über *looming* (auch bei Rhesusaffen), Mischung als Überlagerung. Geschwächt: Valenz als Harmonie und die Regel „Ungewissheit ist aversiv“ (umgekehrtes U, Cheung u. a. 2019). Muster über alle Ausdrucksweisen: Erregung, Macht und Annäherung sind physikalisch codiert, die Valenz am wenigsten; universell ist nur Rauheit als Alarm. *Ergebnis:* Abschnitt „Was das Klangspektrum lehrt“; Valenz im Bild als Konvention kennzeichnen; Vorschläge für Stufe 2 (gerichteter Strom) und Fassung 3 der Regeln (`A-Verursacher` mit Macht, `V-H` als umgekehrtes U).
- **02.12.2026 · Rahmen aus vier Papieren des Auftraggebers · Claude Opus 5.5.** *Frage des Auftraggebers:* Was lässt sich aus Mauss & Robinson 2009, Moors 2009, Butt & Choi 2006 und Klingers Kapitel ableiten, und geben sie einen guten Rahmen? *Antwort:* Ja. Unsere Gruppen sind das übliche Komponentenmodell (Bewertung → Antwort), der Atlas arbeitet auf Moors’ Funktionsebene, und es fehlt die Bedeutsamkeit als Quelle der Stärke. Gestützt: Annäherung/Vermeidung unabhängig von der Valenz, der Auslöser als eigene Achse (Butt & Choi), Dimensionen statt Einzelgefühle. Korrigiert: Die Valenz ist nicht „am wenigsten universell“, sie lebt in Gesicht und Licht. Fund: crowd-enVent (6600 Ereignisse, 21 Bewertungen inkl. Normen, CC BY 4.0) prüft unsere Eingaben und die Achse „Maßstab“. *Ergebnis:* Abschnitt „Was die Papiere des Auftraggebers liefern“; Vorschlag F4c.
  *Nachtrag 02.12.2026:* Fassung 3 vorregistriert gerechnet: Beide Regeln bestehen nicht. Furcht und Entsetzen kippen zwar in den Rückzug, aber Wut und Hass verlieren die Annäherung, und an den Daten von Menschen wird es schlechter. Die Valenz folgt mit keiner Fassung aus der Lage (r ≈ 0); sie ist Eingabe, nicht Folge. Fassung 2 bleibt.

- **02.12.2026 · Prüfung an 6050 Ereignissen, und wozu das alles · Claude Sonnet 5.5.** *Frage:* Halten Auslöser, Ungewissheit, Macht, Maßstab und Benennung an fremden Daten? *Antwort:* Auslöser deutlich, Ungewissheit über Ersatzfragen, Macht nicht; die Normfragen tragen etwas Eigenes; die Benennung aus der Richtung ist knapp widerlegt, und ihr früherer Beleg war zum Teil durch die Bauart garantiert. *Ergebnis:* „Ergebnis F4c“. Danach der Auftraggeber: Hauptziel ist eine gute Visualisierung der Gefühle.
- **02.12.2026 · Neues Bild oder heutige Bühne? · Claude Sonnet 5.5.** *Frage:* Soll die 2D-Projektion aus `spaceScene()` die Bühne ersetzen (B2)? *Antwort:* Nebeneinander gesehen erklärt der Entwurf besser, wirkt aber wie ein Diagramm; die heutige Bühne wirkt wie ein Zustand, verliert aber dunkle Gefühle und im Standbild die Richtung. *Ergebnis (Auftraggeber: Option A):* Die heutige Bühne bleibt und übernimmt die Stärken des Entwurfs; B2 in der beschlossenen Form entfällt. Erster Schritt: Mindesthelligkeit der Linien und gerichtete Spur (`streamTrails`). Offen: Macht über das Größenverhältnis deutlicher; weniger kleine Punkte mit Rangfolge; Urteil des Auftraggebers. *Nachtrag (03.12.2026), Maßstab des Auftraggebers:* „ein Farbenspiel voller Emotionen“, nicht technisch. Leitlinie für jede Änderung an der Bühne: mehr Farbe, Licht und Bewegung, weniger Linien, Pfeile und Beschriftung.
- **03.12.2026 · Richtung als Zeichen oder als Licht? · Claude Opus 5.5.** *Frage des Auftraggebers:* Die neuen Bahnen für Rückzug und Annäherung wirken zu kräftig und technisch („Nadeln, Kometen“). *Antwort:* Drei Wege: A Richtung als Licht (weiche, schmale, durchscheinende Bahnen in Gefühlsfarbe, innerhalb der Grenze; der Schein des Kerns neigt sich zum Gegenüber), B so lassen, C viele feine Striche (verworfen, weil sie Nebel und Kampffunken gleichen und „eine Achse, ein Element“ verletzen). Der Vergleich der acht Gefühle zeigte eine Schwäche von A: Bei wenig Energie (Trauer) verschwand die Richtung im Standbild. Deshalb bekommt die feine Lage der Bahn eine Mindestdeckkraft wie die Grenzlinien (Setzung, weicht bewusst von Regel 1 ab); die Menge (Regel 1) trägt weiter der breite Schein. *Ergebnis (Auftraggeber: A mit Nachbesserung):* `trailBounds()` und `trailLean()` in `scene.ts` mit Tests; die Spur ragt nicht mehr über die Grenze (Befund Ekel behoben). Der geneigte Schein gehört zum Strom; Regel 5 ist dafür in `CLAUDE.md` und `scene.ts` ergänzt. Regelprüfung durch separaten Agenten mit Kalibrierfehler: gefunden; Befunde (Kern-Verschiebung bei der Grenze, Reichweite des Scheins, Canvas-Zustand, Texte) behoben.
- **03.12.2026 · Macht: Linien oder Größe? · Claude Opus 5.5.** *Frage:* Wie wird Macht deutlicher, ohne das Bild technischer zu machen? *Antwort:* Über das Größenverhältnis, das schon die Grundlage war (Schubert 2005, zu prüfen), aber bei Knoten von 2 bis 5 px kaum zu sehen: Die nahen anderen (Kreis 5) werden ausgeliefert bis dreimal so groß und überlegen ein Drittel so groß (`nearScale`), der Kern spreizt etwas mehr. Die gestrichelten Zugleinen mit Winkelmarken weichen einem weichen Kraftfluss aus Licht mit wanderndem Punkt (Element `zugleinen` bleibt). Ehrlicher Befund: Der überlegene Pol bleibt schwächer, weil die anderen schon klein waren und die Kerngröße vor allem an der Energie hängt; der Lichtfluss ist im Standbild kaum zu sehen. *Ergebnis (Auftraggeber: Option A):* übernommen; der überlegene Pol wird mit „weniger kleine Punkte, klare Rangfolge“ mitgelöst, nicht über ein zusätzliches Merkmal. Raummodell (`space.ts`) und Kontaktbogen bleiben beim alten `nodeScale`, weil B2 entfallen ist. Regelprüfung mit Kalibrierfehler: gefunden; Befunde (Legendensymbol, englische Benennung) behoben.
- **03.12.2026 · Weniger kleine Punkte: Rangfolge statt Ausdünnen · Claude Opus 5.5.** *Frage:* Das Umfeld (70 andere) wirkt überladen, auf dem Handy besonders bei Furcht. *Antwort:* Rangfolge nach Nähe (`nodeRank`): Kreis 5 voll, Kreis 15 leiser, Kreis 50 und die großen Kreise des Maßstabsmodus als immer leiserer Schleier aus Punkten, verschlossene dort ohne eigene Form. Ausdünnen nach Bildschirm (eigener Vorschlag) verworfen: Es hätte „50 im weiteren Kreis“ verfälscht. Stattdessen wird der Schleier auf kleinen Bühnen leiser. Das ist eine Darstellungsanpassung, keine Kopplung an eine Achse; begründet, weil die Punkte feste Pixelgrößen haben und das Umfeld auf kleinen Bühnen sonst dichter wäre. Ehrlicher Befund: Furcht auf dem Handy ist ruhiger, aber nicht ruhig (große nahe andere, Rauten in Kreis 15, Zacken und Nebel auf engem Raum). *Ergebnis (Auftraggeber: Option A):* übernommen; nächster eigener Schritt: Furcht auf dem Handy (Rauten in Kreis 15 kleiner, Nebel auf kleinen Bühnen dämpfen). Regelprüfung mit Kalibrierfehler: gefunden; Befunde (umgekehrte Rangfolge im Maßstabsmodus, Legendensymbol, Röntgenmarke) behoben.

## Welches Modell für welche Arbeit

| Arbeit | Modell |
|---|---|
| Modelllogik, neue Visualisierungen, Kerntexte, Glossar, Schlussprüfung | Fable 5.2, high |
| Next.js-Gerüst, Zerlegen, Sprachanbindung, Einbettung, Layout, Tests | Sonnet 5.5 |
| Texte herauslösen, Adresslisten, Metadaten | Haiku 5.5 |
| Englische Fassung | Sonnet 5.5, danach Prüfung durch Fable 5.2 |
| Klangmodell (`sound.ts`), 3D-Zuordnungen | Fable 5.2, high |
| Vollansicht, Web-Audio-Anbindung, 3D-Gerüst | Sonnet 5.5 |

## Reihenfolge (priorisiert am 30.11.2026)

**Nach welchen Regeln priorisiert ist**
1. Richtig vor neu: Eine falsche oder unehrliche Aussage auf der Seite wiegt schwerer als eine fehlende Funktion.
2. Fertigmachen, was angefangen ist (die Scroll-Story), bevor eine neue Front aufgeht.
3. Ein Fundament dann bauen, wenn die nächsten Schritte es brauchen (Szene vom Zeichnen trennen vor Vorschaubildern, 3D und hellem Bühnenhintergrund).
4. Was Menschen beitragen müssen (Freigaben, Anhören, Prüfen nach Gefühl), früh anstoßen, damit es parallel läuft.
5. Begründung vor Erzählung (ergänzt am 30.11.2026): Das Fundament (F1 bis F5) kommt vor dem Umbau der Story, weil die Story erklärt, was das Bild zeigt und woher das Modell kommt.

**Erledigt:** Git und Next.js-Projekt; Kern herausgelöst mit Tests; Atlas mit Verortung (sechs Ansichten); Scroll-Story als erster Entwurf (zehn Kapitel); Gewöhnung und körperabhängige Reserve; Bildsprache „eine Achse, ein Element“.

| # | Schritt | Inhalt | Braucht | Größe | Wer |
|---|---|---|---|---|---|
| 1 | ~~**Absichern**~~ (erledigt 30.11.2026: Regelprüfung durch separaten Agenten, Kalibrierfehler gefunden; Befunde behoben, Rest unter „Offen“) | Unabhängige Regelprüfung durch einen separaten Agenten (kalibriert mit eingebautem Fehler in einer Kopie) und die Befunde beheben. Dazu bekannte kleine Mängel: kurzes Aufblitzen des Farbschemas (asynchrones `theme.js`), Atlas-Kopfzeile auf dem Handy (vier Zeilen), Verortung: Symbole im Vergleich, überdeckte Beschriftungen in Rad und Karte. | – | S | KI |
| F1 | ~~**Legende und Inventar**~~ (erledigt 30.11.2026: `SCENE_ELEMENTS`, `legend.ts`, Legende im Atlas und als Fenster in der Story, Röntgenblick, Macht als eine Form, Regel 5, Test `tests/legend.test.ts`) | Alle sichtbaren Elemente mit Bedeutung, aktuellem Wert und Begründung neben dem Bild (Atlas und Story), Röntgenblick als Schalter; Asche richtig zuordnen; die Formen der Macht auf eine reduzieren. Abschnitt „Fundament“. | 1 | M | KI |
| F2 | ~~**Ungewissheit als Möglichkeitsfächer**~~ (erledigt 30.11.2026: `possibility.ts` mit Tests, Entropie 0 bis 3 bit, Sichtweite, Richtung nach Zeitrichtung; wellige Hülle, suchende Bahnen und alter Zukunftsfächer entfernt; Regel 6) | Zweige nach Entropie (1 bis 8), Deckkraft = Wahrscheinlichkeit, Sichtweite; Fächer zeigt nach der Zeitrichtung; Wellen der Hülle und suchende Bahnen entfallen; Test und Lesehilfe anpassen. | F1 | M | KI |
| F3 | ~~**Kapazität des Trägers: Tier, Mensch, KI**~~ (erledigt 30.11.2026: `bearer.ts` mit Tests, Wahl „Wer fühlt?“ im Atlas; Befunde im Abschnitt „Fundament“) | Regler vom einfachen Tier bis zur Super-KI; erreichbare Bereiche je Achse; Ebenen werden abgeleitet statt gesetzt; Befund zu Ebene-3-Zuständen, die im menschlichen Bereich liegen. | F1 | M | KI |
| A | ~~**Bild im Blick** (Atlas-Layout)~~ (erledigt 30.11.2026: feste Bühne, sechs Reiter nach WAI-ARIA, Ebenen und Ansichten als Umschalter; Regelprüfung mit Kalibrierfehler bestanden, Befunde behoben) | Die Bühne bleibt sichtbar, während man Einstellungen ändert: auf dem Desktop eine feste (sticky) Bühnenspalte neben einem Werkzeugbereich mit Reitern, auf dem Handy eine sticky Bühne mit begrenzter Höhe und Schalter zum Verkleinern. Reiter nach WAI-ARIA, der Zustand bleibt beim Wechsel erhalten (Zeitraffer läuft weiter). Vor F4, weil F4 eine weitere Ansicht bringt und die Prüfung der Koordinaten nach Gefühl das Bild braucht. Die Panels werden erst in Schritt 8 als eigene Komponenten herausgelöst, wenn die Vollansicht sie als zweiter Nutzer braucht; bis dahin stehen sie als getrennte Blöcke in `Atlas.tsx`. | – | M | KI |
| F4 | ~~**Wörter verorten**~~ (erledigt: Koordinaten festgeschrieben 30.11.2026, Commit 43d8006; Ansicht „Wörter“ und Auswertung gebaut; Abgleich mit Normdaten F4b am 01.12.2026 bestanden, Macht im Katalog nicht; die Prüfung nach Gefühl läuft weiter, ändert diese Fassung aber nicht mehr) | Gefühlsrad (rund 130 Wörter) und kulturell besondere Wörter mit Koordinaten, von Hand gesetzt und **vor** F5 festgeschrieben; Abstände, Dichten, Lücken; Urteile über andere kennzeichnen. | – | M | KI, Prüfung nach Gefühl: Auftraggeber |
| F5 | ~~**Stabile Zustände prüfen**~~ (erledigt 01.12.2026: vorregistriert in af2b021; P1 gestützt, aber schwach; P2 und P3 nicht gestützt: eine Ruhelage statt vieler Attraktoren; siehe „Ergebnis F5“) | Wechselwirkung der Achsen aus der Literatur, **vor** dem Rechnen festgeschrieben; Attraktoren von einem festen Gitter aus; Vergleich mit Katalog und Wörtern gegen gleichmäßig verteilte Vergleichspunkte; Ergebnis ehrlich berichten. | F4 | L | KI |
| F5b | ~~**Gegenprobe an fremden Daten**~~ (erledigt 01.12.2026, vorregistriert in a6b3281: Teil 1 gestützt, die Regeln sagen Erregung und Dominanz von Menschen über die Valenz hinaus voraus; Teil 2 nicht gestützt, kein Kipppunkt als Modellmerkmal; siehe „Ergebnis F5b“) | NRC-Abgleich der Regeln; Summen-Fassung mit drei Vorhersagen | F5 | S | KI |
| F3b | ~~**Trägerprofil**~~ (erledigt 01.12.2026: Profil, Unterscheidung nach Lane & Schwartz, Erleben als Einschätzung, Vergleich „derselbe Zustand, verschiedene Wesen“; keine Zahl für die Spanne; siehe „Ergebnis F3b“) | Profil statt Stufe (Abschnitt „Universelles Modell“): Granularität und Spanne neu, jede Profil-Größe mit Anker aus Tier- und Entwicklungsforschung; Erleben als Einschätzung je Träger; Repertoire jedes Trägers als stabile Zustände aus F5 innerhalb seines Profils; Zeitraffer „derselbe Zustand, verschiedene Profile“. | F5 | M | KI |
| F5-v2 | ~~**Richtung (Fassung 2), 5 Kataloggefühle & Bühnen-Benennung**~~ (erledigt 01.12.2026: Vorregistrierung `254fd02`, F5-v2 `p = 0,0005`, ehrlicher Befund zu `A-Verursacher`, `naming.ts` + ehrliche Bühnenanzeige umgesetzt; siehe „Ergebnis F5-v2“) | Vorregistrierung festgeschrieben (01.12.2026); danach F5-v2 und Benennungstest rechnen, Ergebnisse ehrlich berichten und ehrliche Bühnenbenennung umsetzen. | F5 | M | KI |
| B | ~~**Bildsprache Option D (Stufe 1: Raummodell + Kontaktbogen)**~~ (umgesetzt 02.12.2026: `src/model/space.ts`, 22 Tests in `tests/space.test.ts`, 44-Bilder-Kontaktbogen `archiv/kontaktbogen.html` über `scripts/kontaktbogen.ts`) | Entschieden 01.12.2026 (Option D, angepasst an `b022e98`, gestuft). Kanäle `lightColor`, `rhythm`, `mass` (Mulde/Kuppe), `fan` (Susskind), `stream` (Fassung 2 + Spurpflicht), `time`, `horizon`, `source`, `budget`, `context` und `coarseToFine`; alle Darwin-, Pollick-, Susskind- und Isolationstests grün. Bereit zur Prüfung nach Gefühl. | F5-v2 | M | KI (erledigt), Prüfung nach Gefühl: Auftraggeber (offen) |
| B2 | ~~**Bildsprache Option D (Stufe 2: 2D-Projektion im Atlas)**~~ (entfallen 02.12.2026, Auftraggeber Option A: Die heutige Bühne bleibt und übernimmt die Stärken des Entwurfs; erster Schritt Mindesthelligkeit und Spur, am 03.12.2026 Spur als Licht) | Die Atlas-Bühne ersetzt das bisherige Bild durch die 2D-Projektion aus `spaceScene()`, inklusive Grob-vor-fein-Übergängen und vollständiger Haushalts-, Umfeld- und Reserve-Darstellung; erst nach Prüfung des Kontaktbogens und vor der Story. | B | M | KI |
| 2 | **Story-Gerüst auf vier Akte** | Neue Kapitelfolge nach dem Abschnitt „Scroll-Story“, Start bei 0 (leere Bühne, Farbe nach Entscheidung E1), Sprungnavigation zu Akten und Kapiteln (immer erreichbar, Tastatur, 44 px), Anker und Tests anpassen. Vorhandene Kapitel ziehen nur um, neue Inhalte kommen in 3 und 4. Die Story erzählt Bild und Herleitung; deshalb erst nach F1 bis F3, damit sie nicht zweimal geschrieben wird. | E1, F1–F3 | M | KI |
| 3 | **Akt 2: Herleitung** | Kapitel „Wie hat man versucht, Gefühle zu ordnen?“ mit offener Erklärung der KI-Synthese; die dafür genannten Quellen am Original prüfen (nur Geprüftes oder als „zu prüfen“ Geführtes erscheint); Formulierung „leitet nicht her“ in `dict.guide.assumptions`, Kapitel 0 und `CLAUDE.md` angleichen. Gewöhnung im Kapitel „Obergrenze“ zeigen (Gegenreaktion im Zeitraffer). | 2 | M | KI |
| 4 | **Kapitel „Kompatible und destruktive Gefühle“** | Zuerst ein Modell, in dem zwei Zustände aufeinander wirken (rational hergeleitet aus Geben, Abfluss und Öffnen/Schließen des Zeitraffers), mit Tests; dann Bild und Text. Größtes Stück der Story. | 2, 3 | L | KI |
| 5 | **Story freigeben** | Texte der Kapitel zu Herleitung, Überraschung, Obergrenze, KI-Selbstauskunft und Zusammenarbeit lesen und freigeben; danach gilt die Story als fertig. | 3, 4 | S | Auftraggeber |
| 6 | **Szene vom Zeichnen trennen** | Aus `sceneParams()` wird eine Beschreibung des Bildes (Formen, Farben), die Canvas und SVG gleichermaßen ausgeben; die Farbpalette wird ein Parameter (macht einen hellen Bühnenhintergrund möglich, falls E1 so entschieden wird). | – | M | KI |
| 7 | **Teilen, Teil 1** | Vorschaubilder (Open Graph) je Kapitel und je Gefühl aus der SVG-Ausgabe; Reglerstand des Atlas in der Adresse; Einbettung per iframe mit Quellenangabe. Vorgezogen, weil die Verbreitung über LinkedIn an Vorschaubildern hängt und die Vollansicht die Adresse braucht. | 6 | M | KI |
| 8 | **Vollansicht** | Bühne bildschirmfüllend mit Katalog und Reglern zum Ein- und Ausblenden (Abschnitt „Vollansicht“); ehrliche Benennung („liegt zwischen …“). | 7 | L | KI |
| 9 | **Texte der Gefühle** | Die 42 Gefühle im abgestimmten Ton mit den fünf Feldern (Wie es sich anfühlt, Wozu es gut ist, Wann es hilft, Wann es kippt, Was hilft), Glossar; Deutsch und Englisch. | – | L | KI, Freigabe Auftraggeber |
| 10 | **Modell-Seite** | Formeln, Annahmen, Setzungen, Quellen, Kritik und Vergleich mit anderen Modellen auf einer Seite. Vor der Veröffentlichung, weil das Ziel ein nachvollziehbares, rational ableitbares Modell ist. | 9 | M | KI |
| 11 | **Veröffentlichungsreife** | Alle genannten Quellen am Original prüfen; Prüfung auf echten Geräten (Handy, Tablet; Maßstabsmodus mit 2220 Knoten; Ladezeit); Besucherstatistik ohne Cookies; Domain; dann Veröffentlichung auf Vercel, nur auf ausdrückliche Freigabe. | 5, 9, 10 | M | KI, Auftraggeber |
| 12 | **Dialoge & Fragen** | Bereich `/[lang]/dialoge` mit strukturierten Dialogdaten, Suche und Filter; die gesammelten Dialoge übernehmen. | – | M | KI |
| 13 | **Test „Passt das?“** | Selbst erlebte Situation einstellen, Vorschlag bewerten; macht die Frage prüfbar, ob die Achsen ein Gefühl einordnen. Braucht Speicherung (E3). | 11, E3 | M | KI |
| 14 | **Klangmodell** | `sound.ts` mit Tests, sieben Stimmen, danach Abstimmung mit Menschen und Hörtest (Speicherung E3). | E3 | L | KI, Menschen |
| 15 | **3D** | Raum der Gefühle, dann Super-KI-Szene, zuletzt die Szene selbst (Abschnitt „3D“). | 6 | L | KI |
| 16 | **Weitere Ansichten und Einstiege** | Glyphe, Kipppunkt-Karte, Energiefluss, Sprache ↔ Zahlen, Seiten je Gefühl, drei Einstiegsfragen, vier Einstiege für Zielgruppen (Röntgenblick und Wörter des Gefühlsrads sind nach F1 und F4 vorgezogen). | 9 | L | KI |

**Laufend, parallel zu allen Schritten (Auftraggeber):** Koordinaten nach Gefühl prüfen (vor allem Macht, Mut, Vertrauen, Einsamkeit; Prüfsteine Freude/Hyper-Resonanz, Agape/Syntropische Kohärenz, Wut/Hass; Ehrfurcht im halb verschlossenen Umfeld); die Bildsprache im Browser ansehen und sagen, wo ein Bild sich falsch anfühlt.

## Offen

### Entscheidungen des Auftraggebers (mit Empfehlung)

- **E1 Bühne im Hell-Modus:** dunkel lassen (Empfehlung) oder weiß? Empfehlung dunkel: Die Szene ist ein leuchtendes Bild; Kern, Strom und offene Knoten sind Licht auf Dunkel. Auf Weiß braucht jedes Element eine zweite Palette, und Leuchten wird zu Schatten; das verdoppelt Arbeit und Prüfung. Wenn weiß gewünscht ist, dann erst nach Schritt 6 (Palette als Parameter). Betrifft Schritt 2 (leere Bühne beim Start), die Vollansicht und `CLAUDE.md`.
- **E2 Veröffentlichung:** erst nach Schritt 11 (Empfehlung), weil der Plan vorsieht, jede Quelle vorher am Original zu prüfen.
- **E3 Speicherung** für „Passt das?“ und Hörtest: ja, anonym und minimal (Empfehlung), über eine Datenbank aus dem Vercel Marketplace; nein hieße, beide Tests nur lokal ohne Auswertung.
- **E4 Domain.**

### Von der KI entschieden (30.11.2026)

- Schritt A, „höchstens eine Ebene Reiter“: Die Werkzeuge des Atlas sind die eine Reiterebene. Die Ebenen im Katalog und die sechs Ansichten der Verortung waren bisher Reiter; sie wären jetzt eine zweite Ebene (verworfen, siehe „Entschieden“). Sie sind deshalb Umschalter (`aria-pressed`) innerhalb eines Reiters. Befund der Regelprüfung vom 30.11.2026.
- Schritt A, Handy: Die Reiterleiste zeigt immer alle sechs Reiter (3 × 2, ab 640 px einzeilig), statt waagrecht zu scrollen; versteckte Reiter wären nicht auffindbar. Im Querformat bleibt für die Regler wenig Platz (Bühne 42 % der Höhe); der Schalter „Bild verkleinern“ hilft.

- Kapitel „Wer gehört zum Wir?“: Die ehrliche Fassung bleibt („die Weite allein reicht im Modell nicht“). Die Koordinaten von Fanatismus oder Agape werden nicht angepasst, damit eine Erzählung stimmt; das wäre zirkulär. Ein Test sichert die Aussage ab.
- Die frühere „Bewegungs-Choreografie“ ist durch „eine Achse, ein Element“ in Teilen ersetzt; die Sichtprüfung im Browser ist jetzt Teil der laufenden Aufgabe des Auftraggebers (siehe „Reihenfolge“).

### Notizen zu einzelnen Schritten

- **13.12.2026 · Atlas-Wortmarke.** Der Schriftzug im Atlas ist wie in der Story ein Link zur Startseite der jeweiligen Sprache. Mobilmenü bleibt unabhängig bedienbar.

- **13.12.2026 · Mobile Bühne und Navigation.** Das Nutzerfoto zeigte eine Grafik hinter Titel und Einführung. Atlas und Story geben Grafik und Metadaten eigene Flächen; Einleitung und Experimenttext stehen bei den Werkzeugen, die Überraschungskurve hat einen getrennten Bereich. Gemeinsames Menü für Story/Atlas, Sprache und Farbschema auf schmalen Geräten; am Desktop bleiben die Bedienelemente direkt sichtbar. Werkzeuge und Größenumschalter bleiben unter der fixierten Atlas-Bühne erreichbar.

- Koordinaten der Gefühle nach Gefühl prüfen, vor allem die neuen Werte für Macht sowie Mut, Vertrauen, Einsamkeit.
- Ehrfurcht verliert im Modell Energie in halb verschlossenem Umfeld; bei Ehrfurcht vor der Natur passt das vermutlich nicht.
- Engste Paare als Prüfsteine: Freude/Hyper-Resonanz (0,24), Agape/Syntropische Kohärenz (0,26), Wut/Hass (0,31).
- Alle Texte im neuen Ton schreiben (bisher nur als Muster abgestimmt).
- Scroll-Story: Antworten in den Kapiteln zu Überraschung, Obergrenze, KI-Selbstauskunft und Zusammenarbeit freigeben (Kapitel zur KI ist Selbstauskunft in der ersten Person).
- Scroll-Story: Umbau von `src/model/story.ts`, `src/components/Story.tsx`, `src/i18n/*` und `tests/story.test.ts` auf die 4 Akte: Start wirklich bei 0 (leere Bühne im jeweiligen Farbschema / `void`), Sprungnavigation zu Akten & Kapiteln, explizites Herleitungs-/Synthese-Kapitel, eigenes Kapitel zu kompatiblen vs. destruktiven Gefühlen für konstruktive Zusammenarbeit.
- Formulierung „Der Atlas leitet Gefühle nicht her“ in `dict.guide.assumptions`, `dict.story.chapters[0].more` und `CLAUDE.md` auf die überarbeitete Fassung (Konsolidierung & KI-Synthese vs. gesetzte Koordinaten/Gewichte) angleichen.
- Scroll-Story: Fontaine u. a. 2007 sowie die neu ergänzten psychologischen und philosophischen Quellen (u. a. Dalai Lama / Ekman *Atlas of Emotions*, Spinoza, Stoa, Aristoteles, Plutchik, Barrett, Damasio, Friston, Nussbaum) vor Veröffentlichung am Original prüfen.
- Scroll-Story: Maßstabsmodus (2220 Knoten mit Fäden) auf einem echten älteren Handy auf Flüssigkeit prüfen; getestet nur im Desktop-Chromium.
- Atlas auf dem Handy: Die Kopfzeile bricht mit der neuen Navigation auf vier Zeilen um; kompakter machen (z. B. Klang und Lesehilfe in eine Zeile).
- Vorschaubilder je Kapitel (Open Graph) fehlen noch; die geteilten Links zeigen das allgemeine Bild der Seite.
- Vollansicht: Ab welcher Ähnlichkeit heißt es „liegt zwischen …“ statt eines Namens? Familien für den Katalog festlegen.
- 3D: Tiefe als Zeitrichtung und Höhe als Macht sind Setzungen; am ersten Entwurf nach Gefühl prüfen. Achtung: In 2D steht die Höhe seit „eine Achse, ein Element“ für die Valenz (der Kern steigt bei Angenehmem). In 3D muss die Höhe dieselbe Bedeutung behalten; Macht dort über Größe, wie in 2D (vor Schritt 15 klären).
- Klang: Die Zielbilder (Macht, Zorn, Furcht, Liebe, Trauer, Ehrfurcht) mit Menschen anhören und abstimmen; alle Quellen der Klang-Tabelle am Original prüfen.
- **13.12.2026 · Helle Visualisierungen umgesetzt und lokal geprüft.** Weiß für Story und Atlas, kontraststärkere Gefühlstöne, neutrale Knoten, Nebel, Asche, Reserve-Ring, Röntgenbeschriftung und Überraschungskurve. Lichtbewegungen verwenden auf Weiß normale Deckkraft statt additiver Aufhellung. Rad und Wortkarte nutzen stärkere Punktkonturen im Hell-Modus. Achsen, Farbton, Geometrie und dunkle Canvas-Palette bleiben erhalten. Typecheck, 155 Tests und Produktionsbuild bestanden. DE/EN in Chromium bei 390, 768, 1024, 1280 und 1440 px geprüft: Story, Atlas, Hell/Dunkel/Automatik, sichtbare Canvas-Szene und zugängliche Umschalter. Produktionsprüfung folgt auf Vercel.
- Verortung → Vergleich (`src/components/Verortung.tsx`, `CompareView`): Das jeweilige Kreis-Symbol (ausgefüllt in Gefühlsfarbe vs. Ring) direkt am bzw. im zugehörigen Dropdown-Label („Erstes Gefühl“ / „Zweites Gefühl“) und in der Beschriftung der Einzelachsen anzeigen, statt nur als Legende ganz unten – damit auf einen Blick klar ist, welcher Kreis zu welchem Dropdown gehört.
- Verortung → Rad & Karte (`src/components/Verortung.tsx`, `placeLabels`, `WheelView`, `MapView`): Beim Anklicken eines Punkts in dichten Gruppen (z. B. *Furcht*) überdecken Nachbarpunkte und der Auswahlring derzeit den Text. Alle Beschriftungen (vor allem das ausgewählte Gefühl) künftig in einer eigenen obersten Ebene nach allen Punkten/Ringen zeichnen, mit deckendem Hintergrund-Halo/Badge (`surface`), sowie Ausweichpositionen ober-/unterhalb oder kurzer Hinweislinie vorsehen.
- Eigenen Atlas-Bereich **Dialoge & Fragen** (`/[lang]/dialoge`, strukturierte Dialogdaten + Suche/Filter nach Themen und aktivem KI-Modell, DE/EN) aufbauen und die bereits geführten Schlüsseldialoge einpflegen.
- Fullscreen-API auf dem iPhone: aktuellen Stand prüfen.
- Reduzierte Bewegung: Die suchenden Bahnen sind mit F2 entfallen; der Nebel bewegt sich langsamer weiter (Haushalt Ungewissheit).

## 13.12.2026 · Kurzes Innehalten

- Optionaler, zweisprachiger Einstieg unter `/[lang]/reflection`, erreichbar aus der Atlas-Navigation; der ausführliche Atlas bleibt unverändert. Vier Schritte: Einstieg, Gefühl/Beobachtung, freiwilliger Anlass und Anliegen, eigener Text. Vorgeschlagene Wörter sind ausdrücklich keine Einschätzung.
- Alle Eingaben bleiben im Zustand dieser Seite; nichts geht an einen Server, in den Link oder in einen automatischen Speicher. Kopieren ist eine eigene Aktion. Fertig leert den Zustand. ABCThinking kann mit dem festen Marker `from=abc-peace` nur eine passende Einstiegsfrage anzeigen.
