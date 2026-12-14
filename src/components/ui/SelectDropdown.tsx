import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export interface DropdownOption<T extends string> {
  value: T;
  label: string;
}

interface SelectDropdownProps<T extends string> {
  value: T;
  options: DropdownOption<T>[];
  onChange: (next: T) => void;
  icon?: ReactNode;
  direction?: 'down' | 'up';
  compact?: boolean;
}

export function SelectDropdown<T extends string>({
  value,
  options,
  onChange,
  icon,
  direction = 'down',
  compact = false,
}: SelectDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const current = options.find((o) => o.value === value) ?? options[0];

  return (
    <div ref={rootRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`inline-flex h-9 cursor-pointer items-center justify-between gap-2 rounded-lg border bg-canvas px-3 text-xs font-semibold text-text-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
          compact ? 'min-w-[104px]' : 'min-w-[164px]'
        } ${open ? 'border-accent' : 'border-border hover:border-border-hover'}`}
      >
        <span className="inline-flex items-center gap-2 truncate">
          {icon && <span className="shrink-0 text-text-muted">{icon}</span>}
          <span className="whitespace-nowrap">{current?.label ?? ''}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-text-muted transition-transform duration-150 ${
            open ? 'rotate-180 text-accent' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className={`absolute right-0 z-30 max-h-72 overflow-y-auto rounded-xl border border-border bg-surface p-1 shadow-xl ${
            compact ? 'min-w-28' : 'min-w-44'
          } ${direction === 'up' ? 'bottom-full mb-1.5' : 'mt-1.5'}`}
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-accent-soft text-accent'
                    : 'text-text-primary hover:bg-surface-hover'
                }`}
              >
                <span className="whitespace-nowrap">{opt.label}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
