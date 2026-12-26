import type { TextareaHTMLAttributes } from 'react';
import { Field } from '../Field/Field';
import './Textarea.css';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Tells people what to enter. Always visible above the field. */
  label: string;
  /** Extra help shown under the label. */
  hint?: string;
  /** Explains what went wrong. Adding one puts the field in its error state. */
  error?: string;
  /** How many lines show before it scrolls. Match it to the length of answer you expect. */
  rows?: number;
}

/** Lets people enter more than one line of text, such as a message. For short answers, use a Text input. */
export function Textarea({
  label,
  hint,
  error,
  id,
  rows = 4,
  className,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: TextareaProps) {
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
        <textarea
          {...props}
          {...control}
          rows={rows}
          className={`${control.className} ds-textarea`}
          aria-invalid={control['aria-invalid'] ?? invalid}
        />
      )}
    </Field>
  );
}
