import {
  getLettersForScript,
  type AlphabetScript,
  type LetterEntry,
} from '../data/letters';
import { COLOR_BY_ID, NUMBER_COLORS } from '../data/numbers';
import {
  formatPromptAr,
  formatPromptEn,
  type PlayerProfile,
} from './players.ts';
import type { SpeechPhrase } from './stateLogic';

export interface LetterQuizRound {
  script: AlphabetScript;
  targetIndex: number;
  choices: number[];
  solved: boolean;
  wrongIndices: number[];
}

export function cycleLetterIndex(
  current: number,
  delta: number,
  script: AlphabetScript,
): number {
  const total = getLettersForScript(script).length;
  return (((current + delta) % total) + total) % total;
}

export function createInitialLetterColorMap(
  script: AlphabetScript,
): Record<string, string> {
  const letters = getLettersForScript(script);
  const map: Record<string, string> = {};
  for (const letter of letters) {
    map[letter.id] = letter.defaultColorId;
  }
  return map;
}

export function validateLetterColorMap(
  raw: unknown,
  script: AlphabetScript,
): Record<string, string> {
  const base = createInitialLetterColorMap(script);
  if (!raw || typeof raw !== 'object') {
    return base;
  }
  const source = raw as Record<string, unknown>;
  for (const letter of getLettersForScript(script)) {
    const candidate = source[letter.id];
    if (typeof candidate === 'string' && COLOR_BY_ID[candidate]) {
      base[letter.id] = candidate;
    }
  }
  return base;
}

export function createShuffledLetterColorMap(
  current: Record<string, string>,
  script: AlphabetScript,
  rng: () => number = Math.random,
): Record<string, string> {
  const next: Record<string, string> = {};
  for (const letter of getLettersForScript(script)) {
    const available = NUMBER_COLORS.filter(
      (color) => color.id !== current[letter.id],
    );
    const pickIdx = Math.min(
      available.length - 1,
      Math.max(0, Math.floor(rng() * available.length)),
    );
    next[letter.id] = available[pickIdx].id;
  }
  return next;
}

export function getLetterSpeechPhrases(letter: LetterEntry): SpeechPhrase[] {
  return [
    {
      text: letter.nameSpoken,
      langCode: letter.script === 'ar' ? 'ar-SA' : 'en-US',
    },
  ];
}

export function getLetterWordSpeechPhrases(letter: LetterEntry): SpeechPhrase[] {
  return [
    {
      text: letter.wordSpoken,
      langCode: letter.script === 'ar' ? 'ar-SA' : 'en-US',
    },
  ];
}

export function getLetterQuizPromptPhrases(
  letter: LetterEntry,
  player?: PlayerProfile,
): SpeechPhrase[] {
  if (letter.script === 'ar') {
    return [
      {
        text: formatPromptAr('أين حرف', letter.nameSpoken, player),
        langCode: 'ar-SA',
      },
    ];
  }
  return [
    {
      text: formatPromptEn('Where is letter', letter.nameSpoken, player),
      langCode: 'en-US',
    },
  ];
}

export function generateLetterQuizRound(
  script: AlphabetScript,
  previousTarget: number | null,
  rng: () => number = Math.random,
): LetterQuizRound {
  const letters = getLettersForScript(script);
  const candidates = letters
    .map((_, idx) => idx)
    .filter((idx) => idx !== previousTarget);
  const targetPick = Math.min(
    candidates.length - 1,
    Math.max(0, Math.floor(rng() * candidates.length)),
  );
  const targetIndex = candidates[targetPick];

  const pool = letters
    .map((_, idx) => idx)
    .filter((idx) => idx !== targetIndex);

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
    script,
    targetIndex,
    choices,
    solved: false,
    wrongIndices: [],
  };
}

export function evaluateLetterQuizGuess(
  round: LetterQuizRound,
  guessedIndex: number,
  currentStars: number,
): {
  correct: boolean;
  nextRound: LetterQuizRound;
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
