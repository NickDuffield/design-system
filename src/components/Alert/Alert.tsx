import type { HTMLAttributes, ReactNode } from 'react';
import { CloseIcon } from '../../shared/icons';
import { ToneIcon, type Tone } from '../../shared/tone';
import { IconButton } from '../IconButton/IconButton';
import './Alert.css';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** How serious the message is. It sets the colour and icon. */
  tone?: Tone;
  /** Sums up the message in a few words. */
  title?: string;
  /** The message itself. */
  children?: ReactNode;
  /** Adds a close button, and runs when someone presses it. Hide the alert when it does. */
  onDismiss?: () => void;
}

/**
 * Shows an important message inside the page, where it stays until it no longer applies.
 * For a quick confirmation that goes away by itself, use a Toast.
 */
export function Alert({
  tone = 'info',
  title,
  children,
  onDismiss,
  className,
  ...props
}: AlertProps) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={['ds-alert', `ds-tone--${tone}`, className].filter(Boolean).join(' ')}
      {...props}
    >
      <ToneIcon tone={tone} />
      <div className="ds-alert__message">
        {title && <p className="ds-alert__title">{title}</p>}
        {children && <div>{children}</div>}
      </div>
      {onDismiss && (
        <IconButton
          className="ds-alert__close"
          size="small"
          label="Close message"
          icon={<CloseIcon />}
          onClick={onDismiss}
        />
      )}
    </div>
  );
}
