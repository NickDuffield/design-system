import { useId, type InputHTMLAttributes } from 'react';
import './TextInput.css';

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
  ...props
}: TextInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const descriptions = [describedBy, hint && hintId, error && errorId]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={['ds-text-input', className].filter(Boolean).join(' ')}>
      <label className="ds-text-input__label" htmlFor={inputId}>
        {label}
      </label>
      {hint && (
        <p className="ds-text-input__hint" id={hintId}>
          {hint}
        </p>
      )}
      <input
        {...props}
        id={inputId}
        type={type}
        className="ds-text-input__field"
        aria-describedby={descriptions || undefined}
        aria-invalid={error ? true : props['aria-invalid']}
      />
      {error && (
        <p className="ds-text-input__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
