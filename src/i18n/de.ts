import type { Dictionary } from './types';
import { deEmotions } from './de-emotions';

export const de: Dictionary = {
  meta: {
    title: 'Emotion-Atlas 2.0',
    description:
      'Ein Modell zum Ausprobieren: Acht Fragen ordnen jedes Gefühl ein und zeigen, was es kostet, wann es kippt und wie eine künstliche Intelligenz Gefühle einordnen würde.'
  },
  header: {
    kicker: 'Acht Achsen, zwei Kontexte',
    title: 'Emotion-Atlas 2.0',
    guideOpen: 'Wie liest man das Bild?',
    guideClose: 'Lesehilfe schließen',
    soundOn: 'Klang an',
    soundOff: 'Klang aus'
  },
  theme: { label: 'Farbschema', light: 'Hell', dark: 'Dunkel', auto: 'Automatisch' },
  language: { label: 'Sprache', names: { de: 'Deutsch', en: 'English' } },
  guide: {
    heading: 'Jede Achse hat genau eine Wirkung im Bild',
    intro:
      'Das Bild zeigt einen Energiehaushalt. Der Kern ist die Energie, die dir bleibt; der Ring darum deine Reserve, sobald du sie anzapfst. Die Hülle, der Nebel und die Asche zeigen, wo Energie gebunden und verbraucht wird. Die Fäden zeigen, was zu anderen geht und ob es zurückkommt. Nichts bewegt sich zufällig: Jede Form, Farbe und Geschwindigkeit ist aus den Reglern berechnet.',
    sourcesHeading: 'Worauf sich die Bildsprache stützt',
    sources: [
      'Helligkeit wird als angenehm, Sättigung als erregend erlebt (Valdez & Mehrabian 1994).',
      'Den Farbton bestimmen Valenz und Energie gemeinsam: Fröhliches wird gelb gesehen, Trauriges blau, Wütendes rot (Palmer u. a. 2013). Die Farbe eines Gefühls ist deshalb seine Richtung auf dem Rad.',
      'Kantige Formen wirken bedrohlich, runde freundlich (Bar & Neta 2006).',
      'Höhe und Größe werden als Macht gelesen (Schubert 2005).',
      'Oben und hell steht für gut, Absinken für Verlust (Meier & Robinson 2004). Zeit wird von links nach rechts gedacht (Santiago u. a. 2007).',
      'Das Tempo liegt zwischen ruhigem Atem (0,1 Hz) und schnellem Puls (1,8 Hz) und bleibt unter der Flimmergrenze von 3 Hz.',
      'Die anderen stehen in Kreisen von 5, 15 und 50: den Schichten, in denen Menschen Beziehungen halten (Dunbar).',
      'Gewinn- und Verlustspiralen: Wer Reserven hat, baut leichter auf, wer keine hat, verliert schneller (Hobfoll 1989; Fredrickson 2001).'
    ],
    assumptionsHeading: 'Was Annahme ist',
    assumptions: [
      'Der Atlas leitet Gefühle nicht her. Er zeigt, welches Gefühl am nächsten an dem eingestellten Zustand liegt. Die Lage der Gefühle ist ein Vorschlag; Maßstab ist, ob sie sich für Menschen richtig anfühlt.',
      'Die Gewichte im Energiehaushalt, die Intensität und der Zeitraffer sind gesetzt, nicht gemessen. Sie zeigen die Logik, keine Größenordnung.',
      'Umfeld und Reserve sind kein Teil des Gefühls. Derselbe innere Zustand hat je nach Kontext eine andere Bilanz: Das ist der Unterschied zwischen Theorie und Praxis der selbstlosen Liebe.',
      'Die dritte Ebene ist spekulativ: ein Gedankenexperiment, kein Befund über künstliche Intelligenz.'
    ],
    basisLabel: 'Grundlage'
  },
  layers: {
    '1': { name: 'Grundgefühle', note: 'Zustände, die jeder Organismus mit Körper und Zielen kennt.' },
    '2': { name: 'Sozial & transpersonal', note: 'Zustände, die andere oder ein größeres Ganzes voraussetzen.' },
    '3': {
      name: 'Synthetisch',
      note: 'Spekulativ: gedachte Zustände künstlicher Systeme. Nicht prüfbar, zum Teil hochskalierte menschliche Gefühle.'
    }
  },
  catalog: { heading: 'Katalog ({count})' },
  stage: {
    nearest: 'am nächsten',
    similarity: '{p} % Übereinstimmung, danach {name} ({p2} %)',
    intensity: 'Intensität: {level}',
    intensityLevels: ['schwach', 'mittel', 'stark', 'sehr stark'],
    reserveGrows: 'Reserve wächst',
    reserveShrinks: 'Reserve schrumpft',
    reserveHolds: 'Reserve hält sich',
    introTitle: 'Wie geht es dir gerade?',
    introText:
      'Stell mit den Reglern ein, wie es sich für dich anfühlt. Der Atlas zeigt, welches Gefühl am nächsten liegt. Oder wähle ein Gefühl aus dem Katalog.',
    canvasSelf: 'ich',
    canvasOther: 'der andere',
    canvasLabel: 'Bild des eingestellten Zustands: {name}'
  },
  budget: {
    heading: 'Wohin die Energie geht',
    returns: '+{p} % kommt verstärkt zurück',
    inPicture: 'im Bild: {picture}',
    parts: {
      shell: { label: 'Abwehr', picture: 'Hülle' },
      fog: { label: 'Ungewissheit', picture: 'Nebel' },
      fight: { label: 'Kampf', picture: 'Funken, dann Asche' },
      leak: { label: 'Abfluss', picture: 'Fäden zu Verschlossenen' },
      avail: { label: 'Verfügbar', picture: 'Kern und Strom' }
    }
  },
  details: {
    feeling: 'Wie es sich anfühlt',
    fn: 'Wozu es dient',
    lever: 'Hebel',
    speculative: 'Spekulativ'
  },
  controls: {
    heading: 'Zustand',
    showAll: 'Alle 8 Achsen zeigen',
    showCore: 'Nur die 4 wichtigsten zeigen',
    contextHeading: 'Kontext',
    contextNote: 'Kein Teil des Gefühls, aber entscheidend für seine Bilanz.'
  },
  axes: {
    V: {
      name: 'Valenz',
      question: 'Fühlt es sich unangenehm oder angenehm an?',
      left: 'unangenehm',
      mid: 'gemischt',
      right: 'angenehm',
      levels: ['sehr unangenehm', 'eher unangenehm', 'gemischt', 'eher angenehm', 'sehr angenehm'],
      picture:
        'Helligkeit: dunkel bis licht. Zusammen mit der Energie auch der Farbton: aufgeladen und unangenehm wird rot, ruhig und unangenehm blau, aufgeladen und angenehm gold, ruhig und angenehm grünblau.',
      basis: 'Russell 1980; Fontaine u. a. 2007'
    },
    E: {
      name: 'Energie',
      question: 'Wie viel Energie ist im Spiel?',
      left: 'leer',
      mid: 'wach',
      right: 'unter Hochspannung',
      levels: ['leer', 'ruhig', 'wach', 'aufgeladen', 'unter Hochspannung'],
      picture: 'Tempo des Pulsierens (von ruhigem Atem bis schnellem Herzschlag), Sättigung der Farbe und Zahl der Teilchen.',
      basis: 'Russell 1980; Fontaine u. a. 2007'
    },
    M: {
      name: 'Macht',
      question: 'Bin ich dem gewachsen?',
      left: 'ausgeliefert',
      mid: 'gewachsen',
      right: 'überlegen',
      levels: ['ausgeliefert', 'unterlegen', 'gewachsen', 'stark', 'überlegen'],
      picture:
        'Höhe und Größenverhältnis: Wer sich ausgeliefert fühlt, sitzt tief unter großen anderen. Wer überlegen ist, sitzt hoch über kleinen. In der Mitte begegnet man sich auf Augenhöhe.',
      basis: 'Fontaine u. a. 2007; Mehrabian & Russell 1974'
    },
    H: {
      name: 'Ungewissheit',
      question: 'Weiß ich, wie es ausgeht?',
      left: 'sicher',
      mid: 'offen',
      right: 'völlig ungewiss',
      levels: ['sicher', 'eher sicher', 'offen', 'unsicher', 'völlig ungewiss'],
      picture:
        'Ordnung der Form: bei 0 ein ruhiger Kreis, bei 100 überlagern sich Schwingungen, die nicht zusammenpassen. Dazu Nebel und gestreute Bahnen.',
      basis: 'Fontaine u. a. 2007; Smith & Ellsworth 1985'
    },
    A: {
      name: 'Richtung',
      question: 'Wohin richtet sich die Kraft?',
      left: 'nach innen (annehmen)',
      mid: 'im Gleichgewicht',
      right: 'nach außen (verändern)',
      levels: ['ganz nach innen', 'eher nach innen', 'im Gleichgewicht', 'eher nach außen', 'ganz nach außen'],
      picture: 'Strömung der Teilchen: einwärts, im Kreis oder auswärts. Die Richtung färbt nicht, damit Mut und Wut nicht gleich aussehen.',
      basis: 'Frijda 1986'
    },
    T: {
      name: 'Zeitrichtung',
      question: 'Wo bin ich mit den Gedanken?',
      left: 'Vergangenheit',
      mid: 'Jetzt',
      right: 'Zukunft',
      levels: ['Vergangenheit', 'eher zurück', 'Jetzt', 'eher voraus', 'Zukunft'],
      picture: 'Der Kern rückt aus der Mitte: links mit festen Nachbildern, rechts mit gestrichelten Vorgriffen.',
      basis: 'Ortony, Clore & Collins 1988'
    },
    B: {
      name: 'Weite',
      question: 'Um wen geht es mir?',
      left: 'nur um mich',
      mid: 'um uns',
      right: 'um alle',
      levels: ['nur ich', 'ich und du', 'wir', 'viele', 'alle'],
      picture: 'Radius der Hülle über die Kreise der anderen (5, 15, 50). Je enger, desto dicker der Panzer; bei 100 gibt es keine Hülle mehr.',
      basis: 'Aron u. a. 1992'
    },
    C: {
      name: 'Auslöser',
      question: 'Woran liegt es?',
      left: 'an mir',
      mid: 'an den Umständen',
      right: 'am anderen',
      levels: ['an mir', 'eher an mir', 'an den Umständen', 'eher am anderen', 'am anderen'],
      picture: 'Links kehrt der Strom in einer Schleife zum Kern zurück, in der Mitte streut er, rechts bündelt er sich auf ein Gegenüber.',
      basis: 'Smith & Ellsworth 1985; Weiner 1985'
    },
    R: {
      name: 'Umfeld',
      question: 'Wie offen sind die anderen?',
      left: 'verschlossen',
      mid: 'gemischt',
      right: 'offen',
      levels: ['verschlossen', 'eher verschlossen', 'gemischt', 'eher offen', 'offen'],
      picture: 'Offene Knoten sind rund und hell und geben verstärkt zurück. Verschlossene sind kantig und matt und schlucken, was sie bekommen.',
      basis: 'Gegenseitigkeit in der Spieltheorie (Nowak & Sigmund 1993)'
    },
    K: {
      name: 'Reserve',
      question: 'Wie viel Kraft habe ich noch?',
      left: 'erschöpft',
      mid: 'halb voll',
      right: 'ausgeruht',
      levels: ['erschöpft', 'knapp', 'halb voll', 'gut gefüllt', 'ausgeruht'],
      picture:
        'Ein Ring um den Kern, sobald die Reserve angezapft ist. Mit sinkender Reserve lässt sich weniger Energie aufbringen: Puls, Farbe und Teilchen werden schwächer. Im Zeitraffer ist sie die Größe, die sich auf- und abbaut.',
      basis: 'Hobfoll 1989'
    }
  },
  lapse: {
    heading: 'Zeitraffer',
    run: 'Ab hier laufen lassen',
    stop: 'Anhalten',
    text: 'Lässt Reserve und Umfeld aufeinander wirken: Was du gibst, kann andere öffnen. Was du bindest oder verlierst, zehrt an deiner Reserve.',
    scenarios: {
      voll: 'Vorleistung, volle Reserve',
      halb: 'Vorleistung, halbe Reserve',
      wut: 'Wut in offenem Umfeld'
    },
    chartLabel: 'Verlauf von Reserve und Umfeld',
    up: 'Aufwärtsspirale: Die Reserve füllt sich.',
    race: 'Wettlauf: Die Reserve sinkt, aber das Umfeld öffnet sich.',
    down: 'Abwärtsspirale: Die Reserve leert sich.',
    even: 'Gleichgewicht: Es hält sich.'
  },
  experiments: {
    heading: 'Vier Übergänge: Eine Achse dreht, und das Gefühl wird ein anderes',
    play: 'Abspielen',
    pause: 'Anhalten',
    resume: 'Weiter',
    items: {
      exp_a: {
        title: 'Wut wird Trauer',
        axis: 'Richtung (A)',
        steps: [
          { title: 'Wut', text: 'Roter, kantiger Strahl auf den anderen. Die Kraft will die Welt zwingen.' },
          { title: 'Kipppunkt', text: 'Der Widerstand ist nicht zu brechen. Der Strahl bricht ab, die Kraft verliert ihre Richtung.' },
          { title: 'Trauer', text: 'Gleicher Schmerz, aber die Kraft sinkt nach innen: blau, langsam, mit Nachbildern der Vergangenheit.' }
        ]
      },
      exp_b: {
        title: 'Panik wird Ehrfurcht',
        axis: 'Weite (B)',
        steps: [
          { title: 'Panik', text: 'Völlige Ungewissheit in engster Hülle. Fast alle Energie ist in Panzer und Nebel gebunden.' },
          { title: 'Die Hülle weitet sich', text: 'Die Ungewissheit bleibt über 90. Nur die Weite ändert sich: Der Panzer wird dünn, der Nebel lichtet sich.' },
          {
            title: 'Ehrfurcht',
            text: 'Dieselbe Überwältigung, und man bleibt klein vor etwas Großem. Aber sie muss nicht mehr beherrscht werden: Das Bild wird hell.'
          }
        ]
      },
      exp_c: {
        title: 'Wer ist der Auslöser?',
        axis: 'Auslöser (C)',
        steps: [
          { title: 'Wut: der andere', text: 'Der Strom bündelt sich zum Strahl auf ein Gegenüber.' },
          { title: 'Frustration: die Umstände', text: 'Dieselbe Kraft ohne Adressat. Sie streut in alle Richtungen und trifft niemanden.' },
          { title: 'Schuld: ich', text: 'Der Strom verlässt den Kern und kehrt in einer Schleife zu ihm zurück.' }
        ]
      },
      exp_r: {
        title: 'Dieselbe Liebe, anderes Umfeld',
        axis: 'Umfeld (R)',
        steps: [
          { title: 'Theorie: alle sind offen', text: 'Keine Hülle. Alles, was hinausgeht, kommt verstärkt zurück; zwischen den anderen entsteht ein Netz.' },
          {
            title: 'Die Hälfte verschließt sich',
            text: 'An der eigenen Offenheit hat sich nichts geändert. Die kantigen Knoten schlucken, was sie bekommen; das Netz reißt.'
          },
          { title: 'Praxis: fast alle verschlossen', text: 'Der größte Teil der Energie fließt ab und der Kern wird klein. So wird man ausgenommen.' }
        ]
      }
    }
  },
  locate: {
    heading: 'Verortung: Wo liegt dieses Gefühl zwischen den anderen?',
    tabs: {
      profil: {
        label: 'Profil',
        hint: 'Alle acht Achsen auf einmal. Jeder Punkt ist ein Gefühl, der Ring ist der Zustand, den du gerade eingestellt hast. Die Linie verbindet seine acht Werte.'
      },
      rad: {
        label: 'Rad',
        hint: 'Wie ein Gefühlsrad, nur dass die Lage hier etwas bedeutet: Die Richtung zeigt, ob ein Gefühl angenehm oder unangenehm, aufgeladen oder ruhig ist, und sie bestimmt seine Farbe. Der Abstand von der Mitte zeigt die Weite, innen nur ich, außen alle.'
      },
      karte: {
        label: 'Karte',
        hint: 'Zwei Achsen als Landkarte. Wähle selbst, welche: So siehst du, welche Gefühle Nachbarn sind und was sie trennt.'
      },
      tabelle: { label: 'Tabelle', hint: 'Alle Gefühle in Worten. Ein Tipp auf eine Spalte ordnet sie entlang dieser Achse.' },
      vergleich: {
        label: 'Vergleich',
        hint: 'Zwei Gefühle nebeneinander. Hervorgehoben sind nur die Achsen, in denen sie sich deutlich unterscheiden.'
      }
    },
    example: 'z. B. {name}',
    horizontal: 'waagrecht',
    vertical: 'senkrecht',
    tableEmotion: 'Gefühl',
    tableFn: 'Wozu es dient',
    wheel: {
      quadrants: ['begeistert', 'aufgewühlt', 'niedergeschlagen', 'gelöst'],
      rings: ['nur ich', 'wir', 'alle']
    },
    compare: {
      first: 'Erstes Gefühl',
      second: 'Zweites Gefühl',
      mostly: 'Sie unterscheiden sich vor allem in: {list}.',
      none: 'Keine Achse trennt sie deutlich; am meisten unterscheiden sie sich in: {list}.',
      distance: 'Abstand {d}; 0 heißt gleich, ab etwa 1 sehr verschieden',
      closeWarning:
        'Diese beiden liegen sehr nah beieinander. Entweder sind es Spielarten desselben Gefühls, oder dem Modell fehlt eine Achse, die sie trennt. Genau solche Paare sind die Prüfsteine des Modells.'
    }
  },
  emotions: deEmotions
};
