interface ModeBadgeProps {
  diff: 1 | 2 | 3;
  compact?: boolean;
}

const MODE_META: Record<1 | 2 | 3, { label: string; short: string; cls: string }> = {
  1: {
    label: 'Normal',
    short: 'N',
    cls: 'bg-mode-normal-soft text-mode-normal ring-mode-normal/30',
  },
  2: {
    label: 'Hard / Elite',
    short: 'H',
    cls: 'bg-mode-hard-soft text-mode-hard ring-mode-hard/30',
  },
  3: {
    label: 'Nightmare (SSS)',
    short: 'SSS',
    cls: 'bg-mode-sss-soft text-mode-sss ring-mode-sss/30',
  },
};

export function ModeBadge({ diff, compact = false }: ModeBadgeProps) {
  const meta = MODE_META[diff];
  return (
    <span
      className={`inline-flex items-center rounded-md font-semibold ring-1 ${meta.cls} ${
        compact ? 'px-1.5 py-0.5 text-[11px]' : 'px-2 py-0.5 text-xs'
      }`}
    >
      {compact ? meta.short : meta.label}
    </span>
  );
}
