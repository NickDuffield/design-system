import { useId, type ComponentProps } from 'react';
import './Choice.css';

export interface ChoiceProps extends ComponentProps<'input'> {
  label: string;
  hint?: string;
  error?: string;
}

/** The layout that Checkbox, Radio and Switch share: a control with its label beside it. */
export function Choice({
  label,
  hint,
  error,
  id,
  className,
  'aria-describedby': describedBy,
  ...props
}: ChoiceProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const descriptions = [describedBy, hint && hintId, error && errorId].filter(Boolean).join(' ');

  return (
    <div className={['ds-choice', className].filter(Boolean).join(' ')}>
      <input
        {...props}
        id={inputId}
        className="ds-choice__input"
        aria-describedby={descriptions || undefined}
        aria-invalid={error ? true : props['aria-invalid']}
      />
      <label className="ds-choice__label" htmlFor={inputId}>
        {label}
      </label>
      {hint && (
        <p className="ds-choice__hint" id={hintId}>
          {hint}
        </p>
      )}
      {error && (
        <p className="ds-choice__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
