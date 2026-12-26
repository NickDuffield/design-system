import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { CloseIcon } from '../../shared/icons';
import { ToneIcon, type Tone } from '../../shared/tone';
import { IconButton } from '../IconButton/IconButton';
import './Toast.css';

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  /** What happened. It sets the icon. */
  tone?: Tone;
  /** The message. Keep it to one short sentence. */
  children: ReactNode;
  /** Runs when someone presses the close button. */
  onDismiss: () => void;
}

/**
 * Confirms that something happened, then goes away by itself. Errors stay until they’re closed.
 * To show one, put a `ToastProvider` around your app and call the function from `useToast`.
 * For anything people need to act on, use an Alert.
 */
export function Toast({ tone = 'success', children, onDismiss, className, ...props }: ToastProps) {
  return (
    <div
      className={['ds-toast', `ds-tone--${tone}`, className].filter(Boolean).join(' ')}
      {...props}
    >
      <ToneIcon tone={tone} />
      <div className="ds-toast__message">{children}</div>
      <IconButton size="small" label="Close message" icon={<CloseIcon />} onClick={onDismiss} />
    </div>
  );
}

type ShowToast = (message: string, options?: { tone?: Tone }) => void;

const ToastContext = createContext<ShowToast | null>(null);

/** Gives you a function that shows a toast: `showToast('Address saved')`. */
export function useToast(): ShowToast {
  const showToast = useContext(ToastContext);
  if (!showToast) throw new Error('Put a ToastProvider around your app to use useToast.');
  return showToast;
}

const visibleFor = 6000;

/** Closes itself after a while, but waits while someone is pointing at it or using it. */
function TimedToast({
  tone,
  onDismiss,
  children,
}: Required<Pick<ToastProps, 'tone' | 'onDismiss' | 'children'>>) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const staysOpen = tone === 'error' || hovered || focused;

  useEffect(() => {
    if (staysOpen) return;
    const timer = setTimeout(onDismiss, visibleFor);
    return () => clearTimeout(timer);
  }, [staysOpen, onDismiss]);

  return (
    <Toast
      tone={tone}
      onDismiss={onDismiss}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {children}
    </Toast>
  );
}

/** Shows toasts in the corner of the screen. Put one around your whole app. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const nextId = useRef(0);
  const [toasts, setToasts] = useState<
    { id: number; message: string; tone: Tone; dismiss: () => void }[]
  >([]);

  const showToast = useCallback<ShowToast>((message, { tone = 'success' } = {}) => {
    const id = nextId.current++;
    const dismiss = () => setToasts((current) => current.filter((toast) => toast.id !== id));
    setToasts((current) => [...current, { id, message, tone, dismiss }]);
  }, []);

  return (
    <ToastContext value={showToast}>
      {children}
      {/* Always on the page, because screen readers only announce changes to things already there. */}
      <div className="ds-toast-region" role="region" aria-label="Notifications" aria-live="polite">
        {toasts.map(({ id, message, tone, dismiss }) => (
          <TimedToast key={id} tone={tone} onDismiss={dismiss}>
            {message}
          </TimedToast>
        ))}
      </div>
    </ToastContext>
  );
}
