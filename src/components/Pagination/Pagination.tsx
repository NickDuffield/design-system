import type { HTMLAttributes } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../../shared/icons';
import { IconButton } from '../IconButton/IconButton';
import './Pagination.css';

export interface PaginationProps
  extends Omit<HTMLAttributes<HTMLElement>, 'onChange' | 'children'> {
  /** The current page, counting from 1. */
  page: number;
  /** How many pages there are. */
  pageCount: number;
  /** Runs with the page someone chooses. */
  onChange: (page: number) => void;
}

/** The pages to show: the first, the last and those around the current one. At most seven spaces. */
function getPages(page: number, pageCount: number): (number | 'gap')[] {
  const range = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, index) => from + index);

  if (pageCount <= 7) return range(1, pageCount);
  if (page <= 4) return [...range(1, 5), 'gap', pageCount];
  if (page >= pageCount - 3) return [1, 'gap', ...range(pageCount - 4, pageCount)];
  return [1, 'gap', ...range(page - 1, page + 1), 'gap', pageCount];
}

/**
 * Moves through a long list one page at a time.
 * On small screens it shows only the arrows and the page you’re on.
 */
export function Pagination({ page, pageCount, onChange, className, ...props }: PaginationProps) {
  // The arrows stay focusable at each end, so that keyboard users don’t lose their place.
  const goTo = (next: number) => {
    if (next >= 1 && next <= pageCount) onChange(next);
  };

  return (
    <nav
      aria-label="Pages"
      className={['ds-pagination', className].filter(Boolean).join(' ')}
      {...props}
    >
      <IconButton
        label="Previous page"
        icon={<ChevronLeftIcon />}
        aria-disabled={page <= 1}
        onClick={() => goTo(page - 1)}
      />
      <ol className="ds-pagination__list">
        {getPages(page, pageCount).map((item, index) => (
          <li key={item === 'gap' ? `gap-${index}` : item}>
            {item === 'gap' ? (
              <span className="ds-pagination__gap">…</span>
            ) : (
              <button
                type="button"
                className="ds-pagination__page"
                aria-label={`Page ${item}`}
                aria-current={item === page ? 'page' : undefined}
                onClick={() => goTo(item)}
              >
                {item}
              </button>
            )}
          </li>
        ))}
      </ol>
      <span className="ds-pagination__summary">
        Page {page} of {pageCount}
      </span>
      <IconButton
        label="Next page"
        icon={<ChevronRightIcon />}
        aria-disabled={page >= pageCount}
        onClick={() => goTo(page + 1)}
      />
    </nav>
  );
}
