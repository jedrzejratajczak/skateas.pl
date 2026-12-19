import Link from 'next/link';
import type { ReactNode } from 'react';

import type { Tone } from '@/content/tone';
import { cn } from '@/lib/cn';

type CommonProps = {
  children: ReactNode;
  className?: string;
  tone: Tone;
};

const toneClasses = (tone: Tone) =>
  cn(
    tone === 'yellow' &&
      'border-brand-yellow-strong bg-brand-yellow hover:border-brand-yellow-deep hover:bg-brand-yellow-strong',
    tone === 'blue' &&
      'border-brand-blue-strong bg-brand-blue hover:border-brand-blue-deep hover:bg-brand-blue-strong',
    tone === 'mint' &&
      'border-brand-mint-strong bg-brand-mint hover:border-brand-mint-deep hover:bg-brand-mint-strong',
    tone === 'lilac' &&
      'border-brand-lilac-strong bg-brand-lilac hover:border-brand-lilac-deep hover:bg-brand-lilac-strong'
  );

type ButtonProps = CommonProps & {
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
};

export function Button({
  children,
  className,
  tone,
  type = 'button',
  onClick,
  disabled
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'rounded-[50px] border px-4 py-1 text-sm text-ink transition-colors disabled:cursor-not-allowed disabled:opacity-50 md:text-lg xl:px-7 xl:py-2 xl:text-2xl',
        toneClasses(tone),
        className
      )}
    >
      {children}
    </button>
  );
}

type ButtonLinkProps = CommonProps & { href: string };

const isInternal = (href: string) =>
  href.startsWith('/') && !href.endsWith('.pdf');

export function ButtonLink({
  children,
  className,
  tone,
  href
}: ButtonLinkProps) {
  const classes = cn(
    'rounded-[50px] border px-4 py-1 text-sm text-ink transition-colors md:text-lg xl:px-7 xl:py-2 xl:text-2xl',
    toneClasses(tone),
    className
  );
  return isInternal(href) ? (
    <Link href={href} className={classes}>
      {children}
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={classes}
    >
      {children}
    </a>
  );
}
