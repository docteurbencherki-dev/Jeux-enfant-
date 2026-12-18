import { getLettersForScript, type AlphabetScript } from '../data/letters';
import { getColorOrDefault } from '../game/stateLogic';

interface LetterStripProps {
  script: AlphabetScript;
  activeIndex: number;
  colorMap: Record<string, string>;
  onSelectIndex: (index: number) => void;
}

export function LetterStrip({
  script,
  activeIndex,
  colorMap,
  onSelectIndex,
}: LetterStripProps) {
  const letters = getLettersForScript(script);
  const isArabic = script === 'ar';

  return (
    <nav
      aria-label={isArabic ? 'Arabic alphabet letters' : 'English alphabet letters'}
      className="mx-auto w-full max-w-5xl shrink-0 px-4 pb-3 pt-1.5 sm:px-6 sm:pb-4 sm:pt-2"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div
        className={`grid grid-cols-7 gap-1.5 sm:gap-2 ${
          isArabic ? 'sm:grid-cols-14' : 'sm:grid-cols-13'
        }`}
      >
        {letters.map((letter, idx) => {
          const isActive = idx === activeIndex;
          const color = getColorOrDefault(colorMap[letter.id]);

          return (
            <button
              key={letter.id}
              type="button"
              data-testid={`strip-letter-${letter.id}`}
              data-color={color.id}
              aria-pressed={isActive}
              aria-label={`${letter.glyph} - ${letter.nameSpoken}`}
              onClick={() => onSelectIndex(idx)}
              style={{
                backgroundColor: color.hex,
                borderBottomColor: color.darkHex,
                color: color.contrastText,
              }}
              className={`flex h-10 cursor-pointer items-center justify-center rounded-xl border-b-[3px] font-bold transition-all duration-150 active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:h-12 ${
                isArabic
                  ? 'font-arabic text-xl sm:text-2xl'
                  : 'font-latin text-lg sm:text-xl'
              } ${
                isActive
                  ? '-translate-y-0.5 scale-[1.03] shadow-md ring-2 ring-[#2C241E] ring-offset-2 ring-offset-[#FAF7F0]'
                  : 'opacity-90 shadow-sm hover:-translate-y-0.5 hover:opacity-100'
              }`}
            >
              {letter.glyph}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
