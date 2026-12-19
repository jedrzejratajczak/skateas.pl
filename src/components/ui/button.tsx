import Link from 'next/link';
import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { Tone } from '@/lib/tone';

type CommonProps = {
  children: ReactNode;
  tone: Tone;
  className?: string;
  arrow?: boolean;
};

type LinkProps = CommonProps & { href: string };

type ActionProps = CommonProps & {
  href?: never;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
  inactive?: boolean;
};

const isPage = (href: string) => href.startsWith('/') && !href.endsWith('.pdf');

const isExternal = (href: string) => !(isPage(href) || href.startsWith('#'));

export function Button(props: LinkProps | ActionProps) {
  const { children, tone, className, arrow } = props;
  const isAction = props.href === undefined;
  const Element: ElementType = isAction
    ? 'button'
    : isPage(props.href)
      ? Link
      : 'a';
  const elementProps = isAction
    ? {
        type: props.type ?? 'button',
        onClick: props.onClick,
        disabled: props.disabled,
        'aria-disabled': props.inactive || undefined
      }
    : isExternal(props.href)
      ? { href: props.href, target: '_blank', rel: 'noreferrer noopener' }
      : { href: props.href };

  return (
    <Element
      {...elementProps}
      className={cn(
        'rounded-[50px] border px-4 py-1 text-sm text-ink transition-colors md:text-lg xl:px-7 xl:py-2 xl:text-2xl',
        tone === 'yellow' &&
          'border-brand-yellow-strong bg-brand-yellow hover:border-brand-yellow-deep hover:bg-brand-yellow-strong',
        tone === 'blue' &&
          'border-brand-blue-strong bg-brand-blue hover:border-brand-blue-deep hover:bg-brand-blue-strong',
        tone === 'mint' &&
          'border-brand-mint-strong bg-brand-mint hover:border-brand-mint-deep hover:bg-brand-mint-strong',
        tone === 'lilac' &&
          'border-brand-lilac-strong bg-brand-lilac hover:border-brand-lilac-deep hover:bg-brand-lilac-strong',
        isAction &&
          'disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
        className
      )}
    >
      {children}
      {arrow && (
        <>
          {' '}
          <span aria-hidden="true">&gt;&gt;</span>
        </>
      )}
    </Element>
  );
}
