'use client';

import { type ReactNode, useEffect, useId, useRef } from 'react';

import { cn } from '@/lib/cn';

type DialogProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  describedBy?: string;
  children: ReactNode;
  className?: string;
  closeOnBackdrop?: boolean;
};

export function Dialog({
  open,
  onClose,
  label,
  describedBy,
  children,
  className,
  closeOnBackdrop = true
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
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
        'fixed inset-0 m-0 size-full max-h-none max-w-none border-0 text-black backdrop:bg-transparent',
        className
      )}
    >
      {children}
    </dialog>
  );
}

export function CloseButton({
  onClick,
  className
}: {
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label="Zamknij"
      onClick={onClick}
      className={cn(
        'absolute h-8 w-8 rounded-full border-[2px] border-white',
        className
      )}
    >
      <span className="absolute top-1/2 left-1/2 h-5 w-[2px] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-sm bg-white" />
      <span className="absolute top-1/2 left-1/2 h-5 w-[2px] -translate-x-1/2 -translate-y-1/2 -rotate-45 rounded-sm bg-white" />
    </button>
  );
}

type MessageDialogProps = {
  open: boolean;
  onClose: () => void;
  message: string;
  tone: 'success' | 'error';
};

export function MessageDialog({
  open,
  onClose,
  message,
  tone
}: MessageDialogProps) {
  const messageId = useId();
  return (
    <Dialog
      open={open}
      onClose={onClose}
      label={tone === 'success' ? 'Wysłano' : 'Nie udało się wysłać'}
      describedBy={messageId}
      closeOnBackdrop={false}
      className="bg-white/10 p-0 font-roboto text-xs sm:text-base xl:text-xl"
    >
      <div className="absolute top-1/2 left-1/2 flex w-[300px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-5 rounded-[25px] bg-black p-5 sm:w-[400px] xl:w-[500px]">
        <p
          id={messageId}
          role={tone === 'error' ? 'alert' : undefined}
          className="rounded-[15px] border-[2px] border-brand-yellow p-5 text-center text-white"
        >
          {message}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rounded-[50px] bg-brand-yellow px-4 py-1"
        >
          Zamknij
        </button>
      </div>
    </Dialog>
  );
}
