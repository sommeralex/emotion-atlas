export const FEELINGS = ['joy', 'sadness', 'anger', 'fear', 'calm', 'unease'] as const;
export type Feeling = (typeof FEELINGS)[number];
export const OBSERVATIONS = ['tense', 'tearful', 'smiling'] as const;
export type Observation = (typeof OBSERVATIONS)[number];

const SUGGESTIONS: Record<Observation, readonly Feeling[]> = {
  tense: ['unease', 'fear', 'anger'],
  tearful: ['sadness', 'joy'],
  smiling: ['joy', 'calm']
};

export function suggestFeelings(observations: readonly Observation[]): Feeling[] {
  return [...new Set(observations.flatMap((id) => SUGGESTIONS[id]))];
}

export type ReflectionInput = {
  feelings: readonly Feeling[];
  ownWord: string;
  answer: 'unknown' | 'none' | null;
  observations: readonly Observation[];
  happened: string;
  matters: string;
};

export type ReflectionCopy = {
  locale: string;
  feelings: Record<Feeling, string>;
  observations: Record<Observation, string>;
  summaryFeelings: string;
  summaryUnknown: string;
  summaryNone: string;
  summaryObserved: string;
  summaryHappened: string;
  summaryMatters: string;
};

export function composeReflection(input: ReflectionInput, copy: ReflectionCopy): string {
  const format = (template: string, text: string) => template.replace('{text}', () => text);
  const list = (values: string[]) => new Intl.ListFormat(copy.locale, { style: 'long', type: 'conjunction' }).format(values);
  const selected = [...new Set(input.feelings.map((id) => copy.feelings[id]).concat(input.ownWord.trim()).filter(Boolean))];
  const lines: string[] = [];
  if (input.answer === 'unknown') lines.push(copy.summaryUnknown);
  else if (input.answer === 'none') lines.push(copy.summaryNone);
  else if (selected.length) lines.push(format(copy.summaryFeelings, list(selected)));
  if (input.observations.length) lines.push(format(copy.summaryObserved, list([...new Set(input.observations.map((id) => copy.observations[id]))])));
  if (input.happened.trim()) lines.push(format(copy.summaryHappened, input.happened.trim()));
  if (input.matters.trim()) lines.push(format(copy.summaryMatters, input.matters.trim()));
  return lines.join('\n\n');
}
