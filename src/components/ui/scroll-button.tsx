'use client';

import type { ReactNode } from 'react';

import type { Tone } from '@/content/tone';

import { Button } from './button';

const scrollTo = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

type ScrollButtonProps = {
  target: string;
  tone: Tone;
  children: ReactNode;
  className?: string;
};

export function ScrollButton({
  target,
  tone,
  children,
  className
}: ScrollButtonProps) {
  return (
    <Button tone={tone} className={className} onClick={() => scrollTo(target)}>
      {children}
    </Button>
  );
}

export function NextSectionButton({ target }: { target: string }) {
  return (
    <button
      type="button"
      aria-label="Przewiń do następnej sekcji"
      onClick={() => scrollTo(target)}
      className="m-auto w-min rotate-90 px-3 py-2 font-poetsen-one text-2xl tracking-widest text-transparent md:text-4xl"
      style={{ WebkitTextStroke: '2px #FFFFFF' }}
    >
      &gt;&gt;
    </button>
  );
}
