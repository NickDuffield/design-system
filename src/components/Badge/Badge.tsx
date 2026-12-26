import type { HTMLAttributes } from 'react';
import type { Tone } from '../../shared/tone';
import '../../shared/tone.css';
import './Badge.css';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Neutral suits labels and counts. The others suit a status. */
  tone?: 'neutral' | Tone;
}

/** Labels something with a short status or count. The words must make sense without the colour. */
export function Badge({ tone = 'neutral', className, ...props }: BadgeProps) {
  const classes = ['ds-badge', tone !== 'neutral' && `ds-tone--${tone}`, className]
    .filter(Boolean)
    .join(' ');

  return <span className={classes} {...props} />;
}
