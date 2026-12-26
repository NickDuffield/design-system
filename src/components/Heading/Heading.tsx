import type { HTMLAttributes } from 'react';
import './Heading.css';

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingSize = 'xlarge' | 'large' | 'medium' | 'small' | 'xsmall';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** The heading's place in the page outline. Use one level 1 per page, and don’t skip levels. */
  level: HeadingLevel;
  /** How big it looks. Set this only when the usual size for the level doesn’t suit the layout. */
  size?: HeadingSize;
}

const sizeForLevel: Record<HeadingLevel, HeadingSize> = {
  1: 'xlarge',
  2: 'large',
  3: 'medium',
  4: 'small',
  5: 'xsmall',
  6: 'xsmall',
};

/** Names a page or a section of one. */
export function Heading({
  level,
  size = sizeForLevel[level],
  className,
  ...props
}: HeadingProps) {
  const Element = `h${level}` as const;
  const classes = ['ds-heading', `ds-heading--${size}`, className].filter(Boolean).join(' ');

  return <Element className={classes} {...props} />;
}
