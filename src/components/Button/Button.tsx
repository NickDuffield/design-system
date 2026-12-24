import type { ButtonHTMLAttributes } from 'react';
import './Button.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Primary for the main action on a page, secondary for everything else. */
  variant?: 'primary' | 'secondary';
}

/** Lets people take an action, such as saving a form. */
export function Button({
  variant = 'primary',
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  const classes = ['ds-button', `ds-button--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  return <button type={type} className={classes} {...props} />;
}
