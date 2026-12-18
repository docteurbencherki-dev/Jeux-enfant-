import test from 'node:test';
import assert from 'node:assert/strict';
import { ARABIC_LETTERS, ENGLISH_LETTERS } from '../data/letters';
import { COLOR_BY_ID } from '../data/numbers';
import {
  createInitialLetterColorMap,
  createShuffledLetterColorMap,
  cycleLetterIndex,
  evaluateLetterQuizGuess,
  generateLetterQuizRound,
  getLetterQuizPromptPhrases,
  getLetterSpeechPhrases,
  validateLetterColorMap,
} from './lettersLogic';

test('alphabet datasets contain all 28 Arabic and 26 English letters', () => {
  assert.equal(ARABIC_LETTERS.length, 28);
  assert.equal(ENGLISH_LETTERS.length, 26);
  assert.equal(ARABIC_LETTERS[0].glyph, 'أ');
  assert.equal(ARABIC_LETTERS[27].glyph, 'ي');
  assert.equal(ENGLISH_LETTERS[0].glyph, 'A');
  assert.equal(ENGLISH_LETTERS[25].glyph, 'Z');
});

test('cycleLetterIndex wraps cleanly for Arabic and English alphabets', () => {
  assert.equal(cycleLetterIndex(0, -1, 'ar'), 27);
  assert.equal(cycleLetterIndex(27, 1, 'ar'), 0);
  assert.equal(cycleLetterIndex(0, -1, 'en'), 25);
  assert.equal(cycleLetterIndex(25, 1, 'en'), 0);
});

test('validateLetterColorMap preserves valid custom colors and falls back safely', () => {
  const validated = validateLetterColorMap(
    { 'ar-0': 'purple', 'ar-5': 'invalid' },
    'ar',
  );
  assert.equal(validated['ar-0'], 'purple');
  assert.equal(validated['ar-5'], ARABIC_LETTERS[5].defaultColorId);
  assert.equal(Object.keys(validated).length, 28);

  const enFresh = validateLetterColorMap(null, 'en');
  assert.deepEqual(enFresh, createInitialLetterColorMap('en'));
});

test('createShuffledLetterColorMap assigns new valid colors to every letter', () => {
  const initial = createInitialLetterColorMap('en');
  const shuffled = createShuffledLetterColorMap(initial, 'en', () => 0.35);
  for (const letter of ENGLISH_LETTERS) {
    assert.ok(COLOR_BY_ID[shuffled[letter.id]]);
    assert.notEqual(shuffled[letter.id], initial[letter.id]);
  }
});

test('letter speech and quiz prompts use matching language codes', () => {
  const alif = ARABIC_LETTERS[0];
  const letterB = ENGLISH_LETTERS[1];
  assert.deepEqual(getLetterSpeechPhrases(alif), [
    { text: 'ألف', langCode: 'ar-SA' },
  ]);
  assert.deepEqual(getLetterSpeechPhrases(letterB), [
    { text: 'B', langCode: 'en-US' },
  ]);
  assert.equal(getLetterQuizPromptPhrases(alif)[0].text, 'أين حرف ألف؟');
  assert.equal(getLetterQuizPromptPhrases(letterB)[0].text, 'Where is letter B?');
});

test('generateLetterQuizRound produces 4 unique choices and avoids previous target', () => {
  const seq = [0.15, 0.45, 0.72, 0.08, 0.61, 0.33];
  let i = 0;
  const rng = () => seq[i++ % seq.length];

  const round = generateLetterQuizRound('ar', 0, rng);
  assert.notEqual(round.targetIndex, 0);
  assert.equal(round.choices.length, 4);
  assert.equal(new Set(round.choices).size, 4);
  assert.ok(round.choices.includes(round.targetIndex));
});

test('evaluateLetterQuizGuess awards star once on right guess and tracks wrong attempts', () => {
  const round = {
    script: 'en' as const,
    targetIndex: 2,
    choices: [0, 1, 2, 3],
    solved: false,
    wrongIndices: [],
  };

  const wrong = evaluateLetterQuizGuess(round, 1, 3);
  assert.equal(wrong.correct, false);
  assert.equal(wrong.nextStars, 3);
  assert.deepEqual(wrong.nextRound.wrongIndices, [1]);

  const right = evaluateLetterQuizGuess(wrong.nextRound, 2, 3);
  assert.equal(right.correct, true);
  assert.equal(right.nextStars, 4);

  const dup = evaluateLetterQuizGuess(right.nextRound, 2, 4);
  assert.equal(dup.nextStars, 4);
});
