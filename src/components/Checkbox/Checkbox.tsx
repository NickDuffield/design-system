import type { InputHTMLAttributes } from 'react';
import { Choice } from '../../shared/Choice';
import './Checkbox.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Says what ticking the box means. */
  label: string;
  /** Extra help shown under the label. */
  hint?: string;
  /** Explains what went wrong. Adding one puts the box in its error state. */
  error?: string;
  /** Shows a dash, for a box that stands for a group where only some are ticked. */
  indeterminate?: boolean;
}

/**
 * Lets people tick something on or off, or choose several things from a list.
 * For a setting that changes straight away, use a Switch.
 */
export function Checkbox({ indeterminate, className, ...props }: CheckboxProps) {
  // Browsers only let code set this state, so there is no attribute for it.
  const setIndeterminate = (input: HTMLInputElement | null) => {
    if (input) input.indeterminate = indeterminate ?? false;
  };

  return (
    <Choice
      {...props}
      {...(indeterminate !== undefined && { ref: setIndeterminate })}
      type="checkbox"
      className={['ds-checkbox', className].filter(Boolean).join(' ')}
    />
  );
}
