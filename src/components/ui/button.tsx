import Link from 'next/link';
import type { ElementType, ReactNode } from 'react';

import { cn } from '@/lib/cn';

import { ArrowIcon } from './icons';

type Variant = 'primary' | 'secondary' | 'ink' | 'ink-outline';
type Size = 'sm' | 'md' | 'lg';

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  arrow?: boolean;
  className?: string;
};

type LinkProps = CommonProps & { href: string; current?: boolean };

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
      : {
          href: props.href,
          'aria-current': props.current ? 'page' : undefined
        };

  return (
    <Element
      {...elementProps}
      className={cn(
        'group/button inline-flex items-center justify-center gap-2 rounded-panel border-2 py-2 text-center font-condensed leading-tight font-bold tracking-[0.04em] uppercase transition-[color,background-color,border-color,translate,box-shadow] duration-[120ms] ease-standard select-none aria-busy:cursor-progress aria-busy:opacity-70',
        variant !== 'secondary' &&
          variant !== 'ink-outline' &&
          'shadow-hard motion-safe:active:translate-x-0.5 motion-safe:active:translate-y-0.5 motion-safe:active:shadow-hard-sm motion-safe:pointer-fine:hover:-translate-x-0.5 motion-safe:pointer-fine:hover:-translate-y-0.5 motion-safe:pointer-fine:hover:shadow-hard-lg',
        size === 'sm' && 'min-h-11 px-5 text-[1.0625rem] tracking-[0.05em]',
        size === 'md' && 'min-h-12 px-6 text-[1.125rem]',
        size === 'lg' && 'min-h-13 px-6 text-[1.125rem] lg:text-[1.1875rem]',
        variant === 'primary' &&
          'relative overflow-hidden border-ink bg-brand-yellow text-ink before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:bg-white/40 before:opacity-0 hover:bg-brand-yellow-strong motion-safe:pointer-fine:hover:before:animate-[fx-shine_550ms_ease-out]',
        variant === 'secondary' &&
          'border-fg/70 bg-transparent text-fg hover:border-fg hover:bg-fg/10',
        variant === 'ink' &&
          'relative overflow-hidden border-ink bg-ink text-fg before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:bg-white/20 before:opacity-0 hover:bg-ink/85 motion-safe:pointer-fine:hover:before:animate-[fx-shine_550ms_ease-out]',
        variant === 'ink-outline' &&
          'border-ink/60 bg-transparent text-ink hover:border-ink hover:bg-ink/10',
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
