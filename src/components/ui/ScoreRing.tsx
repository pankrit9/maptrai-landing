/*
 * ScoreRing primitive: 0-100 circular progress in SVG.
 * Band colour: >=85 signal, >=70 accent, >=55 amber, else muted.
 */

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  animate?: boolean;
  className?: string;
}

function bandColour(score: number): string {
  if (score >= 85) return '#1B9E68';
  if (score >= 70) return '#5A43E8';
  if (score >= 55) return '#C77B22';
  return '#928D9C';
}

export default function ScoreRing({
  score,
  size = 56,
  strokeWidth = 3.5,
  animate = true,
  className = '',
}: ScoreRingProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const r = size / 2 - strokeWidth;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - clamped / 100);
  const colour = bandColour(clamped);
  const fontSize = Math.round(size * 0.3);
  const id = `score-${size}-${Math.round(clamped)}-${Math.round(offset)}`;

  return (
    <div
      className={`relative shrink-0 ${className}`.trim()}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Score ${clamped} of 100`}
    >
      {animate && (
        <style>{`
          @keyframes ${id}-draw {
            from { stroke-dashoffset: ${circ}; }
            to   { stroke-dashoffset: ${offset}; }
          }
          .${id}-arc {
            animation: ${id}-draw 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
          }
          @media (prefers-reduced-motion: reduce) {
            .${id}-arc {
              animation: none;
              stroke-dashoffset: ${offset};
            }
          }
        `}</style>
      )}
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#EFEBE2"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={colour}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={animate ? circ : offset}
          className={animate ? `${id}-arc` : ''}
        />
      </svg>
      <div
        className="absolute inset-0 flex items-center justify-center font-display font-bold tabular-nums"
        style={{ fontSize, color: colour }}
      >
        {clamped}
      </div>
    </div>
  );
}

export { ScoreRing };
