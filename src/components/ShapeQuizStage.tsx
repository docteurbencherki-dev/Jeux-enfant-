import { ArrowRight, Check, Star, Volume2 } from 'lucide-react';
import { CATEGORY_UI_COPY, SHAPES_DATA } from '../data/colorsAndShapes';
import { UI_COPY, type LanguageMode } from '../data/numbers';
import type { ItemQuizRound } from '../game/categoryLogic';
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
import { ShapeSvg } from './ShapeSvg';

interface ShapeQuizStageProps {
  round: ItemQuizRound;
  player?: PlayerProfile;
  language: LanguageMode;
  stars: number;
  wobbleIndex: number | null;
  speaking: boolean;
  burst: BurstEvent | null;
  onRepeatPrompt: () => void;
  onGuess: (index: number) => void;
  onNextRound: () => void;
}

export function ShapeQuizStage({
  round,
  player,
  language,
  stars,
  wobbleIndex,
  speaking,
  burst,
  onRepeatPrompt,
  onGuess,
  onNextRound,
}: ShapeQuizStageProps) {
  const target = SHAPES_DATA[round.targetIndex];
  const showAr = language === 'ar' || language === 'both';
  const showEn = language === 'en' || language === 'both';

  return (
    <section
      aria-label="Find the shape quiz"
      className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-5 px-4 py-3 sm:gap-7 sm:px-6"
    >
      <div className="flex w-full max-w-xl flex-col items-center gap-3 rounded-3xl border border-[#EAE0D2] bg-white px-5 py-4 text-center shadow-sm sm:px-8 sm:py-5">
        <div className="flex items-center gap-2">
          {player && <QuizTurnBanner player={player} language={language} />}
          <div className="flex items-center gap-1 text-sm font-bold text-[#B37804] tabular-nums sm:hidden">
            <Star className="h-4 w-4 fill-[#F2B21B] text-[#C98B05]" aria-hidden="true" />
            <span>{stars}</span>
          </div>
        </div>

        {showAr && (
          <h2 className="font-arabic pt-1 text-2xl font-bold leading-[1.45] text-[#2C241E] sm:text-3xl" dir="rtl">
            {CATEGORY_UI_COPY.quizShapePromptAr}{' '}
            <span className="underline decoration-[#EA701A] decoration-[3px] underline-offset-[7px]">
              {target.nameAr}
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
        )}

        {showEn && (
          <p
            className={`font-latin font-bold ${
              showAr ? 'text-lg text-[#5E5248] sm:text-xl' : 'text-2xl text-[#2C241E] sm:text-3xl'
            }`}
            dir="ltr"
          >
            {CATEGORY_UI_COPY.quizShapePromptEn}{' '}
            <span className="underline decoration-[#EA701A] decoration-[3px] underline-offset-4">
              {target.nameEn}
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
          </p>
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

      {/* 4 Big Shape Cards */}
      <div className="relative grid w-full max-w-xl grid-cols-2 gap-3.5 sm:gap-5" dir="ltr">
        <ParticleBurst burst={burst} />

        {round.choices.map((idx) => {
          const entry = SHAPES_DATA[idx];
          const isCorrectChoice = round.solved && idx === round.targetIndex;
          const isWrongChoice = round.wrongIndices.includes(idx);
          const isWobbling = wobbleIndex === idx;

          return (
            <button
              key={entry.id}
              type="button"
              data-testid={`shape-quiz-choice-${entry.id}`}
              data-target={idx === round.targetIndex ? 'true' : 'false'}
              disabled={round.solved && idx !== round.targetIndex}
              onClick={() => onGuess(idx)}
              style={{ backgroundColor: entry.softBg }}
              className={`relative flex h-28 cursor-pointer items-center justify-center rounded-3xl border-b-[6px] border-[#DFD4C5] shadow-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:h-36 ${
                isWobbling ? 'animate-soft-wobble' : ''
              } ${
                isCorrectChoice
                  ? 'scale-105 ring-4 ring-[#269B56] ring-offset-2 ring-offset-[#FAF7F0]'
                  : isWrongChoice
                    ? 'opacity-40'
                    : round.solved
                      ? 'cursor-default opacity-30'
                      : 'hover:scale-[1.03] active:translate-y-1 active:border-b-2'
              }`}
              aria-label={`${entry.nameEn} - ${entry.nameArPlain}`}
            >
              <ShapeSvg
                shape={entry.id}
                fill={entry.hex}
                stroke={entry.darkHex}
                className="h-20 w-20 sm:h-24 sm:w-24"
              />
              {isCorrectChoice && (
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1B733E] shadow">
                  <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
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
              data-testid="shape-quiz-next-button"
              onClick={onNextRound}
              className="flex min-h-[50px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl border-b-[4px] border-[#1B733E] bg-[#269B56] px-6 py-2.5 text-base font-bold text-white shadow-md transition-all hover:bg-[#228B4D] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
            >
              <span className="flex items-center gap-2">
                {showAr && (
                  <span className="font-arabic" dir="rtl">
                    {CATEGORY_UI_COPY.quizShapeNextAr}
                  </span>
                )}
                {showAr && showEn && (
                  <span className="text-emerald-200" aria-hidden="true">
                    ·
                  </span>
                )}
                {showEn && (
                  <span className="font-latin" dir="ltr">
                    {CATEGORY_UI_COPY.quizShapeNextEn}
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
