import { useId, type ReactNode } from 'react';
import './Field.css';

/** What Field hands to the control inside it. Spread these onto the control. */
export interface FieldControlProps {
  id: string;
  className: string;
  'aria-describedby': string | undefined;
  'aria-invalid': true | undefined;
}

export interface FieldProps {
  /** Tells people what to enter. Always visible above the control. */
  label: string;
  /** Extra help shown under the label. */
  hint?: string;
  /** Explains what went wrong. Adding one puts the control in its error state. */
  error?: string;
  /** The control’s id. Leave it out to have one made for you. */
  id?: string;
  className?: string;
  /** The id of anything else that describes the control. */
  'aria-describedby'?: string;
  /** A function that returns the control. Spread the props it receives onto the control. */
  children: (control: FieldControlProps) => ReactNode;
}

/**
 * Adds a label, hint and error message to a form control, and links them for screen readers.
 * Text input, Textarea and Select already include it. Use it directly only for a custom control.
 */
export function Field({
  label,
  hint,
  error,
  id,
  className,
  'aria-describedby': describedBy,
  children,
}: FieldProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const hintId = `${controlId}-hint`;
  const errorId = `${controlId}-error`;
  const descriptions = [describedBy, hint && hintId, error && errorId]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={['ds-field', className].filter(Boolean).join(' ')}>
      <label className="ds-field__label" htmlFor={controlId}>
        {label}
      </label>
      {hint && (
        <p className="ds-field__hint" id={hintId}>
          {hint}
        </p>
      )}
      {children({
        id: controlId,
        className: 'ds-field__control',
        'aria-describedby': descriptions || undefined,
        'aria-invalid': error ? true : undefined,
      })}
      {error && (
        <p className="ds-field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
