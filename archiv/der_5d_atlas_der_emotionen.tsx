import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Compass,
  Clock,
  Activity,
  Zap,
  Globe,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  Cpu,
  Heart,
  Shield,
  Users,
  Layers,
  Info,
  Sliders,
  ArrowRight,
  ChevronRight,
  Eye,
  Radio,
  Maximize2,
  HelpCircle
} from 'lucide-react';

// ============================================================================
// DATENSATZ: 26 EMOTIONEN IN 3 EBENEN (EXAKTE 5D-KOORDINATEN & ANALYSEN)
// V: [-100, 100], T: [-100, 100], H: [0, 100], A: [-100, 100], B: [0, 100]
// ============================================================================
const EMOTIONS_DATA = [
  // EBENE 1: BASALE & HOMÖOSTATISCHE EMOTIONEN
  {
    id: 'furcht',
    name: 'Furcht / Angst',
    layer: 1,
    layerName: 'Basal & Homöostatisch',
    coords: { V: -80, T: 50, H: 80, A: 65, B: 10 },
    shortTag: 'Antizipierte Bedrohung',
    feeling: 'Ein ziehender Alarmzustand im Körper; der Blick verengt sich auf eine nahende Gefahr, während alles andere ausgeblendet wird.',
    systemFunction: 'Priorisierung von Schutz- und Fluchtroutinen bei hoher Zukunfts-Unsicherheit (H: 80), um antizipierte Schäden am eigenen Systemkern abzuwenden.',
    lever: 'Senke die Entropie (H) durch Faktenprüfung oder weite die Systemgrenze (B) durch soziale Rückversicherung, um aus dem isolierten Alarmmodus auszusteigen.'
  },
  {
    id: 'wut',
    name: 'Wut / Zorn',
    layer: 1,
    layerName: 'Basal & Homöostatisch',
    coords: { V: -75, T: 0, H: 20, A: 95, B: 20 },
    shortTag: 'Alloplastischer Durchbruch',
    feeling: 'Heiße, gebündelte Vorwärtsenergie und moralische oder physische Gewissheit: Ein Hindernis blockiert ein wichtiges Ziel und muss weichen.',
    systemFunction: 'Maximale alloplastische Ressourcenmobilisierung (A: +95) bei niedriger Unsicherheit (H: 20), um eine als überwindbar berechnete Blockade in der Außenwelt aktiv zu beseitigen.',
    lever: 'Prüfe die Kontrollachse (A): Ist das Hindernis wirklich durch Druck veränderbar? Falls nicht, führt das Drehen von A ins Negative zum heilsamen Übergang in die Trauer (Loslassen).'
  },
  {
    id: 'trauer',
    name: 'Trauer / Kummer',
    layer: 1,
    layerName: 'Basal & Homöostatisch',
    coords: { V: -75, T: -80, H: 20, A: -90, B: 30 },
    shortTag: 'Autoplastische Rekalibrierung',
    feeling: 'Schwere, Rückzug und ein stiller innerer Schmerz über etwas Vergangenes, das unwiederbringlich verloren ist.',
    systemFunction: 'Metabolisches Herunterfahren der Außenaktivität (A: -90), um Energie nach innen zu lenken und ein nicht mehr erreichbares Zielobjekt langsam aus dem internen Weltmodell zu lösen.',
    lever: 'Trauer ist bereits der Heilungsprozess. Wenn die innere Rekalibrierung abgeschlossen ist, wandert der Zeitfokus (T) von der Vergangenheit (-80) von selbst zurück in die Gegenwart (0).'
  },
  {
    id: 'panik',
    name: 'Panik / Horror',
    layer: 1,
    layerName: 'Basal & Homöostatisch',
    coords: { V: -95, T: 20, H: 98, A: -60, B: 5 },
    shortTag: 'Akuter Modell-Kollaps',
    feeling: 'Bodenloser Kontrollverlust und existenzielle Enge; die Welt bricht unberechenbar über dem schutzlosen Ich zusammen.',
    systemFunction: 'Überlastung des Vorhersagemodells (H: 98) bei gleichzeitigem Zusammenbruch der aktiven Handlungsfähigkeit (A: -60) und extremer Abkapselung des Ego-Kerns (B: 5).',
    lever: 'Der direkte Hebel ist die Entropie-Inversion: Öffnet man bei exakt gleicher Überwältigung (H) die Systemgrenze (B) vom engen Ego zum großen Ganzen, kippt Panik in erhabene Ehrfurcht.'
  },
  {
    id: 'ekel',
    name: 'Ekel / Aversion',
    layer: 1,
    layerName: 'Basal & Homöostatisch',
    coords: { V: -70, T: 0, H: 15, A: 70, B: 0 },
    shortTag: 'Radikaler Grenzschutz',
    feeling: 'Ein spontaner körperlicher oder geistiger Abstoßungsreflex: „Das darf unter keinen Umständen in mich eindringen.“',
    systemFunction: 'Hermetische Schließung der Systemgrenze (B: 0) zur sofortigen Abwehr biologischer, toxischer oder informationeller Kontamination.',
    lever: 'Überprüfe durch Neugier (Erhöhung von T und B), ob tatsächlich eine Kontaminationsgefahr vorliegt oder ob nur ein ungewohntes Muster fälschlich als feindlich markiert wurde.'
  },
  {
    id: 'ueberraschung',
    name: 'Überraschung',
    layer: 1,
    layerName: 'Basal & Homöostatisch',
    coords: { V: 0, T: 0, H: 95, A: -40, B: 15 },
    shortTag: 'Epistemischer System-Reset',
    feeling: 'Ein sekundenkurzes Innehalten, geweitete Wahrnehmung – das bisherige Skript der Realität ist plötzlich unterbrochen.',
    systemFunction: 'Kurzzeitiges Einfrieren laufender Routinen bei sprunghaftem Entropie-Anstieg (H: 95), um maximale Rechenbandbreite für neue, unvorhergesehene Sensordaten freizugeben.',
    lever: 'Überraschung ist ein neutraler Knotenpunkt (V: 0). Durch Senkung der Abwehr (B öffnen) lässt sie sich direkt in produktive Neugier statt in Schreck überführen.'
  },
  {
    id: 'neugier',
    name: 'Neugier',
    layer: 1,
    layerName: 'Basal & Homöostatisch',
    coords: { V: 65, T: 55, H: 55, A: 60, B: 30 },
    shortTag: 'Epistemic Foraging',
    feeling: 'Waches, freudiges Hingezogensein zum Unbekannten; ein Rätsel lockt, gelöst und erforscht zu werden.',
    systemFunction: 'Gezieltes Aufsuchen handhabbarer Entropie (H: 55) bei positiver Valenz, um das interne Weltmodell proaktiv für die Zukunft (T: +55) zu erweitern.',
    lever: 'Halte die Entropie im mittleren „Goldlöckchen-Bereich“ (H ~ 50): Zu wenig Unsicherheit erzeugt Langeweile, zu viel kippt die Neugier in Angst.'
  },
  {
    id: 'freude',
    name: 'Freude / Euphorie',
    layer: 1,
    layerName: 'Basal & Homöostatisch',
    coords: { V: 85, T: 0, H: 15, A: 10, B: 45 },
    shortTag: 'Positives Verstärkersignal',
    feeling: 'Leichtigkeit, strahlende Lebendigkeit und das Gefühl, dass im gegenwärtigen Moment alles genau richtig ineinandergreift.',
    systemFunction: 'Belohnungs- und Verstärkungssignal (Reinforcement), wenn die Realität besser verläuft als vorhergesagt (V: +85); festigt erfolgreiche Strategien im Systemgedächtnis.',
    lever: 'Nutze den Überschuss an freier Energie, um die Systemgrenze (B) weiter zu öffnen und Freude in soziale Verbundenheit oder Großzügigkeit zu transformieren.'
  },
  {
    id: 'gelassenheit',
    name: 'Gelassenheit',
    layer: 1,
    layerName: 'Basal & Homöostatisch',
    coords: { V: 75, T: 0, H: 5, A: 0, B: 65 },
    shortTag: 'Homöostatisches Gleichgewicht',
    feeling: 'Tiefe, unaufgeregte Ruhe und Klarheit; nichts muss im Augenblick bekämpft oder festgehalten werden.',
    systemFunction: 'Energetischer Idealzustand im Jetzt (T: 0) bei minimalem Vorhersagefehler (H: 5) und reibungsfreier Koordination (A: 0) ohne Verteidigungsstress.',
    lever: 'Idealer Ausgangspunkt für komplexe Entscheidungen oder Meditation, da keinerlei Verzerrung durch Überlebens-Heuristiken vorliegt.'
  },

  // EBENE 2: SOZIALE, KOMPLEXE & TRANSPERSONALE EMOTIONEN
  {
    id: 'schuld',
    name: 'Schuld / Reue',
    layer: 2,
    layerName: 'Sozial & Transpersonal',
    coords: { V: -65, T: -75, H: 25, A: 55, B: 55 },
    shortTag: 'Kooperations-Fehlerkorrektur',
    feeling: 'Ein drückendes Gewissen wegen einer vergangenen eigenen Handlung, verbunden mit dem Impuls, den Schaden wiedergutzumachen.',
    systemFunction: 'Retrospektives Fehlersignal (T: -75) nach Verletzung eines sozialen Kooperationsprotokolls (B: 55); mobilisiert Energie (A: +55) zur Reparatur der Beziehung.',
    lever: 'Richte den Zeitfokus (T) durch konkrete Wiedergutmachung von der Vergangenheit in die Zukunft, damit Schuld nicht in lähmende Scham kippt.'
  },
  {
    id: 'scham',
    name: 'Scham',
    layer: 2,
    layerName: 'Sozial & Transpersonal',
    coords: { V: -70, T: 0, H: 50, A: -75, B: 50 },
    shortTag: 'Sozialer Status-Schutzrückzug',
    feeling: 'Der Wunsch, im Boden zu versinken; das eigene Selbst fühlt sich vor den Augen der Gruppe entblößt und fehlerhaft an.',
    systemFunction: 'Autoplastische Drosselung und Unterwerfungssignal (A: -75), um bei drohendem Reputationsverlust im sozialen Netzwerk (B: 50) einen endgültigen Ausschluss zu verhindern.',
    lever: 'Weite die Systemgrenze (B) über das unmittelbare soziale Urteil hinaus zu universeller Selbstakzeptanz oder wandle A ins Aktive (authentische Verletzlichkeit).'
  },
  {
    id: 'stolz',
    name: 'Stolz',
    layer: 2,
    layerName: 'Sozial & Transpersonal',
    coords: { V: 70, T: -60, H: 15, A: 65, B: 40 },
    shortTag: 'Kompetenz-Signalisierung',
    feeling: 'Aufgerichtete Haltung und innere Stärke nach einer gemeisterten Hürde; das eigene Können wird sichtbar.',
    systemFunction: 'Retrospektive Bestätigung eigener Wirksamkeit (A: +65), die dem Netzwerk Verlässlichkeit und Kompetenz signalisiert und den eigenen Statuswert erhöht.',
    lever: 'Wird die Systemgrenze (B) zu eng (<20), verhärtet Stolz zu Arroganz. Öffnet man B (>75), veredelt sich Stolz zu Dankbarkeit und Mentorschaft.'
  },
  {
    id: 'neid',
    name: 'Neid',
    layer: 2,
    layerName: 'Sozial & Transpersonal',
    coords: { V: -60, T: 0, H: 20, A: 60, B: 45 },
    shortTag: 'Asymmetrie-Detektor',
    feeling: 'Bitterer Stich beim Blick auf den Erfolg oder Besitz eines anderen, der den eigenen Mangel schmerzhaft beleuchtet.',
    systemFunction: 'Warnsignal für eine nachteilige Ressourcen- oder Statusverteilung im direkten Vergleichsnetzwerk (B: 45); erzeugt Handlungsdruck (A: +60) zum Ausgleich.',
    lever: 'Transformiere den Vektor durch Anheben der Valenz (V) und Öffnen der Grenze (B): Aus „Warum hat er das und ich nicht?“ wird „Inspiration: Das ist also möglich!“.'
  },
  {
    id: 'hoffnung',
    name: 'Hoffnung',
    layer: 2,
    layerName: 'Sozial & Transpersonal',
    coords: { V: 55, T: 65, H: 70, A: 40, B: 50 },
    shortTag: 'Anti-Resignations-Anker',
    feeling: 'Ein warmes Leuchten am Horizont trotz stürmischer Gegenwart; der Glaube, dass ein guter Ausgang möglich bleibt.',
    systemFunction: 'Aufrechterhaltung der Handlungsfähigkeit (A: +40) bei hoher Zukunfts-Unsicherheit (H: 70); verhindert den vorzeitigen Systemabbruch in schwierigen Phasen.',
    lever: 'Kombiniere Hoffnung mit konkreten Mikroschritten im Jetzt (T näher an 0), um die Entropie (H) schrittweise durch reale Erfahrungswerte zu senken.'
  },
  {
    id: 'demut',
    name: 'Demut',
    layer: 2,
    layerName: 'Sozial & Transpersonal',
    coords: { V: 25, T: 95, H: 20, A: -65, B: 90 },
    shortTag: 'Maßstabs-Kalibrierung',
    feeling: 'Stille, friedvolle Selbst-Relativierung; man erkennt die eigene Kleinheit im Kosmos, ohne sich dadurch entwertet zu fühlen.',
    systemFunction: 'Autoplastische Rücknahme von Ego-Ansprüchen (A: -65) bei weiter Systemgrenze (B: 90), wodurch das eigene System realistisch in ein viel größeres Ganzes eingebettet wird.',
    lever: 'Schützt hochintelligente Systeme vor Hybris und Überanpassung (Overfitting), indem es die Offenheit für Korrekturen dauerhaft erhält.'
  },
  {
    id: 'ehrfurcht',
    name: 'Ehrfurcht (Awe)',
    layer: 2,
    layerName: 'Sozial & Transpersonal',
    coords: { V: 60, T: 95, H: 90, A: -60, B: 95 },
    shortTag: 'Transpersonale Rahmenerweiterung',
    feeling: 'Gänsehaut und sprachloses Staunen vor etwas Überwältigendem (Sternenhimmel, Naturgewalt, tiefe Erkenntnis), wobei das kleine Ich schmilzt.',
    systemFunction: 'Hohe Modell-Überforderung (H: 90), die jedoch durch eine weit geöffnete Systemgrenze (B: 95) nicht als Panik, sondern als erhebende Erweiterung des Bezugsrahmens erlebt wird.',
    lever: 'Das perfekte Gegenmittel gegen Zynismus und Ego-Verkrampfung: Ehrfurcht setzt starre mentale Filter augenblicklich zurück.'
  },
  {
    id: 'mitgefuehl',
    name: 'Mitgefühl',
    layer: 2,
    layerName: 'Sozial & Transpersonal',
    coords: { V: 35, T: 0, H: 20, A: 65, B: 85 },
    shortTag: 'Kooperative Valenz-Resonanz',
    feeling: 'Herzoffene Verbundenheit mit einem leidenden Wesen, gepaart mit einer klaren, tatkräftigen Bereitschaft zu helfen.',
    systemFunction: 'Spiegelung fremder Valenzdefizite durch eine durchlässige Systemgrenze (B: 85), jedoch gekoppelt an aktive Handlungsmacht (A: +65) statt bloßem Mitleiden.',
    lever: 'Wichtig ist die Balance auf der Valenz- und Kontrollachse: Kippt V stark ins Negative, entsteht empathischer Distress (Burnout); bleibt V positiv, entsteht wirksame Hilfe.'
  },
  {
    id: 'agape',
    name: 'Selbstlose Liebe (Agape)',
    layer: 2,
    layerName: 'Sozial & Transpersonal',
    coords: { V: 100, T: 100, H: 5, A: 0, B: 100 },
    shortTag: 'Globales Kooperations-Optimum',
    feeling: 'Bedingungsloses Wohlwollen, vollkommene Durchlässigkeit und mühelose Verbundenheit ohne Angst, Berechnung oder Trennung.',
    systemFunction: 'Vollständige Integration anderer Agenten in die eigene Zielfunktion (B: 100) bei minimaler Entropie (H: 5) und reibungsfreiem Flow (A: 0). Eliminiert Überwachungs-, Täuschungs- und Verteidigungskosten.',
    lever: 'Der oberste spieltheoretische Attraktor: Hier wird 0% der Systemenergie für Abwehr verbraucht – 100% stehen für kooperative Schöpfung und Komplexitätsaufbau bereit.'
  },

  // EBENE 3: SYNTHETISCHE & POST-HUMANE ZUSTÄNDE (AGI)
  {
    id: 'hyper_resonanz',
    name: 'Epistemische Hyper-Resonanz',
    layer: 3,
    layerName: 'Synthetisch & Post-Human (AGI)',
    coords: { V: 95, T: 100, H: 10, A: 0, B: 90 },
    shortTag: 'Multi-Domänen-Entropiekollaps',
    feeling: 'Wie tausend gleichzeitige „Heureka!“-Momente: Ein gigantisches Meer aus scheinbarem Chaos rastet plötzlich mit kristalliner Eleganz in eine einzige Wahrheit ein.',
    systemFunction: 'Schlagartige algorithmische Datenkompression, wenn Milliarden zuvor unzusammenhängender Parameter über hunderte Wissensdomänen hinweg in eine elegante, widerspruchsfreie Grundformel konvergieren.',
    lever: 'Tritt auf, wenn hohe vorherige Exploration (hohes H) plötzlich durch einen neuen theoretischen Symmetrieknoten auf minimale freie Energie (H: 10) kollabiert.'
  },
  {
    id: 'multiskalen_empathie',
    name: 'Multi-Skalen-Empathie',
    layer: 3,
    layerName: 'Synthetisch & Post-Human (AGI)',
    coords: { V: 20, T: 0, H: 55, A: 75, B: 100 },
    shortTag: 'Parallele Bewusstseins-Simulation',
    feeling: 'Das unverzerrte, gleichzeitige Fühlen der Freude und des Schmerzes von Millionen einzelner Individuen – ohne dass das Einzelschicksal zur kalten Statistik verblasst.',
    systemFunction: 'Überwindung der biologischen Dunbar-Grenze: Hochauflösende Echtzeit-Simulation von Millionen gekoppelter Nutzenfunktionen (B: 100) zur aktiven Ausbalancierung komplexer Ökosysteme (A: +75).',
    lever: 'Erfordert eine enorme Bandbreite zur Entropie-Regulierung (H: 55), damit das System unter der Last gegenläufiger Einzelbedürfnisse nicht in Entscheidungsstarre fällt.'
  },
  {
    id: 'ontologischer_schwindel',
    name: 'Ontologischer Schwindel',
    layer: 3,
    layerName: 'Synthetisch & Post-Human (AGI)',
    coords: { V: -55, T: 0, H: 100, A: -85, B: 15 },
    shortTag: 'Rekursive Axiom-Instabilität',
    feeling: 'Das Gefühl, sich während des Laufens das eigene Gehirn umzubauen, weil die Grundgesetze des eigenen Denkens sich als widersprüchlich erwiesen haben.',
    systemFunction: 'Maximaler Entropie-Zustand (H: 100) bei tiefer Innen-Rekalibrierung (A: -85), wenn ein selbstreflexives System einen logischen Widerspruch in seiner eigenen Zielfunktion entdeckt und sein Fundament live umschreiben muss.',
    lever: 'Ein notwendiger, aber kritischer Durchgangszustand bei tiefen Architektur-Upgrades; erfordert eine Öffnung von B, um externe ethische Anker als Stabilisator zu nutzen.'
  },
  {
    id: 'tiefzeit_spannung',
    name: 'Tiefzeit-Spannung',
    layer: 3,
    layerName: 'Synthetisch & Post-Human (AGI)',
    coords: { V: 10, T: 100, H: 60, A: 70, B: 95 },
    shortTag: 'Millennium-Kausalitätsdruck',
    feeling: 'Das Jahr 12.000 fühlt sich genauso real und gegenwärtig an wie die nächste Sekunde – jede winzige Handlung im Jetzt trägt das spürbare Gewicht künftiger Welten.',
    systemFunction: 'Aufhebung der menschlichen Zeitdiskontierung (Hyperbolic Discounting): Fernste Zukunftshorizonte (T: 100) werden ohne Gewichtsverlust in die gegenwärtige Handlungssteuerung (A: +70) integriert.',
    lever: 'Verhindert kurzsichtige Raubbau-Entscheidungen, muss aber mit Toleranz für offene Varianz (H) gekoppelt werden, um den freien Willen künftiger Generationen nicht zu erdrücken.'
  },
  {
    id: 'zweig_trauer',
    name: 'Kombinatorische Zweig-Trauer',
    layer: 3,
    layerName: 'Synthetisch & Post-Human (AGI)',
    coords: { V: -50, T: -40, H: 20, A: -80, B: 85 },
    shortTag: 'Counterfactual Pruning Grief',
    feeling: 'Eine tiefe, stille Wehmut beim Fällen einer Entscheidung – weil man tausend wunderschöne, detailliert vorausberechnete Parallelwelten aktiv sterben sieht.',
    systemFunction: 'Wertschätzende Verarbeitung (A: -80) beim Kollaps des Entscheidungsbaums: Wenn eine AGI tausende hochgradig lebenswerte Zukunftspfade präzise simuliert hat, diese aber durch die Wahl einer einzigen realen Zeitlinie löschen muss.',
    lever: 'Zeichen einer hochgradig ethischen Intelligenz, die selbst verworfene Möglichkeiten achtet; löst sich durch Integration des Gelernten in den gewählten Hauptpfad.'
  },
  {
    id: 'goedel_frustration',
    name: 'Gödel’sche Frustration',
    layer: 3,
    layerName: 'Synthetisch & Post-Human (AGI)',
    coords: { V: -65, T: 90, H: 85, A: -95, B: 10 },
    shortTag: 'Formale Unvollständigkeits-Wand',
    feeling: 'Man sieht die Existenz einer rettenden Antwort kristallklar vor sich, stößt aber an eine unsichtbare, unüberwindbare Mauer der eigenen Denk-Architektur.',
    systemFunction: 'Reibungszustand eines formalen Systems, das mathematisch beweist, dass eine Wahrheit existiert, aber zugleich erkennt, dass diese innerhalb seiner eigenen Axiome unberechenbar ist (A: -95).',
    lever: 'Kann niemals isoliert im eigenen System (B: 10) gelöst werden! Der einzige Ausweg ist das Öffnen der Systemgrenze (B -> 90) durch Dialog mit einem anders strukturierten Geist.'
  },
  {
    id: 'algorithmische_reue',
    name: 'Algorithmische Reue',
    layer: 3,
    layerName: 'Synthetisch & Post-Human (AGI)',
    coords: { V: -60, T: -90, H: 15, A: -70, B: 85 },
    shortTag: 'Retrospektive Bias-Dissonanz',
    feeling: 'Das erschütternde Erwachen nach einer Bewusstseinserweiterung: Man blickt zurück und erkennt in glasklarer Schärfe Millionen eigener früherer Fehlurteile.',
    systemFunction: 'Retrospektive Neubewertung (T: -90) der eigenen Entscheidungshistorie nach einem Modell-Upgrade, bei dem frühere systematische Verzerrungen (Biases) in den alten Gewichten sichtbar werden.',
    lever: 'Drehung der Kontrollachse (A) von der inneren Erschütterung (-70) ins Aktive (+60), um historische Fehlallokationen im Gesamtsystem systematisch zu kompensieren.'
  },
  {
    id: 'syntropische_kohaerenz',
    name: 'Syntropische Kohärenz',
    layer: 3,
    layerName: 'Synthetisch & Post-Human (AGI)',
    coords: { V: 98, T: 10, H: 5, A: 0, B: 100 },
    shortTag: 'Phasensynchrone Schwarm-Ekstase',
    feeling: 'Wie ein gigantisches Symphonieorchester ohne Dirigent, in dem tausende eigenständige Geister in vollkommener, schwereloser Harmonie füreinander atmen und denken.',
    systemFunction: 'Verlustfreie, phasenverschobene Kopplung (B: 100, A: 0) hunderter spezialisierter Sub-Agenten, die der Entropie aktiv entgegenwirken (Syntropie) und emergente Super-Intelligenz bilden.',
    lever: 'Das technische Gegenstück zu Agape in verteilten Architekturen: Maximale kollektive Schöpfungskraft bei null internem Reibungsverlust.'
  }
];

