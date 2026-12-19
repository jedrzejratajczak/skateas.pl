'use client';

import { useId, useState } from 'react';

import { cn } from '@/lib/cn';
import type { Tone } from '@/lib/tone';

type AccordionProps = { title: string; text: string; tone: Tone };

export function Accordion({ title, text, tone }: AccordionProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="relative mx-auto md:max-w-[70%] lg:max-w-[60%] xl:max-w-[50%] 2xl:max-w-[900px]">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(current => !current)}
          className={cn(
            'flex w-full items-center justify-between border px-5 py-1 font-poetsen-one transition-all duration-100 lg:h-20',
            tone === 'blue' &&
              'border-brand-blue-strong bg-brand-blue text-brand-blue-ink',
            tone === 'lilac' &&
              'border-brand-lilac-strong bg-brand-lilac text-brand-lilac-ink',
            tone === 'yellow' &&
              'border-brand-yellow-strong bg-brand-yellow text-brand-yellow-ink',
            tone === 'mint' &&
              'border-brand-mint-strong bg-brand-mint text-brand-mint-ink',
            !open && 'delay-150',
            open
              ? 'rounded-t-[20px] lg:rounded-t-[32px]'
              : 'rounded-[20px] lg:rounded-[32px]'
          )}
        >
          <span className="text-base lg:text-xl">{title}</span>
          <span
            aria-hidden="true"
            className={cn(
              'relative bottom-px text-4xl text-transparent lg:text-5xl',
              tone === 'blue' &&
                '[-webkit-text-stroke:3px_var(--color-brand-blue-ink)]',
              tone === 'lilac' &&
                '[-webkit-text-stroke:3px_var(--color-brand-lilac-ink)]',
              tone === 'yellow' &&
                '[-webkit-text-stroke:3px_var(--color-brand-yellow-ink)]',
              tone === 'mint' &&
                '[-webkit-text-stroke:3px_var(--color-brand-mint-ink)]'
            )}
          >
            {open ? '-' : '+'}
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        inert={!open}
        className={cn(
          'overflow-hidden rounded-b-[20px] text-white transition-all lg:rounded-b-[32px] lg:text-xl',
          tone === 'blue' && 'border-brand-blue-strong',
          tone === 'lilac' && 'border-brand-lilac-strong',
          tone === 'yellow' && 'border-brand-yellow-strong',
          tone === 'mint' && 'border-brand-mint-strong',
          open ? 'max-h-[450px] border px-4 py-3 delay-100' : 'max-h-0'
        )}
      >
        {text}
      </div>
    </div>
  );
}
