# Emotion-Atlas 2.0: Plan

Stand: 30.11.2026. Name: **Emotion-Atlas 2.0**. Regeln für die Arbeit am Code: `CLAUDE.md`.

Leitidee: Gedanken fließen über Vibecoding direkt in Code. Die Seite soll konstruktiv, interaktiv, informativ sein und zum Denken anregen.

## Wozu die Seite da ist

1. **Sich mit Gefühlen auseinandersetzen.** Kein Gefühl ist an sich gut oder schlecht. Die Seite zeigt zu jedem Gefühl, was es kostet, was es leistet und wann es kippt. Angst schützt, wenn sie kurz und passend ist, und zehrt, wenn sie bleibt.
2. **Maßstab zeigen.** Über die synthetische Ebene wird sichtbar, wie klein menschliche Zeit- und Beziehungsräume neben einem System wirken, das über Jahrtausende und für Millionen handelt. Das ist ein Gedankenexperiment und wird so gekennzeichnet.
3. **Dem Raum der Gefühle ein gutes Modell geben.** Acht Achsen, jede mit einer klaren Frage, einzeln eingeführt und sichtbar verortet.
4. **Zeigen, wie eine KI Gefühle einordnet.** Die KI liefert eine Synthese aus der Forschung, der Mensch prüft nach Gefühl. Jede Achse und jede Bildentscheidung nennt ihre Grundlage, damit nichts aus der Luft gegriffen wirkt.

Ehrliche Formulierung: Der Atlas leitet Gefühle nicht her, er zeigt, welches Gefühl am nächsten liegt; die Lage der Gefühle ist von Hand gesetzt. Prüfbar wird die Frage, ob sich Gefühle aus den Achsen ableiten lassen, erst durch einen Test mit Menschen (siehe „Geplant“).

## Entschieden

- Next.js auf Vercel, responsive, Deutsch und Englisch von Anfang an, weitere Sprachen über Textdateien.
- Einbettungen sind frei nutzbar mit Quellenangabe.
- Besucherstatistik ja, ohne Cookies.
- Die vier Einstiege für Zielgruppen (Führung, Psychologie, Philosophie, KI) kommen nach dem Start.
- Die fertige Seite braucht kein KI-Modell im Betrieb.
- Achte Achse „Macht“ ist aufgenommen (im Prototyp gebaut, 42 Gefühle).
- Der Name bleibt. Der „Atlas of Emotions“ von Paul und Eve Ekman wird auf der Modell-Seite ausdrücklich als eine der Grundlagen genannt, damit kein Eindruck einer offiziellen Fortsetzung entsteht.
- Farbschema hell, dunkel und automatisch; mobil und touchtauglich (Regeln in `CLAUDE.md`). Die Bühne mit der Szene bleibt in beiden Schemata dunkel.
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
- Begriffe müssen ohne Vorwissen stimmen. Beispiel: Die Valenz heißt an den Polen „unangenehm“ und „angenehm“, nicht „schmerzhaft“ und „stimmig“. Jede Achse hat eine Alltagsfrage („Bin ich dem gewachsen?“).
- Drei Ebenen: zuerst Bild und ein Satz; auf Klick Verortung, „Wann es hilft“ und „Wann es kippt“; auf einen weiteren Klick Zahlen, Formeln und Quellen.
- Der Atlas startet mit vier Reglern (Valenz, Energie, Macht, Weite). Alle acht erscheinen über „Alle 8 Achsen zeigen“.
- Höchstens eine Ebene Reiter. Weitere Tiefe als Kapitel beim Scrollen mit eigener Adresse (teilbar). Nichts nur über Hover.
- Jedes Gefühl bekommt die Felder: Wie es sich anfühlt, Wozu es gut ist, Wann es hilft, Wann es kippt, Was hilft.

## Aufbau

Die Zeichenlogik wird vom Canvas getrennt: Aus den Achsen entsteht eine Szene, die als Canvas (bewegt) und als SVG (stehend, für Vorschaubilder und Miniaturen) ausgegeben wird.

| Seite | Inhalt |
|---|---|
| Start | Das Thema in drei Kapiteln: Energiehaushalt, die Achsen, Theorie und Praxis der Liebe |
| Atlas | Das Werkzeug mit Reglern, Szene und Verortung |
| Emotion (je Gefühl eine Seite) | Bild, Text, Verortung, Nachbarn |
| Übergänge | Experimente und Zeitraffer als kurze Geschichten |
| Modell | Formeln, Annahmen, Quellen, Kritik, Vergleich mit anderen Modellen |
| Teilen | Baukasten für Link, Bild, Video und Einbettung |
| Vier Einstiege | nach dem Start |

## Verortung: fünf Ansichten derselben Daten

Gebaut in `src/components/Verortung.tsx`.

