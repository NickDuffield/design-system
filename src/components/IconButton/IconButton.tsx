import type { ButtonHTMLAttributes, ReactNode } from 'react';
import '../../shared/shared.css';
import './IconButton.css';

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> {
  /** Says what the button does. It isn’t shown, but screen readers read it out. */
  label: string;
  /** The icon to show, usually an `svg`. */
  icon: ReactNode;
  /** Plain has no edge or fill until someone points at it. */
  variant?: 'plain' | 'primary' | 'secondary';
  /** Use small only where space is tight, because it is harder to tap. */
  size?: 'medium' | 'small';
}

/**
 * A button with an icon and no visible text. Use it only for icons most people know, such as
 * close or search. Otherwise use a Button.
 */
export function IconButton({
  label,
  icon,
  variant = 'plain',
  size = 'medium',
  type = 'button',
  className,
  ...props
}: IconButtonProps) {
  const classes = [
    'ds-icon-button',
    `ds-icon-button--${variant}`,
    size === 'small' && 'ds-icon-button--small',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} aria-label={label} {...props}>
      {icon}
    </button>
  );
}
