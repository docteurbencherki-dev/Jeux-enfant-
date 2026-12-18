import {
  COLOR_BY_ID,
  NUMBER_COLORS,
  NUMBERS_DATA,
  type LanguageMode,
  type NumberColor,
  type NumberEntry,
  type NumeralScript,
} from '../data/numbers';
import {
  formatPromptAr,
  formatPromptEn,
  getPraiseTextAr,
  getPraiseTextEn,
  getTryAgainTextAr,
  getTryAgainTextEn,
  type PlayerProfile,
} from './players.ts';

export interface SpeechPhrase {
  text: string;
  langCode: 'ar-SA' | 'en-US';
}

export interface QuizRound {
  targetDigit: number;
  choices: number[];
  solved: boolean;
  wrongDigits: number[];
}

export function formatNumberDigit(digit: number, script: NumeralScript): string {
  const safeDigit = Math.max(0, Math.min(9, Math.round(digit)));
  if (script === 'eastern') {
    return NUMBERS_DATA[safeDigit].easternDigit;
  }
  return String(safeDigit);
}

export function cycleNumberIndex(current: number, delta: number): number {
  const total = NUMBERS_DATA.length;
  return (((current + delta) % total) + total) % total;
}

export function getNextColorId(
  currentColorId: string,
  palette: NumberColor[] = NUMBER_COLORS,
): string {
  const idx = palette.findIndex((color) => color.id === currentColorId);
  if (idx === -1) {
    return palette[0].id;
  }
  return palette[(idx + 1) % palette.length].id;
}

export function getColorOrDefault(colorId: string | undefined): NumberColor {
  if (colorId && COLOR_BY_ID[colorId]) {
    return COLOR_BY_ID[colorId];
  }
  return NUMBER_COLORS[0];
}

export function createInitialColorMap(): Record<number, string> {
  const map: Record<number, string> = {};
  for (const entry of NUMBERS_DATA) {
    map[entry.digit] = entry.defaultColorId;
  }
  return map;
}

export function validateColorMap(raw: unknown): Record<number, string> {
  const base = createInitialColorMap();
  if (!raw || typeof raw !== 'object') {
    return base;
  }
  const source = raw as Record<string, unknown>;
  for (const entry of NUMBERS_DATA) {
    const candidate = source[String(entry.digit)];
    if (typeof candidate === 'string' && COLOR_BY_ID[candidate]) {
      base[entry.digit] = candidate;
    }
  }
  return base;
}

export function createShuffledColorMap(
  current: Record<number, string>,
  rng: () => number = Math.random,
): Record<number, string> {
  const next: Record<number, string> = {};
  for (const entry of NUMBERS_DATA) {
    const available = NUMBER_COLORS.filter(
      (color) => color.id !== current[entry.digit],
    );
    const pickIdx = Math.min(
      available.length - 1,
      Math.max(0, Math.floor(rng() * available.length)),
    );
    next[entry.digit] = available[pickIdx].id;
  }
  return next;
}

export function getSpeechPhrases(
  entry: NumberEntry,
  lang: LanguageMode,
): SpeechPhrase[] {
  if (lang === 'ar') {
    return [{ text: entry.nameArPlain, langCode: 'ar-SA' }];
  }
  if (lang === 'en') {
    return [{ text: entry.nameEn, langCode: 'en-US' }];
  }
  return [
    { text: entry.nameArPlain, langCode: 'ar-SA' },
    { text: entry.nameEn, langCode: 'en-US' },
  ];
}

export function getColorSpeechPhrases(
  color: NumberColor,
  lang: LanguageMode,
): SpeechPhrase[] {
  if (lang === 'ar') {
    return [{ text: color.nameArPlain, langCode: 'ar-SA' }];
  }
  if (lang === 'en') {
    return [{ text: color.nameEn, langCode: 'en-US' }];
  }
  return [
    { text: color.nameArPlain, langCode: 'ar-SA' },
    { text: color.nameEn, langCode: 'en-US' },
  ];
}

