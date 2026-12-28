interface OptionChipProps {
  selected: boolean;
  onSelect: () => void;
  label: string;
}

export function OptionChip({ selected, onSelect, label }: OptionChipProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`px-3 py-2 rounded-xl text-sm font-medium border transition-colors ${
        selected
          ? 'border-primary bg-primary/10 text-primary'
          : 'border-border text-muted hover:text-text hover:bg-surface-2'
      }`}
    >
      {label}
    </button>
  );
}