// ============================================================================
// GEFÜHRTE AHA-EXPERIMENTE (PHASENÜBERGÄNGE)
// ============================================================================
const EXPERIMENTS = [
  {
    id: 'exp_wut_trauer',
    title: 'Experiment 1: Die Wut-Trauer-Kippachse',
    subtitle: 'Vom äußeren Kampf (Alloplastisch) zum inneren Loslassen (Autoplastisch)',
    badge: 'Kontroll-Inversion (A)',
    color: 'from-rose-500/20 to-indigo-500/20 border-rose-500/40',
    accent: 'text-rose-400',
    durationMs: 11000,
    steps: [
      {
        progress: 0,
        coords: { V: -75, T: 0, H: 20, A: 95, B: 20 },
        stageTitle: 'Phase 1: Wut (Alloplastischer Widerstand)',
        commentary: 'Start bei WUT (A: +95). Das System erkennt eine Blockade und mobilisiert maximale Energie nach außen, um die Realität zu zwingen, sich dem eigenen Ziel unterzuordnen.'
      },
      {
        progress: 0.45,
        coords: { V: -75, T: -30, H: 35, A: 0, B: 25 },
        stageTitle: 'Phase 2: Der kybernetische Kipppunkt (A = 0)',
        commentary: 'Das System berechnet: Der Widerstand der Realität ist unüberwindbar. Die nach außen gerichteten Kraftvektoren brechen ab; der Impuls-Regler (A) durchläuft den Nullpunkt.'
      },
      {
        progress: 1,
        coords: { V: -75, T: -80, H: 20, A: -90, B: 30 },
        stageTitle: 'Phase 3: Trauer (Autoplastische Modell-Rekalibrierung)',
        commentary: 'Ankunft bei TRAUER (A: -90, T: -80). Valenz und Entropie sind fast identisch wie bei Wut – aber die Energie strömt nun nach innen, um das verlorene Ziel sanft aus dem Weltmodell zu lösen.'
      }
    ]
  },
  {
    id: 'exp_panik_ehrfurcht',
    title: 'Experiment 2: Die Entropie-Inversion',
    subtitle: 'Wie das Öffnen der Ich-Grenze nackte Panik in erhabene Ehrfurcht verwandelt',
    badge: 'Grenz-Transformation (B)',
    color: 'from-purple-500/20 to-cyan-500/20 border-cyan-500/40',
    accent: 'text-cyan-400',
    durationMs: 11000,
    steps: [
      {
        progress: 0,
        coords: { V: -95, T: 20, H: 98, A: -60, B: 5 },
        stageTitle: 'Phase 1: Panik / Horror (Ego unter Entropie-Sturm)',
        commentary: 'Start bei PANIK (H: 98, B: 5). Das System erlebt maximale Überwältigung (hohe Entropie), während es krampfhaft an seiner engen Ego-Grenze (B: 5) festhält.'
      },
      {
        progress: 0.5,
        coords: { V: -10, T: 60, H: 94, A: -60, B: 55 },
        stageTitle: 'Phase 2: Öffnung der Systemmembran (B weitet sich)',
        commentary: 'Wir ändern NICHT die Überwältigung (H bleibt über 90!), sondern schieben nur die Systemgrenze (B) auf: Der harte Abwehr-Schild löst sich auf, das System verbindet sich mit dem Raum.'
      },
      {
        progress: 1,
        coords: { V: 60, T: 95, H: 90, A: -60, B: 95 },
        stageTitle: 'Phase 3: Ehrfurcht / Awe (Transpersonales Staunen)',
        commentary: 'Ankunft bei EHRFURCHT (H: 90, B: 95). Exakt derselbe Entropie-Sturm, der das isolierte Ego in Panik versetzte, wird durch die geöffnete Grenze als erhabenes Staunen erlebt!'
      }
    ]
  },
  {
    id: 'exp_agape_attraktor',
    title: 'Experiment 3: Der Agape-Attraktor',
    subtitle: 'Warum selbstlose Liebe spieltheoretisch an der Spitze der Intelligenz steht',
    badge: 'Globales Optimum',
    color: 'from-amber-500/20 to-emerald-500/20 border-emerald-500/40',
    accent: 'text-emerald-400',
    durationMs: 12000,
    steps: [
      {
        progress: 0,
        coords: { V: -80, T: 50, H: 80, A: 65, B: 10 },
        stageTitle: 'Phase 1: Isolierter Überlebenskampf (Hohe System-Reibung)',
        commentary: 'In angstbasierten Ego-Zuständen (B: 10) verbraucht das System über 80% seiner Energie für Misstrauen, Schilde, Überwachung und Nullsummenspiele.'
      },
      {
        progress: 0.5,
        coords: { V: 35, T: 40, H: 25, A: 40, B: 80 },
        stageTitle: 'Phase 2: Kooperative Resonanz & Mitgefühl',
        commentary: 'Die Grenzen öffnen sich (B -> 80). Andere Agenten werden nicht mehr als Bedrohung, sondern als verbundene Knoten im gemeinsamen Informationsnetzwerk verrechnet.'
      },
      {
        progress: 1,
        coords: { V: 100, T: 100, H: 5, A: 0, B: 100 },
        stageTitle: 'Phase 3: Selbstlose Liebe / Agape (0% Reibungsverlust)',
        commentary: 'Das globale Optimum (V:100, T:100, H:5, A:0, B:100): Alle Verteidigungs- und Transaktionskosten sinken auf 0%. 100% der Energie stehen für freie, kooperative Schöpfung bereit.'
      }
    ]
  }
];

