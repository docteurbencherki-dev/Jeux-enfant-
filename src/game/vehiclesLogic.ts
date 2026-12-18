import { getBilingualPhrases } from '../data/colorsAndShapes';
import { VEHICLES_DATA, type VehicleEntry } from '../data/vehicles';
import type { LanguageMode } from '../data/numbers';
import {
  formatPromptAr,
  formatPromptEn,
  type PlayerProfile,
} from './players.ts';
import type { SpeechPhrase } from './stateLogic';

export function getVehicleItemSpeech(
  entry: VehicleEntry,
  lang: LanguageMode,
): SpeechPhrase[] {
  return getBilingualPhrases(entry.nameArPlain, entry.nameEn, lang);
}

export function getVehicleQuizPromptSpeech(
  entry: VehicleEntry,
  lang: LanguageMode,
  player?: PlayerProfile,
): SpeechPhrase[] {
  if (lang === 'ar') {
    return [{ text: formatPromptAr('أين', entry.nameArPlain, player), langCode: 'ar-SA' }];
  }
  if (lang === 'en') {
    return [{ text: formatPromptEn('Where is the', entry.nameEn, player), langCode: 'en-US' }];
  }
  return [
    { text: formatPromptAr('أين', entry.nameArPlain, player), langCode: 'ar-SA' },
    { text: formatPromptEn('Where is the', entry.nameEn, player), langCode: 'en-US' },
  ];
}

export function getVehicleCount(): number {
  return VEHICLES_DATA.length;
}
