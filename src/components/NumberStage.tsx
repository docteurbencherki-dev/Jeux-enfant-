import type { CSSProperties } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Volume2,
} from 'lucide-react';
import {
  UI_COPY,
  type LanguageMode,
  type NumberColor,
  type NumberEntry,
  type NumeralScript,
} from '../data/numbers';
import { formatNumberDigit } from '../game/stateLogic';
import { ParticleBurst, type BurstEvent } from './ParticleBurst';

interface NumberStageProps {
  entry: NumberEntry;
  color: NumberColor;
  language: LanguageMode;
  script: NumeralScript;
  popKey: number;
  speakingLang: 'ar-SA' | 'en-US' | null;
  countedIndex: number;
  burst: BurstEvent | null;
  onTapNumber: () => void;
  onSpeakArabic: () => void;
  onSpeakEnglish: () => void;
  onPrev: () => void;
  onNext: () => void;
  onTapStar: (index: number) => void;
}

export function NumberStage({
  entry,
  color,
  language,
  script,
  popKey,
  speakingLang,
  countedIndex,
  burst,
  onTapNumber,
  onSpeakArabic,
  onSpeakEnglish,
  onPrev,
  onNext,
  onTapStar,
}: NumberStageProps) {
  const showAr = language === 'ar' || language === 'both';
  const showEn = language === 'en' || language === 'both';
  const isSpeaking = speakingLang !== null;
  const digitLabel = formatNumberDigit(entry.digit, script);

  const stageTintStyle: CSSProperties = {
    backgroundColor: color.softBg,
  };

  const numberStyle: CSSProperties = {
    color: color.hex,
    textShadow: `0 6px 0 ${color.darkHex}33`,
  };

  return (
    <section
      aria-label={`Number ${entry.digit} stage`}
      className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-3 py-1 sm:gap-5 sm:px-6"
    >
      {/* Center Row: Prev Arrow + Hero Number Card + Next Arrow */}
      <div
        className="relative flex w-full max-w-4xl items-center justify-center gap-2 sm:gap-6"
        dir="ltr"
      >
        {/* Prev button */}
        <button
          type="button"
          onClick={onPrev}
          aria-label={`${UI_COPY.prevEn} (${UI_COPY.prevAr})`}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl border-b-[4px] border-[#DFD4C5] bg-white text-[#3F352D] shadow-sm transition-all hover:bg-[#FDF9F3] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:h-16 sm:w-16"
        >
          <ChevronLeft className="h-6 w-6 sm:h-8 sm:w-8" aria-hidden="true" />
        </button>

        {/* Hero Interactive Number Card */}
        <div className="relative flex w-full max-w-lg flex-col items-center">
          <ParticleBurst burst={burst} />

          {/* Main tappable surface */}
          <div
            style={stageTintStyle}
            className="relative flex w-full flex-col items-center rounded-[32px] border-2 border-white px-4 py-5 shadow-[0_10px_28px_-12px_rgba(44,36,30,0.16)] transition-colors duration-200 sm:rounded-[40px] sm:px-8 sm:py-7"
          >
            {/* Big Tappable Number Button */}
            <button
              type="button"
              data-testid="active-number-button"
              data-digit={entry.digit}
              data-color={color.id}
              onClick={onTapNumber}
              aria-label={`${entry.nameArPlain}, ${entry.nameEn}. ${UI_COPY.tapToHearEn}`}
              className="group relative flex min-h-[140px] w-full cursor-pointer flex-col items-center justify-center rounded-3xl transition-transform duration-150 hover:scale-[1.02] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 sm:min-h-[200px]"
            >
              {/* Soft sound pulse halo when speaking */}
              {isSpeaking && (
                <span
                  aria-hidden="true"
                  className="animate-sound-pulse pointer-events-none absolute h-36 w-36 rounded-full border-4 sm:h-48 sm:w-48"
                  style={{ borderColor: `${color.hex}66` }}
                />
              )}

              <span
                key={`digit-${entry.digit}-${popKey}`}
                style={numberStyle}
                className="animate-toy-pop font-latin relative select-none text-[112px] font-bold leading-none tracking-tight sm:text-[156px]"
              >
                {digitLabel}
              </span>

              {/* Small tap-to-speak indicator text */}
              <span className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#6E6259] sm:text-sm">
                <Volume2
                  className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110"
                  style={{ color: color.hex }}
                  aria-hidden="true"
                />
                {isSpeaking ? (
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
                        {UI_COPY.tapToHearAr}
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
                        {UI_COPY.tapToHearEn}
                      </span>
                    )}
                  </span>
                )}
              </span>
            </button>

            {/* Spoken Number Name Readout + Individual Language Speak Buttons */}
            <div className="mt-3 flex w-full flex-wrap items-center justify-center gap-2.5 sm:mt-4 sm:gap-3">
              {showAr && (
                <button
                  type="button"
                  onClick={onSpeakArabic}
                  aria-label={`${UI_COPY.hearArLabel}: ${entry.nameArPlain}`}
                  className={`flex min-h-[48px] cursor-pointer items-center gap-2 rounded-2xl border-b-[3px] px-4 py-2 text-[#2C241E] shadow-sm transition-all active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:px-5 ${
                    speakingLang === 'ar-SA'
                      ? 'border-transparent text-white'
                      : 'border-[#E2D6C7] bg-white hover:bg-[#FFFDF9]'
                  }`}
                  style={
                    speakingLang === 'ar-SA'
                      ? { backgroundColor: color.hex }
                      : undefined
                  }
                  dir="rtl"
                >
                  <Volume2
                    className="h-4 w-4 shrink-0"
                    style={{
                      color: speakingLang === 'ar-SA' ? '#FFFFFF' : color.hex,
                    }}
                    aria-hidden="true"
                  />
                  <span className="font-arabic whitespace-nowrap text-2xl font-bold leading-none sm:text-3xl">
                    {entry.nameAr}
                  </span>
                </button>
              )}

              {showEn && (
                <button
                  type="button"
                  onClick={onSpeakEnglish}
                  aria-label={`${UI_COPY.hearEnLabel}: ${entry.nameEn}`}
                  className={`flex min-h-[48px] cursor-pointer items-center gap-2 rounded-2xl border-b-[3px] px-4 py-2 text-[#2C241E] shadow-sm transition-all active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:px-5 ${
                    speakingLang === 'en-US'
                      ? 'border-transparent text-white'
                      : 'border-[#E2D6C7] bg-white hover:bg-[#FFFDF9]'
                  }`}
                  style={
                    speakingLang === 'en-US'
                      ? { backgroundColor: color.hex }
                      : undefined
                  }
                  dir="ltr"
                >
                  <Volume2
                    className="h-4 w-4 shrink-0"
                    style={{
                      color: speakingLang === 'en-US' ? '#FFFFFF' : color.hex,
                    }}
                    aria-hidden="true"
                  />
                  <span className="font-latin whitespace-nowrap text-xl font-bold leading-none sm:text-2xl">
                    {entry.nameEn}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Next button */}
        <button
          type="button"
          onClick={onNext}
          aria-label={`${UI_COPY.nextEn} (${UI_COPY.nextAr})`}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl border-b-[4px] border-[#DFD4C5] bg-white text-[#3F352D] shadow-sm transition-all hover:bg-[#FDF9F3] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:h-16 sm:w-16"
        >
          <ChevronRight className="h-6 w-6 sm:h-8 sm:w-8" aria-hidden="true" />
        </button>
      </div>

      {/* Interactive Counting Stars Tray (shows exact quantity 0–9) */}
      <div
        className="flex min-h-[52px] w-full max-w-xl flex-col items-center justify-center gap-1.5 sm:min-h-[60px]"
        aria-label={
          entry.digit === 0
            ? UI_COPY.zeroEmptyEn
            : `${entry.digit} counting stars`
        }
      >
        {entry.digit === 0 ? (
          <div className="flex items-center gap-2 text-sm font-semibold text-[#7A6C60]">
            <span
              aria-hidden="true"
              className="inline-block h-6 w-6 rounded-full border-2 border-dashed"
              style={{ borderColor: color.hex }}
            />
            <span>
              {language === 'ar'
                ? UI_COPY.zeroEmptyAr
                : language === 'en'
                  ? UI_COPY.zeroEmptyEn
                  : `${UI_COPY.zeroEmptyAr} · ${UI_COPY.zeroEmptyEn}`}
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {Array.from({ length: entry.digit }, (_, idx) => {
              const highlighted = idx <= countedIndex;
              return (
                <button
                  key={`${entry.digit}-star-${idx}`}
                  type="button"
                  onClick={() => onTapStar(idx)}
                  aria-label={`Count star ${idx + 1}`}
                  style={{
                    animationDelay: `${idx * 40}ms`,
                  }}
                  className="animate-count-dot flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition-transform duration-150 hover:scale-110 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:h-11 sm:w-11"
                >
                  <Star
                    className={`h-8 w-8 transition-transform duration-150 sm:h-9 sm:w-9 ${
                      highlighted ? 'scale-110' : 'scale-100'
                    }`}
                    fill={color.hex}
                    color={color.darkHex}
                    strokeWidth={1.8}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
