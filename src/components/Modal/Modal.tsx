import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { CloseIcon } from '../../shared/icons';
import { Heading } from '../Heading/Heading';
import { IconButton } from '../IconButton/IconButton';
import './Modal.css';

export interface ModalProps {
  /** Whether the modal is showing. */
  open: boolean;
  /**
   * Runs when someone closes the modal with the close button, the Escape key or a click outside.
   * Set `open` to false when it does.
   */
  onClose: () => void;
  /** Says what the modal is for. */
  title: string;
  /** The main content. */
  children?: ReactNode;
  /** The buttons along the bottom, with the main action last. */
  actions?: ReactNode;
  className?: string;
}

/**
 * Asks for a decision or a small piece of work before people carry on. It blocks the rest of the
 * page, so use it sparingly.
 */
export function Modal({ open, onClose, title, children, actions, className }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressStartedOutside = useRef(false);
  const titleId = useId();

  // The browser keeps focus inside the dialog, and puts it back afterwards.
  useLayoutEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={['ds-modal', className].filter(Boolean).join(' ')}
      aria-labelledby={titleId}
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onClose();
      }}
      onClose={(event) => {
        // Only when the browser closed it by itself, such as on a second press of Escape.
        if (open && event.target === event.currentTarget && !event.currentTarget.open) onClose();
      }}
      // The content fills the dialog, so a press on the dialog itself is a press outside.
      // Checking where it started means that dragging out of a field doesn’t close the modal.
      onPointerDown={(event) => {
        pressStartedOutside.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressStartedOutside.current && event.target === event.currentTarget) onClose();
      }}
    >
      {open && (
        <div className="ds-modal__content">
          <div className="ds-modal__header">
            <Heading level={2} size="small" id={titleId}>
              {title}
            </Heading>
            <IconButton size="small" label="Close" icon={<CloseIcon />} onClick={onClose} />
          </div>
          {children}
          {actions && <div className="ds-modal__actions">{actions}</div>}
        </div>
      )}
    </dialog>
  );
}
