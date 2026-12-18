import test from 'node:test';
import assert from 'node:assert/strict';
import { COLORS_DATA, SHAPES_DATA } from '../data/colorsAndShapes';
import {
  cycleItemIndex,
  evaluateItemQuizGuess,
  generateItemQuizRound,
  getColorItemSpeech,
  getColorQuizPromptSpeech,
  getShapeItemSpeech,
  getShapeQuizPromptSpeech,
} from './categoryLogic';

test('colors and shapes datasets have expected clean bilingual entries', () => {
  assert.equal(COLORS_DATA.length, 10);
  assert.equal(SHAPES_DATA.length, 8);
  assert.equal(COLORS_DATA[9].nameAr, 'أَسْوَد');
  assert.equal(COLORS_DATA[0].nameEn, 'Red');
  assert.equal(SHAPES_DATA[0].id, 'circle');
  assert.equal(SHAPES_DATA[7].id, 'oval');
});

test('cycleItemIndex wraps cleanly around colors and shapes lengths', () => {
  assert.equal(cycleItemIndex(0, -1, 10), 9);
  assert.equal(cycleItemIndex(9, 1, 10), 0);
  assert.equal(cycleItemIndex(0, -1, 8), 7);
  assert.equal(cycleItemIndex(7, 1, 8), 0);
});

test('color and shape speech helpers follow active language mode', () => {
  assert.deepEqual(getColorItemSpeech(COLORS_DATA[0], 'both'), [
    { text: 'أحمر', langCode: 'ar-SA' },
    { text: 'Red', langCode: 'en-US' },
  ]);
  assert.equal(
    getColorQuizPromptSpeech(COLORS_DATA[5], 'ar')[0].text,
    'أين اللون أزرق؟',
  );
  assert.equal(
    getColorQuizPromptSpeech(COLORS_DATA[5], 'en')[0].text,
    'Where is Blue?',
  );
  assert.deepEqual(getShapeItemSpeech(SHAPES_DATA[2], 'en'), [
    { text: 'Triangle', langCode: 'en-US' },
  ]);
  assert.equal(
    getShapeQuizPromptSpeech(SHAPES_DATA[4], 'ar')[0].text,
    'أين الشكل نجمة؟',
  );
});

test('generateItemQuizRound produces 4 unique choices and avoids previous target', () => {
  const seq = [0.22, 0.51, 0.81, 0.14, 0.67, 0.39];
  let idx = 0;
  const rng = () => seq[idx++ % seq.length];

  const round = generateItemQuizRound(8, 1, rng);
  assert.notEqual(round.targetIndex, 1);
  assert.equal(round.choices.length, 4);
  assert.equal(new Set(round.choices).size, 4);
  assert.ok(round.choices.includes(round.targetIndex));
});

test('evaluateItemQuizGuess increments stars once on correct guess', () => {
  const round = {
    targetIndex: 3,
    choices: [0, 2, 3, 5],
    solved: false,
    wrongIndices: [],
  };
  const wrong = evaluateItemQuizGuess(round, 2, 2);
  assert.equal(wrong.correct, false);
  assert.equal(wrong.nextStars, 2);
  assert.deepEqual(wrong.nextRound.wrongIndices, [2]);

  const right = evaluateItemQuizGuess(wrong.nextRound, 3, 2);
  assert.equal(right.correct, true);
  assert.equal(right.nextStars, 3);

  const dup = evaluateItemQuizGuess(right.nextRound, 3, 3);
  assert.equal(dup.nextStars, 3);
});
