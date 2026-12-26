import {
  createContext,
  useContext,
  useId,
  type ChangeEventHandler,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { Choice } from '../../shared/Choice';
import './Radio.css';

interface RadioGroupState {
  name: string;
  value?: string;
  defaultValue?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  required?: boolean;
}

const RadioGroupContext = createContext<RadioGroupState | null>(null);

export interface RadioGroupProps {
  /** The question that the options answer. */
  label: string;
  /** Extra help shown under the label. */
  hint?: string;
  /** Explains what went wrong. */
  error?: string;
  /** The name sent with the form. Leave it out to have one made for you. */
  name?: string;
  /** The chosen option, when your code keeps track of it. Use it with `onChange`. */
  value?: string;
  /** The option that starts chosen, when the browser keeps track of it. */
  defaultValue?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  /** Stops the whole group being used. */
  disabled?: boolean;
  required?: boolean;
  className?: string;
  /** The Radio options. */
  children: ReactNode;
}

/** Lets people choose one option from a short list. For more than five options, use a Select. */
export function RadioGroup({
  label,
  hint,
  error,
  name,
  value,
  defaultValue,
  onChange,
  disabled,
  required,
  className,
  children,
}: RadioGroupProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const descriptions = [hint && hintId, error && errorId].filter(Boolean).join(' ');

  return (
    <fieldset
      className={['ds-radio-group', className].filter(Boolean).join(' ')}
      role="radiogroup"
      aria-describedby={descriptions || undefined}
      aria-invalid={error ? true : undefined}
      aria-required={required}
    >
      <legend className="ds-radio-group__label">{label}</legend>
      {hint && (
        <p className="ds-radio-group__hint" id={hintId}>
          {hint}
        </p>
      )}
      <RadioGroupContext
        value={{ name: name ?? id, value, defaultValue, onChange, disabled, required }}
      >
        {children}
      </RadioGroupContext>
      {error && (
        <p className="ds-radio-group__error" id={errorId}>
          {error}
        </p>
      )}
    </fieldset>
  );
}

export interface RadioProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'type' | 'name' | 'checked' | 'defaultChecked' | 'required'
  > {
  /** Names the option. */
  label: string;
  /** Extra help shown under the label. */
  hint?: string;
  /** What the group’s value becomes when this is chosen. */
  value: string;
}

/** One option in a Radio group. */
export function Radio({ value, disabled, onChange, className, ...props }: RadioProps) {
  const group = useContext(RadioGroupContext);
  if (!group) throw new Error('Put Radio inside a RadioGroup.');

  const chosen =
    group.value === undefined
      ? { defaultChecked: group.defaultValue === value }
      : { checked: group.value === value };

  return (
    <Choice
      {...props}
      {...chosen}
      type="radio"
      name={group.name}
      value={value}
      disabled={disabled || group.disabled}
      required={group.required}
      onChange={(event) => {
        onChange?.(event);
        group.onChange?.(event);
      }}
      className={['ds-radio', className].filter(Boolean).join(' ')}
    />
  );
}
