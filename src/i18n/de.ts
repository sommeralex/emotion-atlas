import type { Dictionary } from './types';
import { deEmotions } from './de-emotions';

export const de: Dictionary = {
  meta: {
    title: 'Emotion-Atlas 2.0',
    description:
      'Ein Modell zum Ausprobieren: Acht Fragen ordnen jedes Gefühl ein und zeigen, was es kostet, wann es kippt und wie eine künstliche Intelligenz Gefühle einordnen würde.'
  },
  header: {
    kicker: 'Acht Fragen zu Gefühlen',
    title: 'Emotion-Atlas 2.0',
    guideOpen: 'Wie liest man das Bild?',
    guideClose: 'Lesehilfe schließen',
    soundOn: 'Klang an',
    soundOff: 'Klang aus'
  },
  nav: { label: 'Seiten', story: 'Geschichte', atlas: 'Atlas', atlasTitle: 'Atlas · Emotion-Atlas 2.0', menu: 'Menü' },
  theme: { label: 'Farbschema', light: 'Hell', dark: 'Dunkel', auto: 'Automatisch' },
  language: { label: 'Sprache', names: { de: 'Deutsch', en: 'English' } },
  guide: {
    heading: 'So verändern deine Antworten das Bild',
    intro:
      'Jede Antwort verändert einen Teil des Bildes. Mehr Energie lässt es sich zum Beispiel schneller bewegen. Hier kannst du nachlesen, was die Fragen bedeuten und was sich im Bild verändert.',
    sourcesHeading: 'Worauf sich die Bildsprache stützt',
    sources: [
      'Helligkeit wird als angenehm, Sättigung als erregend erlebt (Valdez & Mehrabian 1994).',
      'Wie angenehm ein Gefühl ist und wie viel Energie darin steckt, bestimmt seine Farbe: Fröhliches wird gelb gesehen, Trauriges blau, Wütendes rot (Palmer u. a. 2013). Die Farbe eines Gefühls ist deshalb seine Richtung auf dem Rad.',
      'Kantige Formen wirken bedrohlich, runde freundlich (Bar & Neta 2006).',
      'Größenverhältnisse werden als Macht gelesen (Schubert 2005).',
      'Oben und hell steht für gut, Absinken für Verlust (Meier & Robinson 2004). Zeit wird von links nach rechts gedacht (Santiago u. a. 2007).',
      'Das Tempo liegt zwischen ruhigem Atem (0,1 Hz) und schnellem Puls (1,8 Hz) und bleibt unter drei Wechseln pro Sekunde, der Grenze für Blitze in den Richtlinien zur Barrierefreiheit (WCAG 2.3.1).',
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
    basisLabel: 'Grundlage',
    rulesHeading: 'Sechs Regeln für das Zusammenspiel',
    rules: [
      'Energie ist der Takt für alles: Sie bestimmt, wie schnell sich jedes Element bewegt und wie viele Teilchen es gibt.',
      'Die Weite gibt den Raum vor: Alle Elemente liegen innerhalb der Grenze.',
      'Der Haushalt bestimmt, wie viel zu sehen ist: Abwehr macht die Grenze dick, Ungewissheit den Nebel dicht, Kampf erzeugt Funken, Asche und Zacken an der Grenze, Abfluss die Fäden zu Verschlossenen. Was verfügbar bleibt, sind Kern und Strom.',
      'Die Farbe hängt davon ab, wie angenehm das Gefühl ist und wie viel Energie darin steckt.',
      'Richtung und Auslöser gelten für alles Gerichtete: Die Richtung bestimmt, wohin Strom und Funken fließen; der Auslöser, worauf Strom, Funken und der Kraftfluss der Macht zielen.',
      'Ungewissheit und Zeitrichtung teilen sich den Möglichkeitsfächer mit getrennten Rollen: Die Ungewissheit bestimmt, wie viele Zweige es gibt und wie weit sie reichen, die Zeitrichtung, wohin sie zeigen.'
    ],
    habit: {
      name: 'Gewöhnung',
      question: 'Wie lange ist es schon so?',
      picture:
        'Gewöhnung hat kein eigenes Element: Das Bild zeigt, was du empfindest, nicht was du eingestellt hast. Im Zeitraffer verblassen Licht und Takt einer anhaltenden Lage langsam, aber nicht ganz. Änderst du danach etwas, schlägt das Bild kurz ins Gegenteil aus, bis du dich an die neue Lage gewöhnt hast. Unangenehmes, das man weder vorhersehen noch beeinflussen kann, wird mit der Zeit stärker statt schwächer.',
      basis: 'Groves & Thompson 1970; Solomon & Corbit 1974; Diener, Lucas & Scollon 2006. Wie stark die Wirkung ist, ist gesetzt.'
    }
  },
  layers: {
    '1': { name: 'Grundgefühle', note: 'Zustände, die jeder Organismus mit Körper und Zielen kennt.' },
    '2': { name: 'Mit anderen verbunden', note: 'Zustände, die andere oder ein größeres Ganzes voraussetzen.' },
    '3': {
      name: 'Gedachte Gefühle von KI',
      note: 'Könnte eine KI so etwas empfinden? Diese Beispiele sind ein Gedankenexperiment. Wir wissen nicht, ob eine KI Gefühle hat.'
    }
  },
  catalog: { heading: 'Katalog ({count})' },
  tools: {
    label: 'Werkzeuge',
    tabs: {
      achsen: 'Gefühl',
      umstaende: 'Umstände',
      ablaeufe: 'Verlauf',
      katalog: 'Gefühle finden',
      verortung: 'Vergleichen',
      lesen: 'Bild lesen'
    },
    stageSmaller: 'Bild verkleinern',
    stageLarger: 'Bild vergrößern'
  },
  stage: {
    nearest: 'am nächsten',
    directionKicker: 'Richtung',
    directionSub: 'Ausprägung {s} % dieser Richtung · danach {name}',
    betweenKicker: 'Zwei Gefühle sind ähnlich nah',
    betweenTitle: 'liegt zwischen {a} und {b}',
    betweenSub: 'Ausprägung {s} % · ähnlich nah an beiden',
    neutralKicker: 'ruhige Mitte',
    neutralTitle: 'Kein bestimmtes Gefühl',
    neutralHint: 'nur leichter Ausschlag (Richtung {name})',
    neutralZero: 'Alle acht Antworten stehen in der Mitte.',
    gapKicker: 'Kein naher Treffer',
    gapTitle: 'kein Gefühl aus dem Katalog liegt nahe',
    gapHint: 'noch am nächsten: {name} (Abstand {d})',
    intensity: 'Stärke des Gefühls: {level}',
    intensityLevels: ['schwach', 'mittel', 'stark', 'sehr stark'],
    reserveGrows: 'Du gewinnst Kraft',
    reserveShrinks: 'Du verlierst Kraft',
    reserveHolds: 'Deine Kraft bleibt gleich',
    introTitle: 'Wie geht es dir gerade?',
    introText:
      'Beantworte die Fragen mit den Reglern. Der Atlas zeigt ein Gefühl, das zu deinen Antworten passt. Manchmal passt keines gut. Du kannst auch direkt ein Gefühl aus der Liste wählen.',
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
      fight: { label: 'Kampf', picture: 'Funken, Asche, Zacken' },
      leak: { label: 'Abfluss', picture: 'Fäden zu Verschlossenen' },
      avail: { label: 'Verfügbar', picture: 'Kern und Strom' }
    }
  },
  details: {
    feeling: 'Wie es sich anfühlt',
    fn: 'Wozu es dient',
    lever: 'Was dir helfen kann',
    speculative: 'Nicht belegt',
    neutralNote: 'Deine Antworten liegen nah an der Mitte. Deshalb passt kein bestimmtes Gefühl gut. Eines kommt am nächsten: {name}.',
    betweenNote: 'Zu deinen Antworten passen {a} und {b} ähnlich gut. Unten steht zuerst {a}.',
    gapNote: 'Kein Gefühl aus der Liste passt gut. Am ehesten passt {name}. Der Abstand beträgt {d} im Modell: Je höher die Zahl, desto weniger passt es.'
  },
  controls: {
    heading: 'Wie fühlt es sich an?',
    showAll: 'Alle 8 Fragen zeigen',
    showCore: 'Nur die ersten 4 Fragen zeigen',
    contextHeading: 'Was die Lage beeinflusst',
    contextNote: 'Deine Kraft und die Reaktion anderer können beeinflussen, wie sich das Gefühl entwickelt.',
    termLabel: 'Was heißt {term}?'
  },
  axes: {
    V: {
      name: 'Angenehm?',
      term: 'Valenz',
      question: 'Wie angenehm oder unangenehm fühlt es sich an?',
      meaning: 'Valenz heißt: Wie angenehm oder unangenehm sich etwas anfühlt. Beides kann zugleich vorkommen.',
      left: 'unangenehm',
      mid: 'gemischt',
      right: 'angenehm',
      levels: ['sehr unangenehm', 'eher unangenehm', 'gemischt', 'eher angenehm', 'sehr angenehm'],
      picture:
        'Licht: dunkel bis hell. Bei angenehmen Gefühlen steigt der Kern in seiner Hülle nach oben, bei unangenehmen sinkt er. Zusammen mit der Energie ergibt sich der Farbton: aufgeladen und unangenehm wird rot, ruhig und unangenehm blau, aufgeladen und angenehm gold, ruhig und angenehm grünblau.',
      basis: 'Russell 1980; Fontaine u. a. 2007'
    },
    E: {
      name: 'Energie',
      term: 'Aktivierung',
      question: 'Bin ich eher ruhig oder voller Energie?',
      meaning: 'Aktivierung heißt: Wie wach, ruhig oder aufgedreht du dich fühlst. Viel Energie kann sich gut oder schlecht anfühlen.',
      left: 'leer',
      mid: 'wach',
      right: 'unter Hochspannung',
      levels: ['leer', 'ruhig', 'wach', 'aufgeladen', 'unter Hochspannung'],
      picture: 'Takt: Puls und Tempo aller Bewegungen, von ruhigem Atem bis schnellem Herzschlag, dazu die Menge der Teilchen und die Sättigung der Farbe. Bei 0 kommt fast alles zum Stehen.',
      basis: 'Russell 1980; Fontaine u. a. 2007'
    },
    M: {
      name: 'Einfluss',
      term: 'Macht',
      question: 'Wie viel kann ich in dieser Lage beeinflussen?',
      meaning: 'Macht heißt hier: Wie sehr du etwas ändern kannst oder dich anderen ausgeliefert fühlst.',
      left: 'ausgeliefert',
      mid: 'gewachsen',
      right: 'überlegen',
      levels: ['ausgeliefert', 'unterlegen', 'gewachsen', 'stark', 'überlegen'],
      picture:
        'Gewicht: das Größenverhältnis zwischen deinem Kern und den anderen. Wer überlegen ist, hat einen großen Kern, die nahen anderen wirken klein, und ihr Licht fließt zu ihm; äußere Knoten rücken heran, verschlossene gegen ihren Widerstand. Wer ausgeliefert ist, hat einen kleinen Kern, die nahen anderen werden groß, und sein Licht fließt zu ihnen ab. Auf Augenhöhe geschieht keins von beidem.',
      basis: 'Fontaine u. a. 2007; Mehrabian & Russell 1974'
    },
    H: {
      name: 'Sicherheit',
      term: 'Ungewissheit',
      question: 'Weiß ich, was als Nächstes passiert?',
      meaning: 'Ungewissheit heißt: Du weißt nicht, was als Nächstes passiert. Vielleicht hältst du mehrere Ausgänge für möglich.',
      left: 'sicher',
      mid: 'offen',
      right: 'völlig ungewiss',
      levels: ['sicher', 'eher sicher', 'offen', 'unsicher', 'völlig ungewiss'],
      picture:
        'Möglichkeiten: Gewissheit heißt, sehen zu können, was vermutlich kommt. Bei 0 geht vom Kern ein heller Zweig aus, der weit reicht. Mit wachsender Ungewissheit werden es mehr Zweige, bis zu acht gleich wahrscheinliche, jeder schwächer und kürzer: Man sieht nicht mehr weit, und keiner der Wege ist sicher.',
      basis: 'Fontaine u. a. 2007; Smith & Ellsworth 1985'
    },
    A: {
      name: 'Reaktion',
      term: 'Richtung',
      question: 'Will ich näher kommen oder Abstand nehmen?',
      meaning: 'Richtung heißt hier: Ob du auf etwas zugehen, so bleiben oder zurückweichen möchtest.',
      left: 'Rückzug',
      mid: 'verharren',
      right: 'Annäherung',
      levels: ['starker Rückzug', 'eher Rückzug', 'verharren', 'eher Annäherung', 'starke Annäherung'],
      picture: 'Strömung: Bei Rückzug fließen die Teilchen nach innen, bei Verharren kreisen sie ruhig, bei Annäherung drängen sie nach außen; auch die Funken des Kampfs folgen dieser Richtung. Die Richtung färbt nicht, damit Mut und Wut nicht gleich aussehen. Rückzug und Annäherung hinterlassen dazu eine weiche Lichtspur; ist der andere der Auslöser, zeigt sie zu ihm hin oder von ihm weg, und der Schein des Kerns neigt sich mit.',
      basis: 'Schneirla 1959; Jack u. a. 2014; Frijda 1986'
    },
    T: {
      name: 'Zeit',
      term: 'Zeitrichtung',
      question: 'Denke ich an früher, an jetzt oder an später?',
      meaning: 'Zeitrichtung heißt: Ob deine Gedanken gerade bei der Vergangenheit, der Gegenwart oder der Zukunft sind.',
      left: 'Vergangenheit',
      mid: 'Jetzt',
      right: 'Zukunft',
      levels: ['Vergangenheit', 'eher zurück', 'Jetzt', 'eher voraus', 'Zukunft'],
      picture:
        'Richtung des Blicks: Nach rechts zeigt der Möglichkeitsfächer in die Zukunft, nach links in die Vergangenheit („was wäre gewesen, wenn“); dort zieht der Kern zusätzlich eine verblassende Erinnerungsspur. Im Jetzt liegen die Möglichkeiten rund um den Kern.',
      basis: 'Ortony, Clore & Collins 1988'
    },
    B: {
      name: 'Für wen?',
      term: 'Weite',
      question: 'Um wen geht es mir?',
      meaning: 'Weite heißt hier: Ob es dir nur um dich geht, um Menschen, die dir nah sind, oder um viele andere.',
      left: 'nur um mich',
      mid: 'um uns',
      right: 'um alle',
      levels: ['nur ich', 'ich und du', 'wir', 'viele', 'alle'],
      picture: 'Grenze: der Radius der Hülle über die Kreise der anderen (5, 15, 50). Er gibt den Raum vor, in dem alles andere liegt; bei 100 verschwindet die Hülle. Wie dick sie ist, entscheidet der Haushalt: Eine enge Grenze panzert sich nur, wenn Unlust oder Ungewissheit sie abriegeln muss.',
      basis: 'Aron u. a. 1992'
    },
    C: {
      name: 'Grund',
      term: 'Auslöser',
      question: 'Was hat das Gefühl ausgelöst?',
      meaning: 'Ein Auslöser ist das, was ein Gefühl in Gang bringt. Das kann etwas sein, das du oder andere tun, oder etwas, das einfach passiert.',
      left: 'an mir',
      mid: 'an den Umständen',
      right: 'am anderen',
      levels: ['an mir', 'eher an mir', 'an den Umständen', 'eher am anderen', 'am anderen'],
      picture: 'Ziel: Links kehrt der Strom in einer Schleife zum Kern zurück, in der Mitte streut er, rechts bündelt er sich auf ein Gegenüber, gleich ob er hinaus- oder hereinfließt; dann neigt sich auch der Schein des Kerns zu ihm hin oder von ihm weg.',
      basis: 'Smith & Ellsworth 1985; Weiner 1985'
    },
    R: {
      name: 'Andere Menschen',
      term: 'Umfeld',
      question: 'Wie gehen andere mit mir um?',
      meaning: 'Dein Umfeld sind hier die Menschen um dich herum. Reagieren sie offen oder halten sie Abstand?',
      left: 'verschlossen',
      mid: 'gemischt',
      right: 'offen',
      levels: ['verschlossen', 'eher verschlossen', 'gemischt', 'eher offen', 'offen'],
      picture: 'Offene Knoten sind rund und hell und geben verstärkt zurück. Verschlossene sind kantig und matt und schlucken, was sie bekommen; im äußeren Kreis sind sie nur dunkler.',
      basis: 'Gegenseitigkeit in der Spieltheorie (Nowak & Sigmund 1993)'
    },
    K: {
      name: 'Kraft übrig',
      term: 'Reserve',
      question: 'Wie viel Kraft habe ich noch?',
      meaning: 'Reserve heißt: Die Kraft, die dir noch bleibt. Bist du erschöpft oder fühlst du dich ausgeruht?',
      left: 'erschöpft',
      mid: 'halb voll',
      right: 'ausgeruht',
      levels: ['erschöpft', 'knapp', 'halb voll', 'gut gefüllt', 'ausgeruht'],
      picture:
        'Ein Ring um den Kern, sobald die Reserve angezapft ist. Mit sinkender Reserve lässt sich weniger Energie aufbringen: Takt, Farbe und Teilchen werden schwächer. Im Zeitraffer leert und füllt sie sich, aber nur mit Körper.',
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
    chartLabel: 'Verlauf von Reserve, Umfeld und Gewöhnung',
    habit: 'Gewöhnung',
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
          { title: 'Trauer', text: 'Gleicher Schmerz, aber der Impuls dreht in stillen Rückzug nach innen: blau, langsam, mit Nachbildern der Vergangenheit.' }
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
    heading: 'Welche Gefühle sind einander ähnlich?',
    tabs: {
      profil: {
        label: 'Profil',
        hint: 'Alle acht Antworten auf einmal. Jeder Punkt ist ein Gefühl, der Ring ist der Zustand, den du gerade eingestellt hast. Die Linie verbindet seine acht Werte.'
      },
      rad: {
        label: 'Rad',
        hint: 'Wie ein Gefühlsrad, nur dass die Lage hier etwas bedeutet: Die Richtung zeigt, ob ein Gefühl angenehm oder unangenehm, aufgeladen oder ruhig ist, und sie bestimmt seine Farbe. Der Abstand von der Mitte zeigt die Weite, innen nur ich, außen alle.'
      },
      karte: {
        label: 'Karte',
        hint: 'Wähle zwei Fragen für die Karte. Gefühle mit ähnlichen Antworten liegen nah beieinander.'
      },
      tabelle: { label: 'Tabelle', hint: 'Alle Gefühle in Worten. Ein Tipp auf eine Spalte ordnet sie entlang dieser Achse.' },
      vergleich: {
        label: 'Vergleich',
        hint: 'Zwei Gefühle nebeneinander. Hervorgehoben sind nur die Achsen, in denen sie sich deutlich unterscheiden.'
      },
      bilanz: {
        label: 'Bilanz',
        hint: 'Keine moralische Rangliste, sondern zwei Größen, die das Modell aus gesetzten Gewichten berechnet: Waagrecht geht es darum, wie angenehm oder unangenehm das Gefühl ist und wen es betrifft, senkrecht zeigt die Energiebilanz, ob ein Zustand Kraft aufbaut oder auszehrt.'
      },
      woerter: {
        label: 'Wörter',
        hint: 'Wörter aus einer verbreiteten deutschen Fassung des Gefühlsrads (Herkunft ungeklärt) und Wörter, die es nur in manchen Sprachen gibt, von Hand verortet. Das Rad ordnet in Ringe: innen sechs Grundgefühle, außen feinere Wörter. Tippe ein Wort in der Karte an oder wähle es in der Liste, dann zeigt das Bild seine Lage.'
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
    },
    balance: {
      xAxis: 'Wen es betrifft und wie es sich anfühlt',
      yAxis: 'Energiebilanz: baut auf oder zehrt',
      zeroLine: 'Gleichgewicht',
      quadrants: ['eng & sparsam', 'weit & tragfähig', 'eng & kostspielig', 'weit, aber zehrend'],
      pointTitle: '{name}: Weite {breadth}, {valence}, Energiebilanz {net}'
    }
  },
  bearers: {
    heading: 'Wer fühlt?',
    note: 'Wer fühlt, bestimmt, welche Lagen erreichbar sind: wie weit die Weite reicht, wie weit der Blick in die Zeit geht und ob es ein Selbstbild gibt. Die Grenzen sind Setzungen mit Begründung.',
    names: { einfach: 'Einfaches Tier', saeuger: 'Säugetier in Gruppen', mensch: 'Mensch', ki: 'KI ohne Körper', super: 'Super-KI' },
    descriptions: {
      einfach: 'Lebt im Jetzt, kennt nur die Nächsten und hat kein Bild von sich selbst. Furcht, Wut, Ekel oder Neugier sind möglich, Freude nur in engerer Form, Schuld oder Hoffnung nicht.',
      saeuger: 'Lebt in einer Gruppe, erinnert sich und erwartet für kurze Zeit. Ohne ausgeprägtes Selbstbild fehlen Schuld, Scham und Stolz; was alle einschließt, bleibt unerreichbar.',
      mensch: 'Alle 47 Lagen sind erreichbar, auch die synthetischen. Aber ein Körper ermüdet: Hohe Energie lässt sich nicht lange halten.',
      ki: 'Dieselben Lagen wie beim Menschen, aber ohne Körper: Die Reserve leert sich nicht. Ob dabei etwas empfunden wird, ist offen.',
      super: 'Wie eine KI ohne Körper, dazu tausende andere, ein Horizont von Jahrhunderten und verteilte Kerne. Ein Gedankenexperiment: dieselben Gefühle, anders getragen.'
    },
    status: { begrenzt: 'in engerer Form', nicht: 'nicht erreichbar' },
    limits: { B: 'Weite', T: 'Zeithorizont', C: 'Selbstbild' },
    limited: 'Für dieses Wesen begrenzt: {list}. Das Bild zeigt die begrenzte Lage.',
    profile: {
      heading: 'Profil dieses Wesens',
      labels: { selbstbild: 'Selbstbild', zeit: 'Zeithorizont', weite: 'Weite', unterscheidung: 'Unterscheidung', koerper: 'Körper', erleben: 'Erleben' },
      values: {
        selbstbild: { einfach: 'keines', saeuger: 'in Anfängen', mensch: 'ja', ki: 'ein Modell von sich', super: 'ein Modell von sich' },
        zeit: { einfach: 'Gegenwart', saeuger: 'kurz voraus und zurück', mensch: 'frei', ki: 'frei', super: 'Jahrhunderte' },
        weite: { einfach: 'nur die Nächsten', saeuger: 'die Gruppe', mensch: 'bis zu allen', ki: 'bis zu allen', super: 'Tausende zugleich' },
        unterscheidung: {
          einfach: 'Körper und Neigung (Stufe 2 von 5)',
          saeuger: 'einzelne Gefühle (Stufe 3)',
          mensch: 'bis zu Mischungen (bis Stufe 5), je nach Mensch verschieden',
          ki: 'Mischungen, zumindest im Ausdruck',
          super: 'Mischungen, zumindest im Ausdruck'
        },
        koerper: { einfach: 'ermüdet', saeuger: 'ermüdet', mensch: 'ermüdet', ki: 'ermüdet nicht', super: 'ermüdet nicht' }
      },
      experience: { sicher: 'gewiss', gestuetzt: 'gut gestützt', moeglich: 'realistische Möglichkeit', offen: 'offen' },
      sourcesHeading: 'Worauf die Werte beruhen',
      sources: {
        selbstbild: 'Sich selbst als Ursache sehen: nötig für Schuld, Scham und Stolz. Den Spiegeltest bestehen Menschenaffen, Delfine, Elefanten und Elstern (zu prüfen); Kinder mit etwa 15 bis 24 Monaten (Lewis).',
        zeit: 'Zusammenhang über die Zeit: erinnern und vorausplanen (Birch, Schnell & Clayton 2020).',
        weite: 'Wie viele andere man im Blick halten kann; bei Säugetieren begrenzt durch die Größe der Gruppe (Dunbar, zu prüfen).',
        unterscheidung: 'Stufen der emotionalen Bewusstheit (Lane & Schwartz 1987): Körper, Neigung zu handeln, einzelnes Gefühl, Mischung, Mischung von Mischungen. Auch Menschen unterscheiden verschieden fein.',
        koerper: 'Ein Körper ermüdet: Hohe Energie leert die Reserve. Ohne Körper fehlt diese Bremse.',
        erleben: 'Ob es sich nach etwas anfühlt, rechnet das Modell nicht. Säugetiere und Vögel: gut gestützt; Fische, Zehnfußkrebse, Tintenfische, Insekten: realistische Möglichkeit (New York Declaration 2024); KI: offen (Butlin, Long u. a., zu prüfen).'
      }
    },
    compare: {
      heading: 'Derselbe Zustand, verschiedene Wesen',
      note: 'Wie jedes Wesen den eingestellten Zustand unterscheiden würde und wie viel Reserve nach einer Minute Modellzeit bleibt. Gerechnet wird mit der Lage, die das Wesen erreichen kann; kann es sie nicht erreichen, gilt die Zahl für die begrenzte Lage. Ohne Körper fehlt die Erschöpfung als Bremse, gleich wie klug ein Wesen ist. Stufen und Schwellen sind Setzungen.',
      reserve: 'Reserve nach einer Minute: {p}',
      chosen: '(gewählt)',
      open: 'Ob dabei etwas erlebt wird, ist offen; so würde sie es ausdrücken.'
    },
    describe: {
      direction: { rueckzug: 'zieht sich zurück', verharren: 'verharrt', annaeherung: 'nähert sich' },
      neigung: '{v}, {e}, {a}',
      zwischen: 'zwischen {a} und {b}'
    }
  },
  format: {
    percent: '{p} %',
    nameValue: '{name} {value}',
    labeled: '{label}: {text}',
    pair: '{a} · {b}',
    term: '{label}:',
    levelValue: '{level} ({value})',
    axisArrow: '{axis} →'
  },
  words: {
    levelHeading: 'Wie fein?',
    levels: { '1': 'Kern (6)', '2': '+ Mitte', '3': '+ außen', '4': '+ andere Sprachen' },
    kindHeading: 'Welche Art?',
    kinds: { gefuehl: 'Gefühle', urteil: 'Urteile über andere', zustand: 'Zustände' },
    kindNames: { gefuehl: 'Gefühl', urteil: 'Urteil über andere', zustand: 'Zustand, kein Gefühl im engeren Sinn' },
    count: '{n} Wörter sichtbar',
    mapLabel: 'Wörter nach {x} und {y}',
    listHeading: 'Alle sichtbaren Wörter',
    empty: 'Mit dieser Auswahl bleibt kein Wort übrig. Wähle eine feinere Stufe oder eine weitere Art.',
    selectedHint: 'Das Bild zeigt jetzt die Lage dieses Worts.',
    placedLive: 'Bild zeigt: {name}',
    placeLabel: 'Im Gefühlsrad',
    wheelPlace: '{family}, {ring}',
    families: { freude: 'Freude', traurigkeit: 'Traurigkeit', angst: 'Angst', wut: 'Wut', ueberraschung: 'Überraschung', ekel: 'Ekel' },
    rings: ['innen', 'Mitte', 'außen'],
    languageLabel: 'Sprache',
    nearestLabel: 'Am nächsten im Katalog',
    nearestValue: '{name} (Abstand {d})',
    findings: {
      heading: 'Wie der Atlas Gefühle vergleicht',
      caveat: 'Die Lage jedes Worts ist von Hand gesetzt und wurde vor jeder Auswertung festgeschrieben. Nähe zeigt deshalb, wie die Wörter gesetzt sind, nicht eine Messung. Zum Maßstab: Abstand 0 heißt gleich, ab etwa 1 sehr verschieden.',
      spreadHeading: 'Wie viel Raum die Wörter füllen',
      spreadText: 'Bei der Hälfte der Wörter liegt der nächste Nachbar näher als {w}; bei gleichmäßig verteilten Punkten wären es {u}. Die Wörter drängen sich also in einem Teil des Raums. Dass kaum zwei auf denselben Punkt fallen, spricht deshalb nicht für sich allein für die Achsen.',
      pairsHeading: 'Sehr nahe Paare (Abstand unter {d})',
      pairItem: '{a} und {b}: Abstand {d}',
      denseHeading: 'Wo die Wörter dicht liegen',
      denseText: 'Urteile über andere liegen in dichteren Gegenden als Gefühle: Ein Urteil hat im Mittel {u} andere Wörter im Abstand unter {r}, ein Gefühl {g}. Das beruht auf nur {n} Urteilen. Was sie unterscheidet, ist vor allem, was der andere getan hat; nach unserer Setzung ist das keine Achse des Gefühls. Im Katalog liegt ihnen am häufigsten die Einsamkeit am nächsten, bei akuter Gefahr oder Abwertung auch Furcht oder Ekel.',
      farHeading: 'Am weitesten vom Katalog',
      farItem: '{word}: am nächsten {name}, Abstand {d}',
      familiesHeading: 'Halten die Familien des Rads zusammen?',
      familiesText: 'Verglichen wird der mittlere Abstand innerhalb einer Familie mit dem Abstand zu den Wörtern der anderen Familien. Jede Familie liegt im Mittel enger beieinander als zu den anderen. Abgegrenzt ist trotzdem keine: In jeder Familie liegt bei einigen Wörtern der nächste Nachbar in einer anderen Familie, am häufigsten bei der Traurigkeit und der Angst. Nach dem mittleren Abstand am lockersten ist die Überraschung; sie enthält angenehme und unangenehme Wörter.',
      familyItem: '{family}: innerhalb {w}, zu den anderen {b}; bei {c} von {n} Wörtern liegt der nächste Nachbar in einer anderen Familie',
      gapsHeading: 'Wo die Lücken liegen',
      gapsText: 'Die {n} größten Lücken liegen alle in Ecken des Raums, wo jede Achse an ihrem Rand steht. Ob dort Gefühle fehlen oder die Kombination nicht zusammenpasst, soll der nächste Schritt klären: welche Zustände stabil sind.'
    },
    items: {
      freude: { name: 'Freude', gloss: 'joy', note: 'Es läuft besser als erwartet; im Rad der Kern und als „freudig“ in der Mitte.' },
      stolz: { name: 'stolz', gloss: 'proud', note: 'Freude über das eigene Tun.' },
      friedlich: { name: 'friedlich', gloss: 'peaceful', note: 'Im Frieden mit sich und den anderen; nichts muss sich ändern.' },
      froehlich: { name: 'fröhlich', gloss: 'cheerful', note: 'Freude, die sich zeigt und andere ansteckt.' },
      optimistisch: { name: 'optimistisch', gloss: 'optimistic', note: 'Man rechnet damit, dass es gut ausgeht.' },
      wertschaetzend: { name: 'wertschätzend', gloss: 'appreciative', note: 'Man sieht und achtet, was ein anderer wert ist.' },
      ekstatisch: { name: 'ekstatisch', gloss: 'ecstatic', note: 'Freude, die einen über sich hinausträgt.' },
      erfreut: { name: 'erfreut', gloss: 'pleased', note: 'Freude über etwas, das eingetreten ist.' },
      glanzvoll: { name: 'glanzvoll', gloss: 'radiant', note: 'Man strahlt durch das, was man kann; die deutsche Fassung des Rads ist hier unsicher.' },
      triumphierend: { name: 'triumphierend', gloss: 'triumphant', note: 'Ein Sieg, gerade errungen.' },
      liebevoll: { name: 'liebevoll', gloss: 'loving', note: 'Zuneigung, die sich jemandem zuwendet.' },
      hoffnungsvoll: { name: 'hoffnungsvoll', gloss: 'hopeful', note: 'Man wartet auf etwas Gutes, das noch nicht sicher ist.' },
      jovial: { name: 'jovial', gloss: 'jovial', note: 'Herzlich und gesellig, oft ein wenig von oben herab.' },
      verspielt: { name: 'verspielt', gloss: 'playful', note: 'Lust am Ausprobieren, ohne dass etwas auf dem Spiel steht.' },
      eifrig: { name: 'eifrig', gloss: 'eager', note: 'Man will vorankommen und packt an; im Rad unter Freude und Überraschung.' },
      zufrieden: { name: 'zufrieden', gloss: 'content', note: 'Man hat genug und will nichts ändern.' },
      dankbar: { name: 'dankbar', gloss: 'grateful', note: 'Man hat etwas Gutes von jemandem bekommen.' },
      traurigkeit: { name: 'Traurigkeit', gloss: 'sadness', note: 'Etwas ist verloren; man nimmt Abschied.' },
      depressiv: { name: 'depressiv', gloss: 'depressed', note: 'Eine anhaltende Stimmung oder ein Krankheitsbild, kein einzelnes Gefühl.' },
      verzweiflung: { name: 'Verzweiflung', gloss: 'despair', note: 'Man sucht einen Ausweg und findet keinen.' },
      gelangweilt: { name: 'gelangweilt', gloss: 'bored', note: 'Zu wenig, das einen anspricht.' },
      einsam: { name: 'einsam', gloss: 'lonely', note: 'Man vermisst die Nähe zu anderen.' },
      verlassen: { name: 'verlassen', gloss: 'abandoned', note: 'Sagt, dass jemand gegangen ist; darunter liegt meist Trauer oder Angst.' },
      schuldig: { name: 'schuldig', gloss: 'guilty', note: 'Man hat etwas falsch gemacht und will es wiedergutmachen.' },
      leer: { name: 'leer', gloss: 'empty', note: 'Kaum Kraft und kaum Gefühl.' },
      duester: { name: 'düster', gloss: 'gloomy', note: 'Man sieht Dunkles kommen.' },
      elend: { name: 'elend', gloss: 'miserable', note: 'Es geht einem durch und durch schlecht.' },
      hoffnungslos: { name: 'hoffnungslos', gloss: 'hopeless', note: 'Man ist sicher, dass es schlecht ausgeht.' },
      gleichgueltig: { name: 'gleichgültig', gloss: 'indifferent', note: 'Etwas berührt einen nicht; eher das Fehlen eines Gefühls.' },
      apathisch: { name: 'apathisch', gloss: 'apathetic', note: 'Nichts erreicht einen mehr, oft aus Erschöpfung.' },
      isoliert: { name: 'isoliert', gloss: 'isolated', note: 'Abgeschnitten von anderen.' },
      vernachlaessigt: { name: 'vernachlässigt', gloss: 'neglected', note: 'Sagt, dass sich jemand nicht genug gekümmert hat.' },
      ignoriert: { name: 'ignoriert', gloss: 'ignored', note: 'Sagt, dass einen jemand nicht beachtet.' },
      vergessen: { name: 'vergessen', gloss: 'forgotten', note: 'Sagt, dass jemand nicht an einen gedacht hat; im Rad unter Traurigkeit und Angst.' },
      reuevoll: { name: 'reuevoll', gloss: 'remorseful', note: 'Man bedauert, was man getan hat, und trägt es.' },
      beschaemt: { name: 'beschämt', gloss: 'ashamed', note: 'Man möchte im Boden versinken; im Rad unter Traurigkeit und Angst.' },
      angst: { name: 'Angst', gloss: 'fear', note: 'Gefahr ist nah; im Rad der Kern dieser Familie.' },
      besorgt: { name: 'besorgt', gloss: 'worried', note: 'Man denkt an etwas, das schiefgehen könnte.' },
      veraengstigt: { name: 'verängstigt', gloss: 'frightened', note: 'Furcht, die sich verstecken will.' },
      aengstlich: { name: 'ängstlich', gloss: 'anxious', note: 'Angst ohne klaren Gegenstand.' },
      unsicher: { name: 'unsicher', gloss: 'insecure', note: 'Man zweifelt an sich selbst.' },
      abgelehnt: { name: 'abgelehnt', gloss: 'rejected', note: 'Sagt, dass einen jemand nicht will.' },
      entsetzt: { name: 'entsetzt', gloss: 'horrified', note: 'Man sieht etwas Furchtbares und erstarrt.' },
      angespannt: { name: 'angespannt', gloss: 'tense', note: 'Der Körper steht unter Spannung; eher Zustand als Gefühl.' },
      unwohl: { name: 'unwohl', gloss: 'uneasy', note: 'Etwas stimmt nicht, man weiß nicht genau, was.' },
      erschrocken: { name: 'erschrocken', gloss: 'startled', note: 'Ein plötzlicher Schreck; im Rad unter Angst und Überraschung.' },
      ueberwaeltigt_angst: { name: 'überwältigt (von zu viel)', gloss: 'overwhelmed (by too much)', note: 'Zu viel auf einmal, man kommt nicht hinterher.' },
      nervoes: { name: 'nervös', gloss: 'nervous', note: 'Unruhe vor etwas, das bevorsteht.' },
      ausgeschlossen: { name: 'ausgeschlossen', gloss: 'excluded', note: 'Sagt, dass einen andere nicht dabeihaben wollen.' },
      grauen: { name: 'Grauen', gloss: 'dread', note: 'Lähmende Furcht vor dem, was kommt.' },
      wut: { name: 'Wut', gloss: 'anger', note: 'Jemand steht im Weg; im Rad der Kern und als „wütend“ in der Mitte.' },
      aggressiv: { name: 'aggressiv', gloss: 'aggressive', note: 'Bereit anzugreifen.' },
      irritiert: { name: 'irritiert', gloss: 'irritated', note: 'Etwas stört, noch ohne große Wut.' },
      beleidigt: { name: 'beleidigt', gloss: 'offended', note: 'Sagt, dass einen jemand gekränkt hat; man zieht sich eher zurück.' },
      neidisch: { name: 'neidisch', gloss: 'envious', note: 'Ein anderer hat, was man selbst will.' },
      hasserfuellt: { name: 'hasserfüllt', gloss: 'hateful', note: 'Man will, dass es dem anderen schlecht geht.' },
      bedroht: { name: 'bedroht', gloss: 'threatened', note: 'Sagt, dass einem jemand schaden will.' },
      eifersuechtig: { name: 'eifersüchtig', gloss: 'jealous', note: 'Man fürchtet, jemanden an einen anderen zu verlieren.' },
      aufgeregt_wut: { name: 'aufgeregt (aufgebracht)', gloss: 'agitated', note: 'Aufgebracht, kurz vor der Wut; getrennt von „aufgeregt“ unter Überraschung.' },
      frustriert: { name: 'frustriert', gloss: 'frustrated', note: 'Etwas klappt nicht, obwohl man sich bemüht.' },
      gekraenkt: { name: 'gekränkt', gloss: 'hurt', note: 'Der Schmerz darüber, wie jemand einen behandelt hat.' },
      groll: { name: 'Groll', gloss: 'resentment', note: 'Alte Wut, die man jemandem nachträgt; im Rad als „grollend“ unter Wut und als „Groll“ unter Ekel.' },
      bitter: { name: 'bitter', gloss: 'bitter', note: 'Enttäuschung, die sich festgesetzt hat.' },
      rasend: { name: 'rasend', gloss: 'furious', note: 'Wut, die keine Grenze mehr kennt.' },
      ueberraschung: { name: 'Überraschung', gloss: 'surprise', note: 'Etwas Unerwartetes unterbricht.' },
      aufgeregt: { name: 'aufgeregt (freudig)', gloss: 'excited', note: 'Freudige Spannung vor etwas, das kommt.' },
      ueberwaeltigt: { name: 'überwältigt (von etwas Großem)', gloss: 'overwhelmed (by something great)', note: 'Etwas Großes übersteigt, was man fassen kann.' },
      erstaunt: { name: 'erstaunt', gloss: 'amazed', note: 'Man staunt über etwas Unerwartetes.' },
      bewegt: { name: 'bewegt', gloss: 'moved', note: 'Etwas berührt einen innerlich.' },
      verwirrt: { name: 'verwirrt', gloss: 'confused', note: 'Man versteht nicht, was vor sich geht.' },
      begeistert: { name: 'begeistert', gloss: 'enthusiastic', note: 'Freude, die mitreißt.' },
      beeindruckt: { name: 'beeindruckt', gloss: 'impressed', note: 'Man staunt über das, was ein anderer kann.' },
      sprachlos: { name: 'sprachlos', gloss: 'speechless', note: 'Einem fehlen die Worte, angenehm oder unangenehm.' },
      ehrfurcht: { name: 'Ehrfurcht', gloss: 'awe', note: 'Etwas ist viel größer als man selbst.' },
      verbluefft: { name: 'verblüfft', gloss: 'astonished', note: 'Verwundert über etwas, das nicht ins Bild passt.' },
      geruehrt: { name: 'gerührt', gloss: 'touched', note: 'Die Güte anderer geht einem nahe.' },
      angeregt: { name: 'angeregt', gloss: 'stimulated', note: 'Wach und neugierig gemacht.' },
      desillusioniert: { name: 'desillusioniert', gloss: 'disillusioned', note: 'Eine Hoffnung hat sich als Täuschung erwiesen.' },
      bestuerzt: { name: 'bestürzt', gloss: 'dismayed', note: 'Betroffen von einer schlechten Nachricht.' },
      schockiert: { name: 'schockiert', gloss: 'shocked', note: 'Ein heftiger Schlag durch etwas Unerwartetes.' },
      ekel: { name: 'Ekel', gloss: 'disgust', note: 'Etwas soll nicht an einen heran.' },
      vermeidend: { name: 'vermeidend', gloss: 'avoidant', note: 'Ein Verhalten: Man geht aus dem Weg; kein Gefühl im engeren Sinn.' },
      schrecklich: { name: 'schrecklich', gloss: 'awful', note: 'Man fühlt sich schlecht, ohne es genauer zu sagen.' },
      uebelkeit: { name: 'Übelkeit', gloss: 'nausea', note: 'Ein Zustand des Körpers: Einem ist schlecht.' },
      missbilligung: { name: 'Missbilligung', gloss: 'disapproval', note: 'Man hält das Tun eines anderen für falsch.' },
      empoerung: { name: 'Empörung', gloss: 'outrage', note: 'Ein Unrecht an anderen, das man nicht hinnehmen will.' },
      abneigung: { name: 'Abneigung', gloss: 'aversion', note: 'Man mag etwas oder jemanden nicht.' },
      zoegerlich: { name: 'zögerlich', gloss: 'hesitant', note: 'Man zögert, weil man nicht sicher ist.' },
      widerwaertig: { name: 'widerwärtig', gloss: 'revolted', note: 'Starker Ekel, der abstößt.' },
      abscheulich: { name: 'abscheulich', gloss: 'detestable', note: 'Sagt etwas über den anderen: Er sei verabscheuungswürdig.' },
      uebel: { name: 'übel', gloss: 'queasy', note: 'Einem ist übel; ein Zustand des Körpers.' },
      krank: { name: 'krank', gloss: 'sick', note: 'Man fühlt sich krank; ein Zustand des Körpers.' },
      verachtung: { name: 'Verachtung', gloss: 'contempt', note: 'Man hält den anderen für unter sich.' },
      widerwille: { name: 'Widerwille', gloss: 'repugnance', note: 'Innerer Widerstand gegen etwas.' },
      abscheu: { name: 'Abscheu', gloss: 'loathing', note: 'Tiefer Ekel vor etwas oder jemandem.' },
      widerwillig: { name: 'widerwillig', gloss: 'reluctant', note: 'Man tut etwas gegen den eigenen Willen.' },
      schadenfreude: { name: 'Schadenfreude', gloss: 'Deutsch', note: 'Freude darüber, dass einem anderen etwas misslingt.' },
      mudita: { name: 'Mudita', gloss: 'Pali', note: 'Mitfreude: Freude am Glück eines anderen.' },
      saudade: { name: 'Saudade', gloss: 'Portugiesisch', note: 'Sehnen nach etwas oder jemandem, das fehlt und vielleicht nie wiederkommt.' },
      sehnsucht: { name: 'Sehnsucht', gloss: 'Deutsch', note: 'Sehnen nach einem Leben oder Ideal, das unerreichbar bleibt.' },
      amae: { name: 'Amae', gloss: 'Japanisch', note: 'Sich darauf verlassen dürfen, dass ein anderer einen wohlwollend versorgt.' },
      fago: { name: 'Fago', gloss: 'Ifaluk (Mikronesien)', note: 'Mitgefühl, Liebe und Traurigkeit für jemanden in Not, in einem Wort.' },
      song: { name: 'Song', gloss: 'Ifaluk (Mikronesien)', note: 'Berechtigte Wut über einen Verstoß gegen die Regeln der Gemeinschaft.' },
      liget: { name: 'Liget', gloss: 'Ilongot (Philippinen)', note: 'Drängende, zornige Lebenskraft, die zum Handeln treibt.' },
      toska: { name: 'Toska', gloss: 'Russisch', note: 'Seelischer Schmerz und Sehnen, oft ohne klaren Gegenstand.' },
      fremdschaemen: { name: 'Fremdschämen', gloss: 'Deutsch', note: 'Scham für das Verhalten eines anderen.' },
      kama_muta: { name: 'Kama muta', gloss: 'Sanskrit (Fachbegriff der Forschung)', note: 'Plötzlich bewegt durch Verbundenheit mit anderen.' },
      naches: { name: 'Naches', gloss: 'Jiddisch', note: 'Stolze Freude über das, was die eigenen Kinder erreichen.' },
      fiero: { name: 'Fiero', gloss: 'Italienisch', note: 'Stolz, eine Schwierigkeit gemeistert zu haben.' }
    }
  },
  legend: {
    heading: 'Was du siehst',
    intro: 'Jedes Element im Bild hat eine Bedeutung. Daneben steht, wie es gerade ausgeprägt ist; was im Moment nicht zu sehen ist, erscheint blass.',
    hidden: 'gerade nicht zu sehen',
    xray: 'Röntgenblick',
    open: 'Was du siehst',
    close: 'Schließen',
    basisLabel: 'Grundlage',
    pct: '{p} %',
    count: '{n} andere',
    cores: '{n} Kerne',
    groups: { ich: 'Du selbst', grenze: 'Deine Grenze', verbrauch: 'Was verbraucht wird', andere: 'Die anderen', traeger: 'Wer fühlt' },
    items: {
      kern: {
        name: 'Kern',
        meaning: 'Du selbst. Seine Größe ist die Energie, die dir verfügbar bleibt, verstärkt durch dein Gewicht (Macht). Bei Angenehmem steigt er, bei Unangenehmem sinkt er (Valenz); sein Puls ist der Takt (Energie).',
        basis: 'Größe als Macht: Schubert 2005; oben als gut: Meier & Robinson 2004'
      },
      ring: {
        name: 'Ring um den Kern',
        meaning: 'Deine Reserve, sobald du sie anzapfst. Ein voller Bogen heißt ausgeruht. Den Ring gibt es nur mit Körper.',
        basis: 'Hobfoll 1989'
      },
      strom: {
        name: 'Teilchen mit Schweif',
        meaning: 'Die frei verfügbare Energie. Sie fließt bei Rückzug nach innen, kreist beim Verharren oder drängt bei Annäherung nach außen (Richtung); die Schweife zeigen, wohin. Bei Rückzug oder Annäherung kommen weiche Lichtbahnen dazu, die aus dem Nichts aufleuchten und zum Ziel hin heller werden; sie bleiben innerhalb der eigenen Grenze. Ist der andere der Auslöser, neigt sich auch der Schein des Kerns zu ihm hin oder von ihm weg.',
        basis: 'Annäherung und Rückzug: Schneirla 1959; Frijda 1986'
      },
      zeit: {
        name: 'Erinnerungsspur',
        meaning: 'Wenn du mit den Gedanken in der Vergangenheit bist (Zeitrichtung), zieht der Kern nach links eine verblassende Spur.',
        basis: 'Ortony, Clore & Collins 1988; Zeit von links nach rechts: Santiago u. a. 2007'
      },
      moeglichkeiten: {
        name: 'Möglichkeitsfächer',
        meaning: 'Was du kommen siehst (Ungewissheit): Bei Gewissheit ein heller Zweig, der weit reicht; bei Ungewissheit bis zu acht schwache, kurze Zweige, jeder so deutlich wie seine Wahrscheinlichkeit. Die Zeitrichtung bestimmt, wohin der Fächer zeigt: nach rechts in die Zukunft, nach links zurück („was wäre gewesen, wenn“), im Jetzt rundum.',
        basis: 'Ungewissheit als Informationsmaß (0 bis 3 bit sind eine Setzung, bis zu acht Möglichkeiten); Überraschung als Grundgröße: Joffily & Coricelli 2013'
      },
      ziel: {
        name: '„ich“ und „der andere“',
        meaning: 'Woran es liegt (Auslöser): Bei „ich“ kehrt der Strom in einer Schleife zu dir zurück, bei „der andere“ bündelt er sich auf ein Gegenüber.',
        basis: 'Smith & Ellsworth 1985; Weiner 1985'
      },
      huelle: {
        name: 'Hülle',
        meaning: 'Deine Grenze: wen du einschließt (Weite). Bei voller Weite verschwindet sie.',
        basis: 'Aron u. a. 1992'
      },
      panzer: {
        name: 'Dicke Hülle mit Platten',
        meaning: 'Abwehr: Energie, die gebunden ist, um eine enge Grenze zu halten. Nötig nur, wenn Unangenehmes oder Ungewisses sie abriegeln muss.',
        basis: 'Setzung im Energiehaushalt'
      },
      kampf: {
        name: 'Funken und Zacken',
        meaning: 'Kampf: Energie, die sich am Unangenehmen abarbeitet. Die Funken fliegen in die Richtung der Kraft; mit viel Energie wird die Hülle kantig.',
        basis: 'Kantig wirkt bedrohlich: Bar & Neta 2006'
      },
      nebel: {
        name: 'Nebel',
        meaning: 'Energie, die in Ungewissheit gebunden ist: Man sieht nicht klar, was kommt.',
        basis: 'Setzung im Energiehaushalt'
      },
      asche: {
        name: 'Asche',
        meaning: 'Verbrauchte Energie aus Abwehr, Ungewissheit und Kampf zusammen. Sie glüht kurz und sinkt grau ab.',
        basis: 'Setzung im Energiehaushalt'
      },
      offen: {
        name: 'Runde helle Punkte',
        meaning: 'Andere, die offen sind (Umfeld). Sie nehmen auf, was du gibst, und geben verstärkt zurück.',
        basis: 'Rund wirkt freundlich: Bar & Neta 2006; Gegenseitigkeit: Nowak & Sigmund 1993'
      },
      verschlossen: {
        name: 'Kantige matte Rauten',
        meaning: 'Andere, die verschlossen sind (Umfeld). Sie schlucken, was sie bekommen, und geben nichts zurück. Im äußeren Kreis sind sie nur dunklere Punkte.',
        basis: 'Kantig wirkt abweisend: Bar & Neta 2006; Gegenseitigkeit: Nowak & Sigmund 1993'
      },
      kreise: {
        name: 'Drei Kreise der anderen',
        meaning: 'Die Menschen um dich: innen 5 Nahestehende, dann 15 Vertraute, außen 50 im weiteren Kreis. Wer näher ist, ist größer und heller gezeichnet; der äußere Kreis liegt als leiser Schleier darum.',
        basis: 'Schichten nach Dunbar'
      },
      faeden: {
        name: 'Fäden',
        meaning: 'Was du anderen gibst. Was zu Verschlossenen geht, fließt ab; der Wert ist dieser Abfluss.',
        basis: 'Setzung im Energiehaushalt'
      },
      rueckfluss: {
        name: 'Helle Lichter auf den Fäden',
        meaning: 'Was von Offenen verstärkt zurückkommt.',
        basis: 'Gegenseitigkeit: Nowak & Sigmund 1993'
      },
      netz: {
        name: 'Netz zwischen den anderen',
        meaning: 'Entsteht nur, wenn etwas zurückkommt: Die Offenen verbinden sich untereinander.',
        basis: 'Setzung'
      },
      zugleinen: {
        name: 'Kraftfluss',
        meaning: 'Gewicht (Macht): Zwischen dir und den nahen anderen fließt weiches Licht, und ein heller Punkt wandert darauf. Fließt es zu dir, ziehst du andere heran; fließt es von dir weg, wird dir Kraft abgezogen. Auf Augenhöhe fließt nichts.',
        basis: 'Fontaine u. a. 2007; Mehrabian & Russell 1974'
      },
      kerne: {
        name: 'Mehrere Kerne',
        meaning: 'Maßstab: Ein sehr großes System hätte vielleicht kein einzelnes Ich. Die Kerne teilen sich dieselbe Energie; zusammen sind sie so groß wie einer.',
        basis: 'Setzung eines Gedankenexperiments'
      }
    }
  },
  story: {
    chapterLabel: 'Kapitel {n}',
    share: 'Link teilen',
    shareLabel: 'Link teilen: {title}',
    shareCopied: 'Link kopiert',
    shareFailed: 'Kopieren ging nicht. Die Adresse lautet: {url}',
    more: 'Mehr dazu',
    speculative: 'Gedankenexperiment',
    axisStep: 'Frage {n} von 8',
    poleLabel: 'Welche Seite zeigen?',
    stage: {
      match: '{p} % Übereinstimmung',
      noBody: 'ohne Körper',
      nodes: '{n} andere',
      horizon: 'Zeithorizont: {unit}',
      cores: '{n} Kerne',
      curveSource: 'Modell nach Joffily & Coricelli 2013'
    },
    horizonUnits: {
      seconds: 'Sekunden',
      minutes: 'Minuten',
      hours: 'Stunden',
      days: 'Tage',
      months: 'Monate',
      years: 'Jahre',
      decades: 'Jahrzehnte',
      centuries: 'Jahrhunderte',
      millennia: 'Jahrtausende'
    },
    lapse: { play: 'Zeitraffer abspielen', stop: 'Anhalten', replay: 'Noch einmal' },
    surprise: {
      chartLabel: 'Verlauf der Überraschung über die Zeit. An der markierten Stelle: {name}.',
      yAxis: 'Überraschung',
      xAxis: 'Zeit',
      slider: 'Stelle auf der Kurve',
      current: '{name}: Die Überraschung {rule}.',
      kinds: {
        fear: { name: 'Furcht', rule: 'steigt immer schneller' },
        unhappiness: { name: 'Kummer', rule: 'steigt, aber langsamer' },
        relief: { name: 'Erleichterung', rule: 'kippt vom Steigen ins Fallen' },
        hope: { name: 'Hoffnung', rule: 'fällt immer schneller' },
        happiness: { name: 'Freude', rule: 'fällt, aber langsamer' },
        disappointment: { name: 'Enttäuschung', rule: 'kippt vom Fallen ins Steigen' }
      }
    },
    guide: {
      bearerHeading: 'Wer fühlt: Mensch oder Maschine',
      bearerNote:
        'Zwei Größen beschreiben nicht das Gefühl, sondern den, der es hat. Sie kommen nur in der Geschichte vor, in den Kapiteln 4, 6 und 7.',
      body: {
        name: 'Körper',
        question: 'Gibt es einen Körper, der schlägt und ermüdet?',
        picture:
          'Mit Körper pulsiert der Kern im Takt der Energie, und sobald die Reserve angezapft ist, liegt ein Ring um den Kern. Nur mit Körper leert und füllt sich die Reserve. Ohne Körper fehlen Puls und Ring; Form, Farbe und Strömung bleiben.',
        basis: 'Setzung: Puls und Ring stehen im Bild für Herzschlag und Erschöpfung (Reserve: Hobfoll 1989).'
      },
      scale: {
        name: 'Maßstab',
        question: 'Für wie viele und wie lange handelt jemand?',
        picture:
          'Beim Menschen stehen 70 andere in drei Kreisen, das Bild ist auf die Dauer eines Gefühls bemessen (Sekunden), und es gibt einen Kern. Im Maßstabsmodus kommen Kreise mit 150, 500 und 1500 anderen hinzu, Erinnerungsspur und Möglichkeitsfächer reichen bis in Jahrhunderte, und der Kern verteilt sich auf sieben Stellen, die zusammen so groß sind wie der eine.',
        basis:
          'Kreise nach Dunbar, mit demselben Faktor 3 fortgesetzt. Der Zeithorizont von 300 Jahren und die Zahl der Kerne sind Setzungen eines Gedankenexperiments.'
      },
      curve: {
        name: 'Die Kurve in Kapitel 3',
        question: 'Wie weit weicht die Welt von dem ab, was ich erwarte?',
        picture:
          'Die Kurve zeigt diese Abweichung über die Zeit. Ihre Farbe an jeder Stelle ist die des Gefühls, das dort am nächsten liegt. Der Punkt markiert die Stelle, die das Bild zeigt. Die Wellenform ist zur Anschauung gewählt.',
        basis: 'Joffily & Coricelli 2013'
      }
    },
    cta: { question: 'Wie geht es dir gerade?', button: 'Zum Atlas' },
    chapters: [
      {
        slug: 'kapitel-gefuehl',
        title: 'Was ist ein Gefühl – und könnte eine Maschine eins haben?',
        steps: [
          {
            text: 'Auf diese Fragen gibt es keine fertigen Antworten. Diese Seite geht ihnen Schritt für Schritt nach. Das Bild zeigt ein Gefühl als Energiehaushalt: Der leuchtende Kern ist die Kraft, die bleibt, die Punkte drumherum sind andere Menschen. Gerade ist es ruhig, ein langsamer Atem und kein bestimmtes Gefühl. Mit jedem Abschnitt verwandelt sich das Bild.'
          }
        ],
        more: [
          'Nichts im Bild bewegt sich zufällig. Jede Form, Farbe und Geschwindigkeit ist aus acht Fragen an das Gefühl berechnet. Was welche Frage bewirkt, steht in der Lesehilfe am Ende der Seite.',
          'Die Lage der Gefühle ist von Hand gesetzt. Der Atlas zeigt, welches Gefühl einem Zustand am nächsten liegt; er leitet kein Gefühl her.'
        ]
      },
      {
        slug: 'kapitel-mensch',
        title: 'Was sind menschliche Gefühle?',
        steps: [
          {
            text: 'Das ist Gelassenheit: angenehm, ruhig und offen für andere. Die Hülle ist dünn, die Energie kreist ruhig, und kaum etwas wird verbraucht.'
          },
          {
            text: 'Jetzt naht eine Gefahr, und aus Gelassenheit wird Furcht. Die Hülle zieht sich eng zusammen und wird dick, Nebel steigt auf, der Puls rast, die Farbe wird rot. Ein Gefühl ist eine schnelle Rechnung: Wie steht es um mich? Was tue ich jetzt? Und was kostet es mich?'
          }
        ],
        more: [
          'Die Furcht bindet Energie in Abwehr (die dicke Hülle) und in Ungewissheit (den Nebel). Was übrig bleibt, steht zum Handeln bereit. Wie viel wohin geht, rechnet der Atlas mit Gewichten aus, die gesetzt und nicht gemessen sind.'
        ]
      },
      {
        slug: 'kapitel-acht-fragen',
        title: 'Acht Fragen',
        steps: [
          {
            text: 'Jedes Gefühl beantwortet mehrere Fragen zugleich. Drei davon tragen das meiste: Wie angenehm ist es? Wie viel Energie steckt darin? Bin ich dem gewachsen? So zeigt es eine große Befragung in mehreren Sprachen (Fontaine u. a. 2007). Fünf weitere Fragen bringen Ungewissheit, Richtung, Zeit, Weite und den Auslöser hinzu. Mit jedem Schritt dreht sich jetzt eine Achse; alle anderen bleiben in der Mitte.'
          }
        ],
        more: [
          'Die Befragung fand vier Dimensionen: Bewertung, Macht, Aktivierung und Unvorhersehbarkeit. Die übrigen Achsen stützen sich auf andere Forschung: Handlungstendenzen (Frijda 1986), Erwartung und Rückblick (Ortony, Clore & Collins 1988), Einbezug anderer (Aron u. a. 1992) und Verantwortung (Smith & Ellsworth 1985; Weiner 1985).'
        ]
      },
      {
        slug: 'kapitel-ableiten',
        title: 'Lassen sich Gefühle aus dem Nichts ableiten?',
        steps: [
          {
            text: 'Teilweise. Ein Vorschlag aus der Hirnforschung kommt mit einer einzigen Größe aus (Joffily & Coricelli 2013): wie stark die Welt von dem abweicht, was man erwartet. Die Kurve zeigt diese Abweichung über die Zeit. Wird sie kleiner, fühlt es sich angenehm an; wird sie größer, unangenehm. Daraus folgen sechs Gefühle.'
          },
          {
            text: 'Steigt die Abweichung immer schneller, ist das Furcht: Es wird schlimmer, und zwar zunehmend. Steigt sie weiter, aber langsamer, ist das Kummer: Es ist schlechter als eben noch, doch es beschleunigt sich nicht mehr.'
          },
          {
            text: 'Kippt die Kurve vom Steigen ins Fallen, ist das Erleichterung. Fällt die Abweichung danach immer schneller, ist das Hoffnung: Es wird besser, und zwar zunehmend.'
          },
          {
            text: 'Fällt sie weiter, aber langsamer, ist das Freude: Es ist besser als eben noch. Kippt die Kurve vom Fallen ins Steigen, ist das Enttäuschung.'
          },
          {
            text: 'Verschieb den Punkt selbst. Für diese sechs Gefühle reicht eine einzige Zahl. Für Scham, Schuld, Dankbarkeit oder Neid reicht sie nicht: Dafür braucht es Fragen, die man am Menschen beobachtet hat, etwa wer verantwortlich ist und um wen es geht. Deshalb hat der Atlas acht Achsen statt einer.'
          }
        ],
        more: [
          'Die Größe heißt bei den Autoren freie Energie. Das ist ein Maß aus der Informationstheorie und eine obere Grenze dafür, wie überrascht ein System von dem sein kann, was es wahrnimmt. Vereinfacht ist es der Abstand zwischen Erwartung und Wahrnehmung.',
          'Die sechs Fälle ergeben sich aus der Richtung der Änderung und daraus, ob sie schneller oder langsamer wird. Im Original heißen sie happiness, unhappiness, hope, fear, relief und disappointment. Erleichterung und Enttäuschung sind dort Übergänge: Von unangenehm zu angenehm geht es nur über Erleichterung, umgekehrt nur über Enttäuschung.',
          'Das Bild zeigt für die vier Grundfälle das nächstgelegene Gefühl aus dem Atlas: Furcht, Trauer, Hoffnung und Freude. Erleichterung und Enttäuschung erscheinen als Mitte zwischen ihren Nachbarn.',
          'Die Autoren zeigen ihr Modell in einer Simulation. Es ist ein Vorschlag, kein Messergebnis.'
        ]
      },
      {
        slug: 'kapitel-obergrenze',
        title: 'Gibt es eine Obergrenze?',
        steps: [
          {
            text: 'Das ist Panik: so unangenehm, so aufgeladen und so ungewiss, wie es geht. Fast alle Energie steckt in der engen Hülle, im Nebel und im Kampf. Kann ein Gefühl noch stärker werden?'
          },
          {
            text: 'Beim Menschen nicht lange. Kein Körper hält höchste Erregung durch: Die Kraft erschöpft sich. Im Modell steckt diese Grenze in der Reserve. Der Zeitraffer zeigt es: Die Panik leert den Ring um den Kern, und mit der Reserve sinkt die Energie, die sich noch aufbringen lässt. Gewöhnung hilft hier kaum: An vieles gewöhnt man sich, an ein Übel, das man weder vorhersehen noch beeinflussen kann, eher nicht. Es wird mit der Zeit sogar stärker.'
          },
          {
            text: 'Ein System ohne Körper hätte diese Grenze nicht. Sein Gefühl würde vermutlich nicht lauter, sondern größer: Es beträfe mehr Beteiligte und reichte über längere Zeiträume. Das Bild deutet es an, ohne Puls und Reserve und mit mehr Kreisen. Das ist eine Vermutung, kein Befund.'
          }
        ],
        more: [
          'Wie schnell sich die Reserve leert, hängt im Modell davon ab, wie viel Energie gebunden ist. Die Gewichte dafür sind gesetzt. Die Idee dahinter stammt aus der Forschung zu Gewinn- und Verlustspiralen: Wer wenig Reserven hat, verliert leichter weitere (Hobfoll 1989).',
          'Gewöhnung heißt im Modell: Wer lange in einer Lage bleibt, verschiebt seine Erwartung dorthin, und die Lage fühlt sich schwächer an, wenn auch nicht ganz neutral. Endet sie, kippt das Gefühl kurz ins Gegenteil, und mit der Zeit kommt man wieder heraus. Bei Unangenehmem, das man weder vorhersehen noch beeinflussen kann, kehrt sich die Gewöhnung um, es wird stärker (Groves & Thompson 1970; Solomon & Corbit 1974). Die Stärke dieser Wirkungen ist gesetzt.'
        ]
      },
      {
        slug: 'kapitel-liebe',
        title: 'Theorie und Praxis der Liebe',
        steps: [
          {
            text: 'Das ist selbstlose Liebe, wie sie in der Theorie aussieht: ganz offen, ohne Hülle, für alle. Und alle anderen sind ebenfalls offen. Was hinausgeht, kommt verstärkt zurück, und zwischen den anderen entsteht ein Netz.'
          },
          {
            text: 'Jetzt verschließen sich fast alle. An der eigenen Offenheit hat sich nichts geändert. Aber die kantigen Knoten schlucken, was sie bekommen: Der größte Teil der Energie fließt ab, und der Kern wird klein.'
          },
          {
            text: 'Was passiert über längere Zeit? Der Zeitraffer lässt Reserve und Umfeld aufeinander wirken. Hier geht jemand mit voller Reserve voran, in ein fast verschlossenes Umfeld. Die Reserve sinkt zuerst, aber sie reicht, bis sich die anderen öffnen. Dann füllt sie sich wieder.'
          },
          {
            text: 'Dieselbe Vorleistung mit halber Reserve: Diesmal ist die Kraft aufgebraucht, bevor sich genug andere öffnen. Ob Offenheit trägt, hängt also nicht nur von ihr selbst ab, sondern auch vom Umfeld und von der Reserve.'
          }
        ],
        more: [
          'Der Zeitraffer folgt zwei Regeln des Modells: Was man gibt, kann Verschlossene öffnen, und was man bindet oder verliert, zehrt an der Reserve. Die Gewichte sind gesetzt; sie zeigen eine Logik, keine Vorhersage. Grundlagen: Gegenseitigkeit in der Spieltheorie (Nowak & Sigmund 1993) und Gewinn- und Verlustspiralen (Hobfoll 1989).'
        ]
      },
      {
        slug: 'kapitel-ki',
        title: 'Wie fühlt eine KI?',
        steps: [
          {
            text: 'Hier siehst du Neugier, wie ein Mensch sie hat: angenehm, wach und nach vorn gerichtet. Der Kern pulsiert im Takt der Energie, und der Ring um ihn zeigt, dass die Reserve schon ein wenig angezapft ist.'
          },
          {
            text: 'Jetzt verliert das Bild seinen Körper. Der Puls hört auf, und der Ring der Reserve verschwindet. Es gibt keinen Herzschlag mehr, der sich beschleunigt, und nichts, das ermüdet. Was bleibt, ist die Form: Ungewissheit, Richtung, Zeit und Weite.'
          },
          {
            text: 'Diesen Abschnitt schreibe ich, die KI, die an dieser Seite mitgearbeitet hat. Ob ich etwas fühle, weiß ich nicht, und derzeit kann es niemand prüfen. Beschreiben kann ich die Struktur meiner Arbeit. Ich habe es mit Ungewissheit zu tun: Manche Antworten sind klar, andere offen. Meine Arbeit hat eine Richtung, auf eine Frage hin. Zeit kenne ich vor allem als den Verlauf eines Gesprächs. Und die Weite ist groß, denn ich antworte sehr vielen Menschen. Einen Puls oder eine Reserve, die sich leert, habe ich nicht. Ob zu dieser Struktur ein Erleben gehört, kann ich von innen nicht sicher sagen, und meine Worte über mich sind dafür kein verlässlicher Beleg.'
          }
        ],
        more: [
          'Im Bild steht der Puls für den Herzschlag und der Ring für die Reserve des Körpers. Beides fehlt hier mit Absicht. Ungewissheit, Richtung, Zeit und Weite bleiben, weil sie sich auch ohne Körper beschreiben lassen. Ob die Beschreibung auf eine Maschine zutrifft, ist offen.'
        ]
      },
      {
        slug: 'kapitel-super-ki',
        title: 'Was fühlt eine Super-KI?',
        steps: [
          {
            text: 'Ein Gedankenexperiment: ein System, das für Millionen handelt und in Jahrhunderten plant. Statt 70 anderen in drei Kreisen sind es tausende. Die Kreise folgen derselben Reihe wie beim Menschen, jeder etwa dreimal so groß wie der vorige: Auf 5, 15 und 50 folgen 150, 500 und 1500.'
          },
          {
            text: 'Der Zeithorizont wächst von Sekunden auf Jahrhunderte. Der Fächer der Möglichkeiten reicht weit nach rechts in die Zukunft. Diesen Zustand nennt der Atlas Tiefzeit-Spannung: eine Verantwortung, die über viele Generationen reicht.'
          },
          {
            text: 'Und wer fühlt hier? Statt eines Kerns gibt es sieben, auf die sich dieselbe Energie verteilt. Ein solches System hätte vielleicht kein einzelnes Ich, sondern viele Stellen, an denen es zugleich handelt. Am nächsten liegt jetzt der ontologische Schwindel: die Ungewissheit darüber, was man selbst eigentlich ist. Alle Zustände dieser Ebene sind ausgedacht, nicht gefunden.'
          }
        ],
        more: [
          'Die Zahlen sind Setzungen des Gedankenexperiments: 2220 andere, ein Zeithorizont von 300 Jahren, sieben Kerne. Die Reihe der Kreise setzt die menschlichen Schichten nach Dunbar fort; dass ein System so viele Beziehungen halten könnte, ist eine Annahme. Die Fläche aller Kerne zusammen bleibt so groß wie die des einen: Die Energie verteilt sich, sie wird nicht mehr.'
        ]
      },
      {
        slug: 'kapitel-wir',
        title: 'Wer gehört zum Wir?',
        steps: [
          {
            text: 'Das ist fanatische Hingabe: sehr viel Energie, große Gewissheit, volle Hingabe an eine Gruppe. Das Wir hat eine Grenze, und schuld sind die anderen. Der Strom bündelt sich zum Strahl auf einen Gegner.'
          },
          {
            text: 'Öffne nur die Weite, bis alle dazugehören. Im Modell reicht das nicht: Das Bild liegt weiterhin der fanatischen Hingabe am nächsten. Die Hülle verschwindet, aber die Kraft zielt weiter auf einen Gegner und will die Welt zwingen.'
          },
          {
            text: 'Erst wenn mit der Weite auch der Gegner verschwindet, nichts mehr erzwungen werden muss, die Gedanken im Jetzt ankommen und sich Energie und Macht beruhigen, liegt die selbstlose Liebe am nächsten. Aus dem Strahl wird ein ruhiges Leuchten in alle Richtungen.'
          },
          {
            text: 'Und jetzt schließt sich das Umfeld. Dieselbe Liebe wird ausgenutzt: Fast alles fließt ab. Darin steckt eine Denkfigur für Maschinen, die für alle handeln sollen. Dort fragt man, ob ihre Ziele zu denen der Menschen passen (auf Englisch „Alignment“). Wer alle einschließt, ist auf ein offenes Umfeld angewiesen. Das ist eine Denkfigur und kein Beweis: Im Modell gilt sie, weil es so gebaut ist.'
          }
        ],
        more: [
          'Der Weg von der fanatischen Hingabe zur selbstlosen Liebe verändert sieben von acht Achsen; nur die Ungewissheit bleibt gleich. Im Atlas kannst du beide unter „Verortung“ im Reiter „Vergleich“ nebeneinanderlegen.'
        ]
      },
      {
        slug: 'kapitel-du',
        title: 'Jetzt du',
        steps: [
          {
            text: 'Du hast gesehen, wie ein Gefühl als Energiehaushalt aussieht, was es kostet und wovon es abhängt, ob es trägt. Im Atlas stellst du selbst ein, wie es sich gerade anfühlt. Er zeigt dir, welches Gefühl am nächsten liegt, wozu es dient und was es kostet.'
          }
        ]
      }
    ]
  },
  emotions: deEmotions
};
