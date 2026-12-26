import type { HTMLAttributes } from 'react';
import '../../shared/shared.css';
import './Spinner.css';

export interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  size?: 'small' | 'medium' | 'large';
  /** Says what is loading. It isn’t shown, but screen readers read it out. */
  label?: string;
}

/**
 * Shows that something is happening when you can’t say how long it will take.
 * When you know the shape of what is loading, use a Skeleton.
 */
export function Spinner({ size = 'medium', label = 'Loading', className, ...props }: SpinnerProps) {
  return (
    <span
      role="status"
      className={['ds-spinner', `ds-spinner--${size}`, className].filter(Boolean).join(' ')}
      {...props}
    >
      <span className="ds-visually-hidden">{label}</span>
    </span>
  );
}
