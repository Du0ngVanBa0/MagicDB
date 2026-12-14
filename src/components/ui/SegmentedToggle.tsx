import type { ReactNode } from 'react';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
}

interface SegmentedToggleProps<T extends string> {
  value: T;
  options: SegmentOption<T>[];
  onChange: (next: T) => void;
  showLabel?: boolean;
}

export function SegmentedToggle<T extends string>({
  value,
  options,
  onChange,
  showLabel,
}: SegmentedToggleProps<T>) {
  return (
    <div className="inline-flex h-9 items-center rounded-lg border border-border bg-canvas p-0.5">
      {options.map((opt) => {
        const active = opt.value === value;
        const renderText = showLabel ?? !opt.icon;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-label={opt.label}
            title={opt.label}
            className={`inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
              active
                ? 'bg-accent text-text-inverse shadow-xs'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {opt.icon}
            {renderText && <span>{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