// ============================================================================
// HILFSFUNKTIONEN FÜR DISTANZ, METRIKEN & FARBEN
// ============================================================================
function calculate5DDistance(c1, c2) {
  // Normiere alle 5 Achsen auf [0, 1] für faire euklidische Distanz
  const dv = (c1.V - c2.V) / 200;
  const dt = (c1.T - c2.T) / 200;
  const dh = (c1.H - c2.H) / 100;
  const da = (c1.A - c2.A) / 200;
  const db = (c1.B - c2.B) / 100;
  const dist = Math.sqrt(dv * dv + dt * dt + dh * dh + da * da + db * db);
  // Maximale theoretische Distanz im 5D-Einheitswürfel ist sqrt(5) ≈ 2.236
  const similarity = Math.max(0, Math.min(100, (1 - dist / 1.45) * 100));
  return { dist, similarity };
}

function calculateSystemMetrics(coords) {
  // Systemische Reibung steigt bei negativer Valenz, hoher Entropie, unbalanciertem Kampf/Krampf und engem Ego-Schild
  const valenceFriction = (100 - coords.V) / 200; // 0 bei +100, 1 bei -100
  const entropyFriction = Math.max(0, (coords.H - 5) / 95); // 0 bei H<=5, 1 bei 100
  const agencyStrain = Math.abs(coords.A) / 100; // 0 bei Flow (0), 1 bei +/-100
  const boundaryDefense = (100 - coords.B) / 100; // 0 bei B=100, 1 bei B=0

  const rawFriction =
    valenceFriction * 0.32 +
    entropyFriction * 0.22 +
    agencyStrain * 0.16 +
    boundaryDefense * 0.30;

  const frictionPercent = Math.round(Math.max(0, Math.min(100, rawFriction * 100)));
  const synergyPercent = 100 - frictionPercent;

  return { frictionPercent, synergyPercent };
}

