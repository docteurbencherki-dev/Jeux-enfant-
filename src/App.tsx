import { useCallback, useEffect, useRef, useState } from 'react';
import {
  COLORS_DATA,
  SHAPES_DATA,
  type GameCategory,
} from './data/colorsAndShapes';
import {
  ENGLISH_LETTERS,
  getLettersForScript,
  type AlphabetScript,
} from './data/letters';
import {
  NUMBERS_DATA,
  type GameMode,
  type LanguageMode,
  type NumeralScript,
  type ScreenState,
} from './data/numbers';
import { VEHICLES_DATA } from './data/vehicles';
import {
  cycleItemIndex,
  evaluateItemQuizGuess,
  generateItemQuizRound,
  getColorItemSpeech,
  getColorQuizPromptSpeech,
  getShapeItemSpeech,
  getShapeQuizPromptSpeech,
  type ItemQuizRound,
} from './game/categoryLogic';
import {
  createInitialLetterColorMap,
  cycleLetterIndex,
  evaluateLetterQuizGuess,
  generateLetterQuizRound,
  getLetterQuizPromptPhrases,
  getLetterSpeechPhrases,
  getLetterWordSpeechPhrases,
  type LetterQuizRound,
} from './game/lettersLogic';
import {
  createInitialColorMap,
  cycleNumberIndex,
  evaluateQuizGuess,
  generateQuizRound,
  getColorOrDefault,
  getPraisePhrases,
  getQuizPromptPhrases,
  getSpeechPhrases,
  getTryAgainPhrases,
  type QuizRound,
} from './game/stateLogic';
import {
  getActivePlayer,
  getNextTurnIndex,
  type PlayerProfile,
  type PlayerSettings,
} from './game/players';
import {
  getVehicleItemSpeech,
  getVehicleQuizPromptSpeech,
} from './game/vehiclesLogic';
import {
  playCelebrate,
  playCountNote,
  playGentleTryAgain,
  playNumberChime,
  playVehicleSound,
  speakPhrases,
  stopSpeaking,
} from './utils/audio';
import {
  loadPersistedPrefs,
  saveLanguage,
  saveMuted,
  savePlayerSettings,
  saveScript,
  saveStars,
} from './utils/storage';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SettingsModal } from './components/SettingsModal';
import { TitleScreen } from './components/TitleScreen';
import { TopBar } from './components/TopBar';
import { NumberStage } from './components/NumberStage';
import { NumberStrip } from './components/NumberStrip';
import { QuizStage } from './components/QuizStage';
import { LetterStage } from './components/LetterStage';
import { LetterStrip } from './components/LetterStrip';
import { LetterQuizStage } from './components/LetterQuizStage';
import { ColorStage } from './components/ColorStage';
import { ColorStrip } from './components/ColorStrip';
import { ColorQuizStage } from './components/ColorQuizStage';
import { ShapeStage } from './components/ShapeStage';
import { ShapeStrip } from './components/ShapeStrip';
import { ShapeQuizStage } from './components/ShapeQuizStage';
import { VehicleStage } from './components/VehicleStage';
import { VehicleStrip } from './components/VehicleStrip';
import { VehicleQuizStage } from './components/VehicleQuizStage';
import type { BurstEvent } from './components/ParticleBurst';

function getInitialParams(): { autostart: boolean; category: GameCategory } {
  if (typeof window === 'undefined') {
    return { autostart: false, category: 'numbers' };
  }
  const params = new URLSearchParams(window.location.search);
  const view = params.get('view');
  const category: GameCategory =
    view === 'letters' ||
    view === 'colors' ||
    view === 'shapes' ||
    view === 'vehicles'
      ? view
      : 'numbers';
  return {
    autostart: params.get('autostart') === '1',
    category,
  };
}

const DEFAULT_NUMBER_COLORS = createInitialColorMap();
const DEFAULT_LETTER_COLORS_AR = createInitialLetterColorMap('ar');
const DEFAULT_LETTER_COLORS_EN = createInitialLetterColorMap('en');

