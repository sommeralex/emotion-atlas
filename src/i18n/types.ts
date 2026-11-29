import type { Key } from '@/model/model';

export interface EmotionText {
  name: string;
  tag: string;
  feeling: string;
  fn: string;
  lever: string;
}
export type EmotionTexts = Record<string, EmotionText>;

export interface AxisText {
  name: string;
  question: string;
  left: string;
  mid: string;
  right: string;
  /** fünf Stufen in Worten, von links nach rechts */
  levels: [string, string, string, string, string];
  /** was die Achse im Bild bewirkt */
  picture: string;
  /** worauf sie sich in der Forschung stützt */
  basis: string;
}

export interface ExperimentText {
  title: string;
  axis: string;
  steps: Array<{ title: string; text: string }>;
}

export interface Dictionary {
  meta: { title: string; description: string };
  header: { kicker: string; title: string; guideOpen: string; guideClose: string; soundOn: string; soundOff: string };
  theme: { label: string; light: string; dark: string; auto: string };
  language: { label: string; names: Record<string, string> };
  guide: {
    heading: string;
    intro: string;
    sourcesHeading: string;
    sources: string[];
    assumptionsHeading: string;
    assumptions: string[];
    basisLabel: string;
  };
  layers: Record<'1' | '2' | '3', { name: string; note: string }>;
  catalog: { heading: string };
  stage: {
    nearest: string;
    similarity: string;
    intensity: string;
    intensityLevels: [string, string, string, string];
    reserveGrows: string;
    reserveShrinks: string;
    reserveHolds: string;
    introTitle: string;
    introText: string;
    canvasSelf: string;
    canvasOther: string;
    canvasLabel: string;
  };
  budget: {
    heading: string;
    returns: string;
    inPicture: string;
    parts: Record<'shell' | 'fog' | 'fight' | 'leak' | 'avail', { label: string; picture: string }>;
  };
  details: { feeling: string; fn: string; lever: string; speculative: string };
  controls: { heading: string; showAll: string; showCore: string; contextHeading: string; contextNote: string };
  axes: Record<Key, AxisText>;
  lapse: {
    heading: string;
    run: string;
    stop: string;
    text: string;
    scenarios: Record<'voll' | 'halb' | 'wut', string>;
    chartLabel: string;
    up: string;
    race: string;
    down: string;
    even: string;
  };
  experiments: { heading: string; play: string; pause: string; resume: string; items: Record<string, ExperimentText> };
  locate: {
    heading: string;
    tabs: Record<'profil' | 'rad' | 'karte' | 'tabelle' | 'vergleich', { label: string; hint: string }>;
    example: string;
    horizontal: string;
    vertical: string;
    tableEmotion: string;
    tableFn: string;
    wheel: { quadrants: [string, string, string, string]; rings: [string, string, string] };
    compare: {
      first: string;
      second: string;
      mostly: string;
      none: string;
      distance: string;
      closeWarning: string;
    };
  };
  emotions: EmotionTexts;
}
