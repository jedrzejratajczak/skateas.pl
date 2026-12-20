'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { useCurrentPath } from '@/components/layout/use-current-path';
import { Button } from '@/components/ui/button';
import { CloseButton, Dialog } from '@/components/ui/dialog';
import { FileIcon } from '@/components/ui/icons';
import { documents } from '@/content/documents';
import { cn } from '@/lib/cn';

const LOAD_FALLBACK_MS = 3000;
const PAINT_DELAY_MS = 120;

type OpenDocument = {
  href: string;
  title: string;
  description?: string;
  inline: boolean;
};

const canEmbedPdf = () =>
  navigator.pdfViewerEnabled === true &&
  !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) &&
  !(navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));

const describe = (anchor: HTMLAnchorElement): OpenDocument => {
  const href = anchor.getAttribute('href') ?? '';
  const known = documents.find(document => document.href === href);
  return {
    href,
    title: known?.title ?? anchor.textContent?.trim() ?? 'Dokument PDF',
    description: known?.description,
    inline: canEmbedPdf()
  };
};

export function PdfViewerProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<OpenDocument | null>(null);
  const pathname = useCurrentPath();
  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setCurrent(null);
  }
  const [loaded, setLoaded] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const primaryAction = useRef<HTMLDivElement>(null);
  const revealTimer = useRef(0);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      const anchor = target.closest<HTMLAnchorElement>('a[href$=".pdf"]');
      if (
        !anchor ||
        anchor.hasAttribute('download') ||
        anchor.closest('dialog')
      ) {
        return;
      }
      event.preventDefault();
      setLoaded(false);
      setCurrent(describe(anchor));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (!current) {
      return;
    }
    const frame = requestAnimationFrame(() => {
      if (current.inline) {
        closeButton.current?.focus();
      } else {
        primaryAction.current?.querySelector('a')?.focus();
      }
    });
    const timer = window.setTimeout(() => setLoaded(true), LOAD_FALLBACK_MS);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.clearTimeout(revealTimer.current);
    };
  }, [current]);

  const close = () => setCurrent(null);

  return (
    <>
      {children}
      <Dialog
        open={current?.inline === true}
        onClose={close}
        label={current?.title ?? 'Dokument PDF'}
        variant="document"
      >
        {current?.inline && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-card border-b-2 border-line bg-surface-raised px-4 py-3 sm:px-6">
              <p className="flex min-w-0 items-center gap-3">
                <FileIcon className="size-5 shrink-0 text-brand-yellow" />
                <span className="truncate font-display text-card text-fg">
                  {current.title}
                </span>
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={current.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-11 items-center rounded-panel border-2 border-fg/70 px-4 font-condensed text-[1rem] leading-tight font-bold tracking-[0.05em] text-fg uppercase transition-colors duration-[120ms] hover:border-fg hover:bg-fg/10"
                >
                  Otwórz w nowej karcie
                </a>
                <a
                  href={current.href}
                  download
                  className="hidden min-h-11 items-center rounded-panel border-2 border-fg/70 px-4 font-condensed text-[1rem] leading-tight font-bold tracking-[0.05em] text-fg uppercase transition-colors duration-[120ms] hover:border-fg hover:bg-fg/10 sm:inline-flex"
                >
                  Pobierz
                </a>
                <CloseButton
                  ref={closeButton}
                  onClick={close}
                  label="Zamknij podgląd dokumentu"
                />
              </div>
            </div>
            <div className="relative flex-1 overflow-hidden rounded-b-card bg-surface-raised">
              {!loaded && (
                <div
                  role="status"
                  className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-fg-muted"
                >
                  <span className="text-body font-medium">
                    Ładowanie dokumentu PDF...
                  </span>
                  <span className="h-1 w-24 animate-pulse rounded-full bg-brand-yellow" />
                </div>
              )}
              <iframe
                src={`${current.href}#view=FitH`}
                title={current.title}
                onLoad={() => {
                  window.clearTimeout(revealTimer.current);
                  revealTimer.current = window.setTimeout(
                    () => setLoaded(true),
                    PAINT_DELAY_MS
                  );
                }}
                className={cn(
                  'size-full border-0 transition-opacity duration-[200ms] ease-standard motion-reduce:transition-none',
                  loaded ? 'opacity-100' : 'opacity-0'
                )}
              />
            </div>
          </>
        )}
      </Dialog>
      <Dialog
        open={current !== null && !current.inline}
        onClose={close}
        label={current?.title ?? 'Dokument PDF'}
        variant="center"
      >
        {current && !current.inline && (
          <div className="flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <p className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-yellow/15 text-brand-yellow">
                  <FileIcon className="size-5" />
                </span>
                <span className="font-display text-card text-fg">
                  {current.title}
                </span>
              </p>
              <CloseButton
                onClick={close}
                label="Zamknij"
                className="-me-2 -mt-2"
              />
            </div>
            {current.description && (
              <p className="text-body text-fg-muted">{current.description}</p>
            )}
            <p className="text-small text-fg-subtle">
              Podgląd PDF w oknie nie jest dostępny na tym urządzeniu. Otwórz
              plik w nowej karcie lub pobierz.
            </p>
            <div ref={primaryAction} className="flex flex-col gap-3">
              <Button href={current.href} arrow>
                Otwórz w nowej karcie
              </Button>
              <a
                href={current.href}
                download
                className="inline-flex min-h-11 items-center justify-center rounded-panel border-2 border-fg/70 px-6 font-condensed text-[1rem] leading-tight font-bold tracking-[0.05em] text-fg uppercase transition-colors duration-[120ms] hover:border-fg hover:bg-fg/10"
              >
                Pobierz PDF
              </a>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