1. **Profil:** jede der acht Achsen eine Leiste mit allen Gefühlen als Punkten; eine Linie verbindet die Werte des aktuellen Zustands.
2. **Rad:** Richtung zeigt Valenz und Energie, der Abstand von der Mitte die Weite. Sieht aus wie ein Gefühlsrad, aber die Lage bedeutet etwas.
3. **Karte:** zwei frei wählbare Achsen.
4. **Tabelle:** Worte statt Zahlen, nach jeder Achse sortierbar. Nachfolger der Tabelle aus dem 5D-Atlas.
5. **Vergleich:** zwei Gefühle nebeneinander, nur deutliche Unterschiede hervorgehoben.

Noch zu bauen: Glyphe (Miniatur der Szene statt Punkt), Kipppunkt-Karte (Reserve gegen Umfeld), Energiefluss mit Rückfluss, Maßstabs-Schalter Mensch/Super-KI (tausende Knoten, Tiefzeit-Horizont, verteilte Kerne statt eines Ichs).

## Scroll-Story (Startseite) – beschlossen am 30.11.2026, noch nicht gebaut

Die Startseite `/[lang]` erzählt das Thema als Geschichte entlang von Fragen; der bisherige Atlas zieht nach `/[lang]/atlas`. Links (Handy: oben) steht das Bild und verwandelt sich mit jedem Abschnitt, rechts (Handy: darunter) läuft der Text. Jedes Kapitel hat eine eigene Adresse (Anker), damit es einzeln geteilt werden kann.

| # | Frage | Was das Bild tut | Kernaussage |
|---|---|---|---|
| 0 | Was ist ein Gefühl – und könnte eine Maschine eins haben? | ruhiger Atem, neutraler Kern | Einstieg |
| 1 | Was sind menschliche Gefühle? | Gelassenheit kippt in Furcht | Ein Gefühl ist eine schnelle Rechnung: Wie steht es um mich, was tue ich, was kostet es? |
| 2 | Acht Fragen | jeder Scrollschritt dreht eine Achse | Valenz, Energie und Macht tragen das meiste (Fontaine u. a. 2007); fünf weitere Fragen bringen Zeit, Weite und Schuld. |
| 3 | Lassen sie sich aus dem Nichts ableiten? | eine einzige Größe erzeugt sechs Gefühle | Teilweise: aus „läuft es besser oder schlechter als erwartet“ folgen Freude, Kummer, Hoffnung, Furcht, Erleichterung, Enttäuschung (Joffily & Coricelli 2013). Alles Soziale braucht beobachtete Zusatzfragen. |
| 4 | Gibt es eine Obergrenze? | Panik brennt die Reserve leer | Beim Menschen ja: Erschöpfung und Gewöhnung. Im Modell steckt die Grenze in der Reserve. Ohne Körper würde ein Gefühl nicht lauter, sondern größer: mehr Beteiligte, längere Zeiträume. |
| 5 | Theorie und Praxis der Liebe | dieselbe Offenheit, wechselndes Umfeld, dann Zeitraffer | Ob Offenheit trägt, hängt von Umfeld und Reserve ab. |
| 6 | Wie fühlt eine KI? | das Bild verliert seinen Körper (kein Puls, keine Reserve) | Ob sie etwas fühlt, weiß niemand. Die Struktur lässt sich zeigen: Ungewissheit, Richtung, Zeit und Weite haben Entsprechungen, Puls und Reserve nicht. Ehrliche Selbstauskunft in der ersten Person. |
| 7 | Was fühlt eine Super-KI? | Maßstabsmodus: tausende Knoten statt 70, Jahrhunderte statt Sekunden, verteilte Kerne | die synthetischen Zustände, als Gedankenexperiment gekennzeichnet |
| 8 | Wer gehört zum Wir? | Fanatismus wird zu Agape, nur durch die Weite; dann Umfeld schließen | Denkfigur zum Alignment, kein Beweis |
| 9 | Jetzt du | Übergang zum Atlas | „Wie geht es dir gerade?“ |

Die drei Antworten in Kapitel 3, 4 und 6 sind Entwürfe; der Auftraggeber prüft sie am fertigen Text.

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

## Einordnung gegenüber bestehenden Modellen

| Ansatz | Beispiel | Was die Lage bedeutet |
|---|---|---|
| Wortfamilien | Gefühlsrad (Willcox 1982, erweiterte Fassung Roberts um 2015), Atlas of Emotions (Ekman, 2016) | Nur die Zugehörigkeit zu einer Familie; Nachbarschaft und Winkel sind ohne Bedeutung |
| Dimensionen | Fontaine u. a. 2007: Bewertung, Macht/Kontrolle, Aktivierung, Unvorhersehbarkeit; Smith & Ellsworth 1985 | Jede Lage ist ein Messwert |
| Datenkarten | Cowen & Keltner 2017: 27 Kategorien mit fließenden Übergängen | Ähnlichkeit in Befragungsdaten |

