import type { CSSProperties, HTMLAttributes } from 'react';

/** The spacing tokens by number, so `16` means `--space-16`. `0` means no gap. */
export const spaces = [0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64] as const;
export type Space = (typeof spaces)[number];

export interface LayoutProps extends HTMLAttributes<HTMLElement> {
  /** The space between items, as a spacing token number. For example, `16` uses `--space-16`. */
  gap?: Space;
  /** The HTML element to use. Choose `ul` or `ol` for a list, with an `li` for each item. */
  as?: 'div' | 'section' | 'ul' | 'ol';
}

/** Passes the gap, and any other values a layout needs, to its stylesheet. */
export function layoutStyle(
  gap: Space,
  style: CSSProperties | undefined,
  properties?: Record<`--${string}`, string | number>,
): CSSProperties {
  const gapValue = gap === 0 ? '0px' : `var(--space-${gap})`;
  return { '--ds-layout-gap': gapValue, ...properties, ...style } as CSSProperties;
}

/** Safari stops announcing a list once its bullets are hidden, unless it also has the list role. */
export function listRole(element: LayoutProps['as']) {
  return element === 'ul' || element === 'ol' ? 'list' : undefined;
}
