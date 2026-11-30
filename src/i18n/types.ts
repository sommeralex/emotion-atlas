import type { Key } from '@/model/model';
import type { HorizonUnit } from '@/model/scale';
import type { SurpriseKind } from '@/model/surprise';
import type { SceneElement } from '@/model/scene';
import type { LegendGroup } from '@/model/legend';
import type { Bearer } from '@/model/bearer';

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

/** Eine Größe, die nicht das Gefühl beschreibt, sondern den, der es hat (Körper, Maßstab) */
export interface BearerText {
  name: string;
  question: string;
  picture: string;
  basis: string;
}

export interface StoryChapterText {
  /** Anker in der Adresse, z. B. kapitel-liebe (nur a–z, 0–9, Bindestrich) */
  slug: string;
  title: string;
  /** ein Text je Schritt; Achsenschritte in Kapitel 2 nehmen ihren Text aus dict.axes */
  steps: Array<{ text: string }>;
  /** Vertiefung hinter „Mehr dazu“ */
  more?: string[];
}

export interface StoryText {
  chapterLabel: string;
  share: string;
  shareLabel: string;
  shareCopied: string;
  shareFailed: string;
  more: string;
  speculative: string;
  axisStep: string;
  poleLabel: string;
  stage: {
    match: string;
    noBody: string;
    nodes: string;
    horizon: string;
    cores: string;
    curveSource: string;
  };
  horizonUnits: Record<HorizonUnit, string>;
  lapse: { play: string; stop: string; replay: string };
  surprise: {
    chartLabel: string;
    yAxis: string;
    xAxis: string;
    slider: string;
    current: string;
    kinds: Record<SurpriseKind, { name: string; rule: string }>;
  };
  guide: {
    bearerHeading: string;
    bearerNote: string;
    body: BearerText;
    scale: BearerText;
    curve: BearerText;
  };
  cta: { question: string; button: string };
  chapters: StoryChapterText[];
}

export interface Dictionary {
  meta: { title: string; description: string };
  header: { kicker: string; title: string; guideOpen: string; guideClose: string; soundOn: string; soundOff: string };
  nav: { label: string; story: string; atlas: string; atlasTitle: string };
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
    /** wie die Elemente zusammenspielen */
    rulesHeading: string;
    rules: string[];
    /** Gewöhnung: kein eigenes Element, sondern das Empfundene statt des Eingestellten */
    habit: BearerText;
  };
  layers: Record<'1' | '2' | '3', { name: string; note: string }>;
  catalog: { heading: string };
  /** Reiter des Atlas: Die Bühne bleibt sichtbar, die Werkzeuge daneben bzw. darunter wechseln */
  tools: {
    label: string;
    tabs: Record<'achsen' | 'umstaende' | 'ablaeufe' | 'katalog' | 'verortung' | 'lesen', string>;
    stageSmaller: string;
    stageLarger: string;
  };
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
    habit: string;
    up: string;
    race: string;
    down: string;
    even: string;
  };
  experiments: { heading: string; play: string; pause: string; resume: string; items: Record<string, ExperimentText> };
  locate: {
    heading: string;
    tabs: Record<'profil' | 'rad' | 'karte' | 'tabelle' | 'vergleich' | 'bilanz', { label: string; hint: string }>;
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
    balance: {
      xAxis: string;
      yAxis: string;
      zeroLine: string;
      quadrants: [string, string, string, string];
      /** Beschreibung eines Punkts: {name}, {breadth}, {valence}, {net} */
      pointTitle: string;
    };
  };
  /** Muster zum Zusammensetzen, damit kein Satzteil im Code geklebt wird */
  format: {
    percent: string;
    nameValue: string;
    labeled: string;
    pair: string;
    levelValue: string;
    axisArrow: string;
  };
  /** Wer fühlt: Träger mit ihrer Kapazität (src/model/bearer.ts) */
  bearers: {
    heading: string;
    note: string;
    names: Record<Bearer, string>;
    descriptions: Record<Bearer, string>;
    status: { begrenzt: string; nicht: string };
    limits: Record<'B' | 'T' | 'C', string>;
    limited: string;
  };
  /** Legende: jedes Element im Bild mit Bedeutung und Grundlage */
  legend: {
    heading: string;
    intro: string;
    hidden: string;
    xray: string;
    open: string;
    close: string;
    basisLabel: string;
    pct: string;
    count: string;
    cores: string;
    groups: Record<LegendGroup, string>;
    items: Record<SceneElement, { name: string; meaning: string; basis: string }>;
  };
  story: StoryText;
  emotions: EmotionTexts;
}
