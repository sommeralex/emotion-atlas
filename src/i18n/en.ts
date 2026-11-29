import type { Dictionary } from './types';
import { enEmotions } from './en-emotions';

export const en: Dictionary = {
  meta: {
    title: 'Emotion Atlas 2.0',
    description:
      'A model to try out: eight questions place every feeling and show what it costs, when it tips over, and how an artificial intelligence might place feelings.'
  },
  header: {
    kicker: 'Eight axes, two contexts',
    title: 'Emotion Atlas 2.0',
    guideOpen: 'How to read the picture',
    guideClose: 'Close the guide',
    soundOn: 'Sound on',
    soundOff: 'Sound off'
  },
  theme: { label: 'Colour scheme', light: 'Light', dark: 'Dark', auto: 'Automatic' },
  language: { label: 'Language', names: { de: 'Deutsch', en: 'English' } },
  guide: {
    heading: 'Each axis has exactly one effect in the picture',
    intro:
      'The picture shows an energy budget. The core is the energy you have left; the ring around it is your reserve, once you start drawing on it. The shell, the fog and the ash show where energy is tied up and used up. The threads show what goes out to others and whether it comes back. Nothing moves at random: every shape, colour and speed is calculated from the sliders.',
    sourcesHeading: 'What the visual language is based on',
    sources: [
      'Brightness is experienced as pleasant, saturation as arousing (Valdez & Mehrabian 1994).',
      'Hue is set by valence and energy together: happy is seen as yellow, sad as blue, angry as red (Palmer et al. 2013). The colour of a feeling is therefore its direction on the wheel.',
      'Angular shapes feel threatening, round ones friendly (Bar & Neta 2006).',
      'Height and size are read as power (Schubert 2005).',
      'Up and bright stand for good, sinking for loss (Meier & Robinson 2004). Time is imagined from left to right (Santiago et al. 2007).',
      'The tempo ranges from calm breathing (0.1 Hz) to a fast pulse (1.8 Hz) and stays below the 3 Hz flicker limit.',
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
    basisLabel: 'Basis'
  },
  layers: {
    '1': { name: 'Basic feelings', note: 'States that any organism with a body and goals knows.' },
    '2': { name: 'Social & transpersonal', note: 'States that require others or a larger whole.' },
    '3': {
      name: 'Synthetic',
      note: 'Speculative: imagined states of artificial systems. Not testable, partly human feelings scaled up.'
    }
  },
  catalog: { heading: 'Catalogue ({count})' },
  stage: {
    nearest: 'closest match',
    similarity: '{p}% match, then {name} ({p2}%)',
    intensity: 'Intensity: {level}',
    intensityLevels: ['weak', 'moderate', 'strong', 'very strong'],
    reserveGrows: 'Reserve growing',
    reserveShrinks: 'Reserve shrinking',
    reserveHolds: 'Reserve holding',
    introTitle: 'How are you right now?',
    introText:
      'Use the sliders to set how it feels to you. The atlas shows which feeling lies closest. Or pick a feeling from the catalogue.',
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
      fight: { label: 'Fighting', picture: 'sparks, then ash' },
      leak: { label: 'Draining', picture: 'threads to closed people' },
      avail: { label: 'Available', picture: 'core and stream' }
    }
  },
  details: {
    feeling: 'How it feels',
    fn: 'What it is for',
    lever: 'Lever',
    speculative: 'Speculative'
  },
  controls: {
    heading: 'State',
    showAll: 'Show all 8 axes',
    showCore: 'Show only the 4 main axes',
    contextHeading: 'Context',
    contextNote: 'Not part of the feeling, but decisive for its balance.'
  },
  axes: {
    V: {
      name: 'Valence',
      question: 'Does it feel unpleasant or pleasant?',
      left: 'unpleasant',
      mid: 'mixed',
      right: 'pleasant',
      levels: ['very unpleasant', 'rather unpleasant', 'mixed', 'rather pleasant', 'very pleasant'],
      picture:
        'Brightness: dark to light. Together with energy it also sets the hue: charged and unpleasant turns red, calm and unpleasant blue, charged and pleasant gold, calm and pleasant blue-green.',
      basis: 'Russell 1980; Fontaine et al. 2007'
    },
    E: {
      name: 'Energy',
      question: 'How much energy is involved?',
      left: 'empty',
      mid: 'awake',
      right: 'highly charged',
      levels: ['empty', 'calm', 'awake', 'charged', 'highly charged'],
      picture: 'Tempo of the pulse (from calm breathing to a fast heartbeat), saturation of the colour and number of particles.',
      basis: 'Russell 1980; Fontaine et al. 2007'
    },
    M: {
      name: 'Power',
      question: 'Am I up to this?',
      left: 'at its mercy',
      mid: 'up to it',
      right: 'superior',
      levels: ['at its mercy', 'outmatched', 'up to it', 'strong', 'superior'],
      picture:
        'Height and relative size: whoever feels at the mercy of things sits low beneath large others. Whoever feels superior sits high above small ones. In the middle, people meet at eye level.',
      basis: 'Fontaine et al. 2007; Mehrabian & Russell 1974'
    },
    H: {
      name: 'Uncertainty',
      question: 'Do I know how it will turn out?',
      left: 'certain',
      mid: 'open',
      right: 'completely uncertain',
      levels: ['certain', 'fairly certain', 'open', 'uncertain', 'completely uncertain'],
      picture:
        'Order of the shape: at 0 a calm circle, at 100 waves that do not fit together overlap. Plus fog and scattered paths.',
      basis: 'Fontaine et al. 2007; Smith & Ellsworth 1985'
    },
    A: {
      name: 'Direction',
      question: 'Where is the force aimed?',
      left: 'inward (accept)',
      mid: 'balanced',
      right: 'outward (change)',
      levels: ['fully inward', 'rather inward', 'balanced', 'rather outward', 'fully outward'],
      picture: 'Flow of the particles: inward, circling or outward. Direction does not colour, so that courage and anger do not look alike.',
      basis: 'Frijda 1986'
    },
    T: {
      name: 'Time focus',
      question: 'Where are my thoughts?',
      left: 'past',
      mid: 'now',
      right: 'future',
      levels: ['past', 'rather back', 'now', 'rather ahead', 'future'],
      picture: 'The core moves off centre: to the left with solid afterimages, to the right with dashed previews.',
      basis: 'Ortony, Clore & Collins 1988'
    },
    B: {
      name: 'Breadth',
      question: 'Who is this about for me?',
      left: 'only me',
      mid: 'us',
      right: 'everyone',
      levels: ['only me', 'you and me', 'us', 'many', 'everyone'],
      picture: 'Radius of the shell across the circles of others (5, 15, 50). The narrower, the thicker the armour; at 100 there is no shell left.',
      basis: 'Aron et al. 1992'
    },
    C: {
      name: 'Cause',
      question: 'What is it down to?',
      left: 'me',
      mid: 'circumstances',
      right: 'the other',
      levels: ['me', 'rather me', 'circumstances', 'rather the other', 'the other'],
      picture: 'On the left the stream loops back to the core, in the middle it scatters, on the right it focuses on one other person.',
      basis: 'Smith & Ellsworth 1985; Weiner 1985'
    },
    R: {
      name: 'Surroundings',
      question: 'How open are the others?',
      left: 'closed',
      mid: 'mixed',
      right: 'open',
      levels: ['closed', 'rather closed', 'mixed', 'rather open', 'open'],
      picture: 'Open nodes are round and bright and give back more. Closed ones are angular and dull and swallow what they get.',
      basis: 'Reciprocity in game theory (Nowak & Sigmund 1993)'
    },
    K: {
      name: 'Reserve',
      question: 'How much strength do I have left?',
      left: 'exhausted',
      mid: 'half full',
      right: 'rested',
      levels: ['exhausted', 'low', 'half full', 'well filled', 'rested'],
      picture:
        'A ring around the core once the reserve is being drawn on. As the reserve sinks, less energy can be raised: pulse, colour and particles weaken. In the time-lapse it is the quantity that builds up and drains.',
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
    chartLabel: 'Course of reserve and surroundings',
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
          { title: 'Sadness', text: 'The same pain, but the force sinks inward: blue, slow, with afterimages of the past.' }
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
    heading: 'Placing it: where does this feeling sit among the others?',
    tabs: {
      profil: {
        label: 'Profile',
        hint: 'All eight axes at once. Each dot is a feeling; the ring is the state you have set. The line connects its eight values.'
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
    }
  },
  emotions: enEmotions
};
