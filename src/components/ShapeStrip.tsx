import { SHAPES_DATA } from '../data/colorsAndShapes';
import { ShapeSvg } from './ShapeSvg';

interface ShapeStripProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function ShapeStrip({ activeIndex, onSelectIndex }: ShapeStripProps) {
  return (
    <nav
      aria-label="Shapes list"
      className="mx-auto w-full max-w-4xl shrink-0 px-4 pb-4 pt-2 sm:px-6 sm:pb-6 sm:pt-3"
      dir="ltr"
    >
      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-8 sm:gap-2.5">
        {SHAPES_DATA.map((shape, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={shape.id}
              type="button"
              data-testid={`strip-shape-${shape.id}`}
              aria-pressed={isActive}
              aria-label={`${shape.nameEn} - ${shape.nameArPlain}`}
              onClick={() => onSelectIndex(idx)}
              style={{ backgroundColor: shape.softBg }}
              className={`flex h-14 cursor-pointer items-center justify-center rounded-2xl border-b-[4px] border-[#DFD4C5] transition-all duration-150 active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:h-16 ${
                isActive
                  ? '-translate-y-1 scale-[1.03] shadow-md ring-[3px] ring-[#2C241E] ring-offset-2 ring-offset-[#FAF7F0]'
                  : 'opacity-90 shadow-sm hover:-translate-y-0.5 hover:opacity-100'
              }`}
            >
              <ShapeSvg
                shape={shape.id}
                fill={shape.hex}
                stroke={shape.darkHex}
                className="h-9 w-9 sm:h-11 sm:w-11"
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
