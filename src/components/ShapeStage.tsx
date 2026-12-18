import { ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { CATEGORY_UI_COPY, type ShapeEntry } from '../data/colorsAndShapes';
import { UI_COPY, type LanguageMode } from '../data/numbers';
import { ParticleBurst, type BurstEvent } from './ParticleBurst';
import { ShapeSvg } from './ShapeSvg';

interface ShapeStageProps {
  entry: ShapeEntry;
  language: LanguageMode;
  popKey: number;
  speakingLang: 'ar-SA' | 'en-US' | null;
  burst: BurstEvent | null;
  onTapShape: () => void;
  onSpeakArabic: () => void;
  onSpeakEnglish: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ShapeStage({
  entry,
  language,
  popKey,
  speakingLang,
  burst,
  onTapShape,
  onSpeakArabic,
  onSpeakEnglish,
  onPrev,
  onNext,
}: ShapeStageProps) {
  const showAr = language === 'ar' || language === 'both';
  const showEn = language === 'en' || language === 'both';
  const isSpeaking = speakingLang !== null;

  return (
    <section
      aria-label={`Shape ${entry.nameEn} stage`}
      className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-3 py-1 sm:gap-5 sm:px-6"
    >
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

        <div className="relative flex w-full max-w-lg flex-col items-center">
          <ParticleBurst burst={burst} />

          <div
            style={{ backgroundColor: entry.softBg }}
            className="relative flex w-full flex-col items-center rounded-[32px] border-2 border-white px-4 py-5 shadow-[0_10px_28px_-12px_rgba(44,36,30,0.16)] transition-colors duration-200 sm:rounded-[40px] sm:px-8 sm:py-7"
          >
            {/* Big tappable SVG shape */}
            <button
              type="button"
              data-testid="active-shape-button"
              data-shape-id={entry.id}
              onClick={onTapShape}
              aria-label={`${entry.nameArPlain}, ${entry.nameEn}. ${CATEGORY_UI_COPY.tapShapeEn}`}
              className="group relative flex w-full cursor-pointer flex-col items-center justify-center rounded-3xl py-1 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
            >
              {isSpeaking && (
                <span
                  aria-hidden="true"
                  className="animate-sound-pulse pointer-events-none absolute h-40 w-40 rounded-full border-4 sm:h-52 sm:w-52"
                  style={{ borderColor: `${entry.hex}55` }}
                />
              )}

              <div
                key={`shape-${entry.id}-${popKey}`}
                className="animate-toy-pop relative"
              >
                <ShapeSvg
                  shape={entry.id}
                  fill={entry.hex}
                  stroke={entry.darkHex}
                  className="h-36 w-36 drop-shadow-sm sm:h-48 sm:w-48"
                />
              </div>

              <span className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#6E6259] sm:text-sm">
                <Volume2
                  className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110"
                  style={{ color: entry.hex }}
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
                        {CATEGORY_UI_COPY.tapShapeAr}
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
                        {CATEGORY_UI_COPY.tapShapeEn}
                      </span>
                    )}
                  </span>
                )}
              </span>
            </button>

            {/* Spoken Shape Name Buttons */}
            <div className="mt-3 flex w-full flex-wrap items-center justify-center gap-2.5 sm:mt-4 sm:gap-3">
              {showAr && (
                <button
                  type="button"
                  onClick={onSpeakArabic}
                  aria-label={`${UI_COPY.hearArLabel}: ${entry.nameArPlain}`}
                  className={`flex min-h-[48px] cursor-pointer items-center gap-2 rounded-2xl border-b-[3px] px-5 py-2 shadow-sm transition-all active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    speakingLang === 'ar-SA'
                      ? 'border-transparent text-white'
                      : 'border-[#E2D6C7] bg-white text-[#2C241E] hover:bg-[#FFFDF9]'
                  }`}
                  style={
                    speakingLang === 'ar-SA'
                      ? { backgroundColor: entry.hex }
                      : undefined
                  }
                  dir="rtl"
                >
                  <Volume2
                    className="h-4 w-4 shrink-0"
                    style={{
                      color: speakingLang === 'ar-SA' ? '#FFFFFF' : entry.hex,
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
                  className={`flex min-h-[48px] cursor-pointer items-center gap-2 rounded-2xl border-b-[3px] px-5 py-2 shadow-sm transition-all active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    speakingLang === 'en-US'
                      ? 'border-transparent text-white'
                      : 'border-[#E2D6C7] bg-white text-[#2C241E] hover:bg-[#FFFDF9]'
                  }`}
                  style={
                    speakingLang === 'en-US'
                      ? { backgroundColor: entry.hex }
                      : undefined
                  }
                  dir="ltr"
                >
                  <Volume2
                    className="h-4 w-4 shrink-0"
                    style={{
                      color: speakingLang === 'en-US' ? '#FFFFFF' : entry.hex,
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
