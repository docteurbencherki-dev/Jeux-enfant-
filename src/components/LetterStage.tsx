import type { CSSProperties } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
} from 'lucide-react';
import {
  LETTERS_UI_COPY,
  type AlphabetScript,
  type LetterEntry,
} from '../data/letters';
import {
  UI_COPY,
  type LanguageMode,
  type NumberColor,
} from '../data/numbers';
import { ParticleBurst, type BurstEvent } from './ParticleBurst';

interface LetterStageProps {
  letter: LetterEntry;
  color: NumberColor;
  language: LanguageMode;
  alphabetScript: AlphabetScript;
  popKey: number;
  speaking: boolean;
  burst: BurstEvent | null;
  onAlphabetScriptChange: (script: AlphabetScript) => void;
  onTapLetter: () => void;
  onTapWord: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LetterStage({
  letter,
  color,
  language,
  alphabetScript,
  popKey,
  speaking,
  burst,
  onAlphabetScriptChange,
  onTapLetter,
  onTapWord,
  onPrev,
  onNext,
}: LetterStageProps) {
  const showAr = language === 'ar' || language === 'both';
  const showEn = language === 'en' || language === 'both';
  const isArabic = letter.script === 'ar';

  const stageTintStyle: CSSProperties = {
    backgroundColor: color.softBg,
  };

  const glyphStyle: CSSProperties = {
    color: color.hex,
    textShadow: `0 6px 0 ${color.darkHex}33`,
  };

  return (
    <section
      aria-label={`Letter ${letter.nameSpoken} stage`}
      className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-2.5 px-3 py-1 sm:gap-4 sm:px-6"
    >
      {/* Alphabet switcher when in Bilingual mode */}
      {language === 'both' && (
        <div
          role="group"
          aria-label="Alphabet selection"
          className="inline-flex items-center gap-1 rounded-xl border border-[#E6DCCE] bg-white/90 p-1 shadow-sm"
          dir="ltr"
        >
          <button
            type="button"
            data-testid="alphabet-tab-ar"
            aria-pressed={alphabetScript === 'ar'}
            onClick={() => onAlphabetScriptChange('ar')}
            className={`font-arabic min-h-[34px] cursor-pointer whitespace-nowrap rounded-lg px-4 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
              alphabetScript === 'ar'
                ? 'bg-[#2C241E] text-white'
                : 'text-[#66594E] hover:bg-[#F3ECE2] hover:text-[#2C241E]'
            }`}
          >
            {LETTERS_UI_COPY.arabicTabLabel}
          </button>
          <button
            type="button"
            data-testid="alphabet-tab-en"
            aria-pressed={alphabetScript === 'en'}
            onClick={() => onAlphabetScriptChange('en')}
            className={`font-latin min-h-[34px] cursor-pointer whitespace-nowrap rounded-lg px-4 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
              alphabetScript === 'en'
                ? 'bg-[#2C241E] text-white'
                : 'text-[#66594E] hover:bg-[#F3ECE2] hover:text-[#2C241E]'
            }`}
          >
            {LETTERS_UI_COPY.englishTabLabel}
          </button>
        </div>
      )}

      {/* Center Row: Prev Arrow + Hero Letter Card + Next Arrow */}
      <div
        className="relative flex w-full max-w-4xl items-center justify-center gap-2 sm:gap-6"
        dir="ltr"
      >
        <button
          type="button"
          onClick={onPrev}
          aria-label={`${UI_COPY.prevEn} (${UI_COPY.prevAr})`}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl border-b-[4px] border-[#DFD4C5] bg-white text-[#3F352D] shadow-sm transition-all hover:bg-[#FDF9F3] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:h-16 sm:w-16"
        >
          <ChevronLeft className="h-6 w-6 sm:h-8 sm:w-8" aria-hidden="true" />
        </button>

        {/* Hero Interactive Letter Card */}
        <div className="relative flex w-full max-w-lg flex-col items-center">
          <ParticleBurst burst={burst} />

          <div
            style={stageTintStyle}
            className="relative flex w-full flex-col items-center rounded-[32px] border-2 border-white px-4 pb-5 pt-5 shadow-[0_10px_28px_-12px_rgba(44,36,30,0.16)] transition-colors duration-200 sm:rounded-[40px] sm:px-8 sm:pb-7 sm:pt-7"
          >
            {/* Big Tappable Letter Button */}
            <button
              type="button"
              data-testid="active-letter-button"
              data-letter-id={letter.id}
              data-glyph={letter.glyph}
              data-color={color.id}
              onClick={onTapLetter}
              aria-label={`${letter.nameSpoken}. ${LETTERS_UI_COPY.tapLetterEn}`}
              className="group relative flex min-h-[120px] w-full cursor-pointer flex-col items-center justify-center rounded-3xl transition-transform duration-150 hover:scale-[1.02] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 sm:min-h-[186px]"
            >
              {speaking && (
                <span
                  aria-hidden="true"
                  className="animate-sound-pulse pointer-events-none absolute h-32 w-32 rounded-full border-4 sm:h-44 sm:w-44"
                  style={{ borderColor: `${color.hex}66` }}
                />
              )}

              <span
                key={`glyph-${letter.id}-${popKey}`}
                style={glyphStyle}
                dir={isArabic ? 'rtl' : 'ltr'}
                className={`animate-toy-pop relative flex select-none items-baseline justify-center gap-3 font-bold ${
                  isArabic
                    ? 'font-arabic text-[84px] leading-[1.22] sm:text-[132px]'
                    : 'font-latin text-[92px] leading-none sm:text-[136px]'
                }`}
              >
                <span>{letter.glyph}</span>
                {letter.secondaryGlyph && (
                  <span className="text-[68px] opacity-85 sm:text-[100px]">
                    {letter.secondaryGlyph}
                  </span>
                )}
              </span>

              <span className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#6E6259] sm:text-sm">
                <Volume2
                  className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110"
                  style={{ color: color.hex }}
                  aria-hidden="true"
                />
                {speaking ? (
                  <span className="flex items-center gap-1.5">
                    {showAr && (
                      <span className="font-arabic" dir="rtl">
                        {UI_COPY.speakingAr}
                      </span>
                    )}
                    {showAr && showEn && <span aria-hidden="true">·</span>}
                    {showEn && (
                      <span className="font-latin" dir="ltr">
                        {UI_COPY.speakingEn}
                      </span>
                    )}
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5">
                    {showAr && (
                      <span className="font-arabic" dir="rtl">
                        {LETTERS_UI_COPY.tapLetterAr}
                      </span>
                    )}
                    {showAr && showEn && (
                      <span className="hidden sm:inline" aria-hidden="true">
                        ·
                      </span>
                    )}
                    {showEn && (
                      <span
                        className={`font-latin ${showAr ? 'hidden sm:inline' : ''}`}
                        dir="ltr"
                      >
                        {LETTERS_UI_COPY.tapLetterEn}
                      </span>
                    )}
                  </span>
                )}
              </span>
            </button>

            {/* Letter Name + Example Word Readout */}
            <div className="mt-2.5 flex w-full flex-wrap items-center justify-center gap-2 sm:mt-3.5 sm:gap-3">
              {/* Spoken Name Chip (Arabic letter name like أَلِف) */}
              {isArabic && (
                <button
                  type="button"
                  onClick={onTapLetter}
                  className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl border-b-[3px] border-[#E2D6C7] bg-white px-4 py-1.5 text-[#2C241E] shadow-sm transition-all hover:bg-[#FFFDF9] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  dir="rtl"
                >
                  <Volume2
                    className="h-4 w-4 shrink-0"
                    style={{ color: color.hex }}
                    aria-hidden="true"
                  />
                  <span className="font-arabic whitespace-nowrap text-xl font-bold leading-none sm:text-2xl">
                    {letter.nameDisplay}
                  </span>
                </button>
              )}

              {/* Tappable Example Word */}
              <button
                type="button"
                data-testid="active-letter-word"
                onClick={onTapWord}
                className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl border-b-[3px] border-[#E2D6C7] bg-white px-4 py-1.5 text-[#2C241E] shadow-sm transition-all hover:bg-[#FFFDF9] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <Volume2
                  className="h-4 w-4 shrink-0"
                  style={{ color: color.hex }}
                  aria-hidden="true"
                />
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <span
                    dir={isArabic ? 'rtl' : 'ltr'}
                    className={`font-bold leading-none ${
                      isArabic
                        ? 'font-arabic text-xl sm:text-2xl'
                        : 'font-latin text-lg sm:text-xl'
                    }`}
                  >
                    {letter.wordDisplay}
                  </span>
                  {language === 'both' && (
                    <>
                      <span className="text-[#B8AAA0]" aria-hidden="true">
                        ·
                      </span>
                      <span
                        dir={isArabic ? 'ltr' : 'rtl'}
                        className={`font-semibold text-[#66594E] ${
                          isArabic
                            ? 'font-latin text-sm sm:text-base'
                            : 'font-arabic text-base sm:text-lg'
                        }`}
                      >
                        {letter.wordTranslation}
                      </span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label={`${UI_COPY.nextEn} (${UI_COPY.nextAr})`}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl border-b-[4px] border-[#DFD4C5] bg-white text-[#3F352D] shadow-sm transition-all hover:bg-[#FDF9F3] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:h-16 sm:w-16"
        >
          <ChevronRight className="h-6 w-6 sm:h-8 sm:w-8" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
