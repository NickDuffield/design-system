import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import './Tabs.css';

export interface TabItem {
  /** A short name for your code to use. Each one in a set must be different. */
  id: string;
  /** The text on the tab. */
  label: string;
  /** What shows when the tab is chosen. */
  content: ReactNode;
}

export interface TabsProps {
  /** Says what the tabs are about. It isn’t shown, but screen readers read it out. */
  label: string;
  /** The tabs, in order. */
  items: TabItem[];
  /** The `id` of the chosen tab, when your code keeps track of it. Use it with `onChange`. */
  value?: string;
  /** The `id` of the tab that starts chosen. The first one does if you leave this out. */
  defaultValue?: string;
  /** Runs with the `id` of the tab someone chooses. */
  onChange?: (id: string) => void;
  className?: string;
}

/**
 * Splits related content into parts and shows one at a time. Don’t use it when people need to
 * compare the parts, or to move between pages.
 */
export function Tabs({ label, items, value, defaultValue, onChange, className }: TabsProps) {
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const [ownValue, setOwnValue] = useState(defaultValue ?? items[0]?.id);
  const chosen = value ?? ownValue;

  const choose = (id: string) => {
    setOwnValue(id);
    if (id !== chosen) onChange?.(id);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const current = items.findIndex((item) => item.id === chosen);
    const last = items.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current <= 0 ? last : current - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in moves)) return;

    event.preventDefault();
    const next = moves[event.key];
    choose(items[next].id);
    listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <div className={['ds-tabs', className].filter(Boolean).join(' ')}>
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        className="ds-tabs__list"
        onKeyDown={onKeyDown}
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`${baseId}-tab-${item.id}`}
            aria-controls={`${baseId}-panel-${item.id}`}
            aria-selected={item.id === chosen}
            tabIndex={item.id === chosen ? 0 : -1}
            className="ds-tabs__tab"
            onClick={() => choose(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${baseId}-panel-${item.id}`}
          aria-labelledby={`${baseId}-tab-${item.id}`}
          tabIndex={0}
          hidden={item.id !== chosen}
          className="ds-tabs__panel"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
