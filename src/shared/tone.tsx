import { ErrorIcon, InfoIcon, SuccessIcon, WarningIcon } from './icons';
import './shared.css';
import './tone.css';

export type Tone = 'info' | 'success' | 'warning' | 'error';

const icons = {
  info: InfoIcon,
  success: SuccessIcon,
  warning: WarningIcon,
  error: ErrorIcon,
};

/** Read out before the message, because the icon and colour can’t be heard. */
const labels: Record<Tone, string> = {
  info: 'Information',
  success: 'Success',
  warning: 'Warning',
  error: 'Error',
};

/** The icon for a tone, with a text version for screen readers. */
export function ToneIcon({ tone }: { tone: Tone }) {
  const Icon = icons[tone];
  return (
    <>
      <Icon />
      <span className="ds-visually-hidden">{labels[tone]}: </span>
    </>
  );
}
