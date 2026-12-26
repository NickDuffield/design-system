import {
  cloneElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
} from 'react';
import { usePopoverPosition } from '../../shared/usePopoverPosition';
import './Tooltip.css';

export interface TooltipProps {
  /** The extra detail to show. Keep it to one short sentence. */
  text: string;
  /** Where it appears when there’s room. */
  side?: 'top' | 'bottom';
  /** The one thing it describes, which people must be able to focus, such as a button or link. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
}

const showDelay = 200;
const hideDelay = 100; /* Long enough to move the pointer onto the tooltip itself. */

/**
 * Adds a short detail to a control when someone points at it or moves focus to it.
 * Touch screens may never show it, so don’t put anything people need in here.
 */
export function Tooltip({ text, side = 'top', children }: TooltipProps) {
  const id = useId();
  const anchorRef = useRef<HTMLSpanElement>(null);
  const popoverRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [open, setOpen] = useState(false);

  const change = (nextOpen: boolean, delay = 0) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(nextOpen), delay);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  useLayoutEffect(() => {
    if (!open) return;
    const popover = popoverRef.current;
    popover?.showPopover();
    return () => popover?.hidePopover();
  }, [open]);

  usePopoverPosition({ open, anchorRef, popoverRef, side, align: 'center' });

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      // Closes only the tooltip, not a modal that it sits in.
      event.preventDefault();
      setOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <span
      ref={anchorRef}
      className="ds-tooltip-anchor"
      onMouseEnter={() => change(true, showDelay)}
      onMouseLeave={() => change(false, hideDelay)}
      onFocus={(event) => event.target.matches(':focus-visible') && change(true)}
      onBlur={() => change(false)}
    >
      {cloneElement(children, {
        'aria-describedby': [children.props['aria-describedby'], id].filter(Boolean).join(' '),
      })}
      <span ref={popoverRef} id={id} role="tooltip" popover="manual" className="ds-tooltip">
        {text}
      </span>
    </span>
  );
}
