import type { ReflectionCopy } from '@/model/reflection';
import type { Locale } from './config';

type Copy = ReflectionCopy & {
  nav: string;
  title: string;
  intro: string;
  abcPrompt: string;
  pause: string;
  find: string;
  map: string;
  step: string;
  choose: string;
  chooseHint: string;
  observe: string;
  observeHint: string;
  suggestions: string;
  suggestionsHint: string;
  allWords: string;
  otherWords: string;
  ownWord: string;
  unknown: string;
  none: string;
  context: string;
  contextHint: string;
  happened: string;
  matters: string;
  optional: string;
  summary: string;
  summaryHint: string;
  empty: string;
  summaryLabel: string;
  edit: string;
  copy: string;
  copied: string;
  copyFailed: string;
  finish: string;
  done: string;
  doneHint: string;
  reset: string;
  back: string;
  next: string;
  skip: string;
  privacy: string;
};

export const reflection: Record<Locale, Copy> = {
  de: {
    locale: 'de',
    nav: 'Kurz innehalten',
    title: 'Wie geht es dir gerade?',
    intro: 'Manchmal wissen wir sofort, was wir fühlen. Manchmal fehlen die Worte. Hier kannst du dir einen Moment Zeit nehmen.',
    abcPrompt: 'Ihr habt über Wohnungen, einen Park und eine Markthalle gesprochen. Was hat das Gespräch bei dir ausgelöst?',
    pause: 'Kurz innehalten',
    find: 'Ein Wort für mein Gefühl finden',
    map: 'Gefühlskarte erkunden',
    step: 'Schritt {step} von 4',
    choose: 'Was spürst du gerade?',
    chooseHint: 'Du kannst mehrere Wörter wählen. Vielleicht passt auch keins.',
    observe: 'Was bemerkst du gerade?',
    observeHint: 'Du kannst mehrere Antworten wählen oder ohne Auswahl weitergehen.',
    observations: { tense: 'Ich bin angespannt', tearful: 'Ich könnte weinen', smiling: 'Ich muss lächeln' },
    suggestions: 'Passt davon etwas für dich?',
    suggestionsHint: 'Das sind mögliche Wörter, keine Einschätzung darüber, was du fühlst. Du entscheidest, was passt.',
    allWords: 'Alle Wörter',
    otherWords: 'Weitere Wörter',
    feelings: { joy: 'Freude', sadness: 'Traurigkeit', anger: 'Wut', fear: 'Angst', calm: 'Ruhe', unease: 'Unruhe' },
    ownWord: 'Eigenes Wort eingeben',
    unknown: 'Ich weiß es nicht',
    none: 'Kein Wort passt',
    context: 'Was hat das Gefühl ausgelöst?',
    contextHint: 'Gab es einen Moment, an den du gerade denkst?',
    happened: 'Was ist passiert?',
    matters: 'Was ist dir dabei wichtig?',
    optional: 'freiwillig',
    summary: 'Deine Worte für diesen Moment',
    summaryHint: 'Hier steht nur, was du ausgewählt oder geschrieben hast. Du kannst den Text ändern.',
    empty: 'Du hast nichts ausgewählt oder geschrieben. Auch das ist in Ordnung.',
    summaryLabel: 'Dein Text',
    edit: 'Satz ändern',
    copy: 'Kopieren',
    copied: 'Dein Text wurde kopiert.',
    copyFailed: 'Automatisches Kopieren ging nicht. Markiere den Text und kopiere ihn selbst.',
    finish: 'Fertig',
    done: 'Du bist fertig.',
    doneHint: 'Deine Eingaben wurden hier gelöscht. Was du selbst kopiert hast, bleibt in deiner Zwischenablage.',
    reset: 'Neu anfangen',
    back: 'Zurück',
    next: 'Weiter',
    skip: 'Ohne Antwort weiter',
    privacy: 'Kein Konto nötig. Die Seite speichert oder teilt deine Eingaben nicht automatisch.',
    summaryFeelings: 'Ich spüre: {text}.',
    summaryUnknown: 'Ich weiß gerade nicht, was ich fühle.',
    summaryNone: 'Für mein Gefühl passt gerade keines der Wörter.',
    summaryObserved: 'Das habe ich bemerkt:\n{text}',
    summaryHappened: 'Daran denke ich:\n{text}',
    summaryMatters: 'Das ist mir wichtig:\n{text}'
  },
  en: {
    locale: 'en',
    nav: 'Take a moment',
    title: 'How are you feeling right now?',
    intro: 'Sometimes we know straight away how we feel. Sometimes the words don’t come. You can take a moment here.',
    abcPrompt: 'You talked about homes, a park and a market hall. What did that conversation bring up for you?',
    pause: 'Take a moment',
    find: 'Find a word for my feeling',
    map: 'Explore the feelings map',
    step: 'Step {step} of 4',
    choose: 'What are you feeling right now?',
    chooseHint: 'You can choose more than one word. Maybe none of them fit.',
    observe: 'What do you notice right now?',
    observeHint: 'You can choose more than one answer, or go on without choosing.',
    observations: { tense: 'I feel tense', tearful: 'I could cry', smiling: 'I can’t help smiling' },
    suggestions: 'Do any of these fit for you?',
    suggestionsHint: 'These are possible words, not an assessment of how you feel. You decide what fits.',
    allWords: 'All words',
    otherWords: 'Other words',
    feelings: { joy: 'Joy', sadness: 'Sadness', anger: 'Anger', fear: 'Fear', calm: 'Calm', unease: 'Unease' },
    ownWord: 'Enter your own word',
    unknown: 'I don’t know',
    none: 'None of the words fit',
    context: 'What brought on the feeling?',
    contextHint: 'Was there a moment you’re thinking about right now?',
    happened: 'What happened?',
    matters: 'What matters to you about it?',
    optional: 'optional',
    summary: 'Your words for this moment',
    summaryHint: 'This only includes what you chose or wrote. You can change the text.',
    empty: 'You didn’t choose or write anything. That’s OK too.',
    summaryLabel: 'Your text',
    edit: 'Edit my words',
    copy: 'Copy',
    copied: 'Your text was copied.',
    copyFailed: 'Copying didn’t work. Select the text and copy it yourself.',
    finish: 'Done',
    done: 'You’re done.',
    doneHint: 'Your answers have been cleared from this page. Anything you copied stays in your clipboard.',
    reset: 'Start over',
    back: 'Back',
    next: 'Continue',
    skip: 'Continue without answering',
    privacy: 'No account needed. This page doesn’t automatically save or share your answers.',
    summaryFeelings: 'I feel: {text}.',
    summaryUnknown: 'I’m not sure what I feel right now.',
    summaryNone: 'None of the words fit how I feel right now.',
    summaryObserved: 'Here’s what I noticed:\n{text}',
    summaryHappened: 'Here’s what I’m thinking about:\n{text}',
    summaryMatters: 'Here’s what matters to me:\n{text}'
  }
};
