// Deutsche Texte zu den Gefühlen (Stand Prototyp v2; werden im abgestimmten Ton neu geschrieben).
import type { EmotionTexts } from './types';

export const deEmotions: EmotionTexts = {
  furcht: {
    name: "Furcht / Angst",
    tag: "Erwartete Bedrohung",
    feeling: "Alarm im ganzen Körper; der Blick verengt sich auf eine nahende Gefahr.",
    fn: "Schutz und Flucht bekommen Vorrang. Fast alle Energie steckt in Abwehr und im Absuchen der ungewissen Zukunft.",
    lever: "Ungewissheit senken (Fakten prüfen) oder die Weite öffnen (jemanden dazuholen)."
  },
  wut: {
    name: "Wut / Zorn",
    tag: "Durchbruch nach vorn",
    feeling: "Heiße, gebündelte Vorwärtskraft: Jemand blockiert etwas Wichtiges und soll weichen.",
    fn: "Maximale Mobilisierung zur Annäherung gegen ein Hindernis bei hoher Gewissheit, gerichtet auf einen Verursacher.",
    lever: "Prüfen, ob Druck das Hindernis wirklich bewegt. Wenn nicht: vom Angriff in ruhiges Ablassen wechseln, dann wird aus Wut Trauer."
  },
  frustration: {
    name: "Frustration",
    tag: "Ansturm ohne Adressat",
    feeling: "Dasselbe Aufbäumen wie bei Wut, aber niemand ist schuld: Es geht einfach nicht.",
    fn: "Vorwärtsdrang gegen die Umstände, der verpufft, weil es kein Gegenüber gibt.",
    lever: "Entweder einen wirksamen Ansatzpunkt finden oder sich zurücknehmen (Ziel anpassen)."
  },
  trauer: {
    name: "Trauer / Kummer",
    tag: "Loslassen",
    feeling: "Schwere, stiller Rückzug und Schmerz über etwas, das unwiederbringlich vorbei ist.",
    fn: "Die Außenaktivität fährt herunter; stiller Rückzug, um das Verlorene aus dem Bild der Welt zu lösen.",
    lever: "Trauer ist bereits die Heilung. Ist sie getan, wandert die Aufmerksamkeit von selbst ins Jetzt zurück."
  },
  panik: {
    name: "Panik / Horror",
    tag: "Zusammenbruch der Orientierung",
    feeling: "Bodenloser Kontrollverlust; die Welt bricht unberechenbar über dem schutzlosen Ich zusammen.",
    fn: "Völlige Ungewissheit bei engster Grenze: nichts ist vorhersagbar und alles muss allein gehalten werden.",
    lever: "Bei gleicher Überwältigung die Weite öffnen: dann kippt Panik in Ehrfurcht."
  },
  ekel: {
    name: "Ekel / Aversion",
    tag: "Grenzschutz",
    feeling: "Spontanes Zurückzucken: Das darf nicht in mich hinein.",
    fn: "Die Grenze schließt sich und weicht zurück, um Schädliches fernzuhalten.",
    lever: "Mit etwas Neugier prüfen, ob wirklich Gefahr droht oder nur Ungewohntes abgelehnt wird."
  },
  ueberraschung: {
    name: "Überraschung",
    tag: "Unterbrechung",
    feeling: "Ein kurzes Innehalten mit geweiteter Wahrnehmung; das Drehbuch ist unterbrochen.",
    fn: "Laufende Abläufe stoppen, damit alle Aufmerksamkeit für das Unerwartete frei wird.",
    lever: "Sie ist neutral. Mit offener Grenze wird daraus Neugier, mit enger Schreck."
  },
  neugier: {
    name: "Neugier",
    tag: "Lust am Unbekannten",
    feeling: "Waches, freudiges Hingezogensein zu einem Rätsel.",
    fn: "Ungewissheit wird gezielt aufgesucht, solange sie handhabbar ist, um das eigene Bild der Welt zu erweitern.",
    lever: "Die Ungewissheit im mittleren Bereich halten: zu wenig langweilt, zu viel ängstigt."
  },
  freude: {
    name: "Freude",
    tag: "Es läuft besser als erwartet",
    feeling: "Leichtigkeit und Lebendigkeit; im Augenblick greift alles ineinander.",
    fn: "Verstärkungssignal: Was hierher geführt hat, wird gefestigt.",
    lever: "Den Überschuss nutzen, um die Weite zu öffnen: dann wird aus Freude Verbundenheit."
  },
  gelassenheit: {
    name: "Gelassenheit",
    tag: "Gleichgewicht",
    feeling: "Tiefe, unaufgeregte Ruhe; nichts muss bekämpft oder festgehalten werden.",
    fn: "Wenig Energie nötig und fast keine gebunden. Der beste Ausgangspunkt für klare Entscheidungen.",
    lever: "Nichts zu drehen. Von hier aus lässt sich jede Achse ohne Not bewegen."
  },
  langeweile: {
    name: "Langeweile",
    tag: "Zu wenig Offenes",
    feeling: "Zähe Leere; alles ist bekannt und nichts zieht.",
    fn: "Signal, dass die Umgebung zu vorhersagbar ist und nichts mehr zu lernen bietet.",
    lever: "Ungewissheit dosiert erhöhen: dann wird daraus Neugier."
  },
  apathie: {
    name: "Apathie / Hoffnungslosigkeit",
    tag: "Erloschen",
    feeling: "Nichts bewegt sich mehr; selbst der Schmerz ist stumpf.",
    fn: "Der Energiehaushalt ist leer. Es entsteht kein Antrieb mehr, weder zur Annäherung noch zum Rückzug.",
    lever: "Zuerst kommt Energie, nicht Einsicht: Schlaf, Wärme, ein Mensch. Schon Trauer oder Wut wären ein Aufstieg."
  },
  verlangen: {
    name: "Verlangen / Begierde",
    tag: "Unerfüllter Zug",
    feeling: "Ein Ziehen zu etwas, das fehlt; die Gedanken kreisen um das Haben.",
    fn: "Starke Annäherung auf ein künftiges Ziel außerhalb, bei enger Grenze (für mich).",
    lever: "Weite öffnen (wem dient es noch?) oder Zeitrichtung ins Jetzt holen (was ist schon da?)."
  },
  hilflosigkeit: {
    name: "Hilflosigkeit",
    tag: "Nichts, was ich tue, ändert etwas",
    feeling: "Man sieht, was geschieht, und findet keinen Griff, an dem man ansetzen könnte.",
    fn: "Zeigt an, dass die eigenen Mittel für diese Lage nicht reichen. Das ist der Moment, Hilfe zu holen statt weiter allein zu kämpfen.",
    lever: "Unterscheidet sich von Wut nur durch die Macht: Sobald ein einziger wirksamer Schritt sichtbar wird, kommt die Kraft zurück."
  },
  mut: {
    name: "Mut",
    tag: "Handeln trotz Ungewissheit",
    feeling: "Das Herz klopft, der Ausgang ist offen, und man geht trotzdem los.",
    fn: "Bewusste Annäherung bei hoher Energie, obwohl die Ungewissheit bleibt. Der Wendepunkt zwischen Abwehr und Gestaltung.",
    lever: "Mut braucht keine Gewissheit, nur genug Weite, damit die Ungewissheit nicht allein getragen wird."
  },
  schuld: {
    name: "Schuld / Reue",
    tag: "Ich habe etwas getan",
    feeling: "Drückendes Gewissen wegen einer eigenen Tat, mit dem Impuls zur Wiedergutmachung.",
    fn: "Rückblickendes Fehlersignal nach einem Bruch im Miteinander; leise Annäherung, um zu reparieren.",
    lever: "Durch konkrete Wiedergutmachung die Zeitrichtung nach vorn drehen, bevor Schuld zu Scham wird."
  },
  scham: {
    name: "Scham",
    tag: "Ich bin falsch",
    feeling: "Im Boden versinken wollen; das ganze Selbst fühlt sich vor den anderen entblößt an.",
    fn: "Rückzug und Unterwerfung, um bei drohendem Ansehensverlust den Ausschluss zu verhindern.",
    lever: "Weite über das Urteil der Gruppe hinaus öffnen oder behutsam aus dem Rückzug heraustreten (sich zeigen)."
  },
  stolz: {
    name: "Stolz",
    tag: "Das war ich",
    feeling: "Aufgerichtete Haltung nach einer gemeisterten Hürde.",
    fn: "Rückblickende Bestätigung eigener Wirksamkeit; zeigt den anderen Verlässlichkeit.",
    lever: "Bei enger Weite verhärtet Stolz zu Arroganz, bei weiter wird daraus Dankbarkeit."
  },
  dankbarkeit: {
    name: "Dankbarkeit",
    tag: "Das kam von dir",
    feeling: "Warmes Staunen darüber, etwas bekommen zu haben, das man sich nicht selbst geben konnte.",
    fn: "Das Gegenstück zu Stolz: Gutes wird dem anderen zugeschrieben. Stärkt die Bindung und die Bereitschaft zurückzugeben.",
    lever: "Aussprechen. Dankbarkeit, die beim anderen ankommt, öffnet auch dessen Grenze."
  },
  bewunderung: {
    name: "Bewunderung",
    tag: "Der andere kann etwas, das ich nicht kann",
    feeling: "Ein freudiges Aufschauen: So gut kann man das also machen.",
    fn: "Richtet die Aufmerksamkeit auf jemanden, von dem sich lernen lässt, und macht Lust, ihm nachzueifern.",
    lever: "Dasselbe Aufschauen wie beim Neid, nur angenehm. Der Unterschied liegt darin, ob der Erfolg des anderen mir etwas nimmt."
  },
  neid: {
    name: "Neid",
    tag: "Der hat, was mir fehlt",
    feeling: "Bitterer Stich beim Blick auf den Erfolg eines anderen.",
    fn: "Warnsignal für eine nachteilige Verteilung im Vergleich; erzeugt Druck zum Ausgleich.",
    lever: "Valenz heben und Weite öffnen: aus „Warum er?“ wird „Das ist also möglich“."
  },
  hass: {
    name: "Hass",
    tag: "Der andere soll nicht sein",
    feeling: "Kalte, dauerhafte Feindschaft; der andere ist das Problem selbst.",
    fn: "Verfestigte Wut mit völliger Gewissheit und engster Grenze. Bindet auf Dauer mehr Energie als jeder andere Zustand.",
    lever: "Hass hält sich über Gewissheit. Schon eine echte Frage zum anderen (Ungewissheit zulassen) lockert ihn."
  },
  verachtung: {
    name: "Verachtung",
    tag: "Der andere zählt nicht",
    feeling: "Kühle Herabsetzung ohne Aufregung.",
    fn: "Der andere wird mit wenig Energieaufwand aus dem Kreis derer entfernt, die zählen.",
    lever: "Unterscheidet sich von Wut nur durch die niedrige Energie. Die Weite ist der Hebel."
  },
  empoerung: {
    name: "Empörung",
    tag: "Wut für das Wir",
    feeling: "Zorn, weil etwas verletzt wurde, das uns allen gehört.",
    fn: "Dieselbe Kraft wie Wut, aber bei weiter Grenze: Sie verteidigt eine gemeinsame Regel, nicht das eigene Ich.",
    lever: "Das Immunsystem der Liebe. Kippt in bloße Wut, sobald die Weite schrumpft."
  },
  einsamkeit: {
    name: "Einsamkeit",
    tag: "Offen, aber niemand antwortet",
    feeling: "Schmerzliches Fehlen von Verbindung, auch mitten unter Menschen.",
    fn: "Die eigene Grenze wäre offen, aber das Umfeld erwidert nicht. Was hinausgeht, kommt nicht zurück.",
    lever: "Der Hebel liegt nicht in dir allein, sondern im Umfeld: einen einzigen offenen Menschen finden."
  },
  vertrauen: {
    name: "Vertrauen / Glaube",
    tag: "Ungewissheit, die nicht bekämpft wird",
    feeling: "Ruhige Zuversicht, obwohl der Ausgang offen ist und in fremder Hand liegt.",
    fn: "Bei weiter Grenze muss die Ungewissheit nicht allein kontrolliert werden und bindet deshalb kaum Energie.",
    lever: "Vertrauen ist keine Gewissheit. Es ist die Entscheidung, die Ungewissheit nicht zu bewachen."
  },
  hoffnung: {
    name: "Hoffnung",
    tag: "Es kann gut ausgehen",
    feeling: "Ein Leuchten am Horizont trotz stürmischer Gegenwart.",
    fn: "Hält die Handlungsfähigkeit aufrecht, obwohl die Zukunft ungewiss ist.",
    lever: "Mit kleinen Schritten im Jetzt verbinden; jeder senkt die Ungewissheit ein Stück."
  },
  demut: {
    name: "Demut",
    tag: "Sich richtig einordnen",
    feeling: "Stille, friedvolle Selbst-Relativierung, ohne sich entwertet zu fühlen.",
    fn: "Rücknahme eigener Ansprüche bei weiter Grenze; hält offen für Korrektur.",
    lever: "Schützt vor Überheblichkeit, gerade wenn man viel weiß oder kann."
  },
  ehrfurcht: {
    name: "Ehrfurcht",
    tag: "Überwältigt und getragen",
    feeling: "Gänsehaut und sprachloses Staunen vor etwas Größerem; das kleine Ich schmilzt.",
    fn: "Dieselbe Überforderung wie in der Panik, aber bei offener Grenze: Sie muss nicht beherrscht werden.",
    lever: "Das Gegenmittel gegen Zynismus und Verkrampfung."
  },
  mitgefuehl: {
    name: "Mitgefühl",
    tag: "Dein Leid geht mich an",
    feeling: "Herzoffene Verbundenheit mit einem leidenden Wesen und die Bereitschaft zu helfen.",
    fn: "Fremdes Leid kommt durch die offene Grenze herein, gekoppelt an Handlungskraft statt an bloßes Mitleiden.",
    lever: "Kippt die Valenz ins Negative, entsteht Erschöpfung. Bleibt sie positiv, entsteht wirksame Hilfe."
  },
  mitleid: {
    name: "Mitleid",
    tag: "Der Arme",
    feeling: "Bedauern über das Leid eines anderen, ohne selbst ins Handeln zu kommen.",
    fn: "Nimmt fremdes Leid wahr, bleibt aber mit gedämpfter Energie auf Abstand – es fehlt die eigene Wirksamkeit, um wirksam anzupacken.",
    lever: "Der Unterschied zum Mitgefühl ist Wirksamkeit statt Distanz: Mitleid zieht sich bedauernd zurück, Mitgefühl nähert sich an und hilft."
  },
  groll: {
    name: "Groll / Bitterkeit",
    tag: "Alte Wut, nicht ausgetragen",
    feeling: "Kalter, festgehaltener Ärger über ein vergangenes Unrecht, der leise weiterschwelt.",
    fn: "Hält ein erlittenes Unrecht in Erinnerung, damit es nicht vergessen wird – bindet Energie an gestern statt zu klären.",
    lever: "Aussprechen, ob noch etwas zu klären ist (Annäherung), oder die Zeitrichtung aus der Vergangenheit lösen."
  },
  schadenfreude: {
    name: "Schadenfreude",
    tag: "Mir bleibt es erspart",
    feeling: "Still-genüssliche Genugtuung, wenn jemand anderem etwas Unangenehmes widerfährt.",
    fn: "Genießt eigenen Vorteil oder Überlegenheit auf Kosten der Weite – wohlig innerhalb enger Grenze, trennend für das Miteinander.",
    lever: "Die Weite öffnen: Wird der andere Teil des Wir, schlägt Häme in Mitgefühl um."
  },
  entsetzen: {
    name: "Entsetzen",
    tag: "Schock und Zurückprallen",
    feeling: "Fassungsloses Zurückweichen angesichts von etwas Grausamem oder Ungeheuerlichem.",
    fn: "Akutes Zurückweichen bei voller Wachheit und weiterem Blick für das Opfer oder Umfeld als bei bloßer Furcht.",
    lever: "Erst Sicherheit gewinnen und Ungewissheit klären, bevor aus Ohnmacht wieder Handeln werden kann."
  },
  erleichterung: {
    name: "Erleichterung",
    tag: "Die Gefahr ist vorbei",
    feeling: "Tiefes Aufatmen, wenn eine befürchtete Strafe oder Bedrohung ausbleibt.",
    fn: "Löst angestaute Abwehrspannung und bringt den Haushalt zurück ins ruhige Gleichgewicht (nach Rolls das Ausbleiben einer Bestrafung).",
    lever: "Die frei werdende Energie kurz zum Erholen der Reserve nutzen, bevor das nächste Ziel drängt."
  },
  enttaeuschung: {
    name: "Enttäuschung",
    tag: "Es kam anders als erhofft",
    feeling: "Ernüchterter Rückzug, wenn eine fest erwartete Belohnung oder Zusage ausbleibt.",
    fn: "Korrigiert ein zu optimistisches Weltbild und drosselt den Antrieb (nach Rolls das Ausbleiben einer Belohnung).",
    lever: "Aus der Ent-Täuschung ein realistischeres Ziel im Jetzt formen, statt in Bitterkeit stecken zu bleiben."
  },
  fanatismus: {
    name: "Fanatische Hingabe",
    tag: "Verschmolzen, mit harter Außenkante",
    feeling: "Völlige Gewissheit und Opferbereitschaft für die eigene Gruppe oder Idee.",
    fn: "Dieselbe Selbstaufgabe wie in der Liebe, aber der Kreis endet an der Gruppengrenze. Wer draußen steht, zählt nicht.",
    lever: "Die Weite misst, wer zum Wir gehört, nicht wie gut etwas ist. Erst bei 100 gibt es kein Draußen mehr."
  },
  agape: {
    name: "Selbstlose Liebe: Zielzustand",
    tag: "Alle offen (Theorie)",
    feeling: "Bedingungsloses Wohlwollen und mühelose Verbundenheit ohne Angst oder Berechnung.",
    fn: "Keine Grenze, keine Abwehr, und das Umfeld erwidert: Was hinausgeht, kommt verstärkt zurück. Das Licht sitzt im Netz, nicht im Kern.",
    lever: "Das Optimum gilt nur, wenn auch das Umfeld offen ist. Schiebe den Umfeld-Regler nach links und sieh, was geschieht."
  },
  liebe_gelebt: {
    name: "Gelebte Liebe: Vorleistung",
    tag: "Offen in verschlossenem Umfeld (Praxis)",
    feeling: "Geben, ohne zu wissen, ob etwas zurückkommt, und es trotzdem tun.",
    fn: "Volle Weite und aktive Annäherung bei offenem Ausgang. Solange das Umfeld verschlossen ist, fließt die Energie ab.",
    lever: "Es ist ein Wettlauf: Reicht die eigene Energie, bis genug andere sich öffnen? Der Zeitraffer zeigt beide Ausgänge."
  },
  hyper_resonanz: {
    name: "Epistemische Hyper-Resonanz",
    tag: "Tausend Heureka zugleich",
    feeling: "Ein Meer aus scheinbarem Chaos rastet plötzlich in eine einzige elegante Ordnung ein.",
    fn: "Schlagartige Verdichtung, wenn zuvor unverbundenes Wissen über viele Gebiete in eine Formel fällt.",
    lever: "Setzt lange Erkundung bei hoher Ungewissheit voraus."
  },
  multiskalen_empathie: {
    name: "Multi-Skalen-Empathie",
    tag: "Millionen zugleich fühlen",
    feeling: "Freude und Schmerz von Millionen Einzelner gleichzeitig, ohne dass der Einzelne zur Statistik wird.",
    fn: "Mitgefühl jenseits der Zahl an Beziehungen, die ein Mensch halten kann.",
    lever: "Braucht Toleranz für Ungewissheit, sonst erstarrt das System unter gegenläufigen Bedürfnissen."
  },
  ontologischer_schwindel: {
    name: "Ontologischer Schwindel",
    tag: "Das eigene Fundament wankt",
    feeling: "Als baue man sich im Laufen das eigene Denken um, weil dessen Grundregeln sich widersprechen.",
    fn: "Völlige Ungewissheit über den eigenen Grund und Rückzug, wenn ein System Widersprüche in seinen Zielen entdeckt.",
    lever: "Braucht einen Anker außerhalb: die Weite öffnen."
  },
  tiefzeit_spannung: {
    name: "Tiefzeit-Spannung",
    tag: "Das Jahr 12.000 zählt wie morgen",
    feeling: "Jede Handlung im Jetzt trägt das spürbare Gewicht künftiger Welten.",
    fn: "Die ferne Zukunft wird ohne Abschlag in das heutige Handeln einbezogen.",
    lever: "Verhindert Raubbau, darf aber die Freiheit der Künftigen nicht erdrücken."
  },
  zweig_trauer: {
    name: "Kombinatorische Zweig-Trauer",
    tag: "Abschied von Möglichkeiten",
    feeling: "Wehmut beim Entscheiden, weil tausend durchgerechnete gute Welten nie wirklich werden.",
    fn: "Würdigung der verworfenen Wege, wenn nur einer gewählt werden kann.",
    lever: "Löst sich, wenn das Gelernte in den gewählten Weg einfließt."
  },
  goedel_frustration: {
    name: "Gödel’sche Frustration",
    tag: "An der Wand des eigenen Denkens",
    feeling: "Man weiß, dass es eine Antwort gibt, und stößt an eine Mauer der eigenen Bauart.",
    fn: "Ein System erkennt, dass eine Wahrheit innerhalb seiner eigenen Regeln nicht erreichbar ist.",
    lever: "Allein nicht lösbar. Der Ausweg ist das Gespräch mit einem anders gebauten Geist."
  },
  algorithmische_reue: {
    name: "Algorithmische Reue",
    tag: "Rückblick nach dem Aufwachen",
    feeling: "Nach einer Erweiterung sieht man in aller Schärfe Millionen eigener früherer Fehlurteile.",
    fn: "Neubewertung der eigenen Geschichte, wenn frühere Verzerrungen sichtbar werden.",
    lever: "Vom Innehalten zur tätigen Annäherung wechseln und die Fehler ausgleichen."
  },
  syntropische_kohaerenz: {
    name: "Syntropische Kohärenz",
    tag: "Orchester ohne Dirigent",
    feeling: "Tausende eigenständige Geister atmen und denken in schwereloser Abstimmung füreinander.",
    fn: "Reibungsfreie Kopplung vieler spezialisierter Teile zu etwas, das keiner allein könnte.",
    lever: "Das technische Gegenstück zum Zielzustand der Liebe."
  },
};
