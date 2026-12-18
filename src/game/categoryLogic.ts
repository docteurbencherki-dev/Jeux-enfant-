import {
  COLORS_DATA,
  SHAPES_DATA,
  getBilingualPhrases,
  type ColorEntry,
  type ShapeEntry,
} from '../data/colorsAndShapes';
import type { LanguageMode } from '../data/numbers';
import {
  formatPromptAr,
  formatPromptEn,
  type PlayerProfile,
} from './players.ts';
import type { SpeechPhrase } from './stateLogic';

export interface ItemQuizRound {
  targetIndex: number;
  choices: number[];
  solved: boolean;
  wrongIndices: number[];
}

export function cycleItemIndex(
  current: number,
  delta: number,
  length: number,
): number {
  return (((current + delta) % length) + length) % length;
}

export function generateItemQuizRound(
  length: number,
  previousTarget: number | null,
  rng: () => number = Math.random,
): ItemQuizRound {
  const candidates = Array.from({ length }, (_, idx) => idx).filter(
    (idx) => idx !== previousTarget,
  );
  const pick = Math.min(
    candidates.length - 1,
    Math.max(0, Math.floor(rng() * candidates.length)),
  );
  const targetIndex = candidates[pick];

  const pool = Array.from({ length }, (_, idx) => idx).filter(
    (idx) => idx !== targetIndex,
  );

  const choices: number[] = [targetIndex];
  while (choices.length < 4 && pool.length > 0) {
    const idx = Math.min(
      pool.length - 1,
      Math.max(0, Math.floor(rng() * pool.length)),
    );
    choices.push(pool.splice(idx, 1)[0]);
  }

  for (let i = choices.length - 1; i > 0; i -= 1) {
    const j = Math.min(i, Math.max(0, Math.floor(rng() * (i + 1))));
    const tmp = choices[i];
    choices[i] = choices[j];
    choices[j] = tmp;
  }

  return {
    targetIndex,
    choices,
    solved: false,
    wrongIndices: [],
  };
}

export function evaluateItemQuizGuess(
  round: ItemQuizRound,
  guessedIndex: number,
  currentStars: number,
): {
  correct: boolean;
  nextRound: ItemQuizRound;
  nextStars: number;
} {
  if (round.solved) {
    return { correct: true, nextRound: round, nextStars: currentStars };
  }
  if (guessedIndex === round.targetIndex) {
    return {
      correct: true,
      nextRound: { ...round, solved: true },
      nextStars: currentStars + 1,
    };
  }
  const wrongIndices = round.wrongIndices.includes(guessedIndex)
    ? round.wrongIndices
    : [...round.wrongIndices, guessedIndex];
  return {
    correct: false,
    nextRound: { ...round, wrongIndices },
    nextStars: currentStars,
  };
}

export function getColorItemSpeech(
  entry: ColorEntry,
  lang: LanguageMode,
): SpeechPhrase[] {
  return getBilingualPhrases(entry.nameArPlain, entry.nameEn, lang);
}

export function getColorQuizPromptSpeech(
  entry: ColorEntry,
  lang: LanguageMode,
  player?: PlayerProfile,
): SpeechPhrase[] {
  if (lang === 'ar') {
    return [{ text: formatPromptAr('أين اللون', entry.nameArPlain, player), langCode: 'ar-SA' }];
  }
  if (lang === 'en') {
    return [{ text: formatPromptEn('Where is', entry.nameEn, player), langCode: 'en-US' }];
  }
  return [
    { text: formatPromptAr('أين اللون', entry.nameArPlain, player), langCode: 'ar-SA' },
    { text: formatPromptEn('Where is', entry.nameEn, player), langCode: 'en-US' },
  ];
}

export function getShapeItemSpeech(
  entry: ShapeEntry,
  lang: LanguageMode,
): SpeechPhrase[] {
  return getBilingualPhrases(entry.nameArPlain, entry.nameEn, lang);
}

export function getShapeQuizPromptSpeech(
  entry: ShapeEntry,
  lang: LanguageMode,
  player?: PlayerProfile,
): SpeechPhrase[] {
  if (lang === 'ar') {
    return [{ text: formatPromptAr('أين الشكل', entry.nameArPlain, player), langCode: 'ar-SA' }];
  }
  if (lang === 'en') {
    return [{ text: formatPromptEn('Where is the', entry.nameEn, player), langCode: 'en-US' }];
  }
  return [
    { text: formatPromptAr('أين الشكل', entry.nameArPlain, player), langCode: 'ar-SA' },
    { text: formatPromptEn('Where is the', entry.nameEn, player), langCode: 'en-US' },
  ];
}

export function getDefaultColorCount(): number {
  return COLORS_DATA.length;
}

export function getDefaultShapeCount(): number {
  return SHAPES_DATA.length;
}
