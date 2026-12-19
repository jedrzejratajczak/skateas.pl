import Link from 'next/link';
import type { ElementType, ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { Tone } from '@/lib/tone';

import { ArrowIcon } from './icons';

type Variant = 'primary' | 'secondary' | 'tone' | 'ink' | 'ink-outline';
type Size = 'sm' | 'md' | 'lg';

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  tone?: Tone;
  size?: Size;
  icon?: ReactNode;
  arrow?: boolean;
  className?: string;
};

type LinkProps = CommonProps & { href: string };

type ActionProps = CommonProps & {
  href?: never;
  type?: 'button' | 'submit';
  onClick?: () => void;
  busy?: boolean;
};

const isPage = (href: string) => href.startsWith('/') && !href.endsWith('.pdf');

const isExternal = (href: string) => !(isPage(href) || href.startsWith('#'));

export function Button(props: LinkProps | ActionProps) {
  const {
    children,
    variant = 'primary',
    tone,
    size = 'md',
    icon,
    arrow,
    className
  } = props;
  const isAction = props.href === undefined;
  const Element: ElementType = isAction
    ? 'button'
    : isPage(props.href)
      ? Link
      : 'a';
  const elementProps = isAction
    ? {
        type: props.type ?? 'button',
        onClick: props.busy ? undefined : props.onClick,
        'aria-disabled': props.busy || undefined,
        'aria-busy': props.busy || undefined
      }
    : isExternal(props.href)
      ? { href: props.href, target: '_blank', rel: 'noreferrer noopener' }
      : { href: props.href };

  return (
    <Element
      {...elementProps}
      className={cn(
        'group/button inline-flex items-center justify-center gap-2 rounded-full border text-center font-medium transition-[color,background-color,border-color,scale] duration-[120ms] ease-standard select-none aria-busy:cursor-progress aria-busy:opacity-70 motion-safe:active:scale-[0.98]',
        size === 'sm' && 'min-h-11 px-5 text-small',
        size === 'md' && 'min-h-12 px-6 text-body',
        size === 'lg' && 'min-h-13 px-7 text-body lg:text-body-lg',
        variant === 'primary' &&
          'relative overflow-hidden border-brand-yellow bg-brand-yellow text-ink before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:bg-white/40 before:opacity-0 hover:border-brand-yellow-strong hover:bg-brand-yellow-strong motion-safe:pointer-fine:hover:before:animate-[fx-shine_550ms_ease-out]',
        variant === 'secondary' &&
          'border-fg/70 bg-transparent text-fg hover:border-fg hover:bg-fg/10',
        variant === 'ink' &&
          'relative overflow-hidden border-ink bg-ink text-fg before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:bg-white/20 before:opacity-0 hover:bg-ink/85 motion-safe:pointer-fine:hover:before:animate-[fx-shine_550ms_ease-out]',
        variant === 'ink-outline' &&
          'border-ink/60 bg-transparent text-ink hover:border-ink hover:bg-ink/10',
        variant === 'tone' &&
          tone === 'yellow' &&
          'border-brand-yellow bg-brand-yellow text-ink hover:bg-brand-yellow-strong',
        variant === 'tone' &&
          tone === 'mint' &&
          'border-brand-mint bg-brand-mint text-ink hover:bg-brand-mint-strong',
        variant === 'tone' &&
          tone === 'blue' &&
          'border-brand-blue bg-brand-blue text-ink hover:bg-brand-blue-strong',
        variant === 'tone' &&
          tone === 'lilac' &&
          'border-brand-lilac bg-brand-lilac text-ink hover:bg-brand-lilac-strong',
        className
      )}
    >
      {icon}
      {children}
      {arrow && (
        <ArrowIcon className="size-5 shrink-0 transition-transform duration-[220ms] ease-standard motion-reduce:transition-none pointer-fine:group-hover/button:translate-x-[3px]" />
      )}
    </Element>
  );
}
