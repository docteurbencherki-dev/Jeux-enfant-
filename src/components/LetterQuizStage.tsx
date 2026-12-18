import { ArrowRight, Check, Star, Volume2 } from 'lucide-react';
import {
  getLettersForScript,
  LETTERS_UI_COPY,
  type AlphabetScript,
} from '../data/letters';
import { UI_COPY, type LanguageMode } from '../data/numbers';
import { getColorOrDefault } from '../game/stateLogic';
import type { LetterQuizRound } from '../game/lettersLogic';
import {
  getPlayerDisplayEn,
  getPraiseTextAr,
  getPraiseTextEn,
  getTryAgainTextAr,
  getTryAgainTextEn,
  type PlayerProfile,
} from '../game/players';
import { ParticleBurst, type BurstEvent } from './ParticleBurst';
import { QuizTurnBanner } from './QuizTurnBanner';

interface LetterQuizStageProps {
  round: LetterQuizRound;
  player?: PlayerProfile;
  language: LanguageMode;
  alphabetScript: AlphabetScript;
  colorMap: Record<string, string>;
  stars: number;
  wobbleIndex: number | null;
  speaking: boolean;
  burst: BurstEvent | null;
  onAlphabetScriptChange: (script: AlphabetScript) => void;
  onRepeatPrompt: () => void;
  onGuess: (index: number) => void;
  onNextRound: () => void;
}

