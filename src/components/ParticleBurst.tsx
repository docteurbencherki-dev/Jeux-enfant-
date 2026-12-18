import type { CSSProperties } from 'react';
import { NUMBER_COLORS } from '../data/numbers';

export interface BurstEvent {
  id: number;
  colorHex: string;
  count?: number;
}

interface ParticleBurstProps {
  burst: BurstEvent | null;
}

const DIRECTIONS = [
  { tx: -110, ty: -92, rot: -48, shape: 'star', size: 18 },
  { tx: 108, ty: -86, rot: 54, shape: 'star', size: 16 },
  { tx: -132, ty: -12, rot: -32, shape: 'dot', size: 12 },
  { tx: 134, ty: -18, rot: 40, shape: 'dot', size: 12 },
  { tx: -76, ty: -118, rot: -65, shape: 'dot', size: 11 },
  { tx: 72, ty: -122, rot: 60, shape: 'dot', size: 11 },
  { tx: -92, ty: 74, rot: -26, shape: 'star', size: 15 },
  { tx: 96, ty: 68, rot: 36, shape: 'star', size: 15 },
  { tx: 0, ty: -134, rot: 22, shape: 'star', size: 20 },
  { tx: -42, ty: 98, rot: -44, shape: 'dot', size: 10 },
  { tx: 46, ty: 94, rot: 52, shape: 'dot', size: 10 },
  { tx: 0, ty: 108, rot: 14, shape: 'dot', size: 12 },
];

export function ParticleBurst({ burst }: ParticleBurstProps) {
  if (!burst) return null;
  const items = DIRECTIONS.slice(0, burst.count ?? DIRECTIONS.length);

  return (
    <div
      key={burst.id}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-visible z-20"
    >
      {items.map((item, idx) => {
        const altColor =
          idx % 2 === 0
            ? burst.colorHex
            : NUMBER_COLORS[(idx + burst.id) % NUMBER_COLORS.length].hex;
        const style = {
          '--tx': `${item.tx}px`,
          '--ty': `${item.ty}px`,
          '--rot': `${item.rot}deg`,
        } as CSSProperties;

        return (
          <div
            key={idx}
            className="animate-particle-fly absolute left-1/2 top-1/2"
            style={style}
          >
            {item.shape === 'star' ? (
              <svg
                width={item.size}
                height={item.size}
                viewBox="0 0 24 24"
                fill={altColor}
              >
                <path d="M12 2.4l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8L6.6 19.1l1-6-4.4-4.3 6.1-.9L12 2.4z" />
              </svg>
            ) : (
              <span
                className="block rounded-full"
                style={{
                  width: `${item.size}px`,
                  height: `${item.size}px`,
                  backgroundColor: altColor,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
