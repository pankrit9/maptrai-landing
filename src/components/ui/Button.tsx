import { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loader2, type LucideIcon } from 'lucide-react';

/*
 * Button primitive. Variants and sizes match the prototype's components.jsx.
 * rounded-xl, font-semibold, gap-2, whitespace-nowrap, active:scale-[0.98].
 */

type ButtonVariant = 'primary' | 'dark' | 'ghost' | 'outline' | 'soft' | 'white';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
  loading?: boolean;
  children?: ReactNode;
}

const SIZE: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-[13px]',
  md: 'h-11 px-5 text-[14px]',
  lg: 'h-12 px-6 text-[15px]',
};

const ICON_PX: Record<ButtonSize, number> = { sm: 15, md: 17, lg: 18 };

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-white hover:bg-accent-hover shadow-soft',
  dark: 'bg-text-primary text-white hover:bg-black shadow-soft',
  ghost: 'bg-transparent text-text-secondary hover:bg-bg-secondary hover:text-text-primary',
  outline:
    'bg-bg-card text-text-primary border border-border hover:border-text-primary/30 hover:bg-bg-primary',
  soft: 'bg-accent-soft text-accent hover:bg-accent/15',
  white: 'bg-white text-text-primary hover:bg-white/90 shadow-soft',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  icon: LeftIcon,
  iconRight: RightIcon,
  loading = false,
  disabled,
  className = '',
  children,
  type,
  ...rest
}: ButtonProps) {
  const iconPx = ICON_PX[size];
  const isDisabled = disabled || loading;
  return (
    <button
      type={type ?? 'button'}
      disabled={isDisabled}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary ${SIZE[size]} ${VARIANT[variant]} ${className}`.trim()}
      {...rest}
    >
      {loading ? (
        <Loader2 size={iconPx} className="animate-spin" aria-hidden="true" />
      ) : (
        LeftIcon && <LeftIcon size={iconPx} aria-hidden="true" />
      )}
      {children}
      {RightIcon && !loading && <RightIcon size={iconPx} aria-hidden="true" />}
    </button>
  );
}

export { Button };
