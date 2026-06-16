/*
 * Avatar primitive. Rounded-square (radius = 34% of size). Initials derived
 * from `name`. Deterministic colour chosen from a 7-colour palette by summing
 * the first two char codes mod 7 (matches the prototype's behaviour).
 *
 * Pure presentational component (no state): safe as a server component.
 */

const PALETTE = [
  '#5A43E8', // accent
  '#1B9E68', // signal
  '#C77B22', // amber
  '#CE3F63', // rose
  '#2E7CD6', // blue
  '#8A4FD6', // violet
  '#0E8E8E', // teal
];

interface AvatarProps {
  name: string;
  size?: number;
  ring?: boolean;
  src?: string;
  className?: string;
}

function initialsFrom(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) return '?';
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function paletteFor(initials: string): string {
  const a = initials.charCodeAt(0) || 0;
  const b = initials.charCodeAt(1) || 0;
  return PALETTE[(a + b) % PALETTE.length];
}

export default function Avatar({
  name,
  size = 40,
  ring = false,
  src,
  className = '',
}: AvatarProps) {
  const initials = initialsFrom(name);
  const colour = paletteFor(initials);
  const radius = Math.round(size * 0.34);
  const fontSize = Math.round(size * 0.36);
  const ringShadow = ring ? `0 0 0 2px ${colour}33` : undefined;

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        className={`shrink-0 object-cover ${className}`.trim()}
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          boxShadow: ringShadow,
        }}
      />
    );
  }

  return (
    <div
      aria-label={name}
      className={`font-display font-semibold flex items-center justify-center shrink-0 ${className}`.trim()}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        fontSize,
        color: colour,
        background: `${colour}1A`,
        boxShadow: ringShadow,
      }}
    >
      {initials}
    </div>
  );
}

export { Avatar };
