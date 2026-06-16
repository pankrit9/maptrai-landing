import { ReactNode } from 'react';
import { type LucideIcon } from 'lucide-react';

/*
 * Badge primitive. rounded-full pill, 11.5px semibold text. Tones map to the
 * warm-light palette (signal/amber/rose/accent/ink/neutral/outline).
 */

type BadgeTone = 'neutral' | 'accent' | 'signal' | 'amber' | 'rose' | 'ink' | 'outline';

interface BadgeProps {
  tone?: BadgeTone;
  icon?: LucideIcon;
  dot?: boolean;
  pulse?: boolean;
  className?: string;
  children: ReactNode;
}

const TONE: Record<BadgeTone, string> = {
  neutral: 'bg-bg-secondary text-text-secondary',
  accent: 'bg-accent-soft text-accent',
  signal: 'bg-signal-soft text-success',
  amber: 'bg-amber-soft text-warning',
  rose: 'bg-rose-soft text-error',
  ink: 'bg-text-primary text-white',
  outline: 'bg-transparent text-text-secondary border border-border',
};

const DOT_COLOR: Record<BadgeTone, string> = {
  neutral: '#928D9C',
  accent: '#5A43E8',
  signal: '#1B9E68',
  amber: '#C77B22',
  rose: '#CE3F63',
  ink: '#FFFFFF',
  outline: '#928D9C',
};

export default function Badge({
  tone = 'neutral',
  icon: Icon,
  dot = false,
  pulse = false,
  className = '',
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold tracking-tight ${TONE[tone]} ${className}`.trim()}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${pulse ? 'animate-pulse' : ''}`.trim()}
          style={{ background: DOT_COLOR[tone] }}
          aria-hidden="true"
        />
      )}
      {Icon && <Icon size={12} strokeWidth={2} aria-hidden="true" />}
      {children}
    </span>
  );
}

export { Badge };
