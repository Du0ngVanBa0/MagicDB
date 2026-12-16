import { Check, Download, ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  buildDownloadFilename,
  downloadImageAsPng,
} from '../../engine/skinsData';
import { useI18n } from '../../i18n/useI18n';
import type { SkinRefEntry } from '../../types/skins';

interface SkinPreviewModalProps {
  skin: SkinRefEntry | null;
  onClose: () => void;
}

export function SkinPreviewModal({ skin, onClose }: SkinPreviewModalProps) {
  const { t } = useI18n();
  const [doneSlot, setDoneSlot] = useState<'bigFace' | 'face' | null>(null);
  const [busySlot, setBusySlot] = useState<'bigFace' | 'face' | null>(null);

  useEffect(() => {
    setDoneSlot(null);
    setBusySlot(null);
  }, [skin?.id]);

  useEffect(() => {
    if (!skin) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, [skin]);

  if (!skin) return null;

  const handleDownload = async (slot: 'bigFace' | 'face') => {
    const url = slot === 'bigFace' ? skin.big : skin.face;
    if (!url || busySlot) return;
    setBusySlot(slot);
    try {
      await downloadImageAsPng(url, buildDownloadFilename(skin, slot));
      setDoneSlot(slot);
      setTimeout(() => setDoneSlot(null), 1800);
    } catch {
      window.open(url, '_blank', 'noreferrer');
    } finally {
      setBusySlot(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end overflow-hidden md:items-stretch">
      <div
        aria-hidden="true"
        className="fixed inset-0 touch-none bg-canvas/75 backdrop-blur-xs"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={skin.name}
        className="relative z-10 flex h-[88dvh] w-full flex-col rounded-t-2xl border-t border-border bg-surface shadow-2xl md:h-dvh md:max-w-xl md:rounded-none md:border-l md:border-t-0"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-border p-4 sm:p-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate text-base font-extrabold text-text-primary sm:text-lg">
                {skin.name}
              </h2>
              {skin.isNew && (
                <span className="rounded-md bg-mode-sss px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-text-inverse">
                  NEW
                </span>
              )}
            </div>
            <p className="mt-1 font-mono text-xs text-text-muted">
              images/bigFace/{skin.fileKey} · {skin.w}×{skin.h}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('drawerClose')}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-canvas text-text-secondary transition-colors duration-150 hover:border-border-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 [scrollbar-gutter:stable] sm:p-5">
          {/* Artwork showcase */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_140px]">
            <div className="flex flex-col items-center rounded-xl border border-border bg-canvas p-3">
              <span className="mb-2 text-[11px] font-bold uppercase tracking-wider text-text-muted">
                {t('skinsFullBodyLabel')} ({skin.w}×{skin.h})
              </span>
              <div className="w-full max-w-[300px] overflow-hidden rounded-lg border border-border bg-surface-elevated">
                <img
                  src={skin.big}
                  alt={skin.name}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            {skin.hasFace && skin.face && (
              <div className="flex flex-col items-center justify-start rounded-xl border border-border bg-canvas p-3">
                <span className="mb-2 text-[11px] font-bold uppercase tracking-wider text-text-muted">
                  {t('skinsAvatarLabel')}
                </span>
                <div className="h-24 w-24 overflow-hidden rounded-xl border-2 border-accent/50 bg-surface-elevated shadow-sm">
                  <img
                    src={skin.face}
                    alt={`${skin.name} avatar`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="mt-2 font-mono text-[10px] text-text-muted">
                  100×100
                </span>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleDownload('bigFace')}
              disabled={busySlot !== null}
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent px-4 text-xs font-extrabold text-text-inverse transition-colors duration-150 hover:bg-accent-hover disabled:opacity-60"
            >
              {doneSlot === 'bigFace' ? (
                <Check className="h-4 w-4" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              <span>
                {doneSlot === 'bigFace'
                  ? t('skinsDownloaded')
                  : t('skinsDownloadBig')}
              </span>
            </button>

            {skin.hasFace && skin.face && (
              <button
                type="button"
                onClick={() => handleDownload('face')}
                disabled={busySlot !== null}
                className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-canvas px-4 text-xs font-extrabold text-text-primary transition-colors duration-150 hover:border-accent hover:text-accent disabled:opacity-60"
              >
                {doneSlot === 'face' ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                <span>
                  {doneSlot === 'face'
                    ? t('skinsDownloaded')
                    : t('skinsDownloadFace')}
                </span>
              </button>
            )}
          </div>

          {/* How-to-use callout */}
          <div className="rounded-xl border border-accent/30 bg-accent-soft/50 p-3.5 text-xs leading-relaxed text-text-secondary">
            <p className="font-bold text-text-primary">{t('skinsGuideTitle')}</p>
            <p className="mt-1">{t('skinsGuideDesc')}</p>
            <a
              href="https://github.com/Du0ngVanBa0/MagicOnline-AssetStudio/releases/latest"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 font-bold text-accent hover:underline"
            >
              <span>{t('skinsOpenStudioCta')}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
