import {
  cloneElement,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
} from 'react';
import { usePopoverPosition } from '../../shared/usePopoverPosition';
import './Menu.css';

export interface MenuItem {
  /** Names the action. Each one in a menu must be different. */
  label: string;
  /** Runs when someone chooses the item. */
  onSelect: () => void;
  /** Shows the item without letting people choose it. */
  disabled?: boolean;
  /** Marks an action that removes something. */
  destructive?: boolean;
}

export interface MenuProps {
  /** The button that opens the menu, such as a Button or Icon button. */
  trigger: ReactElement<ButtonHTMLAttributes<HTMLButtonElement>>;
  /** The actions, in order. */
  items: MenuItem[];
  /** Which edge of the button the menu lines up with. */
  align?: 'start' | 'end';
}

/**
 * Opens a short list of actions from a button. To choose a value in a form, use a Select.
 */
export function Menu({ trigger, items, align = 'start' }: MenuProps) {
  const id = useId();
  const anchorRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const typed = useRef({ text: '', at: 0 });

  usePopoverPosition({ open, anchorRef, popoverRef: menuRef, side: 'bottom', align });

  const getItems = () => [
    ...(menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? []),
  ];

  // Runs after usePopoverPosition, because the browser won’t focus something hidden.
  useLayoutEffect(() => {
    if (open) getItems()[0]?.focus();
  }, [open]);

  const close = () => {
    menuRef.current?.hidePopover();
    anchorRef.current?.querySelector('button')?.focus();
  };

  const onMenuKeyDown = (event: KeyboardEvent) => {
    const buttons = getItems();
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const last = buttons.length - 1;

    const moves: Record<string, number> = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowUp: current <= 0 ? last : current - 1,
      Home: 0,
      End: last,
    };

    if (event.key in moves) {
      event.preventDefault();
      buttons[moves[event.key]]?.focus();
    } else if (event.key === 'Escape') {
      // Closes only the menu, not a modal that it sits in.
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      // Goes back to the button, and the browser then moves on from there.
      close();
    } else if (event.key.length === 1 && /\S/.test(event.key)) {
      // Typing jumps to the next item that starts with those letters.
      const continues = event.timeStamp - typed.current.at < 500;
      const text = (continues ? typed.current.text : '') + event.key.toLowerCase();
      typed.current = { text, at: event.timeStamp };
      const start = text.length > 1 ? current : current + 1;
      const inOrder = [...buttons.slice(start), ...buttons.slice(0, start)];
      inOrder.find((button) => button.textContent?.toLowerCase().startsWith(text))?.focus();
    }
  };

  return (
    <span ref={anchorRef} className="ds-menu-anchor">
      {cloneElement(trigger, {
        popoverTarget: id,
        'aria-haspopup': 'menu',
        'aria-expanded': open,
        onKeyDown: (event) => {
          trigger.props.onKeyDown?.(event);
          if (event.key !== 'ArrowDown') return;
          event.preventDefault();
          menuRef.current?.showPopover();
        },
      })}
      <div
        ref={menuRef}
        id={id}
        role="menu"
        popover="auto"
        aria-label={trigger.props['aria-label']}
        className="ds-menu"
        // Browsers can merge a quick close and reopen into one toggle event, so note each close here.
        onBeforeToggle={(event) => event.newState === 'closed' && setOpen(false)}
        onToggle={(event) => setOpen(event.newState === 'open')}
        onKeyDown={onMenuKeyDown}
      >
        {items.map(({ label, onSelect, disabled, destructive }) => (
          <button
            key={label}
            type="button"
            role="menuitem"
            tabIndex={-1}
            aria-disabled={disabled || undefined}
            className={['ds-menu__item', destructive && 'ds-menu__item--destructive']
              .filter(Boolean)
              .join(' ')}
            onClick={() => {
              if (disabled) return;
              close();
              onSelect();
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </span>
  );
}
