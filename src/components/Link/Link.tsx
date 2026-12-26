import type { AnchorHTMLAttributes } from 'react';
import './Link.css';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Where the link goes. */
  href: string;
}

/**
 * Takes people to another page or place. For actions, such as saving, use a Button.
 * Put it inside a paragraph or Heading, because it takes its size and weight from the text around it.
 */
export function Link({ className, ...props }: LinkProps) {
  return <a className={['ds-link', className].filter(Boolean).join(' ')} {...props} />;
}
