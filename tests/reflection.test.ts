import { describe, expect, it } from 'vitest';
import { reflection } from '../src/i18n/reflection';
import { composeReflection, suggestFeelings, type ReflectionInput } from '../src/model/reflection';

const empty: ReflectionInput = {
  feelings: [], ownWord: '', answer: null, observations: [], happened: '', matters: ''
};

describe('reflection', () => {
  it('does not infer an answer when nothing was entered', () => {
    expect(composeReflection(empty, reflection.de)).toBe('');
    expect(composeReflection({ ...empty, happened: '  ', matters: '  ' }, reflection.en)).toBe('');
  });

  it('offers possibilities without putting the suggested feelings into the text', () => {
    expect(suggestFeelings(['tense', 'tearful', 'smiling'])).toEqual(['unease', 'fear', 'anger', 'sadness', 'joy', 'calm']);
    const text = composeReflection({ ...empty, observations: ['tense'] }, reflection.de);
    expect(text).toContain('Ich bin angespannt');
    expect(text).not.toMatch(/Angst|Wut|Unruhe/);
  });

  it('includes multiple selected feelings, an own word and optional notes without rewriting what was entered', () => {
    const text = composeReflection({ ...empty, feelings: ['joy', 'calm'], ownWord: 'Erleichterung', happened: '$& <ein Treffen>', matters: 'Zeit.' }, reflection.de);
    expect(text).toContain('Freude, Ruhe und Erleichterung');
    expect(text).toContain('$& <ein Treffen>');
    expect(text).toContain('Zeit.');
  });

  it('distinguishes not knowing from none of the terms fitting', () => {
    expect(composeReflection({ ...empty, answer: 'unknown' }, reflection.en)).toBe(reflection.en.summaryUnknown);
    expect(composeReflection({ ...empty, answer: 'none' }, reflection.en)).toBe(reflection.en.summaryNone);
  });
});
