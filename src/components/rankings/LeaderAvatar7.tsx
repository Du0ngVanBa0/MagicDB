interface LeaderAvatar7Props {
  src: string;
  leader: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-12 w-12 rounded-xl',
  md: 'h-16 w-16 rounded-xl',
  lg: 'h-20 w-20 rounded-2xl',
};

export function LeaderAvatar7({
  src,
  leader,
  size = 'md',
}: LeaderAvatar7Props) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden bg-canvas select-none ${SIZE_CLASSES[size]}`}
      title={leader}
    >
      <img
        src="./assets/frames/7.webp"
        alt=""
        loading="lazy"
        width={128}
        height={128}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <img
        src={src}
        alt={leader}
        loading="lazy"
        width={128}
        height={128}
        className="relative h-full w-full object-contain p-[5%]"
      />
    </div>
  );
}