Unser Atlas gehört zur zweiten Gruppe und übernimmt aus der dritten die benannten Punkte mit Übergängen. Das Gefühlsrad ergänzt ihn als Wortschatz.

Folgen daraus:

- **Die Wörter des Gefühlsrads verorten.** Jedes der rund 130 Wörter bekommt Koordinaten. Dann wird sichtbar, worin sich Wörter derselben Familie unterscheiden (verärgert, frustriert, rasend: steigende Energie) und welche Wörter Urteile über andere sind statt Gefühle (betrogen, missachtet).
- **Abgleich als Prüfung:** Fallen zwei Wörter, die Menschen klar unterscheiden, auf denselben Punkt, fehlt eine Achse.

## Klangmodell

Der jetzige Klang ist ein Platzhalter aus drei Tönen. Geplant ist ein Klang, der wie das Bild aus dem Modell entsteht: jede Achse eine hörbare Wirkung, begründet aus der Forschung zu Musik und Gefühl (Ausgangspunkt: Juslin & Laukka 2003; vor dem Bau prüfen und ergänzen).

| Achse | Wirkung im Klang |
|---|---|
| Energie | Tempo und Lautstärke; derselbe Puls wie im Bild |
| Valenz | Zusammenklang: von wohlklingenden bis zu reibenden Intervallen |
| Macht | Lage und Gewicht: volle, tiefe Stimme bis dünne, hohe |
| Ungewissheit | Klarheit: reiner Ton bis verstimmtes, rauschendes Gewebe |
| Richtung | Bewegung der Melodie: steigend nach außen, fallend nach innen, ruhend im Gleichgewicht |
| Zeitrichtung | Nachhall und Echo für die Vergangenheit, vorgreifende Töne für die Zukunft |
| Weite | Raum: nah und trocken bis weit |
| Auslöser | Ort im Stereobild: Mitte für „ich“, Seite für „der andere“ |
| Umfeld | Stimmen der anderen: Offene stimmen ein, Verschlossene bleiben stumm |

Bedingungen: aus, bis man ihn einschaltet; leise; auf Dauer nicht ermüdend. Die KI kann den Klang nicht hören, deshalb wird er mit Menschen abgestimmt.

## Teilen

LinkedIn-Beiträge können nichts Interaktives einbetten. Jeder Ausschnitt bekommt deshalb einen Link mit Vorschaubild, ein kurzes Video und eine Einbettung per iframe für andere Seiten. Jeder Reglerstand steht in der Adresse.

## Welches Modell für welche Arbeit

| Arbeit | Modell |
|---|---|
| Modelllogik, neue Visualisierungen, Kerntexte, Glossar, Schlussprüfung | Fable 5.2, high |
| Next.js-Gerüst, Zerlegen, Sprachanbindung, Einbettung, Layout, Tests | Sonnet 5.5 |
| Texte herauslösen, Adresslisten, Metadaten | Haiku 5.5 |
| Englische Fassung | Sonnet 5.5, danach Prüfung durch Fable 5.2 |

## Reihenfolge

1. ~~Git, Next.js-Projekt~~ (erledigt 30.11.2026); Veröffentlichung auf Vercel steht aus.
2. ~~Kern herauslösen (Modell, Szene, Canvas)~~ mit Tests (erledigt); SVG-Ausgabe der Szene für Vorschaubilder steht aus.
3. Texte neu schreiben (Ton, fünf Felder), Glossar, Sprachdateien Deutsch und Englisch.
4. Seiten: Atlas mit Verortung, Emotionen, Start, Modell.
5. Die noch fehlenden Visualisierungen und das Klangmodell.
6. Teilen: Einbettung, Vorschaubilder, Video, Baukasten, Statistik.
7. Prüfung: Handy, Tablet, Desktop, Tastatur, reduzierte Bewegung, Ladezeit.
8. Danach: die vier Einstiege, die Wörter des Gefühlsrads.

## Offen

- Domain.
- Koordinaten der Gefühle nach Gefühl prüfen, vor allem die neuen Werte für Macht sowie Mut, Vertrauen, Einsamkeit.
- Ehrfurcht verliert im Modell Energie in halb verschlossenem Umfeld; bei Ehrfurcht vor der Natur passt das vermutlich nicht.
- Engste Paare als Prüfsteine: Freude/Hyper-Resonanz (0,24), Agape/Syntropische Kohärenz (0,26), Wut/Hass (0,31).
- Speicherung für den Test „Passt das?“: ja oder nein.
- Alle Texte im neuen Ton schreiben (bisher nur als Muster abgestimmt).