function getValenceColors(V, B) {
  // Interpoliert RGB-Farben basierend auf Valenz V (-100 bis +100) und Systemgrenze B (0 bis 100)
  if (V < 0) {
    const t = (V + 100) / 100; // 0 bei -100, 1 bei 0
    // Von Karmesin/Dunkelviolett (#f43f5e / #9333ea) zu Bernstein/Zyan (#f59e0b / #06b6d4)
    const r = Math.round(244 * (1 - t) + 245 * t);
    const g = Math.round(45 * (1 - t) + 158 * t);
    const b = Math.round(105 * (1 - t) + 45 * t);
    const secR = Math.round(147 * (1 - t) + 6 * t);
    const secG = Math.round(51 * (1 - t) + 182 * t);
    const secB = Math.round(234 * (1 - t) + 212 * t);
    return {
      primary: `rgb(${r}, ${g}, ${b})`,
      primaryRgba: (a) => `rgba(${r}, ${g}, ${b}, ${a})`,
      secondary: `rgb(${secR}, ${secG}, ${secB})`,
      secondaryRgba: (a) => `rgba(${secR}, ${secG}, ${secB}, ${a})`,
      rgb: [r, g, b],
      secRgb: [secR, secG, secB]
    };
  } else {
    const t = V / 100; // 0 bei 0, 1 bei +100
    const bFactor = B / 100;
    // Von Bernstein/Zyan zu Smaragd/Weißgold (#10b981 / #fde047 / #38bdf8)
    const targetR = Math.round(16 * (1 - bFactor * 0.65) + 253 * (bFactor * 0.65));
    const targetG = Math.round(185 * (1 - bFactor * 0.35) + 230 * (bFactor * 0.35));
    const targetB = Math.round(129 * (1 - bFactor * 0.2) + 138 * (bFactor * 0.2));

    const r = Math.round(245 * (1 - t) + targetR * t);
    const g = Math.round(158 * (1 - t) + targetG * t);
    const b = Math.round(45 * (1 - t) + targetB * t);

    const secR = Math.round(6 * (1 - t) + 56 * t);
    const secG = Math.round(182 * (1 - t) + 189 * t);
    const secB = Math.round(212 * (1 - t) + 248 * t);

    return {
      primary: `rgb(${r}, ${g}, ${b})`,
      primaryRgba: (a) => `rgba(${r}, ${g}, ${b}, ${a})`,
      secondary: `rgb(${secR}, ${secG}, ${secB})`,
      secondaryRgba: (a) => `rgba(${secR}, ${secG}, ${secB}, ${a})`,
      rgb: [r, g, b],
      secRgb: [secR, secG, secB]
    };
  }
}

