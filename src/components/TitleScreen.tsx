import type { CSSProperties } from 'react';
import { Palette, Settings, Shapes, Truck, Type, Hash } from 'lucide-react';
import {
  CATEGORY_UI_COPY,
  type GameCategory,
} from '../data/colorsAndShapes';
import {
  UI_COPY,
  type LanguageMode,
  type NumeralScript,
} from '../data/numbers';
import { VEHICLES_UI_COPY } from '../data/vehicles';
import { formatNumberDigit } from '../game/stateLogic';
import { ShapeSvg } from './ShapeSvg';
import { VehicleSvg } from './VehicleSvg';

const TITLE_BG_SRC = '/src/assets/images/playroom_title_bg_1797613751176.jpg';

interface TitleScreenProps {
  language: LanguageMode;
  script: NumeralScript;
  onLanguageChange: (lang: LanguageMode) => void;
  onStart: (category: GameCategory) => void;
  onPreviewBlock: (kind: 'number' | 'ar-letter' | 'en-letter' | 'shape' | 'vehicle') => void;
  onOpenSettings: () => void;
}

export function TitleScreen({
  language,
  script,
  onLanguageChange,
  onStart,
  onPreviewBlock,
  onOpenSettings,
}: TitleScreenProps) {
  const showAr = language === 'ar' || language === 'both';
  const showEn = language === 'en' || language === 'both';

  const cards: Array<{
    id: GameCategory;
    bg: string;
    lip: string;
    ring: string;
    ar: string;
    en: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'numbers',
      bg: '#269B56',
      lip: '#1B733E',
      ring: 'focus-visible:ring-emerald-300',
      ar: CATEGORY_UI_COPY.numbersAr,
      en: CATEGORY_UI_COPY.numbersEn,
      icon: <Hash className="h-6 w-6 shrink-0" strokeWidth={2.6} aria-hidden="true" />,
    },
    {
      id: 'letters',
      bg: '#2F6FDE',
      lip: '#1F4FB0',
      ring: 'focus-visible:ring-blue-300',
      ar: CATEGORY_UI_COPY.lettersAr,
      en: CATEGORY_UI_COPY.lettersEn,
      icon: <Type className="h-6 w-6 shrink-0" strokeWidth={2.6} aria-hidden="true" />,
    },
    {
      id: 'colors',
      bg: '#E5484D',
      lip: '#B62D32',
      ring: 'focus-visible:ring-rose-300',
      ar: CATEGORY_UI_COPY.colorsAr,
      en: CATEGORY_UI_COPY.colorsEn,
      icon: <Palette className="h-6 w-6 shrink-0" strokeWidth={2.4} aria-hidden="true" />,
    },
    {
      id: 'shapes',
      bg: '#7C4DCE',
      lip: '#5933A1',
      ring: 'focus-visible:ring-purple-300',
      ar: CATEGORY_UI_COPY.shapesAr,
      en: CATEGORY_UI_COPY.shapesEn,
      icon: <Shapes className="h-6 w-6 shrink-0" strokeWidth={2.4} aria-hidden="true" />,
    },
    {
      id: 'vehicles',
      bg: '#EA701A',
      lip: '#B9500C',
      ring: 'focus-visible:ring-orange-300',
      ar: VEHICLES_UI_COPY.categoryAr,
      en: VEHICLES_UI_COPY.categoryEn,
      icon: <Truck className="h-6 w-6 shrink-0" strokeWidth={2.4} aria-hidden="true" />,
    },
  ];

  return (
    <main className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#FAF7F0] px-5 py-5">
      {/* Illustrated watercolor storybook backdrop */}
      <img
        src={TITLE_BG_SRC}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-95"
      />

      {/* Kids Settings shortcut */}
      <button
        type="button"
        data-testid="title-settings-button"
        onClick={onOpenSettings}
        aria-label={language === 'en' ? 'Kids settings' : 'إعدادات الأطفال · Settings'}
        className="absolute right-4 top-4 z-20 flex h-11 cursor-pointer items-center gap-1.5 rounded-xl border-b-[3px] border-[#DFD4C5] bg-white/95 px-3 text-xs font-bold text-[#2C241E] shadow-sm transition-all hover:bg-white active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:right-6 sm:top-5 sm:px-3.5 sm:text-sm"
      >
        <Settings className="h-4 w-4 shrink-0 text-[#EA701A]" aria-hidden="true" />
        <span className="font-arabic whitespace-nowrap">
          {language === 'en' ? 'Settings' : 'الإعدادات'}
        </span>
      </button>

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        {/* Floating preview toy blocks representing all 5 categories */}
        <div
          className="mb-4 flex items-center justify-center gap-2 sm:mb-5 sm:gap-4"
          dir="ltr"
        >
          <button
            type="button"
            onClick={() => onPreviewBlock('number')}
            aria-label="Number 1"
            style={
              {
                '--float-rot': '-6deg',
                '--float-dur': '4.4s',
                backgroundColor: '#269B56',
                borderBottomColor: '#1B733E',
              } as CSSProperties
            }
            className="animate-gentle-float font-latin flex h-13 w-13 cursor-pointer items-center justify-center rounded-2xl border-b-[5px] text-2xl font-bold text-white shadow-md transition-transform hover:scale-105 active:translate-y-1 sm:h-18 sm:w-18 sm:rounded-3xl sm:border-b-[6px] sm:text-4xl"
          >
            {formatNumberDigit(1, script)}
          </button>

          <button
            type="button"
            onClick={() => onPreviewBlock('ar-letter')}
            aria-label="Arabic letter أ"
            style={
              {
                '--float-rot': '5deg',
                '--float-dur': '4.0s',
                backgroundColor: '#2F6FDE',
                borderBottomColor: '#1F4FB0',
              } as CSSProperties
            }
            className="animate-gentle-float font-arabic flex h-13 w-13 cursor-pointer items-center justify-center rounded-2xl border-b-[5px] text-2xl font-bold text-white shadow-md transition-transform hover:scale-105 active:translate-y-1 sm:h-18 sm:w-18 sm:rounded-3xl sm:border-b-[6px] sm:text-4xl"
          >
            أ
          </button>

          <button
            type="button"
            onClick={() => onPreviewBlock('en-letter')}
            aria-label="English letter A"
            style={
              {
                '--float-rot': '-4deg',
                '--float-dur': '4.6s',
                backgroundColor: '#E5484D',
                borderBottomColor: '#B62D32',
              } as CSSProperties
            }
            className="animate-gentle-float font-latin flex h-13 w-13 cursor-pointer items-center justify-center rounded-2xl border-b-[5px] text-2xl font-bold text-white shadow-md transition-transform hover:scale-105 active:translate-y-1 sm:h-18 sm:w-18 sm:rounded-3xl sm:border-b-[6px] sm:text-4xl"
          >
            A
          </button>

          <button
            type="button"
            onClick={() => onPreviewBlock('shape')}
            aria-label="Star shape"
            style={
              {
                '--float-rot': '6deg',
                '--float-dur': '4.2s',
                backgroundColor: '#7C4DCE',
                borderBottomColor: '#5933A1',
              } as CSSProperties
            }
            className="animate-gentle-float flex h-13 w-13 cursor-pointer items-center justify-center rounded-2xl border-b-[5px] shadow-md transition-transform hover:scale-105 active:translate-y-1 sm:h-18 sm:w-18 sm:rounded-3xl sm:border-b-[6px]"
          >
            <ShapeSvg
              shape="star"
              fill="#F8D24A"
              stroke="#C99807"
              className="h-8 w-8 sm:h-11 sm:w-11"
            />
          </button>

          <button
            type="button"
            onClick={() => onPreviewBlock('vehicle')}
            aria-label="Car vehicle"
            style={
              {
                '--float-rot': '-5deg',
                '--float-dur': '4.5s',
                backgroundColor: '#EA701A',
                borderBottomColor: '#B9500C',
              } as CSSProperties
            }
            className="animate-gentle-float flex h-13 w-13 cursor-pointer items-center justify-center rounded-2xl border-b-[5px] shadow-md transition-transform hover:scale-105 active:translate-y-1 sm:h-18 sm:w-18 sm:rounded-3xl sm:border-b-[6px]"
          >
            <VehicleSvg
              vehicle="car"
              className="h-8 w-11 sm:h-11 sm:w-14"
            />
          </button>
        </div>

        {/* Title Emblem */}
        <div className="mb-2 flex flex-col items-center gap-0.5">
          {showAr && (
            <h1 className="font-arabic text-5xl font-extrabold leading-tight tracking-tight text-[#2C241E] sm:text-6xl">
              {UI_COPY.appNameAr}
            </h1>
          )}
          {showEn && (
            <div
              className={`font-latin font-bold tracking-tight ${
                showAr
                  ? 'text-2xl text-[#D4622A] sm:text-3xl'
                  : 'text-5xl text-[#2C241E] sm:text-6xl'
              }`}
              dir="ltr"
            >
              {UI_COPY.appNameEn}
            </div>
          )}
        </div>

        {/* Subtitle */}
        <p className="mb-5 max-w-md text-balance text-sm font-medium text-[#5E5248] sm:mb-6 sm:text-base">
          {language === 'ar' && (
            <span className="font-arabic" dir="rtl">
              {VEHICLES_UI_COPY.subtitleAr}
            </span>
          )}
          {language === 'en' && (
            <span className="font-latin" dir="ltr">
              {VEHICLES_UI_COPY.subtitleEn}
            </span>
          )}
          {language === 'both' && (
            <span className="flex flex-col gap-0.5">
              <span className="font-arabic" dir="rtl">
                {VEHICLES_UI_COPY.subtitleAr}
              </span>
              <span className="font-latin text-xs text-[#7A6C60] sm:text-sm" dir="ltr">
                {VEHICLES_UI_COPY.subtitleEn}
              </span>
            </span>
          )}
        </p>

        {/* Grid of 5 Independent Category Buttons */}
        <div className="mb-4 grid w-full max-w-lg grid-cols-2 gap-3 sm:mb-5 sm:gap-4" dir="rtl">
          {cards.map((card) => {
            const isFullWidth = card.id === 'vehicles';
            return (
              <button
                key={card.id}
                type="button"
                data-start={card.id === 'numbers' ? 'true' : undefined}
                data-testid={`start-${card.id}-button`}
                onClick={() => onStart(card.id)}
                style={{
                  backgroundColor: card.bg,
                  borderBottomColor: card.lip,
                }}
                className={`group flex cursor-pointer items-center justify-center rounded-2xl border-b-[6px] px-4 py-3 text-white shadow-lg transition-all duration-150 hover:brightness-105 active:translate-y-1 active:border-b-2 focus-visible:outline-none focus-visible:ring-4 ${card.ring} ${
                  isFullWidth
                    ? 'col-span-2 min-h-[64px] flex-row gap-3 sm:min-h-[76px]'
                    : 'min-h-[68px] flex-col gap-0.5 sm:min-h-[78px] sm:flex-row sm:gap-3'
                }`}
              >
                <span className="transition-transform duration-150 group-hover:scale-110">
                  {card.icon}
                </span>
                <span
                  className={`flex leading-tight ${
                    isFullWidth
                      ? 'flex-col items-start'
                      : 'flex-col items-center sm:items-start'
                  }`}
                >
                  {showAr && (
                    <span className="font-arabic whitespace-nowrap text-xl font-bold" dir="rtl">
                      {card.ar}
                    </span>
                  )}
                  {showEn && (
                    <span
                      className={`font-latin whitespace-nowrap font-bold ${
                        showAr ? 'text-xs text-white/90 sm:text-sm' : 'text-xl'
                      }`}
                      dir="ltr"
                    >
                      {card.en}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Language Segmented Selector */}
        <div
          role="group"
          aria-label="Language selection"
          className="inline-flex items-center gap-1 rounded-xl border border-[#E6DCCE] bg-white/90 p-1 shadow-sm"
        >
          {(
            [
              { id: 'both', label: 'عربي · EN' },
              { id: 'ar', label: 'العربية' },
              { id: 'en', label: 'English' },
            ] as const
          ).map((opt) => {
            const active = language === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => onLanguageChange(opt.id)}
                className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg px-4 py-1 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  active
                    ? 'bg-[#2C241E] text-white shadow-sm'
                    : 'text-[#5E5248] hover:bg-[#F3ECE2] hover:text-[#2C241E]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}
