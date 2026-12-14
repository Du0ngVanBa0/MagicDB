import { Star } from 'lucide-react';

interface RarityPillProps {
  star: number;
  active: boolean;
  onClick: () => void;
}

const RARITY_STYLES: Record<number, { idle: string; active: string }> = {
  8: {
    idle: 'text-rarity-8 ring-rarity-8/45 hover:bg-rarity-8/15',
    active: 'bg-rarity-8 text-text-inverse ring-rarity-8',
  },
  7: {
    idle: 'text-rarity-7 ring-rarity-7/45 hover:bg-rarity-7/15',
    active: 'bg-rarity-7 text-text-inverse ring-rarity-7',
  },
  6: {
    idle: 'text-rarity-6 ring-rarity-6/45 hover:bg-rarity-6/15',
    active: 'bg-rarity-6 text-text-inverse ring-rarity-6',
  },
  5: {
    idle: 'text-rarity-5 ring-rarity-5/45 hover:bg-rarity-5/15',
    active: 'bg-rarity-5 text-text-inverse ring-rarity-5',
  },
  4: {
    idle: 'text-rarity-4 ring-rarity-4/45 hover:bg-rarity-4/15',
    active: 'bg-rarity-4 text-text-inverse ring-rarity-4',
  },
  3: {
    idle: 'text-rarity-3 ring-rarity-3/45 hover:bg-rarity-3/15',
    active: 'bg-rarity-3 text-text-inverse ring-rarity-3',
  },
  2: {
    idle: 'text-rarity-2 ring-rarity-2/45 hover:bg-rarity-2/15',
    active: 'bg-rarity-2 text-text-inverse ring-rarity-2',
  },
  1: {
    idle: 'text-rarity-1 ring-rarity-1/45 hover:bg-rarity-1/15',
    active: 'bg-rarity-1 text-text-inverse ring-rarity-1',
  },
};

export function RarityPill({ star, active, onClick }: RarityPillProps) {
  const palette = RARITY_STYLES[star] ?? RARITY_STYLES[1]!;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex h-8 min-w-11 cursor-pointer items-center justify-center gap-1 rounded-lg px-2.5 text-xs font-bold ring-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
        active ? palette.active : `bg-canvas ${palette.idle}`
      }`}
    >
      <span>{star}</span>
      <Star className="h-3 w-3 fill-current" />
    </button>
  );
}

export function StarBadge({ star }: { star: number }) {
  const palette = RARITY_STYLES[star] ?? RARITY_STYLES[1]!;

  return (
    <span
      className={`inline-flex h-5 items-center gap-0.5 rounded-md bg-canvas px-1.5 text-[11px] font-bold ring-1 ${palette.idle}`}
    >
      <span>{star}</span>
      <Star className="h-2.5 w-2.5 fill-current" />
    </span>
  );
}
