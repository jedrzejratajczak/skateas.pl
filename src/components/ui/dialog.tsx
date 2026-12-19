'use client';

import {
  type ReactNode,
  type Ref,
  useId,
  useLayoutEffect,
  useRef
} from 'react';

import { cn } from '@/lib/cn';

import { Button } from './button';
import { CloseIcon } from './icons';

type DialogProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  describedBy?: string;
  children: ReactNode;
  variant?: 'sheet' | 'center' | 'document' | 'fullscreen';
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
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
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
        'fixed inset-x-0 top-0 m-0 h-dvh max-h-none w-full max-w-none p-0 text-fg backdrop:bg-transparent',
        variant === 'fullscreen'
          ? 'bg-black/95'
          : 'bg-black/80 backdrop-blur-md',
        variant === 'center' && 'place-items-center p-5 open:grid',
        variant === 'document' && 'place-items-center p-3 open:grid sm:p-6',
        variant === 'sheet' &&
          'items-end open:grid md:place-items-center md:p-6'
      )}
    >
      <div
        data-dialog-panel
        data-variant={variant}
        className={cn(
          'relative',
          variant !== 'fullscreen' &&
            'border-2 border-t-4 border-line-strong border-t-brand-yellow bg-surface-soft shadow-[8px_8px_0_#000]',
          variant === 'sheet' &&
            'flex max-h-[92dvh] w-full flex-col rounded-t-card border-b-0 md:max-h-[90dvh] md:max-w-2xl md:rounded-card md:border-b-2 md:before:pointer-events-none md:before:absolute md:before:-top-3 md:before:left-1/2 md:before:h-5 md:before:w-20 md:before:-translate-x-1/2 md:before:-rotate-2 md:before:bg-fg/35',
          variant === 'center' &&
            'w-full max-w-md rounded-card p-6 before:pointer-events-none before:absolute before:-top-3 before:left-1/2 before:h-5 before:w-20 before:-translate-x-1/2 before:-rotate-2 before:bg-fg/35',
          variant === 'document' &&
            'flex h-[88dvh] w-full max-w-5xl flex-col rounded-card before:pointer-events-none before:absolute before:-top-3 before:left-1/2 before:z-10 before:h-5 before:w-20 before:-translate-x-1/2 before:-rotate-2 before:bg-fg/35',
          variant === 'fullscreen' && 'size-full',
          className
        )}
      >
        {variant === 'sheet' ? (
          <>
            <span
              aria-hidden="true"
              className="mx-auto mt-3 block h-1.5 w-12 shrink-0 rounded-full bg-brand-yellow/80 md:hidden"
            />
            <div className="overflow-y-auto overscroll-contain px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:px-8 md:pt-8">
              {children}
            </div>
          </>
        ) : (
          children
        )}
      </div>
    </dialog>
  );
}

export function CloseButton({
  onClick,
  label = 'Zamknij',
  className,
  ref,
  autoFocus = false
}: {
  onClick: () => void;
  label?: string;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
  autoFocus?: boolean;
}) {
  return (
    <button
      ref={ref}
      data-autofocus={autoFocus || undefined}
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'grid size-11 shrink-0 place-items-center rounded-full border-2 border-line bg-surface-raised text-fg shadow-hard-sm transition-[border-color,color,rotate,translate,box-shadow] duration-[180ms] ease-standard motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5 motion-safe:active:shadow-none pointer-fine:hover:rotate-90 pointer-fine:hover:border-brand-yellow pointer-fine:hover:text-brand-yellow',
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
    >
      <div className="flex flex-col gap-5">
        <p
          className={cn(
            'font-display text-card lg:text-card-lg',
            tone === 'success' ? 'text-brand-yellow' : 'text-danger'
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
