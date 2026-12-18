import { Home, Settings, Volume2, VolumeX, Star } from 'lucide-react';
import {
  CATEGORY_UI_COPY,
  type GameCategory,
} from '../data/colorsAndShapes';
import {
  UI_COPY,
  type GameMode,
  type LanguageMode,
  type NumeralScript,
} from '../data/numbers';
import { VEHICLES_UI_COPY } from '../data/vehicles';

interface TopBarProps {
  category: GameCategory;
  mode: GameMode;
  language: LanguageMode;
  script: NumeralScript;
  muted: boolean;
  stars: number;
  onHome: () => void;
  onCategoryChange: (category: GameCategory) => void;
  onModeChange: (mode: GameMode) => void;
  onLanguageChange: (lang: LanguageMode) => void;
  onScriptToggle: () => void;
  onMuteToggle: () => void;
  onOpenSettings: () => void;
}

const CATEGORY_TABS: Array<{
  id: GameCategory;
  ar: string;
  en: string;
  activeBg: string;
}> = [
  { id: 'numbers', ar: CATEGORY_UI_COPY.numbersShortAr, en: CATEGORY_UI_COPY.numbersEn, activeBg: 'bg-[#269B56] text-white' },
  { id: 'letters', ar: CATEGORY_UI_COPY.lettersShortAr, en: CATEGORY_UI_COPY.lettersEn, activeBg: 'bg-[#2F6FDE] text-white' },
  { id: 'colors', ar: CATEGORY_UI_COPY.colorsShortAr, en: CATEGORY_UI_COPY.colorsEn, activeBg: 'bg-[#E5484D] text-white' },
  { id: 'shapes', ar: CATEGORY_UI_COPY.shapesShortAr, en: CATEGORY_UI_COPY.shapesEn, activeBg: 'bg-[#7C4DCE] text-white' },
  { id: 'vehicles', ar: VEHICLES_UI_COPY.categoryShortAr, en: VEHICLES_UI_COPY.categoryEn, activeBg: 'bg-[#EA701A] text-white' },
];

