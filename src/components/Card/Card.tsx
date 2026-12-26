import type { HTMLAttributes } from 'react';
import './Card.css';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Adds a soft shadow, for a card that needs to stand out from those around it. */
  raised?: boolean;
  /** Small padding suits dense layouts. */
  padding?: 'medium' | 'small';
  /** The HTML element to use. Choose `li` for cards in a list. */
  as?: 'div' | 'section' | 'article' | 'li';
}

/** Groups related things together in a box, with even gaps between them. */
export function Card({
  raised = false,
  padding = 'medium',
  as: Element = 'div',
  className,
  ...props
}: CardProps) {
  const classes = ['ds-card', `ds-card--${padding}`, raised && 'ds-card--raised', className]
    .filter(Boolean)
    .join(' ');

  return <Element className={classes} {...props} />;
}
