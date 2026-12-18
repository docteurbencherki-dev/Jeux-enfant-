import { Check } from 'lucide-react';
import { COLORS_DATA } from '../data/colorsAndShapes';

interface ColorStripProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function ColorStrip({ activeIndex, onSelectIndex }: ColorStripProps) {
  return (
    <nav
      aria-label="Colors list"
      className="mx-auto w-full max-w-4xl shrink-0 px-4 pb-4 pt-2 sm:px-6 sm:pb-6 sm:pt-3"
      dir="ltr"
    >
      <div className="grid grid-cols-5 gap-2.5 sm:grid-cols-10 sm:gap-2.5">
        {COLORS_DATA.map((color, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={color.id}
              type="button"
              data-testid={`strip-color-${color.id}`}
              aria-pressed={isActive}
              aria-label={`${color.nameEn} - ${color.nameArPlain}`}
              onClick={() => onSelectIndex(idx)}
              style={{
                backgroundColor: color.hex,
                borderBottomColor: color.darkHex,
              }}
              className={`flex h-12 cursor-pointer items-center justify-center rounded-2xl border-b-[4px] transition-all duration-150 active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:h-16 ${
                isActive
                  ? '-translate-y-1 scale-[1.03] shadow-md ring-[3px] ring-[#2C241E] ring-offset-2 ring-offset-[#FAF7F0]'
                  : 'opacity-90 shadow-sm hover:-translate-y-0.5 hover:opacity-100'
              }`}
            >
              {isActive && (
                <Check
                  className="h-6 w-6 text-white drop-shadow-sm sm:h-7 sm:w-7"
                  strokeWidth={3}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
