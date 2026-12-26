import type { HTMLAttributes } from 'react';
import './Text.css';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Medium is the 16px base. Large suits introductions, and small suits supporting details. */
  size?: 'large' | 'medium' | 'small';
  /** Muted is for supporting text that matters less than the text around it. */
  tone?: 'default' | 'muted';
  /** Makes the text heavier. */
  strong?: boolean;
  /** The HTML element to use. Choose `span` for text inside a line. */
  as?: 'p' | 'span' | 'div';
}

/** Shows body text, such as paragraphs and short details. */
export function Text({
  size = 'medium',
  tone = 'default',
  strong = false,
  as: Element = 'p',
  className,
  ...props
}: TextProps) {
  const classes = [
    'ds-text',
    `ds-text--${size}`,
    tone === 'muted' && 'ds-text--muted',
    strong && 'ds-text--strong',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <Element className={classes} {...props} />;
}
