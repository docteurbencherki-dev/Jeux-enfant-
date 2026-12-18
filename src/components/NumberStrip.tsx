import { NUMBERS_DATA, type NumeralScript } from '../data/numbers';
import { formatNumberDigit, getColorOrDefault } from '../game/stateLogic';

interface NumberStripProps {
  activeDigit: number;
  script: NumeralScript;
  colorMap: Record<number, string>;
  onSelectDigit: (digit: number) => void;
}

export function NumberStrip({
  activeDigit,
  script,
  colorMap,
  onSelectDigit,
}: NumberStripProps) {
  return (
    <nav
      aria-label="Numbers 0 to 9"
      className="mx-auto w-full max-w-4xl shrink-0 px-4 pb-3.5 pt-2 sm:px-6 sm:pb-5 sm:pt-3"
      dir="ltr"
    >
      <div className="grid grid-cols-5 gap-2.5 sm:grid-cols-10 sm:gap-2.5">
        {NUMBERS_DATA.map((item) => {
          const isActive = item.digit === activeDigit;
          const color = getColorOrDefault(colorMap[item.digit]);
          const label = formatNumberDigit(item.digit, script);

          return (
            <button
              key={item.digit}
              type="button"
              data-testid={`strip-digit-${item.digit}`}
              data-color={color.id}
              aria-pressed={isActive}
              aria-label={`${item.digit} - ${item.nameArPlain} - ${item.nameEn}`}
              onClick={() => onSelectDigit(item.digit)}
              style={{
                backgroundColor: color.hex,
                borderBottomColor: color.darkHex,
                color: color.contrastText,
              }}
              className={`font-latin flex h-12 cursor-pointer items-center justify-center rounded-2xl border-b-[4px] text-2xl font-bold transition-all duration-150 active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:h-16 sm:text-3xl ${
                isActive
                  ? '-translate-y-1 scale-[1.03] shadow-md ring-[3px] ring-[#2C241E] ring-offset-2 ring-offset-[#FAF7F0]'
                  : 'opacity-90 shadow-sm hover:-translate-y-0.5 hover:opacity-100'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