export function TopBar({
  category,
  mode,
  language,
  script,
  muted,
  stars,
  onHome,
  onCategoryChange,
  onModeChange,
  onLanguageChange,
  onScriptToggle,
  onMuteToggle,
  onOpenSettings,
}: TopBarProps) {
  const label = (ar: string, en: string) => (language === 'en' ? en : ar);

  const renderCategoryGroup = (className: string) => (
    <div
      role="group"
      aria-label="Category"
      className={`items-center gap-0.5 rounded-xl border border-[#E6DCCE] bg-white/90 p-1 shadow-sm ${className}`}
      dir={language === 'en' ? 'ltr' : 'rtl'}
    >
      {CATEGORY_TABS.map((tab) => {
        const active = category === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            data-testid={`category-${tab.id}`}
            aria-pressed={active}
            onClick={() => onCategoryChange(tab.id)}
            className={`min-h-[34px] flex-1 cursor-pointer whitespace-nowrap rounded-lg px-1.5 text-[11px] font-bold transition-colors sm:flex-none sm:px-3 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
              active
                ? tab.activeBg
                : 'text-[#66594E] hover:bg-[#F3ECE2] hover:text-[#2C241E]'
            }`}
          >
            {label(tab.ar, tab.en)}
          </button>
        );
      })}
    </div>
  );

  return (
    <header className="flex w-full shrink-0 flex-col gap-1.5 px-3 py-2 sm:px-6 sm:py-3" dir="ltr">
      {/* Row 1: Home + Desktop Category Bar + Mode + Utility Controls */}
      <div className="flex w-full items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onHome}
            aria-label={UI_COPY.homeLabel}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border-b-[3px] border-[#DFD4C5] bg-white text-[#3F352D] shadow-sm transition-all hover:bg-[#FDF9F3] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:h-11 sm:w-11"
          >
            <Home className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Desktop 5-category bar inline */}
          {renderCategoryGroup('hidden lg:inline-flex shrink-0')}

          {/* Mode switcher: Learn vs Find It */}
          <div
            role="group"
            aria-label="Game mode"
            className="inline-flex shrink-0 items-center gap-0.5 rounded-xl border border-[#E6DCCE] bg-white/90 p-1 shadow-sm"
            dir={language === 'en' ? 'ltr' : 'rtl'}
          >
            <button
              type="button"
              data-testid="mode-explore"
              aria-pressed={mode === 'explore'}
              onClick={() => onModeChange('explore')}
              className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-lg px-3 text-xs font-bold transition-colors sm:px-3.5 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                mode === 'explore'
                  ? 'bg-[#2C241E] text-white'
                  : 'text-[#66594E] hover:bg-[#F3ECE2] hover:text-[#2C241E]'
              }`}
            >
              {label(UI_COPY.exploreAr, UI_COPY.exploreEn)}
            </button>
            <button
              type="button"
              data-testid="mode-quiz"
              aria-pressed={mode === 'quiz'}
              onClick={() => onModeChange('quiz')}
              className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-lg px-3 text-xs font-bold transition-colors sm:px-3.5 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                mode === 'quiz'
                  ? 'bg-[#EA701A] text-white'
                  : 'text-[#66594E] hover:bg-[#F3ECE2] hover:text-[#2C241E]'
              }`}
            >
              {label(CATEGORY_UI_COPY.findShortAr, CATEGORY_UI_COPY.findShortEn)}
            </button>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {(mode === 'quiz' || stars > 0) && (
            <div
              className="hidden items-center gap-1 px-1.5 text-sm font-bold text-[#B37804] tabular-nums sm:flex"
              aria-label={`${UI_COPY.starsLabelEn}: ${stars}`}
            >
              <Star className="h-4 w-4 fill-[#F2B21B] text-[#C98B05]" aria-hidden="true" />
              <span className="font-latin">{stars}</span>
            </div>
          )}

          {/* Desktop language control */}
          <div
            role="group"
            aria-label="Language"
            className="hidden items-center gap-0.5 rounded-xl border border-[#E6DCCE] bg-white/90 p-1 shadow-sm md:inline-flex"
          >
            {(
              [
                { id: 'both', label: 'ع+EN' },
                { id: 'ar', label: 'عربي' },
                { id: 'en', label: 'EN' },
              ] as const
            ).map((item) => {
              const active = language === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onLanguageChange(item.id)}
                  className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-lg px-2.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    active
                      ? 'bg-[#2C241E] text-white'
                      : 'text-[#66594E] hover:bg-[#F3ECE2] hover:text-[#2C241E]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Mobile language cycle */}
          <button
            type="button"
            onClick={() => {
              const next: LanguageMode =
                language === 'both' ? 'ar' : language === 'ar' ? 'en' : 'both';
              onLanguageChange(next);
            }}
            aria-label="Switch language"
            className="flex h-10 min-w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-xl border-b-[3px] border-[#DFD4C5] bg-white px-2 text-xs font-bold text-[#2C241E] shadow-sm active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 md:hidden"
          >
            {language === 'both' ? 'ع+EN' : language === 'ar' ? 'عربي' : 'EN'}
          </button>

          {/* Numeral script toggle only in Numbers */}
          {category === 'numbers' && (
            <button
              type="button"
              onClick={onScriptToggle}
              aria-label={
                script === 'western'
                  ? 'Switch to Eastern Arabic numerals'
                  : 'Switch to Western numerals'
              }
              title={script === 'western' ? 'Switch to ٠١٢٣' : 'Switch to 0123'}
              className="font-latin flex h-10 min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border-b-[3px] border-[#DFD4C5] bg-white px-2 text-sm font-bold text-[#2C241E] shadow-sm transition-all hover:bg-[#FDF9F3] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:h-11"
            >
              {script === 'western' ? '١٢٣' : '123'}
            </button>
          )}

          {/* Mute */}
          <button
            type="button"
            onClick={onMuteToggle}
            aria-pressed={muted}
            aria-label={muted ? UI_COPY.unmuteLabel : UI_COPY.muteLabel}
            className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border-b-[3px] shadow-sm transition-all active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:h-11 sm:w-11 ${
              muted
                ? 'border-[#DFB5B7] bg-[#FDECEC] text-[#B62D32]'
                : 'border-[#DFD4C5] bg-white text-[#2C241E] hover:bg-[#FDF9F3]'
            }`}
          >
            {muted ? (
              <VolumeX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          {/* Settings (Kids Names & Turn Mode) */}
          <button
            type="button"
            data-testid="open-settings-button"
            onClick={onOpenSettings}
            aria-label={language === 'en' ? 'Kids settings' : 'إعدادات الأطفال · Settings'}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border-b-[3px] border-[#DFD4C5] bg-white text-[#2C241E] shadow-sm transition-all hover:bg-[#FDF9F3] active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:h-11 sm:w-11"
          >
            <Settings className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Row 2 (mobile/tablet only): crisp full-width 5-category bar */}
      <div className="w-full lg:hidden">
        {renderCategoryGroup('flex w-full')}
      </div>
    </header>
  );
}
