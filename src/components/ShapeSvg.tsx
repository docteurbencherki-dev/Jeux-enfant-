import type { ShapeId } from '../data/colorsAndShapes';

interface ShapeSvgProps {
  shape: ShapeId;
  fill: string;
  stroke: string;
  className?: string;
}

export function ShapeSvg({ shape, fill, stroke, className = 'h-32 w-32' }: ShapeSvgProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      {shape === 'circle' && (
        <>
          <circle cx="60" cy="64" r="46" fill={stroke} />
          <circle cx="60" cy="58" r="46" fill={fill} />
        </>
      )}

      {shape === 'square' && (
        <>
          <rect x="18" y="22" width="84" height="84" rx="14" fill={stroke} />
          <rect x="18" y="16" width="84" height="84" rx="14" fill={fill} />
        </>
      )}

      {shape === 'triangle' && (
        <>
          <path
            d="M60 18 L108 100 Q112 107 104 107 L16 107 Q8 107 12 100 Z"
            fill={stroke}
          />
          <path
            d="M60 12 L108 94 Q112 101 104 101 L16 101 Q8 101 12 94 Z"
            fill={fill}
          />
        </>
      )}

      {shape === 'rectangle' && (
        <>
          <rect x="10" y="34" width="100" height="62" rx="13" fill={stroke} />
          <rect x="10" y="28" width="100" height="62" rx="13" fill={fill} />
        </>
      )}

      {shape === 'star' && (
        <>
          <path
            d="M60 16 L73.2 44.6 L104.5 48.3 L81.4 69.8 L87.5 100.7 L60 85.4 L32.5 100.7 L38.6 69.8 L15.5 48.3 L46.8 44.6 Z"
            fill={stroke}
            stroke={stroke}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            d="M60 10 L73.2 38.6 L104.5 42.3 L81.4 63.8 L87.5 94.7 L60 79.4 L32.5 94.7 L38.6 63.8 L15.5 42.3 L46.8 38.6 Z"
            fill={fill}
            stroke={fill}
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </>
      )}

      {shape === 'heart' && (
        <>
          <path
            d="M60 106 C60 106 16 79 16 44 C16 28 29 17 44 17 C53 17 58 22 60 27 C62 22 67 17 76 17 C91 17 104 28 104 44 C104 79 60 106 60 106 Z"
            fill={stroke}
          />
          <path
            d="M60 100 C60 100 16 73 16 38 C16 22 29 11 44 11 C53 11 58 16 60 21 C62 16 67 11 76 11 C91 11 104 22 104 38 C104 73 60 100 60 100 Z"
            fill={fill}
          />
        </>
      )}

      {shape === 'diamond' && (
        <>
          <path
            d="M60 18 L104 64 L60 110 L16 64 Z"
            fill={stroke}
            stroke={stroke}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            d="M60 12 L104 58 L60 104 L16 58 Z"
            fill={fill}
            stroke={fill}
            strokeWidth="6"
            strokeLinejoin="round"
          />
        </>
      )}

      {shape === 'oval' && (
        <>
          <ellipse cx="60" cy="64" rx="50" ry="34" fill={stroke} />
          <ellipse cx="60" cy="58" rx="50" ry="34" fill={fill} />
        </>
      )}
    </svg>
  );
}
