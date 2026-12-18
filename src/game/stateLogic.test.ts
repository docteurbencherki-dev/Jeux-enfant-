import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialColorMap,
  createShuffledColorMap,
  cycleNumberIndex,
  evaluateQuizGuess,
  formatNumberDigit,
  generateQuizRound,
  getColorSpeechPhrases,
  getNextColorId,
  getQuizPromptPhrases,
  getSpeechPhrases,
  validateColorMap,
} from './stateLogic';
import { COLOR_BY_ID, NUMBER_COLORS, NUMBERS_DATA } from '../data/numbers';

test('formatNumberDigit renders western and eastern Arabic digits 0 to 9', () => {
  assert.equal(formatNumberDigit(0, 'western'), '0');
  assert.equal(formatNumberDigit(9, 'western'), '9');
  assert.equal(formatNumberDigit(0, 'eastern'), '٠');
  assert.equal(formatNumberDigit(5, 'eastern'), '٥');
  assert.equal(formatNumberDigit(9, 'eastern'), '٩');
});

test('cycleNumberIndex wraps cleanly around 0..9', () => {
  assert.equal(cycleNumberIndex(0, -1), 9);
  assert.equal(cycleNumberIndex(9, 1), 0);
  assert.equal(cycleNumberIndex(4, 1), 5);
  assert.equal(cycleNumberIndex(4, -1), 3);
});

test('getNextColorId cycles through every palette color and wraps', () => {
  const first = NUMBER_COLORS[0].id;
  const second = NUMBER_COLORS[1].id;
  const last = NUMBER_COLORS[NUMBER_COLORS.length - 1].id;
  assert.equal(getNextColorId(first), second);
  assert.equal(getNextColorId(last), first);
  assert.equal(getNextColorId('unknown-color'), first);
});

test('validateColorMap preserves valid custom colors and falls back safely', () => {
  const validated = validateColorMap({
    '0': 'purple',
    '3': 'not-a-color',
    '9': 'blue',
  });
  assert.equal(validated[0], 'purple');
  assert.equal(validated[3], NUMBERS_DATA[3].defaultColorId);
  assert.equal(validated[9], 'blue');
  assert.equal(Object.keys(validated).length, 10);

  const fromNull = validateColorMap(null);
  assert.deepEqual(fromNull, createInitialColorMap());
});

test('createShuffledColorMap assigns a new valid color to every digit', () => {
  const initial = createInitialColorMap();
  const shuffled = createShuffledColorMap(initial, () => 0.42);
  for (const entry of NUMBERS_DATA) {
    assert.ok(COLOR_BY_ID[shuffled[entry.digit]]);
    assert.notEqual(shuffled[entry.digit], initial[entry.digit]);
  }
});

test('getSpeechPhrases returns Arabic, English, or bilingual order accurately', () => {
  const three = NUMBERS_DATA[3];
  assert.deepEqual(getSpeechPhrases(three, 'ar'), [
    { text: 'ثلاثة', langCode: 'ar-SA' },
  ]);
  assert.deepEqual(getSpeechPhrases(three, 'en'), [
    { text: 'Three', langCode: 'en-US' },
  ]);
  assert.deepEqual(getSpeechPhrases(three, 'both'), [
    { text: 'ثلاثة', langCode: 'ar-SA' },
    { text: 'Three', langCode: 'en-US' },
  ]);
});

test('color and quiz speech helpers follow active language mode', () => {
  const red = COLOR_BY_ID.coral;
  const seven = NUMBERS_DATA[7];
  assert.equal(getColorSpeechPhrases(red, 'both').length, 2);
  assert.equal(getColorSpeechPhrases(red, 'ar')[0].langCode, 'ar-SA');
  assert.equal(getQuizPromptPhrases(seven, 'en')[0].text, 'Where is number Seven?');
  assert.equal(getQuizPromptPhrases(seven, 'ar')[0].text, 'أين الرقم سبعة؟');
});

test('generateQuizRound produces 4 unique digits including target and avoids repeat target', () => {
  const seq = [0.2, 0.5, 0.1, 0.8, 0.3, 0.7, 0.4, 0.9];
  let idx = 0;
  const rng = () => seq[idx++ % seq.length];

  const round = generateQuizRound(2, rng);
  assert.notEqual(round.targetDigit, 2);
  assert.equal(round.choices.length, 4);
  assert.equal(new Set(round.choices).size, 4);
  assert.ok(round.choices.includes(round.targetDigit));
  assert.equal(round.solved, false);
});

test('evaluateQuizGuess tracks wrong attempts and increments stars once on correct guess', () => {
  const round = {
    targetDigit: 5,
    choices: [1, 3, 5, 8],
    solved: false,
    wrongDigits: [],
  };

  const wrong = evaluateQuizGuess(round, 3, 4);
  assert.equal(wrong.correct, false);
  assert.equal(wrong.nextStars, 4);
  assert.deepEqual(wrong.nextRound.wrongDigits, [3]);

  const right = evaluateQuizGuess(wrong.nextRound, 5, wrong.nextStars);
  assert.equal(right.correct, true);
  assert.equal(right.nextStars, 5);
  assert.equal(right.nextRound.solved, true);

  // Tapping again after solved must not double-award stars
  const repeat = evaluateQuizGuess(right.nextRound, 5, right.nextStars);
  assert.equal(repeat.nextStars, 5);
});
