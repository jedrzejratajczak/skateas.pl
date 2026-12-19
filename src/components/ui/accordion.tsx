'use client';

import { useId, useState } from 'react';

import type { Tone } from '@/content/tone';
import { cn } from '@/lib/cn';

type AccordionProps = { title: string; text: string; tone: Tone };

const inkColor: Record<Tone, string> = {
  blue: '#0C4A6E',
  lilac: '#581C86',
  yellow: '#78350F',
  mint: '#134E4A'
};

export function Accordion({ title, text, tone }: AccordionProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const color = inkColor[tone];
  const border = cn(
    tone === 'blue' && 'border-brand-blue-strong',
    tone === 'lilac' && 'border-brand-lilac-strong',
    tone === 'yellow' && 'border-brand-yellow-strong',
    tone === 'mint' && 'border-brand-mint-strong'
  );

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
            border,
            tone === 'blue' && 'bg-brand-blue',
            tone === 'lilac' && 'bg-brand-lilac',
            tone === 'yellow' && 'bg-brand-yellow',
            tone === 'mint' && 'bg-brand-mint',
            !open && 'delay-150',
            open
              ? 'rounded-t-[20px] lg:rounded-t-[32px]'
              : 'rounded-[20px] lg:rounded-[32px]'
          )}
          style={{ color }}
        >
          <span className="text-base lg:text-xl">{title}</span>
          <span
            aria-hidden="true"
            className="relative bottom-px text-4xl text-transparent lg:text-5xl"
            style={{ WebkitTextStroke: `3px ${color}` }}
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
          border,
          open ? 'max-h-[450px] border px-4 py-3 delay-100' : 'max-h-0'
        )}
      >
        {text}
      </div>
    </div>
  );
}
