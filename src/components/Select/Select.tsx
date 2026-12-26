import type { SelectHTMLAttributes } from 'react';
import { ChevronDownIcon } from '../../shared/icons';
import '../../shared/shared.css';
import { Field } from '../Field/Field';
import './Select.css';

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Tells people what to choose. Always visible above the field. */
  label: string;
  /** Extra help shown under the label. */
  hint?: string;
  /** Explains what went wrong. Adding one puts the field in its error state. */
  error?: string;
}

/**
 * Lets people choose one option from a long list. Put `option` elements inside it.
 * For five options or fewer, use a Radio group so that people can see them all.
 */
export function Select({
  label,
  hint,
  error,
  id,
  className,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: SelectProps) {
  return (
    <Field
      label={label}
      hint={hint}
      error={error}
      id={id}
      className={className}
      aria-describedby={describedBy}
    >
      {(control) => (
        <div className="ds-select">
          <select
            {...props}
            {...control}
            className={`${control.className} ds-select__control`}
            aria-invalid={control['aria-invalid'] ?? invalid}
          />
          <ChevronDownIcon />
        </div>
      )}
    </Field>
  );
}
