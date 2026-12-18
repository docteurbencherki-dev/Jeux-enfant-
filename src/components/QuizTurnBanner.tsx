import { UserRound } from 'lucide-react';
import type { LanguageMode } from '../data/numbers';
import {
  getTurnLabelAr,
  getTurnLabelEn,
  type PlayerProfile,
} from '../game/players';

interface QuizTurnBannerProps {
  player: PlayerProfile;
  language: LanguageMode;
}

export function QuizTurnBanner({ player, language }: QuizTurnBannerProps) {
  const showAr = language === 'ar' || language === 'both';
  const showEn = language === 'en' || language === 'both';

  return (
    <div
      data-testid="active-player-turn"
      data-player-id={player.id}
      style={{
        backgroundColor: player.softBg,
        borderColor: player.borderHex,
        color: player.accentHex,
      }}
      className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1 text-sm font-bold sm:text-base"
    >
      <UserRound className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      <span className="flex items-center gap-1.5 whitespace-nowrap">
        {showAr && (
          <span className="font-arabic" dir="rtl">
            {getTurnLabelAr(player)}
          </span>
        )}
        {showAr && showEn && (
          <span className="opacity-50" aria-hidden="true">
            ·
          </span>
        )}
        {showEn && (
          <span className="font-latin" dir="ltr">
            {getTurnLabelEn(player)}
          </span>
        )}
      </span>
    </div>
  );
}
