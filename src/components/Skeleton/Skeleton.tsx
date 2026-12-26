import type { HTMLAttributes } from 'react';
import './Skeleton.css';

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Text is as tall as a line of the text around it. Block and circle need a size. */
  shape?: 'text' | 'block' | 'circle';
  /** Any CSS width, such as `60%`, or a number of pixels. */
  width?: string | number;
  /** Any CSS height, or a number of pixels. A circle only needs a width. */
  height?: string | number;
}

/**
 * Holds the place of something that is loading, so that the page doesn’t jump when it arrives.
 * Screen readers skip it, so set `aria-busy` on the part of the page that is loading.
 */
export function Skeleton({
  shape = 'text',
  width,
  height,
  className,
  style,
  ...props
}: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={['ds-skeleton', `ds-skeleton--${shape}`, className].filter(Boolean).join(' ')}
      style={{ width, height, ...style }}
      {...props}
    />
  );
}
