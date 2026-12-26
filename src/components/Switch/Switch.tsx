import type { InputHTMLAttributes } from 'react';
import { Choice } from '../../shared/Choice';
import './Switch.css';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role'> {
  /** Names the setting. Use words that make sense both on and off. */
  label: string;
  /** Extra help shown under the label. */
  hint?: string;
}

/**
 * Turns a setting on or off, and takes effect straight away.
 * For a form with a save button, use a Checkbox.
 */
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <Choice
      {...props}
      type="checkbox"
      role="switch"
      className={['ds-switch', className].filter(Boolean).join(' ')}
    />
  );
}
