interface VeloraLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  animated?: boolean;
  className?: string;
}

const SIZES = {
  sm: { icon: 24, text: 16 },
  md: { icon: 32, text: 20 },
  lg: { icon: 48, text: 28 },
  xl: { icon: 96, text: 40 }
} as const;

export function VeloraLogo({
  size = 'md',
  showWordmark = true,
  animated = false,
  className = ''
}: VeloraLogoProps) {
  const s = SIZES[size];

  return (
    <div
      className={`inline-flex items-center gap-2 select-none ${
        animated ? 'velora-logo-animated' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 64 64"
        width={s.icon}
        height={s.icon}
        aria-hidden="true"
        focusable="false"
        className="shrink-0"
      >
        <path
          d="M16 20 L32 48 L48 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
          className="velora-logo-stroke text-primary"
        />
      </svg>

      {showWordmark && (
        <span
          className="velora-logo-wordmark font-display font-extrabold tracking-tight text-text"
          style={{ fontSize: s.text }}
        >
          VELORA<span className="text-primary">.</span>
        </span>
      )}
    </div>
  );
}
