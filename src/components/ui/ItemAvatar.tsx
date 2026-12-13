import { Sparkles } from 'lucide-react';
import { useI18n } from '../../i18n/useI18n';
import type { ItemKind } from '../../types/drops';

interface ItemAvatarProps {
  icon: string;
  star: number;
  kind: ItemKind;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-11 w-11 rounded-lg',
  md: 'h-16 w-16 rounded-xl',
  lg: 'h-20 w-20 rounded-xl',
};

export function ItemAvatar({ icon, star, kind, name, size = 'md' }: ItemAvatarProps) {
  const { t } = useI18n();
  const safeStar = star >= 1 && star <= 8 ? star : 1;
  const isHero = kind === 4 || kind === 7;

  return (
    <div
      className={`relative shrink-0 overflow-hidden bg-canvas select-none ${SIZE_CLASSES[size]}`}
    >
      <img
        src={`./assets/frames/${safeStar}.webp`}
        alt=""
        loading="lazy"
        width={128}
        height={128}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      {icon ? (
        <img
          src={`./assets/icons/${icon}`}
          alt={name}
          loading="lazy"
          width={128}
          height={128}
          className={`relative h-full w-full object-contain ${
            isHero ? 'p-[5%]' : 'p-[11%]'
          }`}
        />
      ) : (
        <div className="relative flex h-full w-full items-center justify-center text-text-secondary">
          <Sparkles className="h-5 w-5" />
        </div>
      )}
      {kind === 7 && (
        <span className="absolute bottom-0.5 left-0.5 rounded bg-accent px-1 py-px text-[9px] font-extrabold leading-tight tracking-wide text-text-inverse shadow">
          {t('fragTag')}
        </span>
      )}
    </div>
  );
}
