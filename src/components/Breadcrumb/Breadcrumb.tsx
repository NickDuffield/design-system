import type { HTMLAttributes } from 'react';
import { ChevronRightIcon } from '../../shared/icons';
import '../../shared/shared.css';
import { Link } from '../Link/Link';
import './Breadcrumb.css';

export interface BreadcrumbItem {
  /** The page’s name. */
  label: string;
  /** Where the page is. The last item is the current page, so it doesn’t need one. */
  href?: string;
}

export interface BreadcrumbProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** The pages from the top of the site to the current one, in order. */
  items: BreadcrumbItem[];
}

/** Shows where a page sits in the site, with links back up. Put it above the page title. */
export function Breadcrumb({ items, className, ...props }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={['ds-breadcrumb', className].filter(Boolean).join(' ')}
      {...props}
    >
      <ol className="ds-breadcrumb__list">
        {items.map(({ label, href }, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li className="ds-breadcrumb__item" key={`${index}-${label}`}>
              {isCurrent || !href ? (
                <span aria-current={isCurrent ? 'page' : undefined}>{label}</span>
              ) : (
                <Link href={href}>{label}</Link>
              )}
              {!isCurrent && <ChevronRightIcon />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
