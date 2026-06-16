import { MapPin } from 'lucide-react';

/*
 * Brand mark: rounded-square accent tile holding a lucide-react MapPin glyph,
 * paired with the MaptrAI wordmark in Space Grotesk 700.
 */

type LogoSize = 'sm' | 'md' | 'lg';
type LogoVariant = 'light' | 'dark';

interface LogoProps {
  size?: LogoSize;
  variant?: LogoVariant;
  wordmark?: boolean;
  className?: string;
}

const TILE = {
  sm: 'h-7 w-7 rounded-[8px]',
  md: 'h-9 w-9 rounded-[10px]',
  lg: 'h-12 w-12 rounded-[12px]',
} as const;

const ICON_PX = { sm: 16, md: 20, lg: 26 } as const;

const TEXT = {
  sm: 'text-[15px]',
  md: 'text-[19px]',
  lg: 'text-[24px]',
} as const;

const GAP = { sm: 'gap-2', md: 'gap-2.5', lg: 'gap-3' } as const;

export default function Logo({
  size = 'md',
  variant = 'light',
  wordmark = true,
  className = '',
}: LogoProps) {
  const wordmarkColor = variant === 'dark' ? 'text-white' : 'text-text-primary';
  return (
    <div className={`flex items-center ${GAP[size]} select-none ${className}`.trim()}>
      <span
        className={`${TILE[size]} flex items-center justify-center bg-accent text-white shrink-0`}
        aria-hidden="true"
      >
        <MapPin size={ICON_PX[size]} strokeWidth={2.2} />
      </span>
      {wordmark && (
        <span
          className={`font-display font-bold tracking-tight ${TEXT[size]} ${wordmarkColor}`}
        >
          MaptrAI
        </span>
      )}
    </div>
  );
}

export { Logo };