export default function App() {
  const initialPrefs = useRef(loadPersistedPrefs());
  const initialParams = useRef(getInitialParams());

  const [screen, setScreen] = useState<ScreenState>(() =>
    initialParams.current.autostart ? 'playing' : 'title',
  );
  const [category, setCategory] = useState<GameCategory>(
    initialParams.current.category,
  );
  const [mode, setMode] = useState<GameMode>('explore');
  const [language, setLanguage] = useState<LanguageMode>(
    initialPrefs.current.language,
  );
  const [script, setScript] = useState<NumeralScript>(
    initialPrefs.current.script,
  );
  const [muted, setMuted] = useState<boolean>(initialPrefs.current.muted);
  const [stars, setStars] = useState<number>(initialPrefs.current.stars);

  // Numbers state
  const [activeDigit, setActiveDigit] = useState<number>(0);
  const [countedIndex, setCountedIndex] = useState(-1);
  const [quizRound, setQuizRound] = useState<QuizRound>(() =>
    generateQuizRound(null),
  );
  const [wobbleDigit, setWobbleDigit] = useState<number | null>(null);

  // Letters state
  const [alphabetPref, setAlphabetPref] = useState<AlphabetScript>('ar');
  const [activeLetterIdx, setActiveLetterIdx] = useState<number>(0);
  const [letterQuizRound, setLetterQuizRound] = useState<LetterQuizRound>(() =>
    generateLetterQuizRound('ar', null),
  );
  const [wobbleLetterIdx, setWobbleLetterIdx] = useState<number | null>(null);

  // Colors state (standalone section)
  const [activeColorIdx, setActiveColorIdx] = useState<number>(0);
  const [colorQuizRound, setColorQuizRound] = useState<ItemQuizRound>(() =>
    generateItemQuizRound(COLORS_DATA.length, null),
  );
  const [wobbleColorIdx, setWobbleColorIdx] = useState<number | null>(null);

  // Shapes state (standalone section)
  const [activeShapeIdx, setActiveShapeIdx] = useState<number>(0);
  const [shapeQuizRound, setShapeQuizRound] = useState<ItemQuizRound>(() =>
    generateItemQuizRound(SHAPES_DATA.length, null),
  );
  const [wobbleShapeIdx, setWobbleShapeIdx] = useState<number | null>(null);

  // Vehicles state (standalone section)
  const [activeVehicleIdx, setActiveVehicleIdx] = useState<number>(0);
  const [vehicleQuizRound, setVehicleQuizRound] = useState<ItemQuizRound>(() =>
    generateItemQuizRound(VEHICLES_DATA.length, null),
  );
  const [wobbleVehicleIdx, setWobbleVehicleIdx] = useState<number | null>(null);

  // Shared customizable kids settings & alternating turn
  const [playerSettings, setPlayerSettings] = useState<PlayerSettings>(
    initialPrefs.current.playerSettings,
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [quizTurn, setQuizTurn] = useState<number>(0);
  const activePlayer = getActivePlayer(playerSettings, quizTurn);

  // Shared feedback state
  const [popKey, setPopKey] = useState(0);
  const [speakingLang, setSpeakingLang] = useState<'ar-SA' | 'en-US' | null>(
    null,
  );
  const [burst, setBurst] = useState<BurstEvent | null>(null);
  const burstSeq = useRef(0);
  const wobbleTimer = useRef<number | null>(null);

  const activeAlphabet: AlphabetScript =
    language === 'en' ? 'en' : language === 'ar' ? 'ar' : alphabetPref;

  const activeEntry = NUMBERS_DATA[activeDigit];
  const activeNumberColor = getColorOrDefault(
    DEFAULT_NUMBER_COLORS[activeDigit],
  );

  const activeLetters = getLettersForScript(activeAlphabet);
  const safeLetterIdx = Math.min(activeLetterIdx, activeLetters.length - 1);
  const activeLetter = activeLetters[safeLetterIdx];
  const activeLetterColorMap =
    activeAlphabet === 'ar'
      ? DEFAULT_LETTER_COLORS_AR
      : DEFAULT_LETTER_COLORS_EN;
  const activeLetterColor = getColorOrDefault(
    activeLetterColorMap[activeLetter.id],
  );

  const activeColorEntry = COLORS_DATA[activeColorIdx];
  const activeShapeEntry = SHAPES_DATA[activeShapeIdx];
  const activeVehicleEntry = VEHICLES_DATA[activeVehicleIdx];

  useEffect(() => {
    document.body.dataset.state = screen;
    document.body.dataset.category = category;
  }, [screen, category]);

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'ar';
    document.documentElement.dir = language === 'en' ? 'ltr' : 'rtl';
  }, [language]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (wobbleTimer.current !== null) {
        window.clearTimeout(wobbleTimer.current);
      }
    };
  }, []);

  const triggerBurst = useCallback((colorHex: string, count = 10) => {
    burstSeq.current += 1;
    setBurst({ id: burstSeq.current, colorHex, count });
  }, []);

  const triggerWobble = useCallback(
    (setter: (val: number | null) => void, idx: number) => {
      setter(idx);
      if (wobbleTimer.current !== null) {
        window.clearTimeout(wobbleTimer.current);
      }
      wobbleTimer.current = window.setTimeout(() => setter(null), 420);
    },
    [],
  );

  // Speech helpers
  const speakNumber = useCallback(
    (digit: number, langOverride?: LanguageMode) => {
      const entry = NUMBERS_DATA[digit];
      playNumberChime(entry.chimeHz, muted);
      speakPhrases(getSpeechPhrases(entry, langOverride ?? language), muted, {
        onStart: (langCode) => setSpeakingLang(langCode),
        onEnd: () => setSpeakingLang(null),
      });
    },
    [language, muted],
  );

  const speakLetterEntry = useCallback(
    (scriptType: AlphabetScript, index: number) => {
      const list = getLettersForScript(scriptType);
      const entry = list[Math.max(0, Math.min(list.length - 1, index))];
      playNumberChime(entry.chimeHz, muted);
      speakPhrases(getLetterSpeechPhrases(entry), muted, {
        onStart: (langCode) => setSpeakingLang(langCode),
        onEnd: () => setSpeakingLang(null),
      });
    },
    [muted],
  );

  const speakColorEntry = useCallback(
    (index: number, langOverride?: LanguageMode) => {
      const entry = COLORS_DATA[index];
      playNumberChime(entry.chimeHz, muted);
      speakPhrases(
        getColorItemSpeech(entry, langOverride ?? language),
        muted,
        {
          onStart: (langCode) => setSpeakingLang(langCode),
          onEnd: () => setSpeakingLang(null),
        },
      );
    },
    [language, muted],
  );

  const speakShapeEntry = useCallback(
    (index: number, langOverride?: LanguageMode) => {
      const entry = SHAPES_DATA[index];
      playNumberChime(entry.chimeHz, muted);
      speakPhrases(
        getShapeItemSpeech(entry, langOverride ?? language),
        muted,
        {
          onStart: (langCode) => setSpeakingLang(langCode),
          onEnd: () => setSpeakingLang(null),
        },
      );
    },
    [language, muted],
  );

  const speakVehicleEntry = useCallback(
    (index: number, langOverride?: LanguageMode) => {
      const entry = VEHICLES_DATA[index];
      playVehicleSound(entry.id, muted);
      speakPhrases(
        getVehicleItemSpeech(entry, langOverride ?? language),
        muted,
        {
          onStart: (langCode) => setSpeakingLang(langCode),
          onEnd: () => setSpeakingLang(null),
        },
      );
    },
    [language, muted],
  );

  const speakQuizPromptFor = useCallback(
    (
      cat: GameCategory,
      targetIdx: number,
      scriptOverride?: AlphabetScript,
      playerOverride?: PlayerProfile | null,
    ) => {
      const targetPlayer =
        playerOverride === undefined ? activePlayer : playerOverride ?? undefined;
      if (cat === 'numbers') {
        speakPhrases(
          getQuizPromptPhrases(NUMBERS_DATA[targetIdx], language, targetPlayer),
          muted,
          {
            onStart: (langCode) => setSpeakingLang(langCode),
            onEnd: () => setSpeakingLang(null),
          },
        );
      } else if (cat === 'letters') {
        const list = getLettersForScript(scriptOverride ?? activeAlphabet);
        speakPhrases(
          getLetterQuizPromptPhrases(list[targetIdx], targetPlayer),
          muted,
          {
            onStart: (langCode) => setSpeakingLang(langCode),
            onEnd: () => setSpeakingLang(null),
          },
        );
      } else if (cat === 'colors') {
        speakPhrases(
          getColorQuizPromptSpeech(COLORS_DATA[targetIdx], language, targetPlayer),
          muted,
          {
            onStart: (langCode) => setSpeakingLang(langCode),
            onEnd: () => setSpeakingLang(null),
          },
        );
      } else if (cat === 'shapes') {
        speakPhrases(
          getShapeQuizPromptSpeech(SHAPES_DATA[targetIdx], language, targetPlayer),
          muted,
          {
            onStart: (langCode) => setSpeakingLang(langCode),
            onEnd: () => setSpeakingLang(null),
          },
        );
      } else {
        speakPhrases(
          getVehicleQuizPromptSpeech(VEHICLES_DATA[targetIdx], language, targetPlayer),
          muted,
          {
            onStart: (langCode) => setSpeakingLang(langCode),
            onEnd: () => setSpeakingLang(null),
          },
        );
      }
    },
    [activeAlphabet, activePlayer, language, muted],
  );

  const handleLanguageChange = useCallback(
    (next: LanguageMode) => {
      setLanguage(next);
      saveLanguage(next);
      if (category === 'letters' && mode === 'quiz') {
        const nextScript: AlphabetScript =
          next === 'en' ? 'en' : next === 'ar' ? 'ar' : alphabetPref;
        setLetterQuizRound(generateLetterQuizRound(nextScript, null));
      }
      if (next === 'en' && activeLetterIdx >= ENGLISH_LETTERS.length) {
        setActiveLetterIdx(0);
      }
    },
    [activeLetterIdx, alphabetPref, category, mode],
  );

  const handleScriptToggle = useCallback(() => {
    setScript((prev) => {
      const next: NumeralScript = prev === 'western' ? 'eastern' : 'western';
      saveScript(next);
      return next;
    });
  }, []);

  const handleMuteToggle = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      saveMuted(next);
      if (next) {
        stopSpeaking();
        setSpeakingLang(null);
      }
      return next;
    });
  }, []);

  const announceExplore = useCallback(
    (cat: GameCategory) => {
      if (cat === 'numbers') speakNumber(activeDigit);
      else if (cat === 'letters') speakLetterEntry(activeAlphabet, safeLetterIdx);
      else if (cat === 'colors') speakColorEntry(activeColorIdx);
      else if (cat === 'shapes') speakShapeEntry(activeShapeIdx);
      else speakVehicleEntry(activeVehicleIdx);
    },
    [
      activeAlphabet,
      activeColorIdx,
      activeDigit,
      activeShapeIdx,
      activeVehicleIdx,
      safeLetterIdx,
      speakColorEntry,
      speakLetterEntry,
      speakNumber,
      speakShapeEntry,
      speakVehicleEntry,
    ],
  );

  const handlePlayerSettingsChange = useCallback((next: PlayerSettings) => {
    setPlayerSettings(next);
    savePlayerSettings(next);
    setQuizTurn(0);
  }, []);

  const startFreshQuiz = useCallback(
    (cat: GameCategory, scriptOverride?: AlphabetScript) => {
      setQuizTurn(0);
      const firstPlayer = getActivePlayer(playerSettings, 0) ?? null;
      if (cat === 'numbers') {
        const r = generateQuizRound(null);
        setQuizRound(r);
        window.setTimeout(
          () => speakQuizPromptFor('numbers', r.targetDigit, undefined, firstPlayer),
          120,
        );
      } else if (cat === 'letters') {
        const targetScript = scriptOverride ?? activeAlphabet;
        const r = generateLetterQuizRound(targetScript, null);
        setLetterQuizRound(r);
        window.setTimeout(
          () => speakQuizPromptFor('letters', r.targetIndex, targetScript, firstPlayer),
          120,
        );
      } else if (cat === 'colors') {
        const r = generateItemQuizRound(COLORS_DATA.length, null);
        setColorQuizRound(r);
        window.setTimeout(
          () => speakQuizPromptFor('colors', r.targetIndex, undefined, firstPlayer),
          120,
        );
      } else if (cat === 'shapes') {
        const r = generateItemQuizRound(SHAPES_DATA.length, null);
        setShapeQuizRound(r);
        window.setTimeout(
          () => speakQuizPromptFor('shapes', r.targetIndex, undefined, firstPlayer),
          120,
        );
      } else {
        const r = generateItemQuizRound(VEHICLES_DATA.length, null);
        setVehicleQuizRound(r);
        window.setTimeout(
          () => speakQuizPromptFor('vehicles', r.targetIndex, undefined, firstPlayer),
          120,
        );
      }
    },
    [activeAlphabet, playerSettings, speakQuizPromptFor],
  );

  const advanceQuizTurn = useCallback((): PlayerProfile | null => {
    const nextTurn = getNextTurnIndex(quizTurn);
    setQuizTurn(nextTurn);
    return getActivePlayer(playerSettings, nextTurn) ?? null;
  }, [playerSettings, quizTurn]);

  const handleStart = useCallback(
    (nextCategory: GameCategory) => {
      setCategory(nextCategory);
      setScreen('playing');
      setMode('explore');
      setPopKey((k) => k + 1);
      announceExplore(nextCategory);
    },
    [announceExplore],
  );

  const handleHome = useCallback(() => {
    stopSpeaking();
    setSpeakingLang(null);
    setScreen('title');
  }, []);

  const handleCategoryChange = useCallback(
    (nextCategory: GameCategory) => {
      if (nextCategory === category) return;
      stopSpeaking();
      setSpeakingLang(null);
      setCategory(nextCategory);
      setPopKey((k) => k + 1);
      if (mode === 'quiz') {
        startFreshQuiz(nextCategory);
      } else {
        announceExplore(nextCategory);
      }
    },
    [announceExplore, category, mode, startFreshQuiz],
  );

  const handleModeChange = useCallback(
    (nextMode: GameMode) => {
      stopSpeaking();
      setSpeakingLang(null);
      setMode(nextMode);
      if (nextMode === 'quiz') {
        startFreshQuiz(category);
      }
    },
    [category, startFreshQuiz],
  );

  const handleAlphabetScriptChange = useCallback(
    (nextScript: AlphabetScript) => {
      setAlphabetPref(nextScript);
      setActiveLetterIdx(0);
      setPopKey((k) => k + 1);
      if (mode === 'quiz') {
        startFreshQuiz('letters', nextScript);
      } else {
        speakLetterEntry(nextScript, 0);
      }
    },
    [mode, speakLetterEntry, startFreshQuiz],
  );

  // Number handlers
  const handleSelectDigit = useCallback(
    (digit: number) => {
      setActiveDigit(digit);
      setCountedIndex(-1);
      setPopKey((k) => k + 1);
      triggerBurst(getColorOrDefault(DEFAULT_NUMBER_COLORS[digit]).hex, 8);
      speakNumber(digit);
    },
    [speakNumber, triggerBurst],
  );

  const handleTapHeroNumber = useCallback(() => {
    setPopKey((k) => k + 1);
    triggerBurst(activeNumberColor.hex, 12);
    speakNumber(activeDigit);
  }, [activeDigit, activeNumberColor.hex, speakNumber, triggerBurst]);

  const handleTapStar = useCallback(
    (idx: number) => {
      setCountedIndex(idx);
      playCountNote(idx, muted);
      if (idx + 1 === activeDigit) {
        speakNumber(activeDigit);
      }
    },
    [activeDigit, muted, speakNumber],
  );

  // Letter handlers
  const handleSelectLetterIndex = useCallback(
    (index: number) => {
      setActiveLetterIdx(index);
      setPopKey((k) => k + 1);
      const entry = activeLetters[index];
      triggerBurst(getColorOrDefault(activeLetterColorMap[entry.id]).hex, 8);
      speakLetterEntry(activeAlphabet, index);
    },
    [
      activeAlphabet,
      activeLetterColorMap,
      activeLetters,
      speakLetterEntry,
      triggerBurst,
    ],
  );

  const handleTapHeroLetter = useCallback(() => {
    setPopKey((k) => k + 1);
    triggerBurst(activeLetterColor.hex, 12);
    speakLetterEntry(activeAlphabet, safeLetterIdx);
  }, [
    activeAlphabet,
    activeLetterColor.hex,
    safeLetterIdx,
    speakLetterEntry,
    triggerBurst,
  ]);

  const handleTapLetterWord = useCallback(() => {
    playNumberChime(activeLetter.chimeHz, muted);
    speakPhrases(getLetterWordSpeechPhrases(activeLetter), muted, {
      onStart: (langCode) => setSpeakingLang(langCode),
      onEnd: () => setSpeakingLang(null),
    });
  }, [activeLetter, muted]);

  // Color handlers
  const handleSelectColorIdx = useCallback(
    (idx: number) => {
      setActiveColorIdx(idx);
      setPopKey((k) => k + 1);
      triggerBurst(COLORS_DATA[idx].hex, 10);
      speakColorEntry(idx);
    },
    [speakColorEntry, triggerBurst],
  );

  const handleTapHeroColor = useCallback(() => {
    setPopKey((k) => k + 1);
    triggerBurst(activeColorEntry.hex, 12);
    speakColorEntry(activeColorIdx);
  }, [activeColorEntry.hex, activeColorIdx, speakColorEntry, triggerBurst]);

  // Shape handlers
  const handleSelectShapeIdx = useCallback(
    (idx: number) => {
      setActiveShapeIdx(idx);
      setPopKey((k) => k + 1);
      triggerBurst(SHAPES_DATA[idx].hex, 10);
      speakShapeEntry(idx);
    },
    [speakShapeEntry, triggerBurst],
  );

  const handleTapHeroShape = useCallback(() => {
    setPopKey((k) => k + 1);
    triggerBurst(activeShapeEntry.hex, 12);
    speakShapeEntry(activeShapeIdx);
  }, [activeShapeEntry.hex, activeShapeIdx, speakShapeEntry, triggerBurst]);

  // Vehicle handlers
  const handleSelectVehicleIdx = useCallback(
    (idx: number) => {
      setActiveVehicleIdx(idx);
      setPopKey((k) => k + 1);
      triggerBurst(VEHICLES_DATA[idx].hex, 10);
      speakVehicleEntry(idx);
    },
    [speakVehicleEntry, triggerBurst],
  );

  const handleTapHeroVehicle = useCallback(() => {
    setPopKey((k) => k + 1);
    triggerBurst(activeVehicleEntry.hex, 12);
    speakVehicleEntry(activeVehicleIdx);
  }, [activeVehicleEntry.hex, activeVehicleIdx, speakVehicleEntry, triggerBurst]);

  // Quiz reward/error feedback helper
  const playQuizFeedback = useCallback(
    (correct: boolean, colorHex: string, nextStars: number) => {
      if (correct) {
        setStars(nextStars);
        saveStars(nextStars);
        playCelebrate(muted);
        triggerBurst(colorHex, 12);
        speakPhrases(getPraisePhrases(language, activePlayer), muted, {
          onStart: (langCode) => setSpeakingLang(langCode),
          onEnd: () => setSpeakingLang(null),
        });
      } else {
        playGentleTryAgain(muted);
        speakPhrases(getTryAgainPhrases(language, activePlayer), muted, {
          onStart: (langCode) => setSpeakingLang(langCode),
          onEnd: () => setSpeakingLang(null),
        });
      }
    },
    [activePlayer, language, muted, triggerBurst],
  );

  // Quiz guess handlers
  const handleQuizGuess = useCallback(
    (digit: number) => {
      const result = evaluateQuizGuess(quizRound, digit, stars);
      setQuizRound(result.nextRound);
      if (!result.correct) triggerWobble(setWobbleDigit, digit);
      playQuizFeedback(
        result.correct,
        getColorOrDefault(DEFAULT_NUMBER_COLORS[digit]).hex,
        result.nextStars,
      );
    },
    [playQuizFeedback, quizRound, stars, triggerWobble],
  );

  const handleLetterQuizGuess = useCallback(
    (guessedIdx: number) => {
      const result = evaluateLetterQuizGuess(letterQuizRound, guessedIdx, stars);
      setLetterQuizRound(result.nextRound);
      const list = getLettersForScript(letterQuizRound.script);
      const map =
        letterQuizRound.script === 'ar'
          ? DEFAULT_LETTER_COLORS_AR
          : DEFAULT_LETTER_COLORS_EN;
      if (!result.correct) triggerWobble(setWobbleLetterIdx, guessedIdx);
      playQuizFeedback(
        result.correct,
        getColorOrDefault(map[list[guessedIdx].id]).hex,
        result.nextStars,
      );
    },
    [letterQuizRound, playQuizFeedback, stars, triggerWobble],
  );

  const handleColorQuizGuess = useCallback(
    (guessedIdx: number) => {
      const result = evaluateItemQuizGuess(colorQuizRound, guessedIdx, stars);
      setColorQuizRound(result.nextRound);
      if (!result.correct) triggerWobble(setWobbleColorIdx, guessedIdx);
      playQuizFeedback(
        result.correct,
        COLORS_DATA[guessedIdx].hex,
        result.nextStars,
      );
    },
    [colorQuizRound, playQuizFeedback, stars, triggerWobble],
  );

  const handleShapeQuizGuess = useCallback(
    (guessedIdx: number) => {
      const result = evaluateItemQuizGuess(shapeQuizRound, guessedIdx, stars);
      setShapeQuizRound(result.nextRound);
      if (!result.correct) triggerWobble(setWobbleShapeIdx, guessedIdx);
      playQuizFeedback(
        result.correct,
        SHAPES_DATA[guessedIdx].hex,
        result.nextStars,
      );
    },
    [playQuizFeedback, shapeQuizRound, stars, triggerWobble],
  );

  const handleVehicleQuizGuess = useCallback(
    (guessedIdx: number) => {
      const result = evaluateItemQuizGuess(vehicleQuizRound, guessedIdx, stars);
      setVehicleQuizRound(result.nextRound);
      if (!result.correct) triggerWobble(setWobbleVehicleIdx, guessedIdx);
      playQuizFeedback(
        result.correct,
        VEHICLES_DATA[guessedIdx].hex,
        result.nextStars,
      );
    },
    [playQuizFeedback, stars, triggerWobble, vehicleQuizRound],
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (settingsOpen) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (screen === 'title') {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          handleStart('numbers');
        }
        return;
      }

      if (event.key.toLowerCase() === 'm') {
        handleMuteToggle();
        return;
      }

      if (mode === 'quiz') {
        if (event.key === 'Enter') {
          if (category === 'numbers' && quizRound.solved) {
            const nextPlayer = advanceQuizTurn();
            const next = generateQuizRound(quizRound.targetDigit);
            setQuizRound(next);
            window.setTimeout(
              () => speakQuizPromptFor('numbers', next.targetDigit, undefined, nextPlayer),
              100,
            );
          } else if (category === 'letters' && letterQuizRound.solved) {
            const nextPlayer = advanceQuizTurn();
            const next = generateLetterQuizRound(activeAlphabet, letterQuizRound.targetIndex);
            setLetterQuizRound(next);
            window.setTimeout(
              () => speakQuizPromptFor('letters', next.targetIndex, activeAlphabet, nextPlayer),
              100,
            );
          } else if (category === 'colors' && colorQuizRound.solved) {
            const nextPlayer = advanceQuizTurn();
            const next = generateItemQuizRound(COLORS_DATA.length, colorQuizRound.targetIndex);
            setColorQuizRound(next);
            window.setTimeout(
              () => speakQuizPromptFor('colors', next.targetIndex, undefined, nextPlayer),
              100,
            );
          } else if (category === 'shapes' && shapeQuizRound.solved) {
            const nextPlayer = advanceQuizTurn();
            const next = generateItemQuizRound(SHAPES_DATA.length, shapeQuizRound.targetIndex);
            setShapeQuizRound(next);
            window.setTimeout(
              () => speakQuizPromptFor('shapes', next.targetIndex, undefined, nextPlayer),
              100,
            );
          } else if (category === 'vehicles' && vehicleQuizRound.solved) {
            const nextPlayer = advanceQuizTurn();
            const next = generateItemQuizRound(VEHICLES_DATA.length, vehicleQuizRound.targetIndex);
            setVehicleQuizRound(next);
            window.setTimeout(
              () => speakQuizPromptFor('vehicles', next.targetIndex, undefined, nextPlayer),
              100,
            );
          }
        }
        return;
      }

      // Explore mode navigation
      if (event.key === ' ' || event.key === 'Enter') {
        const target = event.target as HTMLElement | null;
        if (target?.tagName === 'BUTTON') return;
        event.preventDefault();
        if (category === 'numbers') handleTapHeroNumber();
        else if (category === 'letters') handleTapHeroLetter();
        else if (category === 'colors') handleTapHeroColor();
        else if (category === 'shapes') handleTapHeroShape();
        else handleTapHeroVehicle();
        return;
      }

      if (category === 'numbers') {
        if (event.key >= '0' && event.key <= '9') handleSelectDigit(Number(event.key));
        else if (event.key === 'ArrowRight') handleSelectDigit(cycleNumberIndex(activeDigit, 1));
        else if (event.key === 'ArrowLeft') handleSelectDigit(cycleNumberIndex(activeDigit, -1));
      } else if (category === 'letters') {
        if (event.key === 'ArrowRight')
          handleSelectLetterIndex(cycleLetterIndex(safeLetterIdx, activeAlphabet === 'ar' ? -1 : 1, activeAlphabet));
        else if (event.key === 'ArrowLeft')
          handleSelectLetterIndex(cycleLetterIndex(safeLetterIdx, activeAlphabet === 'ar' ? 1 : -1, activeAlphabet));
        else if (activeAlphabet === 'en' && /^[a-zA-Z]$/.test(event.key)) {
          const idx = ENGLISH_LETTERS.findIndex((l) => l.glyph === event.key.toUpperCase());
          if (idx >= 0) handleSelectLetterIndex(idx);
        }
      } else if (category === 'colors') {
        if (event.key === 'ArrowRight') handleSelectColorIdx(cycleItemIndex(activeColorIdx, 1, COLORS_DATA.length));
        else if (event.key === 'ArrowLeft') handleSelectColorIdx(cycleItemIndex(activeColorIdx, -1, COLORS_DATA.length));
      } else if (category === 'shapes') {
        if (event.key === 'ArrowRight') handleSelectShapeIdx(cycleItemIndex(activeShapeIdx, 1, SHAPES_DATA.length));
        else if (event.key === 'ArrowLeft') handleSelectShapeIdx(cycleItemIndex(activeShapeIdx, -1, SHAPES_DATA.length));
      } else {
        if (event.key === 'ArrowRight') handleSelectVehicleIdx(cycleItemIndex(activeVehicleIdx, 1, VEHICLES_DATA.length));
        else if (event.key === 'ArrowLeft') handleSelectVehicleIdx(cycleItemIndex(activeVehicleIdx, -1, VEHICLES_DATA.length));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeAlphabet,
    activeColorIdx,
    activeDigit,
    activeShapeIdx,
    activeVehicleIdx,
    advanceQuizTurn,
    category,
    colorQuizRound,
    handleMuteToggle,
    handleSelectColorIdx,
    handleSelectDigit,
    handleSelectLetterIndex,
    handleSelectShapeIdx,
    handleSelectVehicleIdx,
    handleStart,
    handleTapHeroColor,
    handleTapHeroLetter,
    handleTapHeroNumber,
    handleTapHeroShape,
    handleTapHeroVehicle,
    letterQuizRound,
    mode,
    quizRound,
    safeLetterIdx,
    screen,
    settingsOpen,
    shapeQuizRound,
    speakQuizPromptFor,
    vehicleQuizRound,
  ]);

  if (screen === 'title') {
    return (
      <>
        <TitleScreen
          language={language}
          script={script}
          onLanguageChange={handleLanguageChange}
          onStart={handleStart}
          onOpenSettings={() => setSettingsOpen(true)}
          onPreviewBlock={(kind) => {
            if (kind === 'number') speakNumber(1);
            else if (kind === 'ar-letter') speakLetterEntry('ar', 0);
            else if (kind === 'en-letter') speakLetterEntry('en', 0);
            else if (kind === 'shape') speakShapeEntry(4);
            else speakVehicleEntry(0);
          }}
        />
        <SettingsModal
          open={settingsOpen}
          language={language}
          settings={playerSettings}
          onChange={handlePlayerSettingsChange}
          onClose={() => setSettingsOpen(false)}
        />
        <OfflineIndicator language={language} />
      </>
    );
  }

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-[#FAF7F0]">
      <TopBar
        category={category}
        mode={mode}
        language={language}
        script={script}
        muted={muted}
        stars={stars}
        onHome={handleHome}
        onCategoryChange={handleCategoryChange}
        onModeChange={handleModeChange}
        onLanguageChange={handleLanguageChange}
        onScriptToggle={handleScriptToggle}
        onMuteToggle={handleMuteToggle}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main className="flex min-h-0 flex-1 flex-col justify-between overflow-y-auto">
        {category === 'numbers' &&
          (mode === 'explore' ? (
            <>
              <NumberStage
                entry={activeEntry}
                color={activeNumberColor}
                language={language}
                script={script}
                popKey={popKey}
                speakingLang={speakingLang}
                countedIndex={countedIndex}
                burst={burst}
                onTapNumber={handleTapHeroNumber}
                onSpeakArabic={() => speakNumber(activeDigit, 'ar')}
                onSpeakEnglish={() => speakNumber(activeDigit, 'en')}
                onPrev={() => handleSelectDigit(cycleNumberIndex(activeDigit, -1))}
                onNext={() => handleSelectDigit(cycleNumberIndex(activeDigit, 1))}
                onTapStar={handleTapStar}
              />
              <NumberStrip
                activeDigit={activeDigit}
                script={script}
                colorMap={DEFAULT_NUMBER_COLORS}
                onSelectDigit={handleSelectDigit}
              />
            </>
          ) : (
            <QuizStage
              round={quizRound}
              player={activePlayer}
              language={language}
              script={script}
              colorMap={DEFAULT_NUMBER_COLORS}
              stars={stars}
              wobbleDigit={wobbleDigit}
              speaking={speakingLang !== null}
              burst={burst}
              onRepeatPrompt={() => speakQuizPromptFor('numbers', quizRound.targetDigit)}
              onGuess={handleQuizGuess}
              onNextRound={() => {
                const nextPlayer = advanceQuizTurn();
                const next = generateQuizRound(quizRound.targetDigit);
                setQuizRound(next);
                setWobbleDigit(null);
                window.setTimeout(
                  () => speakQuizPromptFor('numbers', next.targetDigit, undefined, nextPlayer),
                  100,
                );
              }}
            />
          ))}

        {category === 'letters' &&
          (mode === 'explore' ? (
            <>
              <LetterStage
                letter={activeLetter}
                color={activeLetterColor}
                language={language}
                alphabetScript={activeAlphabet}
                popKey={popKey}
                speaking={speakingLang !== null}
                burst={burst}
                onAlphabetScriptChange={handleAlphabetScriptChange}
                onTapLetter={handleTapHeroLetter}
                onTapWord={handleTapLetterWord}
                onPrev={() =>
                  handleSelectLetterIndex(
                    cycleLetterIndex(
                      safeLetterIdx,
                      activeAlphabet === 'ar' ? 1 : -1,
                      activeAlphabet,
                    ),
                  )
                }
                onNext={() =>
                  handleSelectLetterIndex(
                    cycleLetterIndex(
                      safeLetterIdx,
                      activeAlphabet === 'ar' ? -1 : 1,
                      activeAlphabet,
                    ),
                  )
                }
              />
              <LetterStrip
                script={activeAlphabet}
                activeIndex={safeLetterIdx}
                colorMap={activeLetterColorMap}
                onSelectIndex={handleSelectLetterIndex}
              />
            </>
          ) : (
            <LetterQuizStage
              round={letterQuizRound}
              player={activePlayer}
              language={language}
              alphabetScript={activeAlphabet}
              colorMap={
                letterQuizRound.script === 'ar'
                  ? DEFAULT_LETTER_COLORS_AR
                  : DEFAULT_LETTER_COLORS_EN
              }
              stars={stars}
              wobbleIndex={wobbleLetterIdx}
              speaking={speakingLang !== null}
              burst={burst}
              onAlphabetScriptChange={handleAlphabetScriptChange}
              onRepeatPrompt={() =>
                speakQuizPromptFor('letters', letterQuizRound.targetIndex, letterQuizRound.script)
              }
              onGuess={handleLetterQuizGuess}
              onNextRound={() => {
                const nextPlayer = advanceQuizTurn();
                const next = generateLetterQuizRound(activeAlphabet, letterQuizRound.targetIndex);
                setLetterQuizRound(next);
                setWobbleLetterIdx(null);
                window.setTimeout(
                  () => speakQuizPromptFor('letters', next.targetIndex, activeAlphabet, nextPlayer),
                  100,
                );
              }}
            />
          ))}

        {category === 'colors' &&
          (mode === 'explore' ? (
            <>
              <ColorStage
                entry={activeColorEntry}
                language={language}
                popKey={popKey}
                speakingLang={speakingLang}
                burst={burst}
                onTapColor={handleTapHeroColor}
                onSpeakArabic={() => speakColorEntry(activeColorIdx, 'ar')}
                onSpeakEnglish={() => speakColorEntry(activeColorIdx, 'en')}
                onPrev={() => handleSelectColorIdx(cycleItemIndex(activeColorIdx, -1, COLORS_DATA.length))}
                onNext={() => handleSelectColorIdx(cycleItemIndex(activeColorIdx, 1, COLORS_DATA.length))}
              />
              <ColorStrip
                activeIndex={activeColorIdx}
                onSelectIndex={handleSelectColorIdx}
              />
            </>
          ) : (
            <ColorQuizStage
              round={colorQuizRound}
              player={activePlayer}
              language={language}
              stars={stars}
              wobbleIndex={wobbleColorIdx}
              speaking={speakingLang !== null}
              burst={burst}
              onRepeatPrompt={() => speakQuizPromptFor('colors', colorQuizRound.targetIndex)}
              onGuess={handleColorQuizGuess}
              onNextRound={() => {
                const nextPlayer = advanceQuizTurn();
                const next = generateItemQuizRound(COLORS_DATA.length, colorQuizRound.targetIndex);
                setColorQuizRound(next);
                setWobbleColorIdx(null);
                window.setTimeout(
                  () => speakQuizPromptFor('colors', next.targetIndex, undefined, nextPlayer),
                  100,
                );
              }}
            />
          ))}

        {category === 'shapes' &&
          (mode === 'explore' ? (
            <>
              <ShapeStage
                entry={activeShapeEntry}
                language={language}
                popKey={popKey}
                speakingLang={speakingLang}
                burst={burst}
                onTapShape={handleTapHeroShape}
                onSpeakArabic={() => speakShapeEntry(activeShapeIdx, 'ar')}
                onSpeakEnglish={() => speakShapeEntry(activeShapeIdx, 'en')}
                onPrev={() => handleSelectShapeIdx(cycleItemIndex(activeShapeIdx, -1, SHAPES_DATA.length))}
                onNext={() => handleSelectShapeIdx(cycleItemIndex(activeShapeIdx, 1, SHAPES_DATA.length))}
              />
              <ShapeStrip
                activeIndex={activeShapeIdx}
                onSelectIndex={handleSelectShapeIdx}
              />
            </>
          ) : (
            <ShapeQuizStage
              round={shapeQuizRound}
              player={activePlayer}
              language={language}
              stars={stars}
              wobbleIndex={wobbleShapeIdx}
              speaking={speakingLang !== null}
              burst={burst}
              onRepeatPrompt={() => speakQuizPromptFor('shapes', shapeQuizRound.targetIndex)}
              onGuess={handleShapeQuizGuess}
              onNextRound={() => {
                const nextPlayer = advanceQuizTurn();
                const next = generateItemQuizRound(SHAPES_DATA.length, shapeQuizRound.targetIndex);
                setShapeQuizRound(next);
                setWobbleShapeIdx(null);
                window.setTimeout(
                  () => speakQuizPromptFor('shapes', next.targetIndex, undefined, nextPlayer),
                  100,
                );
              }}
            />
          ))}

        {category === 'vehicles' &&
          (mode === 'explore' ? (
            <>
              <VehicleStage
                entry={activeVehicleEntry}
                language={language}
                popKey={popKey}
                speakingLang={speakingLang}
                burst={burst}
                onTapVehicle={handleTapHeroVehicle}
                onSpeakArabic={() => speakVehicleEntry(activeVehicleIdx, 'ar')}
                onSpeakEnglish={() => speakVehicleEntry(activeVehicleIdx, 'en')}
                onPrev={() => handleSelectVehicleIdx(cycleItemIndex(activeVehicleIdx, -1, VEHICLES_DATA.length))}
                onNext={() => handleSelectVehicleIdx(cycleItemIndex(activeVehicleIdx, 1, VEHICLES_DATA.length))}
              />
              <VehicleStrip
                activeIndex={activeVehicleIdx}
                onSelectIndex={handleSelectVehicleIdx}
              />
            </>
          ) : (
            <VehicleQuizStage
              round={vehicleQuizRound}
              player={activePlayer}
              language={language}
              stars={stars}
              wobbleIndex={wobbleVehicleIdx}
              speaking={speakingLang !== null}
              burst={burst}
              onRepeatPrompt={() => speakQuizPromptFor('vehicles', vehicleQuizRound.targetIndex)}
              onGuess={handleVehicleQuizGuess}
              onNextRound={() => {
                const nextPlayer = advanceQuizTurn();
                const next = generateItemQuizRound(VEHICLES_DATA.length, vehicleQuizRound.targetIndex);
                setVehicleQuizRound(next);
                setWobbleVehicleIdx(null);
                window.setTimeout(
                  () => speakQuizPromptFor('vehicles', next.targetIndex, undefined, nextPlayer),
                  100,
                );
              }}
            />
          ))}
      </main>

      <SettingsModal
        open={settingsOpen}
        language={language}
        settings={playerSettings}
        onChange={handlePlayerSettingsChange}
        onClose={() => setSettingsOpen(false)}
      />
      <OfflineIndicator language={language} />
    </div>
  );
}