export function LetterQuizStage({
  round,
  player,
  language,
  alphabetScript,
  colorMap,
  stars,
  wobbleIndex,
  speaking,
  burst,
  onAlphabetScriptChange,
  onRepeatPrompt,
  onGuess,
  onNextRound,
}: LetterQuizStageProps) {
  const letters = getLettersForScript(round.script);
  const target = letters[round.targetIndex];
  const isArabic = round.script === 'ar';
  const showAr = language === 'ar' || language === 'both';
  const showEn = language === 'en' || language === 'both';

  return (
    <section
      aria-label="Find the letter quiz"
      className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-4 py-2 sm:gap-6 sm:px-6"
    >
      {/* Optional alphabet switch in bilingual mode */}
      {language === 'both' && (
        <div
          role="group"
          aria-label="Quiz alphabet selection"
          className="inline-flex items-center gap-1 rounded-xl border border-[#E6DCCE] bg-white/90 p-1 shadow-sm"
          dir="ltr"
        >
          <button
            type="button"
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

      {/* Prompt Card (spoiler-free neutral underline) */}
      <div className="flex w-full max-w-xl flex-col items-center gap-3 rounded-3xl border border-[#EAE0D2] bg-white px-5 py-4 text-center shadow-sm sm:px-8 sm:py-5">
        <div className="flex items-center gap-2">
          {player && <QuizTurnBanner player={player} language={language} />}
          <div className="flex items-center gap-1 text-sm font-bold text-[#B37804] tabular-nums sm:hidden">
            <Star className="h-4 w-4 fill-[#F2B21B] text-[#C98B05]" aria-hidden="true" />
            <span>{stars}</span>
          </div>
        </div>

        {isArabic ? (
          <h2
            className="font-arabic pt-1 text-2xl font-bold leading-[1.45] text-[#2C241E] sm:text-3xl"
            dir="rtl"
          >
            {LETTERS_UI_COPY.quizPromptAr}{' '}
            <span className="underline decoration-[#EA701A] decoration-[3px] underline-offset-[7px]">
              {target.nameDisplay}
            </span>
            {player && (
              <>
                {' '}
                يا{' '}
                <span style={{ color: player.accentHex }}>{player.nameAr}</span>
              </>
            )}
            ؟
          </h2>
        ) : (
          <h2
            className="font-latin text-2xl font-bold text-[#2C241E] sm:text-3xl"
            dir="ltr"
          >
            {LETTERS_UI_COPY.quizPromptEn}{' '}
            <span className="underline decoration-[#EA701A] decoration-[3px] underline-offset-4">
              {target.nameDisplay}
            </span>
            {player && (
              <>
                ,{' '}
                <span style={{ color: player.accentHex }}>
                  {getPlayerDisplayEn(player)}
                </span>
              </>
            )}
            ?
          </h2>
        )}

        <button
          type="button"
          onClick={onRepeatPrompt}
          className={`mt-1 flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border-b-[3px] px-5 py-2 text-sm font-bold shadow-sm transition-all active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 ${
            speaking
              ? 'border-[#1F4FB0] bg-[#2F6FDE] text-white'
              : 'border-[#DFD4C5] bg-[#FAF7F0] text-[#2C241E] hover:bg-[#F3ECE2]'
          }`}
        >
          <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="flex items-center gap-2 whitespace-nowrap">
            {showAr && (
              <span className="font-arabic" dir="rtl">
                {UI_COPY.quizRepeatAr}
              </span>
            )}
            {showAr && showEn && (
              <span className="opacity-60" aria-hidden="true">
                ·
              </span>
            )}
            {showEn && (
              <span className="font-latin" dir="ltr">
                {UI_COPY.quizRepeatEn}
              </span>
            )}
          </span>
        </button>
      </div>

      {/* 4 Big Tactile Letter Choices */}
      <div
        className="relative grid w-full max-w-xl grid-cols-2 gap-3.5 sm:gap-5"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        <ParticleBurst burst={burst} />

        {round.choices.map((idx) => {
          const entry = letters[idx];
          const color = getColorOrDefault(colorMap[entry.id]);
          const isCorrectChoice = round.solved && idx === round.targetIndex;
          const isWrongChoice = round.wrongIndices.includes(idx);
          const isWobbling = wobbleIndex === idx;

          return (
            <button
              key={entry.id}
              type="button"
              data-testid={`letter-quiz-choice-${entry.id}`}
              data-target={idx === round.targetIndex ? 'true' : 'false'}
              disabled={round.solved && idx !== round.targetIndex}
              onClick={() => onGuess(idx)}
              style={{
                backgroundColor: color.hex,
                borderBottomColor: color.darkHex,
                color: color.contrastText,
              }}
              className={`relative flex h-28 cursor-pointer items-center justify-center rounded-3xl border-b-[6px] font-bold shadow-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:h-36 ${
                isArabic
                  ? 'font-arabic text-6xl sm:text-7xl'
                  : 'font-latin text-5xl sm:text-6xl'
              } ${isWobbling ? 'animate-soft-wobble' : ''} ${
                isCorrectChoice
                  ? 'scale-105 ring-4 ring-[#269B56] ring-offset-2 ring-offset-[#FAF7F0]'
                  : isWrongChoice
                    ? 'opacity-45'
                    : round.solved
                      ? 'cursor-default opacity-35'
                      : 'hover:scale-[1.03] active:translate-y-1 active:border-b-2'
              }`}
              aria-label={`${entry.glyph} - ${entry.nameSpoken}`}
            >
              <span>{entry.glyph}</span>
              {entry.secondaryGlyph && (
                <span className="ml-1.5 text-4xl opacity-85 sm:text-5xl">
                  {entry.secondaryGlyph}
                </span>
              )}
              {isCorrectChoice && (
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1B733E] shadow">
                  <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback & Next Action */}
      <div className="flex min-h-[58px] items-center justify-center">
        {round.solved ? (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="flex flex-wrap items-center justify-center gap-2 text-xl font-bold text-[#1B733E] sm:text-2xl">
              {showAr && (
                <span className="font-arabic" dir="rtl">
                  {getPraiseTextAr(player)}
                </span>
              )}
              {showAr && showEn && <span aria-hidden="true">·</span>}
              {showEn && (
                <span className="font-latin" dir="ltr">
                  {getPraiseTextEn(player)}
                </span>
              )}
            </span>
            <button
              type="button"
              data-testid="letter-quiz-next-button"
              onClick={onNextRound}
              className="flex min-h-[50px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl border-b-[4px] border-[#1B733E] bg-[#269B56] px-6 py-2.5 text-base font-bold text-white shadow-md transition-all hover:bg-[#228B4D] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
            >
              <span className="flex items-center gap-2">
                {showAr && (
                  <span className="font-arabic" dir="rtl">
                    {LETTERS_UI_COPY.quizNextAr}
                  </span>
                )}
                {showAr && showEn && (
                  <span className="text-emerald-200" aria-hidden="true">
                    ·
                  </span>
                )}
                {showEn && (
                  <span className="font-latin" dir="ltr">
                    {LETTERS_UI_COPY.quizNextEn}
                  </span>
                )}
              </span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        ) : round.wrongIndices.length > 0 ? (
          <p className="flex flex-wrap items-center justify-center gap-2 text-base font-bold text-[#B9500C] sm:text-lg">
            {showAr && (
              <span className="font-arabic" dir="rtl">
                {getTryAgainTextAr(player)}
              </span>
            )}
            {showAr && showEn && <span aria-hidden="true">·</span>}
            {showEn && (
              <span className="font-latin" dir="ltr">
                {getTryAgainTextEn(player)}
              </span>
            )}
          </p>
        ) : null}
      </div>
    </section>
  );
}
