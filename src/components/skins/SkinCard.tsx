import { Download, Eye } from 'lucide-react';
import { memo, useState } from 'react';
import {
  buildDownloadFilename,
  downloadImageAsPng,
} from '../../engine/skinsData';
import { useI18n } from '../../i18n/useI18n';
import type { SkinRefEntry } from '../../types/skins';

interface SkinCardProps {
  skin: SkinRefEntry;
  onPreview: (skin: SkinRefEntry) => void;
}

export const SkinCard = memo(function SkinCard({
  skin,
  onPreview,
}: SkinCardProps) {
  const { t } = useI18n();
  const [downloading, setDownloading] = useState(false);

  const handleQuickDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadImageAsPng(
        skin.big,
        buildDownloadFilename(skin, 'bigFace'),
      );
    } catch {
      window.open(skin.big, '_blank', 'noreferrer');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onPreview(skin)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPreview(skin);
        }
      }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-canvas/80 text-left transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover/50 focus-visible:outline-2 focus-visible:outline-accent"
    >
      {/* Portrait artwork area */}
      <div className="relative aspect-[18/25] w-full overflow-hidden bg-surface-elevated">
        <img
          src={skin.big}
          alt={skin.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />

        {skin.isNew && (
          <span className="absolute left-2 top-2 rounded-md bg-mode-sss px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-text-inverse shadow-sm">
            NEW
          </span>
        )}

        {/* Mini avatar preview corner */}
        {skin.hasFace && skin.face && (
          <div className="absolute bottom-2 right-2 h-11 w-11 overflow-hidden rounded-lg border-2 border-surface bg-canvas shadow-md">
            <img
              src={skin.face}
              alt={`${skin.name} avatar`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </div>

      {/* Footer info & actions */}
      <div className="flex flex-1 flex-col justify-between gap-2 p-2.5">
        <div className="min-w-0">
          <div className="truncate text-xs font-extrabold text-text-primary sm:text-sm">
            {skin.name}
          </div>
          <p className="mt-0.5 truncate font-mono text-[10px] text-text-muted">
            {skin.fileKey} · {skin.w}×{skin.h}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPreview(skin);
            }}
            className="inline-flex h-8 flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-border bg-surface px-2 text-[11px] font-bold text-text-secondary transition-colors duration-150 hover:border-border-hover hover:text-text-primary"
          >
            <Eye className="h-3.5 w-3.5 shrink-0" />
            <span>{t('skinsPreviewBtn')}</span>
          </button>

          <button
            type="button"
            onClick={handleQuickDownload}
            disabled={downloading}
            aria-label={t('skinsDownloadBig')}
            title={t('skinsDownloadBig')}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-accent text-text-inverse transition-colors duration-150 hover:bg-accent-hover disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
});