export function getQuizPromptPhrases(
  entry: NumberEntry,
  lang: LanguageMode,
  player?: PlayerProfile,
): SpeechPhrase[] {
  if (lang === 'ar') {
    return [{ text: formatPromptAr('أين الرقم', entry.nameArPlain, player), langCode: 'ar-SA' }];
  }
  if (lang === 'en') {
    return [{ text: formatPromptEn('Where is number', entry.nameEn, player), langCode: 'en-US' }];
  }
  return [
    { text: formatPromptAr('أين الرقم', entry.nameArPlain, player), langCode: 'ar-SA' },
    { text: formatPromptEn('Where is number', entry.nameEn, player), langCode: 'en-US' },
  ];
}

export function getPraisePhrases(
  lang: LanguageMode,
  player?: PlayerProfile,
): SpeechPhrase[] {
  if (lang === 'ar') {
    return [{ text: getPraiseTextAr(player), langCode: 'ar-SA' }];
  }
  if (lang === 'en') {
    return [{ text: getPraiseTextEn(player), langCode: 'en-US' }];
  }
  return [
    { text: getPraiseTextAr(player), langCode: 'ar-SA' },
    { text: getPraiseTextEn(player), langCode: 'en-US' },
  ];
}

export function getTryAgainPhrases(
  lang: LanguageMode,
  player?: PlayerProfile,
): SpeechPhrase[] {
  if (lang === 'ar') {
    return [{ text: getTryAgainTextAr(player), langCode: 'ar-SA' }];
  }
  if (lang === 'en') {
    return [{ text: getTryAgainTextEn(player), langCode: 'en-US' }];
  }
  return [
    { text: getTryAgainTextAr(player), langCode: 'ar-SA' },
    { text: getTryAgainTextEn(player), langCode: 'en-US' },
  ];
}

export function generateQuizRound(
  previousTarget: number | null,
  rng: () => number = Math.random,
): QuizRound {
  const candidates = NUMBERS_DATA.map((item) => item.digit).filter(
    (d) => d !== previousTarget,
  );
  const targetIdx = Math.min(
    candidates.length - 1,
    Math.max(0, Math.floor(rng() * candidates.length)),
  );
  const targetDigit = candidates[targetIdx];

  const pool = NUMBERS_DATA.map((item) => item.digit).filter(
    (d) => d !== targetDigit,
  );

  // Pick 3 unique distractors using Fisher-Yates partial shuffle
  const chosen: number[] = [targetDigit];
  while (chosen.length < 4 && pool.length > 0) {
    const idx = Math.min(
      pool.length - 1,
      Math.max(0, Math.floor(rng() * pool.length)),
    );
    chosen.push(pool.splice(idx, 1)[0]);
  }

  // Shuffle the 4 choices
  for (let i = chosen.length - 1; i > 0; i -= 1) {
    const j = Math.min(i, Math.max(0, Math.floor(rng() * (i + 1))));
    const tmp = chosen[i];
    chosen[i] = chosen[j];
    chosen[j] = tmp;
  }

  return {
    targetDigit,
    choices: chosen,
    solved: false,
    wrongDigits: [],
  };
}

export function evaluateQuizGuess(
  round: QuizRound,
  guessedDigit: number,
  currentStars: number,
): {
  correct: boolean;
  nextRound: QuizRound;
  nextStars: number;
} {
  if (round.solved) {
    return { correct: true, nextRound: round, nextStars: currentStars };
  }

  if (guessedDigit === round.targetDigit) {
    return {
      correct: true,
      nextRound: { ...round, solved: true },
      nextStars: currentStars + 1,
    };
  }

  const wrongDigits = round.wrongDigits.includes(guessedDigit)
    ? round.wrongDigits
    : [...round.wrongDigits, guessedDigit];

  return {
    correct: false,
    nextRound: { ...round, wrongDigits },
    nextStars: currentStars,
  };
}
