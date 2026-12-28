import { Check } from 'lucide-react';

interface OptionCardProps {
  selected: boolean;
  onSelect: () => void;
  title: string;
  description?: string;
  multiple?: boolean;
}

export function OptionCard({
  selected,
  onSelect,
  title,
  description,
  multiple = false
}: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`w-full text-left rounded-2xl border p-4 transition-all ${
        selected
          ? 'border-primary bg-primary/10'
          : 'border-border bg-surface hover:bg-surface-2'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`shrink-0 mt-0.5 h-5 w-5 rounded-${multiple ? 'md' : 'full'} border-2 flex items-center justify-center transition-colors ${
            selected
              ? 'border-primary bg-primary'
              : 'border-border bg-transparent'
          }`}
          aria-hidden
        >
          {selected && (
            <Check size={12} className="text-white" strokeWidth={3} />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p
            className={`font-medium text-sm ${
              selected ? 'text-primary' : 'text-text'
            }`}
          >
            {title}
          </p>
          {description && (
            <p className="text-xs text-muted mt-1">{description}</p>
          )}
        </div>
      </div>
    </button>
  );
}
