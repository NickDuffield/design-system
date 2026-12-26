import { useLayoutEffect, type RefObject } from 'react';

const gap = 8;
const edge = 8;

/**
 * Keeps an open popover next to the element it belongs to. It moves to the other
 * side when there isn’t room, and never runs off the edge of the screen.
 */
export function usePopoverPosition({
  open,
  anchorRef,
  popoverRef,
  side,
  align,
}: {
  open: boolean;
  /** Wraps the element to sit next to, which must be its first child. */
  anchorRef: RefObject<HTMLElement | null>;
  popoverRef: RefObject<HTMLElement | null>;
  side: 'top' | 'bottom';
  align: 'start' | 'center' | 'end';
}) {
  useLayoutEffect(() => {
    const anchor = anchorRef.current?.firstElementChild;
    const popover = popoverRef.current;
    if (!open || !anchor || !popover) return;

    const place = () => {
      const target = anchor.getBoundingClientRect();
      const { offsetWidth: width, offsetHeight: height } = popover;
      const pageWidth = document.documentElement.clientWidth;
      const pageHeight = document.documentElement.clientHeight;

      const above = target.top - gap - height;
      const below = target.bottom + gap;
      const fitsAbove = above >= edge;
      const fitsBelow = below + height <= pageHeight - edge;
      const useAbove = side === 'top' ? fitsAbove || !fitsBelow : !fitsBelow && fitsAbove;

      const left = {
        start: target.left,
        center: target.left + (target.width - width) / 2,
        end: target.right - width,
      }[align];

      popover.style.top = `${useAbove ? above : below}px`;
      popover.style.left = `${Math.max(edge, Math.min(left, pageWidth - width - edge))}px`;
      popover.style.visibility = 'visible';
    };

    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
      popover.style.visibility = '';
    };
  }, [open, anchorRef, popoverRef, side, align]);
}