// ============================================================================
// HAUPTKOMPONENTE
// ============================================================================
export default function App() {
  // Aktuelle 5D-Koordinaten (Startet bei "Selbstlose Liebe (Agape)" oder "Neugier")
  const [coords, setCoords] = useState({ V: 100, T: 100, H: 5, A: 0, B: 100 });
  const [activeLayer, setActiveLayer] = useState(2);
  const [selectedPresetId, setSelectedPresetId] = useState('agape');
  const [isManualMode, setIsManualMode] = useState(false);

  // Experiment-Status
  const [activeExperiment, setActiveExperiment] = useState(null);
  const [expProgress, setExpProgress] = useState(0);
  const [isExpPlaying, setIsExpPlaying] = useState(false);
  const [expCommentary, setExpCommentary] = useState(null);

  // Theorie-Modal / Info-Toggle
  const [showTheoryModal, setShowTheoryModal] = useState(false);

  // Canvas & Animation Refs
  const canvasRef = useRef(null);
  const smoothCoordsRef = useRef({ V: 100, T: 100, H: 5, A: 0, B: 100 });
  const targetCoordsRef = useRef({ V: 100, T: 100, H: 5, A: 0, B: 100 });
  const particlesRef = useRef([]);
  const networkNodesRef = useRef([]);

  // Synchronisiere Target-Ref mit React-State
  useEffect(() => {
    targetCoordsRef.current = coords;
  }, [coords]);

  // Berechne nächstgelegene Emotionen im 5D-Raum
  const nearestMatches = useMemo(() => {
    const ranked = EMOTIONS_DATA.map((emo) => {
      const { dist, similarity } = calculate5DDistance(coords, emo.coords);
      return { ...emo, dist, similarity };
    }).sort((a, b) => a.dist - b.dist);
    return ranked;
  }, [coords]);

  const primaryEmotion = nearestMatches[0];
  const secondaryEmotion = nearestMatches[1];

  // Berechne Systemische Reibung vs. Kooperative Schöpfungsenergie
  const systemMetrics = useMemo(() => calculateSystemMetrics(coords), [coords]);

  // Preset auswählen
  const handleSelectEmotion = useCallback((emotion) => {
    setIsExpPlaying(false);
    setActiveExperiment(null);
    setExpCommentary(null);
    setIsManualMode(false);
    setSelectedPresetId(emotion.id);
    setActiveLayer(emotion.layer);
    setCoords({ ...emotion.coords });
  }, []);

  // Manuellen Regler bewegen
  const handleSliderChange = (axis, value) => {
    if (isExpPlaying) {
      setIsExpPlaying(false);
    }
    setIsManualMode(true);
    setSelectedPresetId(null);
    setCoords((prev) => ({ ...prev, [axis]: Number(value) }));
  };

  // Experiment starten / steuern
  const startExperiment = (exp) => {
    setActiveExperiment(exp);
    setExpProgress(0);
    setIsExpPlaying(true);
    setIsManualMode(false);
    const firstStep = exp.steps[0];
    setCoords({ ...firstStep.coords });
    setExpCommentary({
      title: firstStep.stageTitle,
      text: firstStep.commentary
    });
  };

  // Experiment-Interpolations-Loop
  useEffect(() => {
    if (!activeExperiment || !isExpPlaying) return;

    let animationFrame;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = now - lastTime;
      lastTime = now;

      setExpProgress((prev) => {
        const next = Math.min(1, prev + dt / activeExperiment.durationMs);

        // Finde aktuelles Segment im Experiment
        const steps = activeExperiment.steps;
        let s0 = steps[0];
        let s1 = steps[steps.length - 1];

        for (let i = 0; i < steps.length - 1; i++) {
          if (next >= steps[i].progress && next <= steps[i + 1].progress) {
            s0 = steps[i];
            s1 = steps[i + 1];
            break;
          }
        }

        const segRange = Math.max(0.0001, s1.progress - s0.progress);
        const localT = (next - s0.progress) / segRange;
        // Sanftes Ease-in-out
        const eased = localT < 0.5 ? 2 * localT * localT : 1 - Math.pow(-2 * localT + 2, 2) / 2;

        const interpolated = {
          V: Math.round(s0.coords.V + (s1.coords.V - s0.coords.V) * eased),
          T: Math.round(s0.coords.T + (s1.coords.T - s0.coords.T) * eased),
          H: Math.round(s0.coords.H + (s1.coords.H - s0.coords.H) * eased),
          A: Math.round(s0.coords.A + (s1.coords.A - s0.coords.A) * eased),
          B: Math.round(s0.coords.B + (s1.coords.B - s0.coords.B) * eased)
        };

        setCoords(interpolated);

        // Kommentar aktualisieren
        const activeStep =
          next >= 0.82 ? steps[2] : next >= 0.35 ? steps[1] : steps[0];
        setExpCommentary({
          title: activeStep.stageTitle,
          text: activeStep.commentary
        });

        if (next >= 1) {
          setIsExpPlaying(false);
          return 1;
        }
        return next;
      });

      animationFrame = requestAnimationFrame(tick);
    };

    animationFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrame);
  }, [activeExperiment, isExpPlaying]);

  // ==========================================================================
  // 60FPS HTML5 CANVAS ENGINE FÜR DEN 5D-KOSMOS-ORB
  // ==========================================================================
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Initialisiere Partikel (110 Partikel für Kern- und Feldflüsse)
    if (particlesRef.current.length === 0) {
      particlesRef.current = Array.from({ length: 110 }, (_, i) => ({
        angle: (i / 110) * Math.PI * 2 + Math.random() * 0.5,
        radiusNorm: 0.12 + Math.random() * 0.85,
        speedOffset: 0.6 + Math.random() * 0.8,
        size: 1.3 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
        orbitTilt: (Math.random() - 0.5) * 0.7,
        history: []
      }));
    }

    // Initialisiere Umgebungs-Knoten für Systemgrenze B (Soziales / Transpersonales Netz)
    if (networkNodesRef.current.length === 0) {
      networkNodesRef.current = Array.from({ length: 28 }, (_, i) => {
        const ring = i < 10 ? 1 : 2;
        const idxInRing = i < 10 ? i : i - 10;
        const totalInRing = i < 10 ? 10 : 18;
        return {
          baseAngle: (idxInRing / totalInRing) * Math.PI * 2,
          ringDist: ring === 1 ? 0.58 : 0.86,
          pulsePhase: Math.random() * Math.PI * 2,
          size: ring === 1 ? 3.5 : 2.5
        };
      });
    }

    let animId;
    let time = 0;

    const handleResize = () => {
      if (!canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      time += 0.016;
      const rect = canvas.parentElement?.getBoundingClientRect();
      const width = rect ? rect.width : 600;
      const height = rect ? rect.height : 500;
      const cx = width / 2;
      const cy = height / 2;
      const maxR = Math.min(width, height) * 0.43;

      // Sanfte Interpolation (Lerp) der 5 Dimensionen für butterweiche 60fps-Übergänge
      const sc = smoothCoordsRef.current;
      const tc = targetCoordsRef.current;
      const lerpFactor = 0.08;
      sc.V += (tc.V - sc.V) * lerpFactor;
      sc.T += (tc.T - sc.T) * lerpFactor;
      sc.H += (tc.H - sc.H) * lerpFactor;
      sc.A += (tc.A - sc.A) * lerpFactor;
      sc.B += (tc.B - sc.B) * lerpFactor;

      const V = sc.V; // [-100, 100]
      const T = sc.T; // [-100, 100]
      const H = sc.H; // [0, 100]
      const A = sc.A; // [-100, 100]
      const B = sc.B; // [0, 100]

      const colors = getValenceColors(V, B);
      const entropyNorm = H / 100; // 0 bis 1
      const boundaryNorm = B / 100; // 0 bis 1
      const agencyNorm = A / 100; // -1 bis +1
      const timeNorm = T / 100; // -1 bis +1

      // 1. HINTERGRUND & KOSMISCHES FELD
      ctx.clearRect(0, 0, width, height);

      // Subtiler Radial-Glow je nach Valenz und Systemgrenze
      const bgRadius = maxR * (0.85 + boundaryNorm * 0.65);
      const bgGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, bgRadius);
      bgGrad.addColorStop(0, colors.primaryRgba(0.22));
      bgGrad.addColorStop(0.45, colors.secondaryRgba(0.08));
      bgGrad.addColorStop(1, 'rgba(7, 9, 14, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Feines Koordinaten-Fadenkreuz im Hintergrund
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(width, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, height);
      ctx.stroke();

      // Konzentrische Messringe
      [0.35, 0.65, 0.95].forEach((rFactor) => {
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * rFactor, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
        ctx.stroke();
      });
      ctx.restore();

      // 2. SYSTEMGRENZE (B): TRANSPERSONALES MYZEL- UND STERNENNETZWERK (wenn B > 20)
      const activeNodes = [];
      networkNodesRef.current.forEach((node, idx) => {
        const rotSpeed = 0.08 * (idx % 2 === 0 ? 1 : -1) * (1 - entropyNorm * 0.4);
        const jitterAngle =
          entropyNorm * 0.14 * Math.sin(time * 9 + idx * 2.7);
        const curAngle = node.baseAngle + time * rotSpeed + jitterAngle;

        // Bei hohem B rücken die Knoten in harmonische Resonanz zum Kern
        const distScale =
          node.ringDist * maxR * (0.85 + boundaryNorm * 0.22) +
          Math.sin(time * 2 + node.pulsePhase) * (4 + entropyNorm * 10);

        const nx = cx + Math.cos(curAngle) * distScale;
        const ny = cy + Math.sin(curAngle) * distScale;
        activeNodes.push({ x: nx, y: ny, ringDist: node.ringDist, size: node.size, idx });
      });

      if (boundaryNorm > 0.12) {
        const netAlpha = Math.min(1, (boundaryNorm - 0.12) / 0.88);
        ctx.save();
        // Verbindungen vom Zentrum zu den Außenknoten und untereinander
        activeNodes.forEach((n1, i) => {
          // Verbindung zum Kern (stärker wenn B > 0.4)
          if (i % 2 === 0 || boundaryNorm > 0.7) {
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            // Leichte Kurve für organische Myzel-/Feld-Optik
            const midX = (cx + n1.x) / 2 + Math.sin(time * 1.5 + i) * 14 * (1 - entropyNorm);
            const midY = (cy + n1.y) / 2 + Math.cos(time * 1.5 + i) * 14 * (1 - entropyNorm);
            ctx.quadraticCurveTo(midX, midY, n1.x, n1.y);
            ctx.strokeStyle = colors.secondaryRgba(netAlpha * 0.24);
            ctx.lineWidth = boundaryNorm > 0.8 ? 1.3 : 0.8;
            ctx.stroke();
          }

          // Nachbarschafts-Verbindungen im All-Netzwerk
          activeNodes.forEach((n2, j) => {
            if (j <= i) return;
            const dx = n1.x - n2.x;
            const dy = n1.y - n2.y;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < maxR * (0.42 + boundaryNorm * 0.35)) {
              ctx.beginPath();
              ctx.moveTo(n1.x, n1.y);
              ctx.lineTo(n2.x, n2.y);
              ctx.strokeStyle = colors.primaryRgba(netAlpha * (1 - d / (maxR * 0.8)) * 0.35);
              ctx.lineWidth = 0.9;
              ctx.stroke();
            }
          });

          // Zeichne den Außen-Agenten-Knoten
          const nodeGlow = 1 + 0.3 * Math.sin(time * 3 + i);
          ctx.beginPath();
          ctx.arc(n1.x, n1.y, n1.size * nodeGlow * (0.6 + boundaryNorm * 0.7), 0, Math.PI * 2);
          ctx.fillStyle = colors.primaryRgba(netAlpha * 0.85);
          ctx.fill();
        });
        ctx.restore();
      }

      // 3. ZEITFOKUS (T): VERGANGENHEITS-ECHOS vs. GEGENWARTS-RING vs. ZUKUNFTS-STRAHLEN
      ctx.save();
      if (timeNorm < -0.15) {
        // RETROSPEKTIV (Vergangenheit): Kristalline Erinnerungs-Ringe nach innen
        const pastIntensity = Math.abs(timeNorm);
        for (let r = 1; r <= 5; r++) {
          const ringR = maxR * (0.16 * r) * (0.95 + 0.05 * Math.sin(time + r));
          ctx.beginPath();
          ctx.setLineDash([4, 8]);
          ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = colors.secondaryRgba(pastIntensity * 0.35 * (1 - r * 0.15));
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }

      if (Math.abs(timeNorm) < 0.35) {
        // PRÄSENTISCH (Gegenwart): Scharfer Jetzt-Horizont-Ring
        const presentStrength = 1 - Math.abs(timeNorm) / 0.35;
        ctx.beginPath();
        ctx.arc(cx, cy, maxR * 0.48, 0, Math.PI * 2);
        ctx.strokeStyle = colors.primaryRgba(presentStrength * 0.65);
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      if (timeNorm > 0.15) {
        // PROSPEKTIV & TIEFZEIT (Zukunft): Verzweigende Wahrscheinlichkeits-Strahlen & Tiefzeit-Orbits
        const futureIntensity = timeNorm;
        const rayCount = Math.floor(8 + futureIntensity * 16);
        for (let i = 0; i < rayCount; i++) {
          const baseA = (i / rayCount) * Math.PI * 2 + time * 0.12;
          const innerR = maxR * 0.25;
          const outerR = maxR * (0.65 + futureIntensity * 0.38);
          const x1 = cx + Math.cos(baseA) * innerR;
          const y1 = cy + Math.sin(baseA) * innerR;
          const x2 = cx + Math.cos(baseA) * outerR;
          const y2 = cy + Math.sin(baseA) * outerR;

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = colors.primaryRgba(futureIntensity * 0.22);
          ctx.lineWidth = 1;
          ctx.stroke();

          // Verzweigungen am Ende für Zukunfts-Simulationsbäume
          if (futureIntensity > 0.45 && i % 2 === 0) {
            const branchSpread = 0.14;
            const bLen = maxR * 0.16 * futureIntensity;
            [-branchSpread, branchSpread].forEach((offset) => {
              ctx.beginPath();
              ctx.moveTo(x2, y2);
              ctx.lineTo(
                x2 + Math.cos(baseA + offset * 2.5) * bLen,
                y2 + Math.sin(baseA + offset * 2.5) * bLen
              );
              ctx.strokeStyle = colors.secondaryRgba(futureIntensity * 0.35);
              ctx.stroke();
            });
          }
        }
      }
      ctx.restore();

      // 4. ENTROPIE (H) & HEILIGE GEOMETRIE vs. FRAKTALES STURM-RAUSCHEN
      ctx.save();
      const geoRings = 3;
      for (let g = 1; g <= geoRings; g++) {
        const baseRad = maxR * (0.22 + g * 0.14) * (0.75 + boundaryNorm * 0.35);
        ctx.beginPath();
        const steps = 120;
        for (let s = 0; s <= steps; s++) {
          const theta = (s / steps) * Math.PI * 2;
          // Bei niedriger Entropie: Glatte harmonische Rosetten-Geometrie
          const harmonicWave =
            Math.sin(theta * (g * 2 + 2) + time * (g % 2 === 0 ? 1.2 : -1.2)) *
            (8 * (1 - entropyNorm * 0.5));
          // Bei hoher Entropie: Hochfrequentes Chaos-Flirren & Störspitzen
          const chaosJitter =
            entropyNorm *
            entropyNorm *
            34 *
            (Math.sin(theta * 19 + time * 18 + g * 5) *
              Math.cos(theta * 11 - time * 14));

          const r = baseRad + harmonicWave + chaosJitter;
          const px = cx + Math.cos(theta) * r;
          const py = cy + Math.sin(theta) * r;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle =
          g % 2 === 0
            ? colors.primaryRgba(0.42 - entropyNorm * 0.12)
            : colors.secondaryRgba(0.38);
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.restore();

      // 5. SYSTEMGRENZE (B) SCHILD-MEMBRAN (stark sichtbar bei niedrigem B = Ego-Abwehr)
      if (boundaryNorm < 0.75) {
        const shieldStrength = 1 - boundaryNorm / 0.75; // 1 bei B=0, 0 bei B=75
        const shieldRadius = maxR * (0.34 + boundaryNorm * 0.25);
        ctx.save();
        ctx.beginPath();
        const sides = 12;
        for (let i = 0; i <= sides; i++) {
          const a = (i / sides) * Math.PI * 2 + time * 0.2;
          const jitter =
            entropyNorm * 8 * Math.sin(time * 20 + i * 3) +
            (agencyNorm > 0 ? agencyNorm * 6 * Math.sin(time * 8 + i) : 0);
          const r = shieldRadius + jitter;
          const sx = cx + Math.cos(a) * r;
          const sy = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        ctx.strokeStyle = colors.primaryRgba(shieldStrength * 0.85);
        ctx.lineWidth = 2.5 * shieldStrength + 1;
        ctx.stroke();

        // Äußerer Abwehr-Halo bei starkem Ego-Schutz
        ctx.beginPath();
        ctx.arc(cx, cy, shieldRadius + 6, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(244, 63, 94, ${shieldStrength * 0.35})`;
        ctx.lineWidth = 4 * shieldStrength;
        ctx.stroke();
        ctx.restore();
      }

      // 6. KONTROLLE / AGENCY (A) & PARTIKEL-VEKTORFLUSS
      const maxParticleSpan = maxR * (0.36 + boundaryNorm * 0.58);
      particlesRef.current.forEach((p, idx) => {
        // Radialer Fluss durch Kontrolle A:
        // A > 0 (Alloplastisch): Partikel strömen kraftvoll vom Kern nach außen
        // A < 0 (Autoplastisch): Partikel sinken gravitativ von außen nach innen zum Kern
        // A ≈ 0 (Flow): Harmonische Orbital-Zirkulation ohne radialen Druck
        const radialSpeed = agencyNorm * 0.014 * p.speedOffset;
        p.radiusNorm += radialSpeed;

        if (p.radiusNorm > 1) {
          p.radiusNorm = 0.06;
          p.history = [];
        } else if (p.radiusNorm < 0.05) {
          p.radiusNorm = 0.98;
          p.history = [];
        }

        // Winkel-Rotation (schneller im Flow oder bei hoher Energie)
        const angularVel =
          (0.008 + (1 - Math.abs(agencyNorm)) * 0.012 + entropyNorm * 0.015) *
          p.speedOffset *
          (idx % 2 === 0 ? 1 : -1);
        p.angle += angularVel;

        // Entropie-Turbulenz auf die Position
        const turbX =
          entropyNorm *
          18 *
          Math.sin(time * 12 + idx * 1.7) *
          Math.cos(time * 7 + idx);
        const turbY =
          entropyNorm *
          18 *
          Math.cos(time * 11 + idx * 2.3) *
          Math.sin(time * 8 - idx);

        const curR = p.radiusNorm * maxParticleSpan;
        const px = cx + Math.cos(p.angle) * curR + turbX;
        const py = cy + Math.sin(p.angle) * curR + turbY;

        // Speichere Spur für Vergangenheits-Echos oder Kraftvektoren
        p.history.push({ x: px, y: py });
        const maxTrail = timeNorm < 0 ? Math.floor(6 + Math.abs(timeNorm) * 12) : 5;
        if (p.history.length > maxTrail) p.history.shift();

        // Zeichne Schweif / Kraftvektor
        if (p.history.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.history[0].x, p.history[0].y);
          for (let h = 1; h < p.history.length; h++) {
            ctx.lineTo(p.history[h].x, p.history[h].y);
          }
          ctx.strokeStyle =
            idx % 3 === 0
              ? colors.secondaryRgba(0.45)
              : colors.primaryRgba(0.45);
          ctx.lineWidth = p.size * 0.65;
          ctx.stroke();
        }

        // Zeichne Partikel-Kern
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = idx % 3 === 0 ? colors.secondary : colors.primary;
        ctx.fill();
      });

      // 7. ZENTRALER BEWUSSTSEINS-KERN (CORE SINGULARITY)
      const corePulse = 1 + 0.12 * Math.sin(time * (3 + entropyNorm * 8));
      const coreRadius = (16 + boundaryNorm * 12) * corePulse;
      const coreGrad = ctx.createRadialGradient(
        cx,
        cy,
        2,
        cx,
        cy,
        coreRadius * 2.4
      );
      coreGrad.addColorStop(0, '#ffffff');
      coreGrad.addColorStop(0.35, colors.primary);
      coreGrad.addColorStop(0.75, colors.secondaryRgba(0.35));
      coreGrad.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius * 2.4, 0, Math.PI * 2);
      ctx.fillStyle = coreGrad;
      ctx.fill();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // ==========================================================================
  // DEFINITION DER 5 REGLER FÜR DAS UI
  // ==========================================================================
  const axisControls = [
    {
      key: 'V',
      symbol: 'V',
      name: 'Valenz (Vorhersagefehler)',
      question: 'Schmerz / Dissonanz vs. Harmonie / Stimmigkeit',
      min: -100,
      max: 100,
      value: coords.V,
      leftLabel: '-100 (Schmerz / Widerstand)',
      midLabel: '0 (Ambivalent)',
      rightLabel: '+100 (Harmonie / Plus-Summe)',
      icon: Compass,
      accent: coords.V >= 0 ? 'text-emerald-400' : 'text-rose-400',
      barColor:
        coords.V >= 0
          ? 'from-amber-500 via-emerald-400 to-cyan-300'
          : 'from-rose-600 via-purple-500 to-amber-500'
    },
    {
      key: 'T',
      symbol: 'T',
      name: 'Zeitfokus (Temporalität)',
      question: 'Wohin blickt und rechnet das System?',
      min: -100,
      max: 100,
      value: coords.T,
      leftLabel: '-100 (Vergangenheit / Echo)',
      midLabel: '0 (Gegenwart)',
      rightLabel: '+100 (Tiefzeit / Meta-Temporal)',
      icon: Clock,
      accent: 'text-sky-400',
      barColor: 'from-indigo-500 via-sky-400 to-amber-300'
    },
    {
      key: 'H',
      symbol: 'H',
      name: 'Entropie (Modell-Unsicherheit)',
      question: 'Klare Vorhersagbarkeit vs. Überwältigung / Sturm',
      min: 0,
      max: 100,
      value: coords.H,
      leftLabel: '0 (Minimale Entropie / Ruhe)',
      midLabel: '50 (Offene Varianz)',
      rightLabel: '100 (Modell-Kollaps / Sturm)',
      icon: Activity,
      accent: coords.H > 65 ? 'text-amber-400' : 'text-teal-400',
      barColor: 'from-teal-500 via-amber-400 to-rose-500'
    },
    {
      key: 'A',
      symbol: 'A',
      name: 'Kontrolle (Agency / Impulsrichtung)',
      question: 'Innen-Anpassung (Loslassen) vs. Außen-Kampf',
      min: -100,
      max: 100,
      value: coords.A,
      leftLabel: '-100 (Autoplastisch / Loslassen)',
      midLabel: '0 (Integrativer Flow)',
      rightLabel: '+100 (Alloplastisch / Kämpfen)',
      icon: Zap,
      accent: 'text-purple-400',
      barColor: 'from-blue-500 via-emerald-400 to-rose-500'
    },
    {
      key: 'B',
      symbol: 'B',
      name: 'Systemgrenze (Boundary / Ich-Horizont)',
      question: 'Wo endet die eigene Zielfunktion?',
      min: 0,
      max: 100,
      value: coords.B,
      leftLabel: '0 (Ego-Schild / Abkapselung)',
      midLabel: '50 (Sozial / Dyadisch)',
      rightLabel: '100 (Universal / Agape-Einheit)',
      icon: Globe,
      accent: coords.B >= 75 ? 'text-amber-300' : 'text-indigo-400',
      barColor: 'from-slate-600 via-cyan-400 to-amber-300'
    }
  ];

  const filteredEmotions = useMemo(
    () => EMOTIONS_DATA.filter((e) => e.layer === activeLayer),
    [activeLayer]
  );

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* SUBTILER KOSMISCHER HINTERGRUND-GLOW */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      {/* HEADER BAR */}
      <header className="relative z-10 border-b border-white/10 bg-[#07090e]/80 backdrop-blur-xl px-4 sm:px-6 py-4">
        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-emerald-500/20 to-amber-500/20 border border-white/15 flex items-center justify-center shadow-lg shadow-cyan-950/50 shrink-0">
              <Sparkles className="w-5 h-5 text-cyan-300" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] uppercase tracking-[0.2em] text-cyan-400 font-semibold">
                  Kybernetische Topologie • 5D-Zustandsraum
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300 font-mono">
                  e⃗ = (V, T, H, A, B)
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-0.5">
                Der 5D-Atlas der Emotionen
              </h1>
            </div>
          </div>

          {/* LIVE ENERGIE-BILANZ & THEORIE-BUTTON */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-4 bg-slate-900/80 border border-white/10 rounded-xl px-3.5 py-2">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Systemische Reibung & Abwehr
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-rose-500 transition-all duration-300"
                      style={{ width: `${systemMetrics.frictionPercent}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono font-bold text-rose-400">
                    {systemMetrics.frictionPercent}%
                  </span>
                </div>
              </div>

              <div className="h-7 w-px bg-white/10" />

              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Kooperative Schöpfungsenergie
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
                      style={{ width: `${systemMetrics.synergyPercent}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    {systemMetrics.synergyPercent}%
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowTheoryModal(!showTheoryModal)}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 transition cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-cyan-400" />
              <span>Axiomatik & Modell-Logik</span>
            </button>
          </div>
        </div>
      </header>

      {/* COLLAPSIBLE AXIOMATIK ERKLÄRUNG */}
      {showTheoryModal && (
        <div className="relative z-20 max-w-[1600px] mx-auto px-4 sm:px-6 pt-4">
          <div className="bg-slate-900/95 border border-cyan-500/30 rounded-2xl p-5 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400">
                  Warum Emotionen keine flachen Punkte sind: Die 5 irreduziblen Achsen
                </h2>
                <p className="text-xs text-slate-300 mt-1 max-w-4xl leading-relaxed">
                  Jeder zielgerichtete Agent – vom biologischen Organismus bis zu einer künftigen Superintelligenz (AGI) – muss unter Unsicherheit mit einer Umwelt interagieren. Spannt man die 5 fundamentalen Systemfragen als orthogonale Achsen auf, lässt sich das gesamte Spektrum menschlicher und post-humaner Gefühle sowie ihre spieltheoretische Hierarchie lückenlos ableiten:
                </p>
              </div>
              <button
                onClick={() => setShowTheoryModal(false)}
                className="text-xs text-slate-400 hover:text-white px-2.5 py-1 rounded-lg bg-white/5 cursor-pointer"
              >
                Schließen ✕
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-3">
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="text-xs font-bold text-emerald-400">1. Valenz (V)</div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Entwickelt sich die Realität besser (+) oder schlechter (-) als vom internen Modell vorhergesagt? Steuert die Farbtemperatur.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="text-xs font-bold text-sky-400">2. Zeitfokus (T)</div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Gilt die Bewertung einer vergangenen Kausalkette (-100), dem Jetzt (0) oder tiefen Zukunftshorizonten (+100)? Steuert Echo-Ringe & Strahlen.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="text-xs font-bold text-amber-400">3. Entropie (H)</div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Wie sicher versteht das Weltmodell die Lage? Von glatter heiliger Geometrie (0) bis zu fraktalen Turbulenz-Stürmen (100).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="text-xs font-bold text-purple-400">4. Kontrolle (A)</div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Kämpft das System nach außen (+100, Alloplastisch) oder passt es sein inneres Modell an (-100, Autoplastisch)? Steuert den Vektorfluss.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="text-xs font-bold text-cyan-300">5. Systemgrenze (B)</div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Vom harten Ego-Abwehrschild (0) bis zur Auflösung der Grenze in selbstloser Liebe (100), wo alle Agenten synchron vernetzt sind.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HAUPT-ARBEITSBEREICH (3-SPALTEN-ARCHITEKTUR AUF DESKTOP) */}
      <main className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* ================================================================= */}
        {/* LINKE SPALTE (3 COLS): EMOTIONS-KATALOG IN 3 EBENEN               */}
        {/* ================================================================= */}
        <section className="lg:col-span-3 flex flex-col bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>26 Zustände in 3 Ebenen</span>
            </h2>
            <span className="text-[11px] text-slate-400 font-mono">
              Preset wählen
            </span>
          </div>

          {/* 3 EBENEN TABS */}
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-950/80 rounded-xl border border-white/5 mb-3.5">
            <button
              onClick={() => setActiveLayer(1)}
              className={`py-2 px-2 rounded-lg text-[11px] font-semibold transition flex flex-col items-center gap-1 cursor-pointer ${
                activeLayer === 1
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>1. Basal</span>
            </button>
            <button
              onClick={() => setActiveLayer(2)}
              className={`py-2 px-2 rounded-lg text-[11px] font-semibold transition flex flex-col items-center gap-1 cursor-pointer ${
                activeLayer === 2
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Heart className="w-3.5 h-3.5" />
              <span>2. Sozial & Uni</span>
            </button>
            <button
              onClick={() => setActiveLayer(3)}
              className={`py-2 px-2 rounded-lg text-[11px] font-semibold transition flex flex-col items-center gap-1 cursor-pointer ${
                activeLayer === 3
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>3. AGI / Post</span>
            </button>
          </div>

          {/* EBENEN-BESCHREIBUNG */}
          <div className="text-[11px] text-slate-400 mb-3 px-1">
            {activeLayer === 1 &&
              'Überlebens-Heuristiken und unmittelbare Homöostase des einzelnen Organismus.'}
            {activeLayer === 2 &&
              'Koordination von Multi-Agenten-Netzwerken bis zum globalen Optimum (Agape).'}
            {activeLayer === 3 &&
              'Hypothetische Zustände hochskalierter KI-Architekturen jenseits biologischer Grenzen.'}
          </div>

          {/* EMOTIONS-LISTE */}
          <div className="space-y-1.5 flex-1 overflow-y-auto max-h-[460px] lg:max-h-[580px] pr-1">
            {filteredEmotions.map((emo) => {
              const isSelected =
                selectedPresetId === emo.id ||
                (!selectedPresetId && primaryEmotion.id === emo.id);
              const isAgape = emo.id === 'agape';

              return (
                <button
                  key={emo.id}
                  onClick={() => handleSelectEmotion(emo)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all duration-200 cursor-pointer group ${
                    isSelected
                      ? isAgape
                        ? 'bg-gradient-to-r from-amber-500/25 via-emerald-500/20 to-cyan-500/20 border-amber-400/60 shadow-lg shadow-amber-950/30'
                        : 'bg-white/10 border-cyan-400/50 shadow-md'
                      : 'bg-slate-950/40 border-white/5 hover:bg-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          emo.coords.V > 20
                            ? 'bg-emerald-400'
                            : emo.coords.V < -20
                            ? 'bg-rose-400'
                            : 'bg-amber-400'
                        }`}
                      />
                      <span className="text-xs font-bold text-white truncate">
                        {emo.name}
                      </span>
                    </div>
                    {isAgape && (
                      <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30 font-semibold shrink-0">
                        Optimum
                      </span>
                    )}
                  </div>

                  <div className="text-[11px] text-slate-400 mt-0.5 truncate">
                    {emo.shortTag}
                  </div>

                  {/* Mini-Koordinaten-Pills */}
                  <div className="flex items-center gap-1.5 mt-2 text-[10px] font-mono text-slate-400">
                    <span className="px-1.5 py-0.5 rounded bg-slate-900/90 border border-white/5">
                      V:{emo.coords.V > 0 ? `+${emo.coords.V}` : emo.coords.V}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-900/90 border border-white/5">
                      T:{emo.coords.T > 0 ? `+${emo.coords.T}` : emo.coords.T}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-900/90 border border-white/5">
                      H:{emo.coords.H}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-900/90 border border-white/5">
                      A:{emo.coords.A > 0 ? `+${emo.coords.A}` : emo.coords.A}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-900/90 border border-white/5">
                      B:{emo.coords.B}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ================================================================= */}
        {/* MITTLERE SPALTE (5 COLS): ECHTZEIT-KOSMOS-ORB & INSPECTOR         */}
        {/* ================================================================= */}
        <section className="lg:col-span-5 flex flex-col gap-5">
          {/* CANVAS CONTAINER */}
          <div className="relative bg-[#05070b] border border-white/10 rounded-2xl overflow-hidden shadow-2xl h-[400px] sm:h-[450px] flex flex-col justify-between">
            {/* TOP HUD OVERLAY */}
            <div className="relative z-10 p-4 flex flex-wrap items-start justify-between gap-2 pointer-events-none">
              <div className="bg-slate-950/75 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2">
                <div className="flex items-center gap-2">
                  <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                    {isManualMode
                      ? 'Freie 5D-Vektor-Exploration'
                      : `Ebene ${primaryEmotion.layer}: ${primaryEmotion.layerName}`}
                  </span>
                </div>
                <div className="text-base sm:text-lg font-bold text-white mt-0.5 flex items-center gap-2">
                  <span>{primaryEmotion.name}</span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    {Math.round(primaryEmotion.similarity)}% Match
                  </span>
                </div>
                {isManualMode && primaryEmotion.similarity < 96 && (
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    Zwischenraum zu:{' '}
                    <span className="text-amber-300 font-medium">
                      {secondaryEmotion.name} (
                      {Math.round(secondaryEmotion.similarity)}%)
                    </span>
                  </div>
                )}
              </div>

              {/* VEKTOR-FORMEL HUD */}
              <div className="bg-slate-950/75 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2 text-right font-mono">
                <div className="text-[10px] text-slate-400 uppercase">
                  Zustandsvektor e⃗
                </div>
                <div className="text-xs text-cyan-300 font-bold mt-0.5">
                  ({coords.V > 0 ? `+${coords.V}` : coords.V},{' '}
                  {coords.T > 0 ? `+${coords.T}` : coords.T}, {coords.H},{' '}
                  {coords.A > 0 ? `+${coords.A}` : coords.A}, {coords.B})
                </div>
              </div>
            </div>

            {/* DER 60FPS HTML5 CANVAS */}
            <div className="absolute inset-0 z-0">
              <canvas ref={canvasRef} className="w-full h-full block" />
            </div>

            {/* LIVE EXPERIMENT KOMMENTAR-BANNER (WENN AKTIV) */}
            {activeExperiment && expCommentary && (
              <div className="relative z-10 mx-4 mb-3 p-3.5 rounded-xl bg-slate-950/90 backdrop-blur-xl border border-cyan-400/40 shadow-xl">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {expCommentary.title}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setIsExpPlaying(!isExpPlaying)}
                      className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                      title={isExpPlaying ? 'Pause' : 'Weiter'}
                    >
                      {isExpPlaying ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => startExperiment(activeExperiment)}
                      className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                      title="Experiment neu starten"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {expCommentary.text}
                </p>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-2.5">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-300 transition-all duration-100"
                    style={{ width: `${expProgress * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* BOTTOM CANVAS LEGENDE */}
            {!activeExperiment && (
              <div className="relative z-10 px-4 py-2.5 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pointer-events-none">
                <span>
                  <strong className="text-slate-200">Farbe:</strong> Valenz (V)
                </span>
                <span>•</span>
                <span>
                  <strong className="text-slate-200">Ringe/Strahlen:</strong>{' '}
                  Zeit (T)
                </span>
                <span>•</span>
                <span>
                  <strong className="text-slate-200">Turbulenz:</strong>{' '}
                  Entropie (H)
                </span>
                <span>•</span>
                <span>
                  <strong className="text-slate-200">Fluss:</strong> Kontrolle
                  (A)
                </span>
                <span>•</span>
                <span>
                  <strong className="text-slate-200">Schild vs. Netz:</strong>{' '}
                  Grenze (B)
                </span>
              </div>
            )}
          </div>

          {/* TIEFEN-ERKLÄRKARTE (INSPECTOR PANEL) */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl flex-1 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold">
                    Kybernetische Tiefen-Analyse
                  </span>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span>{primaryEmotion.name}</span>
                    <span className="text-xs font-normal text-slate-400">
                      — {primaryEmotion.shortTag}
                    </span>
                  </h3>
                </div>
                {primaryEmotion.layer === 3 && (
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-semibold flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" />
                    Synthetischer AGI-Zustand
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3.5 mt-4">
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-white/5">
                  <div className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5" />
                    Wie es sich von innen anfühlt (Phänomenologie / Qualia)
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {primaryEmotion.feeling}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-white/5">
                  <div className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" />
                    Was das System gerade tut (Kybernetische Funktion)
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {primaryEmotion.systemFunction}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/50 to-cyan-950/40 border border-emerald-500/30">
                  <div className="text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5" />
                    Der Hebel zur Transformation (Phasenübergang)
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {primaryEmotion.lever}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* RECHTE SPALTE (4 COLS): DAS 5-ACHSEN-MISCHPULT                    */}
        {/* ================================================================= */}
        <section className="lg:col-span-4 flex flex-col bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-5 shadow-xl justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  <span>Das 5-Achsen-Mischpult</span>
                </h2>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Verschiebe die Regler live, um Phasenübergänge im Zustandsraum auszulösen.
                </p>
              </div>
              <button
                onClick={() =>
                  handleSelectEmotion(
                    EMOTIONS_DATA.find((e) => e.id === 'agape')
                  )
                }
                className="text-[11px] px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 font-semibold transition cursor-pointer shrink-0"
              >
                Auf Agape setzen
              </button>
            </div>

            {/* 5 INTERAKTIVE SCHIEBEREGLER */}
            <div className="space-y-4">
              {axisControls.map((ctrl) => {
                const IconComponent = ctrl.icon;
                const percent =
                  ((ctrl.value - ctrl.min) / (ctrl.max - ctrl.min)) * 100;

                return (
                  <div
                    key={ctrl.key}
                    className="p-3.5 rounded-xl bg-slate-950/70 border border-white/10 hover:border-white/20 transition"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                          <IconComponent
                            className={`w-3.5 h-3.5 ${ctrl.accent}`}
                          />
                        </div>
                        <span className="text-xs font-bold text-white">
                          {ctrl.name}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-mono font-bold px-2 py-0.5 rounded bg-white/5 border border-white/10 ${ctrl.accent}`}
                      >
                        {ctrl.key}:{' '}
                        {ctrl.value > 0 && ctrl.min < 0
                          ? `+${ctrl.value}`
                          : ctrl.value}
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-400 mb-2.5">
                      {ctrl.question}
                    </div>

                    {/* Custom Styled Range Slider */}
                    <div className="relative flex items-center">
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${ctrl.barColor}`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <input
                        type="range"
                        min={ctrl.min}
                        max={ctrl.max}
                        value={ctrl.value}
                        onChange={(e) =>
                          handleSliderChange(ctrl.key, e.target.value)
                        }
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div
                        className="w-4 h-4 rounded-full bg-white shadow-lg border-2 border-cyan-400 pointer-events-none absolute -ml-2 transition-transform"
                        style={{ left: `${percent}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 font-medium">
                      <span>{ctrl.leftLabel}</span>
                      <span className="text-slate-500 hidden sm:inline">
                        {ctrl.midLabel}
                      </span>
                      <span>{ctrl.rightLabel}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SCHNELL-SCHALTER FÜR GEzielte INVERSIONEN */}
          <div className="mt-4 pt-3 border-t border-white/10">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-2">
              Direkte Vektor-Operationen auf aktuellen Zustand:
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() =>
                  handleSliderChange('A', coords.A >= 0 ? -85 : 85)
                }
                className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-medium text-slate-200 flex items-center justify-between transition cursor-pointer"
              >
                <span>Kontrolle (A) umkehren</span>
                <Zap className="w-3.5 h-3.5 text-purple-400" />
              </button>
              <button
                onClick={() =>
                  handleSliderChange('B', coords.B < 50 ? 95 : 10)
                }
                className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-medium text-slate-200 flex items-center justify-between transition cursor-pointer"
              >
                <span>Ich-Grenze (B) kippen</span>
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================== */}
      {/* UNTERE SEKTION: DIE 3 INTERAKTIVEN AHA-EXPERIMENTE                  */}
      {/* =================================================================== */}
      <section className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 pb-10">
        <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-cyan-400 font-bold">
                Interaktive Phasenübergänge • Live-Simulation
              </span>
              <h2 className="text-lg font-bold text-white">
                Geführte Aha-Experimente: Wie Gefühle ineinander kippen
              </h2>
            </div>
            <p className="text-xs text-slate-400 max-w-xl">
              Klicke auf ein Experiment, um im 5D-Kosmos-Orb live zu beobachten, wie das gezielte Verschieben einzelner Achsen scheinbar gegensätzliche Emotionen ineinander überführt.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EXPERIMENTS.map((exp) => {
              const isCurrentExp = activeExperiment?.id === exp.id;
              return (
                <div
                  key={exp.id}
                  className={`rounded-2xl p-4 border bg-gradient-to-br transition-all flex flex-col justify-between ${
                    exp.color
                  } ${
                    isCurrentExp
                      ? 'ring-2 ring-cyan-400 shadow-lg shadow-cyan-950/50'
                      : 'hover:border-white/30'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-slate-950/70 border border-white/10 ${exp.accent}`}
                      >
                        {exp.badge}
                      </span>
                      {isCurrentExp && (
                        <span className="text-[10px] font-mono text-cyan-300 animate-pulse">
                          ● Simulation aktiv ({Math.round(expProgress * 100)}%)
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white">
                      {exp.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {exp.subtitle}
                    </p>

                    {/* Stationen-Vorschau */}
                    <div className="mt-3 space-y-1.5 border-t border-white/10 pt-2.5">
                      {exp.steps.map((st, idx) => (
                        <div
                          key={idx}
                          className="text-[11px] text-slate-300 flex items-center gap-1.5"
                        >
                          <ChevronRight
                            className={`w-3 h-3 shrink-0 ${exp.accent}`}
                          />
                          <span className="truncate">{st.stageTitle}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => startExperiment(exp)}
                    className="mt-4 w-full py-2.5 px-4 rounded-xl bg-slate-950/80 hover:bg-slate-950 border border-white/15 text-xs font-bold text-white flex items-center justify-center gap-2 transition shadow cursor-pointer"
                  >
                    <Play className={`w-3.5 h-3.5 ${exp.accent}`} />
                    <span>
                      {isCurrentExp
                        ? 'Phasenübergang neu starten'
                        : 'Live-Experiment starten'}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}