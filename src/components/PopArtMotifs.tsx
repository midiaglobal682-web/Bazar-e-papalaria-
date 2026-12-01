import type { CSSProperties } from 'react';

interface PopStarProps {
  className?: string;
  color?: string;
  points?: 4 | 8;
  style?: CSSProperties;
}

export function PopStar({
  className = 'w-10 h-10',
  color = '#FFD600',
  points = 4,
  style,
}: PopStarProps) {
  if (points === 8) {
    return (
      <svg
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
        className={className}
        style={style}
      >
        <path
          d="M50 2L59.5 34.5L90 18L69 44.5L98 58L65 62.5L76 94L50 71L24 94L35 62.5L2 58L31 44.5L10 18L40.5 34.5L50 2Z"
          fill={color}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M50 4C54 32 68 46 96 50C68 54 54 68 50 96C46 68 32 54 4 50C32 46 46 32 50 4Z"
        fill={color}
      />
    </svg>
  );
}

export function NotebookSpiralEdge({
  className = '',
  ringColor = '#11131C',
  holeColor = '#FFD600',
}: {
  className?: string;
  ringColor?: string;
  holeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 420 28"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`w-full h-7 ${className}`}
    >
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 15 + i * 30;
        return (
          <g key={i}>
            <circle cx={x} cy="18" r="5.5" fill={holeColor} />
            <path
              d={`M${x - 3} 17C${x - 3} 7 ${x + 3} 7 ${x + 3} 17`}
              stroke={ringColor}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </svg>
  );
}

export function TornPaperDivider({
  fill = '#FAF6EE',
  className = '',
  flip = false,
}: {
  fill?: string;
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-10 md:h-14 ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <path
        d="M0,48 L64,30 L132,54 L204,24 L276,46 L348,20 L424,52 L502,28 L576,48 L652,18 L730,50 L806,24 L886,44 L962,18 L1042,46 L1120,26 L1200,52 L1278,24 L1356,48 L1440,30 L1440,72 L0,72 Z"
        fill={fill}
      />
    </svg>
  );
}

export function RulerScaleGraphic({
  className = '',
  strokeColor = 'currentColor',
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {Array.from({ length: 37 }).map((_, idx) => {
        const x = idx * 10;
        const tall = idx % 5 === 0;
        return (
          <line
            key={idx}
            x1={x}
            y1={0}
            x2={x}
            y2={tall ? 22 : 11}
            stroke={strokeColor}
            strokeWidth={tall ? 2 : 1.25}
          />
        );
      })}
    </svg>
  );
}

export function GoogleMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

export function PartialStarRating({
  score = 4.8,
  size = 24,
}: {
  score?: number;
  size?: number;
}) {
  const starPath =
    'M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z';

  return (
    <div
      className="inline-flex items-center gap-1"
      role="img"
      aria-label={`Nota ${score.toString().replace('.', ',')} de 5 estrelas`}
    >
      {[0, 1, 2, 3, 4].map((index) => {
        const fillRatio = Math.max(0, Math.min(1, score - index));
        const clipId = `star-clip-${index}`;
        return (
          <svg
            key={index}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="shrink-0"
          >
            <defs>
              <clipPath id={clipId}>
                <rect x="0" y="0" width={24 * fillRatio} height="24" />
              </clipPath>
            </defs>
            <path d={starPath} fill="#E5E0D5" stroke="#11131C" strokeWidth="1" />
            {fillRatio > 0 && (
              <path
                d={starPath}
                fill="#FFD600"
                stroke="#11131C"
                strokeWidth="1"
                clipPath={`url(#${clipId})`}
              />
            )}
          </svg>
        );
      })}
    </div>
  );
}
