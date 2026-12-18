import type { LanguageMode, NumeralScript } from '../data/numbers';
import type { AlphabetScript } from '../data/letters';
import { createInitialColorMap, validateColorMap } from '../game/stateLogic';
import {
  createInitialLetterColorMap,
  validateLetterColorMap,
} from '../game/lettersLogic';

import {
  createDefaultPlayerSettings,
  validatePlayerSettings,
  type PlayerSettings,
} from '../game/players';

const STORAGE_KEYS = {
  colors: 'arqami_number_colors_v1',
  letterColorsAr: 'arqami_letter_colors_ar_v1',
  letterColorsEn: 'arqami_letter_colors_en_v1',
  language: 'arqami_language_v1',
  script: 'arqami_script_v1',
  muted: 'arqami_muted_v1',
  stars: 'arqami_stars_v1',
  playerSettings: 'arqami_players_v1',
};

export interface PersistedPrefs {
  colorMap: Record<number, string>;
  letterColorMapAr: Record<string, string>;
  letterColorMapEn: Record<string, string>;
  language: LanguageMode;
  script: NumeralScript;
  muted: boolean;
  stars: number;
  playerSettings: PlayerSettings;
}

export function loadPersistedPrefs(): PersistedPrefs {
  if (typeof window === 'undefined') {
    return {
      colorMap: createInitialColorMap(),
      letterColorMapAr: createInitialLetterColorMap('ar'),
      letterColorMapEn: createInitialLetterColorMap('en'),
      language: 'both',
      script: 'western',
      muted: false,
      stars: 0,
      playerSettings: createDefaultPlayerSettings(),
    };
  }

  let colorMap = createInitialColorMap();
  try {
    const rawColors = window.localStorage.getItem(STORAGE_KEYS.colors);
    if (rawColors) {
      colorMap = validateColorMap(JSON.parse(rawColors));
    }
  } catch {
    colorMap = createInitialColorMap();
  }

  let letterColorMapAr = createInitialLetterColorMap('ar');
  try {
    const rawAr = window.localStorage.getItem(STORAGE_KEYS.letterColorsAr);
    if (rawAr) {
      letterColorMapAr = validateLetterColorMap(JSON.parse(rawAr), 'ar');
    }
  } catch {
    letterColorMapAr = createInitialLetterColorMap('ar');
  }

  let letterColorMapEn = createInitialLetterColorMap('en');
  try {
    const rawEn = window.localStorage.getItem(STORAGE_KEYS.letterColorsEn);
    if (rawEn) {
      letterColorMapEn = validateLetterColorMap(JSON.parse(rawEn), 'en');
    }
  } catch {
    letterColorMapEn = createInitialLetterColorMap('en');
  }

  let language: LanguageMode = 'both';
  try {
    const rawLang = window.localStorage.getItem(STORAGE_KEYS.language);
    if (rawLang === 'both' || rawLang === 'ar' || rawLang === 'en') {
      language = rawLang;
    }
  } catch {
    language = 'both';
  }

  let script: NumeralScript = 'western';
  try {
    const rawScript = window.localStorage.getItem(STORAGE_KEYS.script);
    if (rawScript === 'western' || rawScript === 'eastern') {
      script = rawScript;
    }
  } catch {
    script = 'western';
  }

  let muted = false;
  try {
    muted = window.localStorage.getItem(STORAGE_KEYS.muted) === '1';
  } catch {
    muted = false;
  }

  let stars = 0;
  try {
    const parsed = Number(window.localStorage.getItem(STORAGE_KEYS.stars) || '0');
    if (Number.isFinite(parsed) && parsed >= 0) {
      stars = Math.floor(parsed);
    }
  } catch {
    stars = 0;
  }

  let playerSettings = createDefaultPlayerSettings();
  try {
    const rawPlayers = window.localStorage.getItem(STORAGE_KEYS.playerSettings);
    if (rawPlayers) {
      playerSettings = validatePlayerSettings(JSON.parse(rawPlayers));
    }
  } catch {
    playerSettings = createDefaultPlayerSettings();
  }

  return {
    colorMap,
    letterColorMapAr,
    letterColorMapEn,
    language,
    script,
    muted,
    stars,
    playerSettings,
  };
}

export function saveColorMap(colorMap: Record<number, string>): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.colors, JSON.stringify(colorMap));
  } catch {
    // Ignore storage quota errors
  }
}

export function saveLetterColorMap(
  script: AlphabetScript,
  colorMap: Record<string, string>,
): void {
  try {
    const key =
      script === 'ar'
        ? STORAGE_KEYS.letterColorsAr
        : STORAGE_KEYS.letterColorsEn;
    window.localStorage.setItem(key, JSON.stringify(colorMap));
  } catch {
    // Ignore storage quota errors
  }
}

export function saveLanguage(language: LanguageMode): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.language, language);
  } catch {
    // Ignore storage errors
  }
}

export function saveScript(script: NumeralScript): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.script, script);
  } catch {
    // Ignore storage errors
  }
}

export function saveMuted(muted: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.muted, muted ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}

export function saveStars(stars: number): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.stars, String(Math.max(0, Math.floor(stars))));
  } catch {
    // Ignore storage errors
  }
}

export function savePlayerSettings(settings: PlayerSettings): void {
  try {
    window.localStorage.setItem(
      STORAGE_KEYS.playerSettings,
      JSON.stringify(settings),
    );
  } catch {
    // Ignore storage errors
  }
}
