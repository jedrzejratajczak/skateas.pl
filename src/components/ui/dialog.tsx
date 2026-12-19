'use client';

import { type ReactNode, useId, useLayoutEffect, useRef } from 'react';

import { cn } from '@/lib/cn';

import { Button } from './button';
import { CloseIcon } from './icons';

type DialogProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  describedBy?: string;
  children: ReactNode;
  variant?: 'sheet' | 'center' | 'fullscreen';
  closeOnBackdrop?: boolean;
  className?: string;
};

export function Dialog({
  open,
  onClose,
  label,
  describedBy,
  children,
  variant = 'sheet',
  closeOnBackdrop = true,
  className
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) {
      return;
    }
    if (open && !dialog.open) {
      dialog.showModal();
    }
    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      aria-describedby={describedBy}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (open) {
          onClose();
        }
      }}
      onMouseDown={event => {
        if (closeOnBackdrop && event.target === ref.current) {
          onClose();
        }
      }}
      className={cn(
        'fixed inset-0 m-0 size-full max-h-none max-w-none bg-black/75 p-0 text-fg backdrop:bg-transparent',
        variant === 'center' && 'place-items-center p-5 open:grid',
        variant === 'sheet' &&
          'items-end open:grid md:place-items-center md:p-6',
        variant === 'fullscreen' && 'bg-black/95'
      )}
    >
      <div
        data-dialog-panel
        className={cn(
          'relative',
          variant === 'sheet' &&
            'max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-card border-t border-line bg-surface-soft px-5 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:max-h-[90dvh] md:max-w-2xl md:rounded-card md:border md:px-8 md:pt-8',
          variant === 'center' &&
            'w-full max-w-md rounded-card border border-line bg-surface-soft p-6',
          variant === 'fullscreen' && 'size-full',
          className
        )}
      >
        {children}
      </div>
    </dialog>
  );
}

export function CloseButton({
  onClick,
  label = 'Zamknij',
  className
}: {
  onClick: () => void;
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'grid size-11 place-items-center rounded-full text-fg transition-colors duration-[120ms] hover:bg-fg/10',
        className
      )}
    >
      <CloseIcon className="size-6" />
    </button>
  );
}

type MessageDialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  tone: 'success' | 'error';
  children?: ReactNode;
};

export function MessageDialog({
  open,
  onClose,
  title,
  message,
  tone,
  children
}: MessageDialogProps) {
  const messageId = useId();
  return (
    <Dialog
      open={open}
      onClose={onClose}
      label={title}
      describedBy={messageId}
      variant="center"
      closeOnBackdrop={false}
    >
      <div className="flex flex-col gap-5">
        <p
          className={cn(
            'font-display text-card lg:text-card-lg',
            tone === 'success' ? 'text-brand-mint' : 'text-danger'
          )}
        >
          {title}
        </p>
        <p
          id={messageId}
          role={tone === 'error' ? 'alert' : undefined}
          className="text-body text-fg-muted"
        >
          {message}
        </p>
        {children}
        <Button variant="secondary" onClick={onClose} className="self-start">
          Zamknij
        </Button>
      </div>
    </Dialog>
  );
}
