import { VEHICLES_DATA } from '../data/vehicles';
import { VehicleSvg } from './VehicleSvg';

interface VehicleStripProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function VehicleStrip({ activeIndex, onSelectIndex }: VehicleStripProps) {
  return (
    <nav
      aria-label="Vehicles list"
      className="mx-auto w-full max-w-4xl shrink-0 px-4 pb-4 pt-2 sm:px-6 sm:pb-6 sm:pt-3"
      dir="ltr"
    >
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-10 sm:gap-2.5">
        {VEHICLES_DATA.map((vehicle, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={vehicle.id}
              type="button"
              data-testid={`strip-vehicle-${vehicle.id}`}
              aria-pressed={isActive}
              aria-label={`${vehicle.nameEn} - ${vehicle.nameArPlain}`}
              onClick={() => onSelectIndex(idx)}
              style={{ backgroundColor: vehicle.softBg }}
              className={`flex h-14 cursor-pointer items-center justify-center rounded-2xl border-b-[4px] border-[#DFD4C5] transition-all duration-150 active:translate-y-0.5 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:h-16 ${
                isActive
                  ? '-translate-y-1 scale-[1.03] shadow-md ring-[3px] ring-[#2C241E] ring-offset-2 ring-offset-[#FAF7F0]'
                  : 'opacity-90 shadow-sm hover:-translate-y-0.5 hover:opacity-100'
              }`}
            >
              <VehicleSvg
                vehicle={vehicle.id}
                className="h-9 w-12 sm:h-10 sm:w-14"
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
