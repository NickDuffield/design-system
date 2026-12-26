import type { InputHTMLAttributes } from 'react';
import { Field } from '../Field/Field';

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Tells people what to enter. Always visible above the field. */
  label: string;
  /** Extra help shown under the label. */
  hint?: string;
  /** Explains what went wrong. Adding one puts the field in its error state. */
  error?: string;
}

/** Lets people enter a single line of text, such as a name or email address. */
export function TextInput({
  label,
  hint,
  error,
  id,
  type = 'text',
  className,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: TextInputProps) {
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
        <input {...props} {...control} type={type} aria-invalid={control['aria-invalid'] ?? invalid} />
      )}
    </Field>
  );
}
