interface TimerRingProps {
  remaining: number;
  total: number;
  size?: number;
  label?: string;
  colorClass?: string;
}

/**
 * Kołowy timer z postępem. Rysuje SVG stroke-dasharray.
 * Pozwala zmienić kolor (primary / success / warning).
 */
export function TimerRing({
  remaining,
  total,
  size = 240,
  label,
  colorClass = 'stroke-primary'
}: TimerRingProps) {
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = total > 0 ? Math.max(0, Math.min(1, remaining / total)) : 0;
  const offset = circumference * (1 - progress);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="stroke-surface-2"
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className={`${colorClass} transition-[stroke-dashoffset] duration-300 ease-linear`}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-5xl md:text-6xl font-extrabold tabular-nums tracking-tight">
          {minutes > 0
            ? `${minutes}:${String(seconds).padStart(2, '0')}`
            : seconds}
        </span>
        {label && <span className="text-xs text-muted mt-1">{label}</span>}
      </div>
    </div>
  );
}
