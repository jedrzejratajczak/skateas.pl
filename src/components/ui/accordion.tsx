'use client';

import { useId, useState } from 'react';

import { cn } from '@/lib/cn';
import type { Tone } from '@/lib/tone';

import { PlusIcon } from './icons';

type AccordionItemProps = { title: string; tone?: Tone; children: string };

export function AccordionItem({
  title,
  tone = 'yellow',
  children
}: AccordionItemProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(current => !current)}
          className="group/accordion flex min-h-14 w-full items-center justify-between gap-4 py-4 text-start text-body font-medium text-fg lg:text-body-lg"
        >
          {title}
          <span
            className={cn(
              'grid size-9 shrink-0 place-items-center rounded-full border border-line transition-colors duration-[120ms]',
              tone === 'yellow' &&
                'text-brand-yellow group-hover/accordion:border-brand-yellow',
              tone === 'mint' &&
                'text-brand-mint group-hover/accordion:border-brand-mint',
              tone === 'blue' &&
                'text-brand-blue group-hover/accordion:border-brand-blue',
              tone === 'lilac' &&
                'text-brand-lilac group-hover/accordion:border-brand-lilac'
            )}
          >
            <PlusIcon
              className={cn(
                'size-5 transition-transform duration-[220ms] ease-standard motion-reduce:transition-none',
                open && 'rotate-45'
              )}
            />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        inert={!open}
        data-open={open}
        className="accordion-panel"
      >
        <div className="overflow-hidden">
          <p className="max-w-prose pe-12 pb-5 text-body text-fg-muted">
            {children}
          </p>
        </div>
      </div>
    </div>
  );
}
