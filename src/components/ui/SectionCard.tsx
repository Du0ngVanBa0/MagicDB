import type { ReactNode } from 'react';

interface SectionCardProps {
  title: string;
  icon?: ReactNode;
  headerRight?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function SectionCard({
  title,
  icon,
  headerRight,
  children,
  className = '',
}: SectionCardProps) {
  return (
    <section
      className={`relative rounded-2xl border border-border bg-surface/90 shadow-sm ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 pb-3 pt-0 sm:px-5">
        <div className="inline-flex items-center gap-2 rounded-b-xl border-x border-b border-border bg-canvas px-3.5 py-1.5 text-xs font-semibold tracking-wide text-text-secondary sm:text-sm">
          {icon && <span className="text-accent">{icon}</span>}
          <span>{title}</span>
        </div>
        {headerRight && (
          <div className="flex flex-wrap items-center gap-2 pt-2.5">
            {headerRight}
          </div>
        )}
      </div>
      <div className="px-3 pb-4 sm:px-5 sm:pb-5">{children}</div>
    </section>
  );
}
