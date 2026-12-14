import { Minus, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NumberStepperProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
  showMaxButton?: boolean;
  prefix?: string;
}

export function NumberStepper({
  label,
  value,
  min,
  max,
  onChange,
  showMaxButton = false,
  prefix = 'Lv.',
}: NumberStepperProps) {
  const [draft, setDraft] = useState(String(value));

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  const commit = (raw: string) => {
    const num = Number.parseInt(raw, 10);
    if (Number.isNaN(num)) {
      setDraft(String(value));
      return;
    }
    const clamped = Math.max(min, Math.min(max, num));
    setDraft(String(clamped));
    onChange(clamped);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-border bg-surface-elevated/60 px-3 py-2.5">
      <div className="flex flex-col leading-tight">
        <span className="text-xs font-bold uppercase tracking-wide text-text-primary">
          {label}
        </span>
        <span className="text-[11px] text-text-muted">
          {prefix}
          {min} – {prefix}
          {max}
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          aria-label={`Decrease ${label}`}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-canvas text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>

        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          value={draft}
          onChange={(e) => {
            const digits = e.target.value.replace(/[^\d]/g, '');
            setDraft(digits);
            if (digits !== '') {
              const num = Number.parseInt(digits, 10);
              if (!Number.isNaN(num) && num >= min && num <= max) {
                onChange(num);
              }
            }
          }}
          onBlur={() => commit(draft)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit(draft);
          }}
          className="h-9 w-16 rounded-lg border border-border bg-canvas px-2 text-center text-sm font-extrabold text-text-primary transition-colors focus:border-accent focus:outline-none"
        />

        <button
          type="button"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          aria-label={`Increase ${label}`}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-canvas text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>

        {showMaxButton && (
          <button
            type="button"
            disabled={value >= max}
            onClick={() => onChange(max)}
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-canvas px-2.5 text-[11px] font-extrabold uppercase tracking-wide text-accent transition-colors hover:border-accent hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-40"
          >
            Max
          </button>
        )}
      </div>
    </div>
  );
}
