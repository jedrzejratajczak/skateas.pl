'use client';

import { useId, useState } from 'react';

import { cn } from '@/lib/cn';

import { PlusIcon } from './icons';

type AccordionItemProps = { title: string; children: string };

export function AccordionItem({ title, children }: AccordionItemProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border-b-2 border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(current => !current)}
          className="group/accordion flex min-h-14 w-full items-center justify-between gap-4 py-4 text-start text-body font-medium text-fg transition-colors duration-[120ms] lg:text-body-lg pointer-fine:hover:bg-surface-soft/50"
        >
          {title}
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-brand-yellow transition-colors duration-[120ms] group-hover/accordion:border-brand-yellow">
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
