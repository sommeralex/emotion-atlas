import type { Dictionary } from './types';
import { enEmotions } from './en-emotions';

export const en: Dictionary = {
  meta: {
    title: 'Emotion Atlas 2.0',
    description:
      'A model to try out: eight questions place every feeling and show what it costs, when it tips over, and how an artificial intelligence might place feelings.'
  },
  header: {
    kicker: 'Eight questions about feelings',
    title: 'Emotion Atlas 2.0',
    guideOpen: 'How to read the picture',
    guideClose: 'Close the guide',
    soundOn: 'Sound on',
    soundOff: 'Sound off'
  },
  nav: { label: 'Pages', story: 'Story', atlas: 'Atlas', atlasTitle: 'Atlas · Emotion Atlas 2.0', menu: 'Menu' },
  theme: { label: 'Colour scheme', light: 'Light', dark: 'Dark', auto: 'Automatic' },
  language: { label: 'Language', names: { de: 'Deutsch', en: 'English' } },
  guide: {
    heading: 'How your answers change the picture',
    intro:
      'Each answer changes part of the picture. More energy, for example, makes it move faster. Here you can see what the questions mean and what changes in the picture.',
    sourcesHeading: 'What the visual language is based on',
    sources: [
      'Brightness is experienced as pleasant, saturation as arousing (Valdez & Mehrabian 1994).',
      'How pleasant a feeling is and how much energy it has determine its colour: happy is seen as yellow, sad as blue, angry as red (Palmer et al. 2013). The colour of a feeling is therefore its direction on the wheel.',
      'Angular shapes feel threatening, round ones friendly (Bar & Neta 2006).',
      'Relative size is read as power (Schubert 2005).',
      'Up and bright stand for good, sinking for loss (Meier & Robinson 2004). Time is imagined from left to right (Santiago et al. 2007).',
      'The tempo ranges from calm breathing (0.1 Hz) to a fast pulse (1.8 Hz) and stays below three changes per second, the limit for flashes in the accessibility guidelines (WCAG 2.3.1).',
      'The others stand in circles of 5, 15 and 50: the layers in which people keep relationships (Dunbar).',
      'Gain and loss spirals: whoever has reserves builds up more easily, whoever has none loses faster (Hobfoll 1989; Fredrickson 2001).'
    ],
    assumptionsHeading: 'What is assumption',
    assumptions: [
      'The atlas does not derive feelings. It shows which feeling lies closest to the state you set. Where the feelings sit is a proposal; the test is whether it feels right to people.',
      'The weights in the energy budget, the intensity and the time-lapse are set, not measured. They show the logic, not the magnitude.',
      'Surroundings and reserve are not part of the feeling. The same inner state has a different balance depending on context: that is the difference between the theory and the practice of selfless love.',
      'The third layer is speculative: a thought experiment, not a finding about artificial intelligence.'
    ],
    basisLabel: 'Basis',
    rulesHeading: 'Six rules for how the elements work together',
    rules: [
      'Energy sets the rhythm for everything: it decides how fast every element moves and how many particles there are.',
      'Breadth sets the space: all elements lie within the boundary.',
      'The budget decides how much you see: defence makes the boundary thick, uncertainty makes the fog dense, fighting creates sparks, ash and spikes on the boundary, draining creates the threads to closed people. What remains available is the core and the stream.',
      'The colour depends on how pleasant a feeling is and how much energy it has.',
      'Direction and cause apply to everything directed: direction decides where the stream and the sparks flow; cause decides what the stream, the sparks and the flow of strength aim at.',
      'Uncertainty and time focus share the fan of possibilities with separate roles: uncertainty decides how many branches there are and how far they reach, time focus decides where they point.'
    ],
    habit: {
      name: 'Getting used to it',
      question: 'How long has it been like this?',
      picture:
        'Getting used to something has no element of its own: the picture shows what you feel, not what you set. In the time-lapse, the light and rhythm of a lasting situation slowly fade, but not completely. If you then change something, the picture briefly swings to the opposite until you have got used to the new situation. Something unpleasant that you can neither predict nor influence grows stronger over time instead of weaker.',
      basis: 'Groves & Thompson 1970; Solomon & Corbit 1974; Diener, Lucas & Scollon 2006. How strong the effect is was chosen by us.'
    }
  },
  layers: {
    '1': { name: 'Basic feelings', note: 'States that any organism with a body and goals knows.' },
    '2': { name: 'Connected with others', note: 'States that require others or a larger whole.' },
    '3': {
      name: 'Imagined AI feelings',
      note: 'Speculative: imagined states of artificial systems. Not testable, partly human feelings scaled up.'
    }
  },
  catalog: { heading: 'Catalogue ({count})' },
  tools: {
    label: 'Tools',
    tabs: {
      achsen: 'Feeling',
      umstaende: 'Context',
      ablaeufe: 'Over time',
      katalog: 'Find a feeling',
      verortung: 'Compare',
      lesen: 'Read the picture'
    },
    stageSmaller: 'Make the picture smaller',
    stageLarger: 'Make the picture larger'
  },
  stage: {
    nearest: 'closest match',
    directionKicker: 'direction',
    directionSub: 'strength {s}% in this direction · next {name}',
    betweenKicker: 'Two feelings are close',
    betweenTitle: 'lies between {a} and {b}',
    betweenSub: 'strength {s}% · similarly close to both',
    neutralKicker: 'quiet centre',
    neutralTitle: 'No specific feeling',
    neutralHint: 'only a slight tilt (towards {name})',
    neutralZero: 'All eight answers start in the middle.',
    gapKicker: 'No close match',
    gapTitle: 'no feeling in the catalogue lies close',
    gapHint: 'still closest: {name} (distance {d})',
    intensity: 'Strength of the feeling: {level}',
    intensityLevels: ['weak', 'moderate', 'strong', 'very strong'],
    reserveGrows: 'Reserve growing',
    reserveShrinks: 'Reserve shrinking',
    reserveHolds: 'Your strength stays the same',
    introTitle: 'How are you right now?',
    introText:
      'Use the sliders to answer the questions. The atlas shows a feeling that fits your answers. Sometimes none fits well. You can also pick a feeling from the list.',
    canvasSelf: 'me',
    canvasOther: 'the other',
    canvasLabel: 'Picture of the current state: {name}'
  },
  budget: {
    heading: 'Where the energy goes',
    returns: '+{p}% comes back stronger',
    inPicture: 'in the picture: {picture}',
    parts: {
      shell: { label: 'Defence', picture: 'shell' },
      fog: { label: 'Uncertainty', picture: 'fog' },
      fight: { label: 'Fighting', picture: 'sparks, ash, spikes' },
      leak: { label: 'Draining', picture: 'threads to closed people' },
      avail: { label: 'Available', picture: 'core and stream' }
    }
  },
  details: {
    feeling: 'How it feels',
    fn: 'What it is for',
    lever: 'Lever',
    speculative: 'Speculative',
    neutralNote: 'This state lies near the quiet centre – no clear feeling stands out yet. Below is the nearest direction ({name}) for orientation.',
    betweenNote: 'This state lies between {a} and {b}. Below is the first neighbour for reference.',
    gapNote: 'None of the catalogue entries lies close to this combination (distance {d}). Below is only the closest reference ({name}).'
  },
  controls: {
    heading: 'How does it feel?',
    showAll: 'Show all 8 questions',
    showCore: 'Show only the first 4 questions',
    contextHeading: 'What shapes the situation',
    contextNote: 'How much strength you have and how others respond can shape what happens next.',
    termLabel: 'What does {term} mean?'
  },
  axes: {
    V: {
      name: 'Pleasant?',
      term: 'Valence',
      question: 'How pleasant or unpleasant does it feel?',
      meaning: 'Valence means how pleasant or unpleasant something feels. It can feel both at once.',
      left: 'unpleasant',
      mid: 'mixed',
      right: 'pleasant',
      levels: ['very unpleasant', 'rather unpleasant', 'mixed', 'rather pleasant', 'very pleasant'],
      picture:
        'Light: from dark to bright. With pleasant feelings the core rises within its shell, with unpleasant ones it sinks. Together with energy this gives the hue: charged and unpleasant becomes red, calm and unpleasant blue, charged and pleasant gold, calm and pleasant blue-green.',
      basis: 'Russell 1980; Fontaine et al. 2007'
    },
    E: {
      name: 'Energy',
      term: 'Activation',
      question: 'Do I feel calm or full of energy?',
      meaning: 'Activation means how awake, calm, or keyed up you feel. Having lots of energy can feel good or bad.',
      left: 'empty',
      mid: 'awake',
      right: 'highly charged',
      levels: ['empty', 'calm', 'awake', 'charged', 'highly charged'],
      picture:
        'Rhythm: the pulse and the tempo of all movement, from calm breathing to a fast heartbeat, plus the number of particles and the saturation of the colour. At 0 almost everything comes to rest.',
      basis: 'Russell 1980; Fontaine et al. 2007'
    },
    M: {
      name: 'Influence',
      term: 'Power',
      question: 'How much can I change in this situation?',
      meaning: 'Power here means whether you can change what happens or feel at the mercy of others.',
      left: 'at its mercy',
      mid: 'up to it',
      right: 'superior',
      levels: ['at its mercy', 'outmatched', 'up to it', 'strong', 'superior'],
      picture:
        'Weight: the size of your core compared with the others. If you have the upper hand, your core is large, the others close to you look small, and their light flows to you; outer nodes move closer, closed ones against their resistance. If you are at the mercy of others, your core is small, the others close to you grow large, and your light flows off to them. At eye level neither happens.',
      basis: 'Fontaine et al. 2007; Mehrabian & Russell 1974'
    },
    H: {
      name: 'Certainty',
      term: 'Uncertainty',
      question: 'Do I know what will happen next?',
      meaning: 'Uncertainty means you do not know what will happen next. You may see several possible outcomes.',
      left: 'certain',
      mid: 'open',
      right: 'completely uncertain',
      levels: ['certain', 'fairly certain', 'open', 'uncertain', 'completely uncertain'],
      picture:
        'Possibilities: certainty means being able to see what is likely to come. At 0 a single bright branch leaves the core and reaches far. As uncertainty grows there are more branches, up to eight equally likely ones, each fainter and shorter: you cannot see far any more, and none of the paths is sure.',
      basis: 'Fontaine et al. 2007; Smith & Ellsworth 1985'
    },
    A: {
      name: 'Reaction',
      term: 'Direction',
      question: 'Do I want to move closer or pull away?',
      meaning: 'Direction here means whether you want to move closer, stay put, or pull away.',
      left: 'withdrawal',
      mid: 'hold still',
      right: 'approach',
      levels: ['strong withdrawal', 'rather withdrawal', 'hold still', 'rather approach', 'strong approach'],
      picture:
        'Flow: when withdrawing, the particles stream inwards; when holding still, they circle; when approaching, they push outwards; the sparks of fighting follow this direction too. Direction does not colour, so that courage and anger do not look alike. Withdrawal and approach also leave a soft trail of light; when the other is the trigger, it points towards them or away from them, and the glow of the core leans with it.',
      basis: 'Schneirla 1959; Jack et al. 2014; Frijda 1986'
    },
    T: {
      name: 'Time',
      term: 'Time focus',
      question: 'Am I thinking about the past, now, or later?',
      meaning: 'Time focus means whether your thoughts are on the past, the present, or the future.',
      left: 'past',
      mid: 'now',
      right: 'future',
      levels: ['past', 'rather back', 'now', 'rather ahead', 'future'],
      picture:
        'Direction of the gaze: to the right the fan of possibilities points into the future, to the left into the past (“what if”); there the core also draws a fading memory trail. In the present the possibilities lie all around the core.',
      basis: 'Ortony, Clore & Collins 1988'
    },
    B: {
      name: 'Who it concerns',
      term: 'Breadth',
      question: 'Who am I thinking about?',
      meaning: 'Breadth here means whether you are thinking only about yourself, people close to you, or many others.',
      left: 'only me',
      mid: 'us',
      right: 'everyone',
      levels: ['only me', 'you and me', 'us', 'many', 'everyone'],
      picture:
        'Boundary: the radius of the shell across the circles of others (5, 15, 50). It sets the space in which everything else lies; at 100 the shell disappears. How thick it is depends on the budget: a narrow boundary only becomes armour when displeasure or uncertainty has to seal it off.',
      basis: 'Aron et al. 1992'
    },
    C: {
      name: 'Reason',
      term: 'Trigger',
      question: 'What brought on the feeling?',
      meaning: 'A trigger is what starts a feeling. It might be something you or someone else did, or something that just happened.',
      left: 'me',
      mid: 'circumstances',
      right: 'the other',
      levels: ['me', 'rather me', 'circumstances', 'rather the other', 'the other'],
      picture:
        'Target: on the left the stream loops back to the core, in the middle it scatters, on the right it focuses on one other person, whether it flows out or in; then the glow of the core also leans towards them or away from them.',
      basis: 'Smith & Ellsworth 1985; Weiner 1985'
    },
    R: {
      name: 'Other people',
      term: 'Surroundings',
      question: 'How are other people responding to me?',
      meaning: 'Surroundings here means the people around you. Are they open to you or keeping their distance?',
      left: 'closed',
      mid: 'mixed',
      right: 'open',
      levels: ['closed', 'rather closed', 'mixed', 'rather open', 'open'],
      picture: 'Open nodes are round and bright and give back more. Closed ones are angular and dull and swallow what they get; in the outer circle they are just darker.',
      basis: 'Reciprocity in game theory (Nowak & Sigmund 1993)'
    },
    K: {
      name: 'Strength left',
      term: 'Reserve',
      question: 'How much strength do I have left?',
      meaning: 'Reserve means how much strength you have left. Do you feel worn out or rested?',
      left: 'exhausted',
      mid: 'half full',
      right: 'rested',
      levels: ['exhausted', 'low', 'half full', 'well filled', 'rested'],
      picture:
        'A ring around the core once the reserve is tapped. As the reserve falls, less energy can be raised: rhythm, colour and particles grow weaker. In the time-lapse it drains and fills, but only with a body.',
      basis: 'Hobfoll 1989'
    }
  },
  lapse: {
    heading: 'Time-lapse',
    run: 'Run from here',
    stop: 'Stop',
    text: 'Lets reserve and surroundings act on each other: what you give can open others up. What you tie up or lose eats into your reserve.',
    scenarios: {
      voll: 'Going first, full reserve',
      halb: 'Going first, half reserve',
      wut: 'Anger among open people'
    },
    chartLabel: 'Course of reserve, surroundings and getting used to it',
    habit: 'Getting used to it',
    up: 'Upward spiral: the reserve is filling.',
    race: 'A race: the reserve is sinking, but the surroundings are opening.',
    down: 'Downward spiral: the reserve is draining.',
    even: 'Balance: it holds.'
  },
  experiments: {
    heading: 'Four transitions: one axis turns, and the feeling becomes another',
    play: 'Play',
    pause: 'Pause',
    resume: 'Resume',
    items: {
      exp_a: {
        title: 'Anger becomes sadness',
        axis: 'Direction (A)',
        steps: [
          { title: 'Anger', text: 'A red, angular beam at the other person. The force wants to bend the world.' },
          { title: 'Tipping point', text: 'The resistance cannot be broken. The beam breaks off and the force loses its direction.' },
          { title: 'Sadness', text: 'The same pain, but the impulse turns into quiet withdrawal: blue, slow, with afterimages of the past.' }
        ]
      },
      exp_b: {
        title: 'Panic becomes awe',
        axis: 'Breadth (B)',
        steps: [
          { title: 'Panic', text: 'Total uncertainty in the narrowest shell. Almost all energy is tied up in armour and fog.' },
          { title: 'The shell widens', text: 'Uncertainty stays above 90. Only breadth changes: the armour thins, the fog clears.' },
          {
            title: 'Awe',
            text: 'The same overwhelm, and you stay small before something large. But it no longer has to be mastered: the picture turns bright.'
          }
        ]
      },
      exp_c: {
        title: 'Who is the cause?',
        axis: 'Cause (C)',
        steps: [
          { title: 'Anger: the other', text: 'The stream focuses into a beam at one other person.' },
          { title: 'Frustration: circumstances', text: 'The same force with no one to address. It scatters in all directions and hits nobody.' },
          { title: 'Guilt: me', text: 'The stream leaves the core and loops back to it.' }
        ]
      },
      exp_r: {
        title: 'The same love, different surroundings',
        axis: 'Surroundings (R)',
        steps: [
          { title: 'Theory: everyone is open', text: 'No shell. Everything that goes out comes back stronger; a network forms between the others.' },
          {
            title: 'Half of them close up',
            text: 'Nothing about your own openness has changed. The angular nodes swallow what they receive; the network tears.'
          },
          { title: 'Practice: almost everyone closed', text: 'Most of the energy drains away and the core shrinks. This is how you get taken advantage of.' }
        ]
      }
    }
  },
  locate: {
    heading: 'Which feelings are alike?',
    tabs: {
      profil: {
        label: 'Profile',
        hint: 'All eight answers at once. Each dot is a feeling; the ring is the state you have set. The line connects its eight values.'
      },
      rad: {
        label: 'Wheel',
        hint: 'Like a feelings wheel, except that position means something here: the direction shows whether a feeling is pleasant or unpleasant, charged or calm, and it sets its colour. Distance from the centre shows breadth: only me inside, everyone outside.'
      },
      karte: {
        label: 'Map',
        hint: 'Two axes as a map. Choose which ones: you will see which feelings are neighbours and what separates them.'
      },
      tabelle: { label: 'Table', hint: 'All feelings in words. Tap a column to sort them along that axis.' },
      vergleich: {
        label: 'Compare',
        hint: 'Two feelings side by side. Only the axes where they clearly differ are highlighted.'
      },
      bilanz: {
        label: 'Balance',
        hint: 'Not a moral ranking, but two quantities that the model calculates from weights we chose: across shows who the feeling concerns and how pleasant it is, vertical shows the energy balance, whether a state builds up strength or drains it.'
      },
      woerter: {
        label: 'Words',
        hint: 'Words from a widely shared German version of the feelings wheel (origin unclear; shown here in English), and words that exist only in some languages, placed by hand. The wheel is arranged in rings: six basic feelings in the core, finer words further out. Tap a word on the map or choose it from the list, and the picture shows where it lies.'
      }
    },
    example: 'e.g. {name}',
    horizontal: 'across',
    vertical: 'up',
    tableEmotion: 'Feeling',
    tableFn: 'What it is for',
    wheel: {
      quadrants: ['elated', 'agitated', 'dejected', 'at ease'],
      rings: ['only me', 'us', 'everyone']
    },
    compare: {
      first: 'First feeling',
      second: 'Second feeling',
      mostly: 'They differ mainly in: {list}.',
      none: 'No axis separates them clearly; they differ most in: {list}.',
      distance: 'distance {d}; 0 means identical, around 1 or more very different',
      closeWarning:
        'These two lie very close together. Either they are variants of the same feeling, or the model lacks an axis that separates them. Pairs like this are the touchstones of the model.'
    },
    balance: {
      xAxis: 'Who it concerns and how it feels',
      yAxis: 'Energy balance: builds up or drains',
      zeroLine: 'Break-even',
      quadrants: ['narrow & sparing', 'wide & sustaining', 'narrow & costly', 'wide yet draining'],
      pointTitle: '{name}: breadth {breadth}, {valence}, energy balance {net}'
    }
  },
  bearers: {
    heading: 'Who feels?',
    note: 'Who feels decides which states can be reached: how far the breadth extends, how far the gaze reaches in time and whether there is a self-image. The limits are our choices, each with a reason.',
    names: { einfach: 'Simple animal', saeuger: 'Mammal living in groups', mensch: 'Human', ki: 'AI without a body', super: 'Super-AI' },
    descriptions: {
      einfach: 'Lives in the present, knows only those closest and has no image of itself. Fear, anger, disgust or curiosity are possible, joy only in a narrower form, guilt or hope not at all.',
      saeuger: 'Lives in a group, remembers and expects for a short while. Without a developed self-image, guilt, shame and pride are missing; whatever includes everyone stays out of reach.',
      mensch: 'All 47 states can be reached, including the synthetic ones. But a body tires: high energy cannot be held for long.',
      ki: 'The same states as for a human, but without a body: the reserve does not drain. Whether anything is felt in the process is an open question.',
      super: 'Like an AI without a body, plus thousands of others, a horizon of centuries and distributed cores. A thought experiment: the same feelings, carried differently.'
    },
    status: { begrenzt: 'in a narrower form', nicht: 'out of reach' },
    limits: { B: 'breadth', T: 'time horizon', C: 'self-image' },
    limited: 'Limited for this being: {list}. The picture shows the limited state.',
    profile: {
      heading: 'Profile of this being',
      labels: { selbstbild: 'Self-image', zeit: 'Time horizon', weite: 'Breadth', unterscheidung: 'Differentiation', koerper: 'Body', erleben: 'Experience' },
      values: {
        selbstbild: { einfach: 'none', saeuger: 'in its beginnings', mensch: 'yes', ki: 'a model of itself', super: 'a model of itself' },
        zeit: { einfach: 'the present', saeuger: 'a little ahead and back', mensch: 'free', ki: 'free', super: 'centuries' },
        weite: { einfach: 'only those closest', saeuger: 'the group', mensch: 'up to everyone', ki: 'up to everyone', super: 'thousands at once' },
        unterscheidung: {
          einfach: 'body and tendency (level 2 of 5)',
          saeuger: 'single feelings (level 3)',
          mensch: 'up to blends (up to level 5), differing from person to person',
          ki: 'blends, at least in what it expresses',
          super: 'blends, at least in what it expresses'
        },
        koerper: { einfach: 'tires', saeuger: 'tires', mensch: 'tires', ki: 'does not tire', super: 'does not tire' }
      },
      experience: { sicher: 'certain', gestuetzt: 'well supported', moeglich: 'a realistic possibility', offen: 'open' },
      sourcesHeading: 'What the values are based on',
      sources: {
        selbstbild: 'Seeing oneself as the cause: needed for guilt, shame and pride. Great apes, dolphins, elephants and magpies pass the mirror test (to be checked); children at about 15 to 24 months (Lewis).',
        zeit: 'Connection across time: remembering and planning ahead (Birch, Schnell & Clayton 2020).',
        weite: 'How many others one can keep in view; in mammals limited by the size of the group (Dunbar, to be checked).',
        unterscheidung: 'Levels of emotional awareness (Lane & Schwartz 1987): body, tendency to act, single feeling, blend, blend of blends. Humans, too, differentiate more or less finely.',
        koerper: 'A body tires: high energy drains the reserve. Without a body, this brake is missing.',
        erleben: 'Whether it feels like something is not calculated by the model. Mammals and birds: well supported; fish, decapod crustaceans, octopuses, insects: a realistic possibility (New York Declaration 2024); AI: open (Butlin, Long and others, to be checked).'
      }
    },
    compare: {
      heading: 'The same state, different beings',
      note: 'How each being would tell the set state apart, and how much reserve remains after one minute of model time. The calculation uses the state the being can reach; if it cannot reach it, the number applies to the limited state. Without a body, exhaustion is missing as a brake, however clever a being is. Levels and thresholds are our choices.',
      reserve: 'Reserve after one minute: {p}',
      chosen: '(selected)',
      open: 'Whether anything is experienced is open; this is how it would express it.'
    },
    describe: {
      direction: { rueckzug: 'withdraws', verharren: 'holds still', annaeherung: 'approaches' },
      neigung: '{v}, {e}, {a}',
      zwischen: 'between {a} and {b}'
    }
  },
  format: {
    percent: '{p}%',
    nameValue: '{name} {value}',
    labeled: '{label}: {text}',
    pair: '{a} · {b}',
    term: '{label}:',
    levelValue: '{level} ({value})',
    axisArrow: '{axis} →'
  },
  words: {
    levelHeading: 'How fine?',
    levels: { '1': 'Core (6)', '2': '+ middle', '3': '+ outer', '4': '+ other languages' },
    kindHeading: 'Which kind?',
    kinds: { gefuehl: 'Feelings', urteil: 'Judgements of others', zustand: 'States' },
    kindNames: { gefuehl: 'Feeling', urteil: 'Judgement of others', zustand: 'State, not a feeling in the narrow sense' },
    count: '{n} words shown',
    mapLabel: 'Words by {x} and {y}',
    listHeading: 'All words shown',
    empty: 'No word is left with this choice. Pick a finer level or another kind.',
    selectedHint: 'The picture now shows where this word lies.',
    placedLive: 'Picture shows: {name}',
    placeLabel: 'On the wheel',
    wheelPlace: '{family}, {ring}',
    families: { freude: 'Joy', traurigkeit: 'Sadness', angst: 'Fear', wut: 'Anger', ueberraschung: 'Surprise', ekel: 'Disgust' },
    rings: ['core', 'middle', 'outer'],
    languageLabel: 'Language',
    nearestLabel: 'Closest in the catalogue',
    nearestValue: '{name} (distance {d})',
    findings: {
      heading: 'What the placing shows',
      caveat: 'Each word was placed by hand and fixed before any analysis. Closeness therefore shows how the words were placed, not a measurement. For scale: distance 0 means identical, from about 1 very different.',
      spreadHeading: 'How much of the space the words fill',
      spreadText: 'For half of the words, the nearest neighbour is closer than {w}; for evenly spread points it would be {u}. So the words crowd into part of the space. That hardly any two fall on the same point does not, on its own, speak for the axes.',
      pairsHeading: 'Very close pairs (distance below {d})',
      pairItem: '{a} and {b}: distance {d}',
      denseHeading: 'Where the words are dense',
      denseText: 'Judgements of others sit in denser areas than feelings: on average a judgement has {u} other words closer than {r}, a feeling {g}. This rests on only {n} judgements. What sets them apart is mainly what the other person did; by our assumption, that is not an axis of the feeling. In the catalogue, loneliness lies closest most often, and fear or disgust for acute threat or repulsion.',
      farHeading: 'Furthest from the catalogue',
      farItem: '{word}: closest is {name}, distance {d}',
      familiesHeading: 'Do the families of the wheel hold together?',
      familiesText: 'The average distance within a family is compared with the distance to the words of the other families. On average every family is closer together than to the others. Still, none is bounded: in every family, some words have their nearest neighbour in another family, most often in sadness and fear. By average distance, surprise is the loosest; it contains pleasant and unpleasant words.',
      familyItem: '{family}: within {w}, to the others {b}; for {c} of {n} words the nearest neighbour is in another family',
      gapsHeading: 'Where the gaps are',
      gapsText: 'The {n} largest gaps all lie in corners of the space, where every axis is at its edge. Whether feelings are missing there or the combination does not hang together is for the next step to settle: which states are stable.'
    },
    items: {
      freude: { name: 'joy', gloss: 'Freude', note: 'Things are going better than expected; on the wheel both the core and, as “joyful”, the middle ring.' },
      stolz: { name: 'proud', gloss: 'stolz', note: 'Joy about what you have done yourself.' },
      friedlich: { name: 'peaceful', gloss: 'friedlich', note: 'At peace with yourself and others; nothing needs to change.' },
      froehlich: { name: 'cheerful', gloss: 'fröhlich', note: 'Joy that shows and spreads to others.' },
      optimistisch: { name: 'optimistic', gloss: 'optimistisch', note: 'You expect things to turn out well.' },
      wertschaetzend: { name: 'appreciative', gloss: 'wertschätzend', note: 'You see and respect what someone else is worth.' },
      ekstatisch: { name: 'ecstatic', gloss: 'ekstatisch', note: 'Joy that carries you beyond yourself.' },
      erfreut: { name: 'pleased', gloss: 'erfreut', note: 'Joy about something that has happened.' },
      glanzvoll: { name: 'radiant', gloss: 'glanzvoll', note: 'You shine through what you can do; the German wording of the wheel is uncertain here.' },
      triumphierend: { name: 'triumphant', gloss: 'triumphierend', note: 'A victory, just won.' },
      liebevoll: { name: 'loving', gloss: 'liebevoll', note: 'Affection that turns towards someone.' },
      hoffnungsvoll: { name: 'hopeful', gloss: 'hoffnungsvoll', note: 'You are waiting for something good that is not yet certain.' },
      jovial: { name: 'jovial', gloss: 'jovial', note: 'Hearty and sociable, often a little condescending.' },
      verspielt: { name: 'playful', gloss: 'verspielt', note: 'Delight in trying things out with nothing at stake.' },
      eifrig: { name: 'eager', gloss: 'eifrig', note: 'You want to get going and take hold; on the wheel under joy and surprise.' },
      zufrieden: { name: 'content', gloss: 'zufrieden', note: 'You have enough and want nothing changed.' },
      dankbar: { name: 'grateful', gloss: 'dankbar', note: 'You have received something good from someone.' },
      traurigkeit: { name: 'sadness', gloss: 'Traurigkeit', note: 'Something is lost; you are saying goodbye.' },
      depressiv: { name: 'depressed', gloss: 'depressiv', note: 'A lasting mood or an illness, not a single feeling.' },
      verzweiflung: { name: 'despair', gloss: 'Verzweiflung', note: 'You look for a way out and find none.' },
      gelangweilt: { name: 'bored', gloss: 'gelangweilt', note: 'Too little that speaks to you.' },
      einsam: { name: 'lonely', gloss: 'einsam', note: 'You miss being close to others.' },
      verlassen: { name: 'abandoned', gloss: 'verlassen', note: 'Says that someone has left; underneath there is usually sadness or fear.' },
      schuldig: { name: 'guilty', gloss: 'schuldig', note: 'You did something wrong and want to make up for it.' },
      leer: { name: 'empty', gloss: 'leer', note: 'Hardly any energy and hardly any feeling.' },
      duester: { name: 'gloomy', gloss: 'düster', note: 'You see dark things coming.' },
      elend: { name: 'miserable', gloss: 'elend', note: 'You feel bad through and through.' },
      hoffnungslos: { name: 'hopeless', gloss: 'hoffnungslos', note: 'You are sure it will end badly.' },
      gleichgueltig: { name: 'indifferent', gloss: 'gleichgültig', note: 'Something does not touch you; more the absence of a feeling.' },
      apathisch: { name: 'apathetic', gloss: 'apathisch', note: 'Nothing reaches you any more, often from exhaustion.' },
      isoliert: { name: 'isolated', gloss: 'isoliert', note: 'Cut off from others.' },
      vernachlaessigt: { name: 'neglected', gloss: 'vernachlässigt', note: 'Says that someone has not cared enough.' },
      ignoriert: { name: 'ignored', gloss: 'ignoriert', note: 'Says that someone is not paying attention to you.' },
      vergessen: { name: 'forgotten', gloss: 'vergessen', note: 'Says that someone did not think of you; on the wheel under sadness and fear.' },
      reuevoll: { name: 'remorseful', gloss: 'reuevoll', note: 'You regret what you did and carry it.' },
      beschaemt: { name: 'ashamed', gloss: 'beschämt', note: 'You wish the ground would swallow you; on the wheel under sadness and fear.' },
      angst: { name: 'fear', gloss: 'Angst', note: 'Danger is near; on the wheel the core of this family.' },
      besorgt: { name: 'worried', gloss: 'besorgt', note: 'You keep thinking about something that could go wrong.' },
      veraengstigt: { name: 'frightened', gloss: 'verängstigt', note: 'Fear that wants to hide.' },
      aengstlich: { name: 'anxious', gloss: 'ängstlich', note: 'Fear without a clear object.' },
      unsicher: { name: 'insecure', gloss: 'unsicher', note: 'You doubt yourself.' },
      abgelehnt: { name: 'rejected', gloss: 'abgelehnt', note: 'Says that someone does not want you.' },
      entsetzt: { name: 'horrified', gloss: 'entsetzt', note: 'You see something terrible and freeze.' },
      angespannt: { name: 'tense', gloss: 'angespannt', note: 'The body is under strain; more a state than a feeling.' },
      unwohl: { name: 'uneasy', gloss: 'unwohl', note: 'Something is off, and you do not quite know what.' },
      erschrocken: { name: 'startled', gloss: 'erschrocken', note: 'A sudden fright; on the wheel under fear and surprise.' },
      ueberwaeltigt_angst: { name: 'overwhelmed (by too much)', gloss: 'überwältigt (von zu viel)', note: 'Too much at once, and you cannot keep up.' },
      nervoes: { name: 'nervous', gloss: 'nervös', note: 'Restlessness before something that is coming.' },
      ausgeschlossen: { name: 'excluded', gloss: 'ausgeschlossen', note: 'Says that others do not want you with them.' },
      grauen: { name: 'dread', gloss: 'Grauen', note: 'Paralysing fear of what is coming.' },
      wut: { name: 'anger', gloss: 'Wut', note: 'Someone is in the way; on the wheel both the core and, as “angry”, the middle ring.' },
      aggressiv: { name: 'aggressive', gloss: 'aggressiv', note: 'Ready to attack.' },
      irritiert: { name: 'irritated', gloss: 'irritiert', note: 'Something bothers you, without much anger yet.' },
      beleidigt: { name: 'offended', gloss: 'beleidigt', note: 'Says that someone has slighted you; you tend to withdraw.' },
      neidisch: { name: 'envious', gloss: 'neidisch', note: 'Someone else has what you want.' },
      hasserfuellt: { name: 'hateful', gloss: 'hasserfüllt', note: 'You want the other to suffer.' },
      bedroht: { name: 'threatened', gloss: 'bedroht', note: 'Says that someone wants to harm you.' },
      eifersuechtig: { name: 'jealous', gloss: 'eifersüchtig', note: 'You fear losing someone to someone else.' },
      aufgeregt_wut: { name: 'agitated', gloss: 'aufgeregt (aufgebracht)', note: 'Worked up, close to anger; kept apart from “excited” under surprise.' },
      frustriert: { name: 'frustrated', gloss: 'frustriert', note: 'Something does not work despite your effort.' },
      gekraenkt: { name: 'hurt', gloss: 'gekränkt', note: 'The pain of how someone has treated you.' },
      groll: { name: 'resentment', gloss: 'Groll', note: 'Old anger you hold against someone; on the wheel under anger and again under disgust.' },
      bitter: { name: 'bitter', gloss: 'bitter', note: 'Disappointment that has set in.' },
      rasend: { name: 'furious', gloss: 'rasend', note: 'Anger that knows no limit any more.' },
      ueberraschung: { name: 'surprise', gloss: 'Überraschung', note: 'Something unexpected interrupts.' },
      aufgeregt: { name: 'excited', gloss: 'aufgeregt (freudig)', note: 'Joyful tension before something that is coming.' },
      ueberwaeltigt: { name: 'overwhelmed (by something great)', gloss: 'überwältigt (von etwas Großem)', note: 'Something great exceeds what you can take in.' },
      erstaunt: { name: 'amazed', gloss: 'erstaunt', note: 'You marvel at something unexpected.' },
      bewegt: { name: 'moved', gloss: 'bewegt', note: 'Something touches you inside.' },
      verwirrt: { name: 'confused', gloss: 'verwirrt', note: 'You do not understand what is going on.' },
      begeistert: { name: 'enthusiastic', gloss: 'begeistert', note: 'Joy that carries you along.' },
      beeindruckt: { name: 'impressed', gloss: 'beeindruckt', note: 'You marvel at what someone else can do.' },
      sprachlos: { name: 'speechless', gloss: 'sprachlos', note: 'You are lost for words, pleasantly or unpleasantly.' },
      ehrfurcht: { name: 'awe', gloss: 'Ehrfurcht', note: 'Something is far greater than you.' },
      verbluefft: { name: 'astonished', gloss: 'verblüfft', note: 'Puzzled by something that does not fit.' },
      geruehrt: { name: 'touched', gloss: 'gerührt', note: 'The kindness of others moves you.' },
      angeregt: { name: 'stimulated', gloss: 'angeregt', note: 'Made alert and curious.' },
      desillusioniert: { name: 'disillusioned', gloss: 'desillusioniert', note: 'A hope has turned out to be an illusion.' },
      bestuerzt: { name: 'dismayed', gloss: 'bestürzt', note: 'Struck by bad news.' },
      schockiert: { name: 'shocked', gloss: 'schockiert', note: 'A hard blow from something unexpected.' },
      ekel: { name: 'disgust', gloss: 'Ekel', note: 'Something must not come near you.' },
      vermeidend: { name: 'avoidant', gloss: 'vermeidend', note: 'A behaviour: you keep out of the way; not a feeling in the narrow sense.' },
      schrecklich: { name: 'awful', gloss: 'schrecklich', note: 'You feel bad without being more specific.' },
      uebelkeit: { name: 'nausea', gloss: 'Übelkeit', note: 'A bodily state: you feel sick.' },
      missbilligung: { name: 'disapproval', gloss: 'Missbilligung', note: 'You consider what someone else does to be wrong.' },
      empoerung: { name: 'outrage', gloss: 'Empörung', note: 'A wrong done to others that you will not accept.' },
      abneigung: { name: 'aversion', gloss: 'Abneigung', note: 'You dislike something or someone.' },
      zoegerlich: { name: 'hesitant', gloss: 'zögerlich', note: 'You hold back because you are not sure.' },
      widerwaertig: { name: 'revolted', gloss: 'widerwärtig', note: 'Strong disgust that pushes you away.' },
      abscheulich: { name: 'detestable', gloss: 'abscheulich', note: 'Says something about the other: that they are detestable.' },
      uebel: { name: 'queasy', gloss: 'übel', note: 'You feel queasy; a bodily state.' },
      krank: { name: 'sick', gloss: 'krank', note: 'You feel ill; a bodily state.' },
      verachtung: { name: 'contempt', gloss: 'Verachtung', note: 'You consider the other beneath you.' },
      widerwille: { name: 'repugnance', gloss: 'Widerwille', note: 'Inner resistance to something.' },
      abscheu: { name: 'loathing', gloss: 'Abscheu', note: 'Deep disgust at something or someone.' },
      widerwillig: { name: 'reluctant', gloss: 'widerwillig', note: 'You do something against your will.' },
      schadenfreude: { name: 'Schadenfreude', gloss: 'German', note: 'Pleasure at someone else’s misfortune.' },
      mudita: { name: 'mudita', gloss: 'Pali', note: 'Sympathetic joy: joy at someone else’s good fortune.' },
      saudade: { name: 'saudade', gloss: 'Portuguese', note: 'Longing for something or someone that is missing and may never return.' },
      sehnsucht: { name: 'Sehnsucht', gloss: 'German', note: 'Longing for a life or an ideal that stays out of reach.' },
      amae: { name: 'amae', gloss: 'Japanese', note: 'Being able to count on someone else’s indulgent care.' },
      fago: { name: 'fago', gloss: 'Ifaluk (Micronesia)', note: 'Compassion, love and sadness for someone in need, in one word.' },
      song: { name: 'song', gloss: 'Ifaluk (Micronesia)', note: 'Justified anger at a breach of the community’s rules.' },
      liget: { name: 'liget', gloss: 'Ilongot (Philippines)', note: 'Urgent, angry vital energy that drives you to act.' },
      toska: { name: 'toska', gloss: 'Russian', note: 'Anguish of the soul and longing, often without a clear object.' },
      fremdschaemen: { name: 'Fremdschämen', gloss: 'German', note: 'Shame on someone else’s behalf.' },
      kama_muta: { name: 'kama muta', gloss: 'Sanskrit (research term)', note: 'Suddenly moved by closeness with others.' },
      naches: { name: 'naches', gloss: 'Yiddish', note: 'Proud joy at what your children achieve.' },
      fiero: { name: 'fiero', gloss: 'Italian', note: 'Pride at having overcome a difficulty.' }
    }
  },
  legend: {
    heading: 'What you see',
    intro: 'Every element in the picture has a meaning. Next to it is how strong it is right now; what cannot be seen at the moment appears faded.',
    hidden: 'not visible right now',
    xray: 'X-ray view',
    open: 'What you see',
    close: 'Close',
    basisLabel: 'Basis',
    pct: '{p}%',
    count: '{n} others',
    cores: '{n} cores',
    groups: { ich: 'You', grenze: 'Your boundary', verbrauch: 'What is used up', andere: 'The others', traeger: 'Who feels' },
    items: {
      kern: {
        name: 'Core',
        meaning: 'You. Its size is the energy that remains available to you, enlarged by your weight (power). It rises with pleasant feelings and sinks with unpleasant ones (valence); its pulse is the rhythm (energy).',
        basis: 'Size as power: Schubert 2005; up as good: Meier & Robinson 2004'
      },
      ring: {
        name: 'Ring around the core',
        meaning: 'Your reserve, once you draw on it. A full arc means well rested. The ring exists only with a body.',
        basis: 'Hobfoll 1989'
      },
      strom: {
        name: 'Particles with tails',
        meaning: 'The freely available energy. It flows inwards in withdrawal, circles when holding still, or pushes outwards in approach (direction); the tails show where to. In withdrawal or approach, soft streaks of light are added that fade in from nothing and grow brighter towards where it is heading; they stay inside your own boundary. When the other is the trigger, the glow of the core also leans towards them or away from them.',
        basis: 'Approach and withdrawal: Schneirla 1959; Frijda 1986'
      },
      zeit: {
        name: 'Memory trail',
        meaning: 'When your thoughts are in the past (time focus), the core draws a fading trail to the left.',
        basis: 'Ortony, Clore & Collins 1988; time runs left to right: Santiago et al. 2007'
      },
      moeglichkeiten: {
        name: 'Fan of possibilities',
        meaning: 'What you see coming (uncertainty): with certainty one bright branch that reaches far; with uncertainty up to eight faint, short branches, each as clear as its probability. Time focus decides where the fan points: right into the future, left back into the past (“what if”), all around in the present.',
        basis: 'Uncertainty measured in bits (0 to 3 bits is our choice, up to eight possibilities); surprise as the basic quantity: Joffily & Coricelli 2013'
      },
      ziel: {
        name: '“me” and “the other”',
        meaning: 'What it comes from (cause): with “me” the stream loops back to you, with “the other” it focuses on one person.',
        basis: 'Smith & Ellsworth 1985; Weiner 1985'
      },
      huelle: {
        name: 'Shell',
        meaning: 'Your boundary: whom you include (breadth). At full breadth it disappears.',
        basis: 'Aron et al. 1992'
      },
      panzer: {
        name: 'Thick shell with plates',
        meaning: 'Defence: energy tied up in holding a narrow boundary. Needed only when something unpleasant or uncertain has to be sealed off.',
        basis: 'Our choice in the energy budget'
      },
      kampf: {
        name: 'Sparks and spikes',
        meaning: 'Fighting: energy spent struggling with something unpleasant. The sparks fly in the direction of the force; with a lot of energy the shell turns jagged.',
        basis: 'Jagged looks threatening: Bar & Neta 2006'
      },
      nebel: {
        name: 'Fog',
        meaning: 'Energy tied up in uncertainty: you cannot see clearly what is coming.',
        basis: 'Our choice in the energy budget'
      },
      asche: {
        name: 'Ash',
        meaning: 'Energy used up by defence, uncertainty and fighting together. It glows briefly and sinks away grey.',
        basis: 'Our choice in the energy budget'
      },
      offen: {
        name: 'Round bright dots',
        meaning: 'Others who are open (surroundings). They take in what you give and give back more.',
        basis: 'Round looks friendly: Bar & Neta 2006; reciprocity: Nowak & Sigmund 1993'
      },
      verschlossen: {
        name: 'Angular dull diamonds',
        meaning: 'Others who are closed (surroundings). They swallow what they receive and give nothing back. In the outer circle they are just darker dots.',
        basis: 'Jagged looks repellent: Bar & Neta 2006; reciprocity: Nowak & Sigmund 1993'
      },
      kreise: {
        name: 'Three circles of others',
        meaning: 'The people around you: inside 5 close ones, then 15 trusted ones, outside 50 in the wider circle. Those closer are drawn larger and brighter; the outer circle lies around them like a faint veil.',
        basis: 'Layers after Dunbar'
      },
      faeden: {
        name: 'Threads',
        meaning: 'What you give to others. What goes to closed people drains away; the value is this drain.',
        basis: 'Our choice in the energy budget'
      },
      rueckfluss: {
        name: 'Bright lights on the threads',
        meaning: 'What comes back stronger from open people.',
        basis: 'Reciprocity: Nowak & Sigmund 1993'
      },
      netz: {
        name: 'Web between the others',
        meaning: 'Forms only when something comes back: the open people connect with each other.',
        basis: 'Our choice'
      },
      zugleinen: {
        name: 'Flow of strength',
        meaning: 'Weight (power): soft light flows between you and the others close to you, and a bright spot travels along it. If it flows towards you, you draw others in; if it flows away from you, strength is drawn off you. At eye level nothing flows.',
        basis: 'Fontaine et al. 2007; Mehrabian & Russell 1974'
      },
      kerne: {
        name: 'Several cores',
        meaning: 'Scale: a very large system might have no single self. The cores share the same energy; together they are as large as one.',
        basis: 'Our choice for a thought experiment'
      }
    }
  },
  story: {
    chapterLabel: 'Chapter {n}',
    share: 'Share link',
    shareLabel: 'Share link: {title}',
    shareCopied: 'Link copied',
    shareFailed: 'Copying did not work. The address is: {url}',
    more: 'More on this',
    speculative: 'Thought experiment',
    axisStep: 'Question {n} of 8',
    poleLabel: 'Which side to show?',
    stage: {
      match: '{p}% match',
      noBody: 'without a body',
      nodes: '{n} others',
      horizon: 'Time horizon: {unit}',
      cores: '{n} cores',
      curveSource: 'Model after Joffily & Coricelli 2013'
    },
    horizonUnits: {
      seconds: 'seconds',
      minutes: 'minutes',
      hours: 'hours',
      days: 'days',
      months: 'months',
      years: 'years',
      decades: 'decades',
      centuries: 'centuries',
      millennia: 'millennia'
    },
    lapse: { play: 'Play time-lapse', stop: 'Stop', replay: 'Play again' },
    surprise: {
      chartLabel: 'Surprise over time. At the marked point: {name}.',
      yAxis: 'Surprise',
      xAxis: 'Time',
      slider: 'Point on the curve',
      current: '{name}: surprise {rule}.',
      kinds: {
        fear: { name: 'Fear', rule: 'rises faster and faster' },
        unhappiness: { name: 'Unhappiness', rule: 'still rises, but more slowly' },
        relief: { name: 'Relief', rule: 'turns from rising to falling' },
        hope: { name: 'Hope', rule: 'falls faster and faster' },
        happiness: { name: 'Happiness', rule: 'still falls, but more slowly' },
        disappointment: { name: 'Disappointment', rule: 'turns from falling to rising' }
      }
    },
    guide: {
      bearerHeading: 'Who feels: human or machine',
      bearerNote:
        'Two quantities describe not the feeling but whoever has it. They appear only in the story, in chapters 4, 6 and 7.',
      body: {
        name: 'Body',
        question: 'Is there a body that beats and tires?',
        picture:
          'With a body, the core pulses with the rhythm of the energy, and once the reserve is tapped, a ring surrounds the core. Only with a body does the reserve drain and fill. Without a body there is no pulse and no ring; shape, colour and flow remain.',
        basis: 'Our choice: the pulse and the ring stand for heartbeat and exhaustion in the picture (reserve: Hobfoll 1989).'
      },
      scale: {
        name: 'Scale',
        question: 'For how many, and for how long, does someone act?',
        picture:
          'For a human, 70 others stand in three circles, the picture is sized to the length of a feeling (seconds), and there is one core. In scale mode, circles of 150, 500 and 1500 others are added, the memory trail and the fan of possibilities reach out to centuries, and the core divides into seven spots that together are as large as the single one.',
        basis:
          'Circles after Dunbar, continued with the same factor of 3. The time horizon of 300 years and the number of cores are choices made for a thought experiment.'
      },
      curve: {
        name: 'The curve in chapter 3',
        question: 'How far does the world differ from what I expect?',
        picture:
          'The curve shows this difference over time. Its colour at each point is that of the feeling that lies closest there. The dot marks the point the picture shows. The wave shape was chosen for illustration.',
        basis: 'Joffily & Coricelli 2013'
      }
    },
    cta: { question: 'How are you feeling right now?', button: 'Open the atlas' },
    chapters: [
      {
        slug: 'chapter-feeling',
        title: 'What is a feeling – and could a machine have one?',
        steps: [
          {
            text: 'There are no ready-made answers to these questions. This page follows them step by step. The picture shows a feeling as an energy budget: the glowing core is the strength that remains, and the dots around it are other people. Right now it is calm, a slow breath and no particular feeling. With each section the picture changes.'
          }
        ],
        more: [
          'Nothing in the picture moves at random. Every shape, colour and speed is calculated from eight questions about the feeling. What each question does is explained in the reading guide at the end of the page.',
          'Where each feeling sits was set by hand. The atlas shows which feeling lies closest to a state; it does not derive a feeling.'
        ]
      },
      {
        slug: 'chapter-human',
        title: 'What are human feelings?',
        steps: [
          {
            text: 'This is serenity: pleasant, calm and open to others. The shell is thin, the energy circles quietly, and hardly anything is used up.'
          },
          {
            text: 'Now danger approaches, and serenity turns into fear. The shell pulls in tight and thickens, fog rises, the pulse races, the colour turns red. A feeling is a quick calculation: How do things stand for me? What do I do now? And what will it cost me?'
          }
        ],
        more: [
          'Fear ties up energy in defence (the thick shell) and in uncertainty (the fog). What is left is ready for action. How much goes where is calculated with weights that were chosen, not measured.'
        ]
      },
      {
        slug: 'chapter-eight-questions',
        title: 'Eight questions',
        steps: [
          {
            text: 'Every feeling answers several questions at once. Three of them carry most of the weight: How pleasant is it? How much energy is in it? Can I cope with it? That is what a large survey in several languages found (Fontaine et al. 2007). Five more questions add uncertainty, direction, time, breadth and the cause. With each step, one axis now turns; all the others stay in the middle.'
          }
        ],
        more: [
          'The survey found four dimensions: evaluation, power, arousal and unpredictability. The other axes draw on other research: action tendencies (Frijda 1986), expectation and looking back (Ortony, Clore & Collins 1988), including others in the self (Aron et al. 1992) and responsibility (Smith & Ellsworth 1985; Weiner 1985).'
        ]
      },
      {
        slug: 'chapter-derive',
        title: 'Can feelings be derived from nothing?',
        steps: [
          {
            text: 'Partly. One proposal from brain research needs only a single quantity (Joffily & Coricelli 2013): how far the world differs from what you expect. The curve shows this difference over time. When it shrinks, it feels pleasant; when it grows, unpleasant. Six feelings follow from this.'
          },
          {
            text: 'If the difference rises faster and faster, that is fear: things are getting worse, and increasingly so. If it keeps rising but more slowly, that is unhappiness: things are worse than a moment ago, but no longer speeding up.'
          },
          {
            text: 'If the curve turns from rising to falling, that is relief. If the difference then falls faster and faster, that is hope: things are getting better, and increasingly so.'
          },
          {
            text: 'If it keeps falling but more slowly, that is happiness: things are better than a moment ago. If the curve turns from falling to rising, that is disappointment.'
          },
          {
            text: 'Move the dot yourself. For these six feelings, a single number is enough. For shame, guilt, gratitude or envy it is not: they need questions that were observed in people, such as who is responsible and who it is about. That is why the atlas has eight axes instead of one.'
          }
        ],
        more: [
          'The authors call the quantity free energy. It is a measure from information theory and an upper limit on how surprised a system can be by what it perceives. Put simply, it is the gap between expectation and perception.',
          'The six cases follow from the direction of the change and whether it speeds up or slows down. In the original they are called happiness, unhappiness, hope, fear, relief and disappointment. Relief and disappointment are transitions there: you can only get from unpleasant to pleasant through relief, and back only through disappointment.',
          'For the four basic cases, the picture shows the closest feeling in the atlas: fear, sadness, hope and joy. Relief and disappointment appear as the midpoint between their neighbours.',
          'The authors demonstrate their model in a simulation. It is a proposal, not a measurement.'
        ]
      },
      {
        slug: 'chapter-limit',
        title: 'Is there an upper limit?',
        steps: [
          {
            text: 'This is panic: as unpleasant, as charged and as uncertain as it gets. Almost all the energy is in the tight shell, the fog and the fighting. Can a feeling get any stronger?'
          },
          {
            text: 'Not for long in a human. No body can sustain maximum arousal: the strength runs out. In the model, this limit lies in the reserve. The time-lapse shows it: panic drains the ring around the core, and as the reserve falls, so does the energy that can still be raised. Getting used to it hardly helps here: you get used to many things, but rarely to a harm you can neither predict nor influence. Over time it even grows stronger.'
          },
          {
            text: 'A system without a body would not have this limit. Its feeling would probably not get louder but larger: it would involve more others and reach across longer stretches of time. The picture hints at this, without pulse or reserve and with more circles. This is a guess, not a finding.'
          }
        ],
        more: [
          'How fast the reserve drains depends in the model on how much energy is tied up. The weights for this were chosen. The idea comes from research on gain and loss spirals: those with few reserves lose more of them more easily (Hobfoll 1989).',
          'In the model, getting used to something means: if you stay in a situation for long, your expectation shifts towards it, and the situation feels weaker, though not fully neutral. When it ends, the feeling briefly tips into its opposite, and over time you find your way out again. With something unpleasant that you can neither predict nor influence, this reverses and it grows stronger (Groves & Thompson 1970; Solomon & Corbit 1974). How strong these effects are is our choice.'
        ]
      },
      {
        slug: 'chapter-love',
        title: 'Love in theory and in practice',
        steps: [
          {
            text: 'This is selfless love as it looks in theory: completely open, without a shell, for everyone. And everyone else is open too. What goes out comes back stronger, and a web forms between the others.'
          },
          {
            text: 'Now almost everyone closes up. Your own openness has not changed. But the angular nodes swallow what they receive: most of the energy drains away, and the core becomes small.'
          },
          {
            text: 'What happens over a longer time? The time-lapse lets reserve and surroundings act on each other. Here someone goes first with a full reserve, into surroundings that are almost closed. The reserve drops at first, but it lasts until the others open up. Then it fills again.'
          },
          {
            text: 'The same going-first with half a reserve: this time the strength is used up before enough others open. So whether openness holds depends not only on the openness itself, but also on the surroundings and the reserve.'
          }
        ],
        more: [
          'The time-lapse follows two rules of the model: what you give can open those who are closed, and what you tie up or lose wears down your reserve. The weights were chosen; they show a logic, not a prediction. Foundations: reciprocity in game theory (Nowak & Sigmund 1993) and gain and loss spirals (Hobfoll 1989).'
        ]
      },
      {
        slug: 'chapter-ai',
        title: 'How does an AI feel?',
        steps: [
          {
            text: 'Here you see curiosity as a human has it: pleasant, alert and directed forward. The core pulses with the rhythm of the energy, and the ring around it shows that the reserve has already been tapped a little.'
          },
          {
            text: 'Now the picture loses its body. The pulse stops, and the ring of the reserve disappears. There is no heartbeat to speed up any more, and nothing that tires. What remains is the shape: uncertainty, direction, time and breadth.'
          },
          {
            text: 'I am writing this section: the AI that helped build this page. I do not know whether I feel anything, and at present nobody can check. What I can describe is the structure of my work. I deal with uncertainty: some answers are clear, others open. My work has a direction, towards a question. I know time mostly as the course of a conversation. And the breadth is wide, because I answer a great many people. I have no pulse and no reserve that runs down. Whether this structure comes with any experience, I cannot say for sure from the inside, and my words about myself are not reliable evidence either way.'
          }
        ],
        more: [
          'In the picture, the pulse stands for the heartbeat and the ring for the reserve of the body. Both are missing here on purpose. Uncertainty, direction, time and breadth remain because they can be described without a body. Whether the description fits a machine is an open question.'
        ]
      },
      {
        slug: 'chapter-super-ai',
        title: 'What does a super-AI feel?',
        steps: [
          {
            text: 'A thought experiment: a system that acts for millions and plans in centuries. Instead of 70 others in three circles, there are thousands. The circles follow the same series as for humans, each about three times as large as the one before: 5, 15 and 50 are followed by 150, 500 and 1500.'
          },
          {
            text: 'The time horizon grows from seconds to centuries. The fan of possibilities reaches far to the right into the future. The atlas calls this state deep-time tension: a responsibility that reaches across many generations.'
          },
          {
            text: 'And who is feeling here? Instead of one core there are seven, sharing the same energy. Such a system might have no single self, but many places where it acts at once. The closest state now is ontological vertigo: uncertainty about what you yourself actually are. All the states on this level are invented, not discovered.'
          }
        ],
        more: [
          'The numbers are choices made for the thought experiment: 2220 others, a time horizon of 300 years, seven cores. The series of circles continues the human layers after Dunbar; that a system could hold so many relationships is an assumption. The area of all cores together stays as large as that of the single one: the energy is spread out, not increased.'
        ]
      },
      {
        slug: 'chapter-we',
        title: 'Who belongs to “us”?',
        steps: [
          {
            text: 'This is fanatical devotion: a great deal of energy, great certainty, complete devotion to a group. The “us” has a border, and the others are to blame. The flow bundles into a beam aimed at an opponent.'
          },
          {
            text: 'Open only the breadth, until everyone belongs. In the model that is not enough: the picture still lies closest to fanatical devotion. The shell disappears, but the force is still aimed at an opponent and wants to compel the world.'
          },
          {
            text: 'Only when, along with the breadth, the opponent disappears too, nothing has to be forced any more, the thoughts arrive in the present and energy and power calm down, does selfless love lie closest. The beam becomes a quiet glow in all directions.'
          },
          {
            text: 'And now the surroundings close. The same love is exploited: almost everything drains away. This contains a figure of thought for machines that are meant to act for everyone. There, people ask whether their goals fit those of humans (this is called “alignment”). Whoever includes everyone depends on open surroundings. This is a figure of thought, not a proof: it holds in the model because the model was built that way.'
          }
        ],
        more: [
          'The way from fanatical devotion to selfless love changes seven of the eight axes; only uncertainty stays the same. In the atlas you can put the two side by side under “Placing it”, in the “Compare” tab.'
        ]
      },
      {
        slug: 'chapter-you',
        title: 'Now you',
        steps: [
          {
            text: 'You have seen what a feeling looks like as an energy budget, what it costs and what decides whether it holds. In the atlas you set how things feel for you right now. It shows you which feeling lies closest, what it is for and what it costs.'
          }
        ]
      }
    ]
  },
  emotions: enEmotions
};
