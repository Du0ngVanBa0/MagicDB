import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useI18n } from '../../i18n/useI18n';
import { SelectDropdown } from './SelectDropdown';

interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (nextPage: number) => void;
  onPageSizeChange: (nextSize: number) => void;
}

function buildPageWindow(current: number, total: number): Array<number | 'dots'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: Array<number | 'dots'> = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) pages.push('dots');
  for (let p = left; p <= right; p++) {
    pages.push(p);
  }
  if (right < total - 1) pages.push('dots');
  pages.push(total);
  return pages;
}

export function Pagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  const { t } = useI18n();
  if (totalItems === 0) return null;

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(totalItems, page * pageSize);
  const windowPages = buildPageWindow(page, totalPages);

  const navBtnCls =
    'inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-canvas text-text-secondary transition-colors duration-150 hover:border-border-hover hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-accent';

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-border pt-4 sm:flex-row">
      {/* Range summary & page-size picker */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs text-text-secondary">
        <span className="whitespace-nowrap font-medium">
          {t('showingRange')}{' '}
          <strong className="text-text-primary">
            {start}–{end}
          </strong>{' '}
          / <strong className="text-text-primary">{totalItems}</strong>
        </span>

        <SelectDropdown<string>
          value={String(pageSize)}
          onChange={(v) => onPageSizeChange(Number(v))}
          direction="up"
          compact
          options={[
            { value: '24', label: `24 ${t('perPage')}` },
            { value: '48', label: `48 ${t('perPage')}` },
            { value: '96', label: `96 ${t('perPage')}` },
          ]}
        />
      </div>

      {/* Page buttons */}
      {totalPages > 1 && (
        <nav aria-label="Pagination" className="flex items-center gap-1">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(1)}
            aria-label={t('pageFirst')}
            title={t('pageFirst')}
            className={navBtnCls}
          >
            <ChevronsLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label={t('pagePrev')}
            title={t('pagePrev')}
            className={navBtnCls}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {/* Compact indicator on narrow phones */}
          <span className="inline-flex h-9 min-w-[76px] items-center justify-center rounded-lg border border-border bg-canvas px-2.5 text-xs font-bold text-text-primary sm:hidden">
            {page} {t('pageOf')} {totalPages}
          </span>

          {/* Numbered buttons on sm+ */}
          <div className="hidden items-center gap-1 sm:flex">
            {windowPages.map((entry, idx) =>
              entry === 'dots' ? (
                <span
                  key={`dots-${idx}`}
                  className="inline-flex h-9 w-7 items-center justify-center text-xs font-semibold text-text-muted select-none"
                >
                  …
                </span>
              ) : (
                <button
                  key={entry}
                  type="button"
                  onClick={() => onPageChange(entry)}
                  aria-current={entry === page ? 'page' : undefined}
                  className={`inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-lg border px-2 text-xs font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
                    entry === page
                      ? 'border-accent bg-accent text-text-inverse'
                      : 'border-border bg-canvas text-text-secondary hover:border-border-hover hover:text-text-primary'
                  }`}
                >
                  {entry}
                </button>
              ),
            )}
          </div>

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            aria-label={t('pageNext')}
            title={t('pageNext')}
            className={navBtnCls}
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(totalPages)}
            aria-label={t('pageLast')}
            title={t('pageLast')}
            className={navBtnCls}
          >
            <ChevronsRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
