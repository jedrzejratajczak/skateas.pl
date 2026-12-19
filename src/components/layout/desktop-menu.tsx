'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';

import { ChevronDownIcon } from '@/components/ui/icons';
import {
  isGroup,
  type NavigationGroup,
  navigation
} from '@/content/navigation';
import { cn } from '@/lib/cn';

import { useCurrentPath } from './use-current-path';

const DESKTOP_QUERY = '(min-width: 64rem)';

function MenuGroup({ group }: { group: NavigationGroup }) {
  const ref = useRef<HTMLLIElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const listId = useId();
  const pathname = useCurrentPath();
  const active = group.links.some(link => link.href === pathname);

  useEffect(() => {
    if (!open) {
      return;
    }
    const close = () => setOpen(false);
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOffDesktop = () => {
      if (!desktop.matches) {
        close();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) {
        close();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        toggle.current?.focus();
        close();
      }
    };
    desktop.addEventListener('change', closeOffDesktop);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      desktop.removeEventListener('change', closeOffDesktop);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      onBlur={event => {
        if (!ref.current?.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
      className="relative"
    >
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        className={cn(
          'relative inline-flex min-h-11 items-center gap-1.5 px-4 text-small font-medium transition-colors duration-[120ms] after:absolute after:inset-x-4 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-yellow after:transition-transform after:duration-[220ms] after:ease-standard hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none',
          active ? 'text-brand-yellow after:scale-x-100' : 'text-fg'
        )}
        onClick={() => setOpen(current => !current)}
      >
        {group.name}
        <ChevronDownIcon
          className={cn(
            'size-4 transition-transform duration-[220ms] ease-standard motion-reduce:transition-none',
            open && 'rotate-180'
          )}
        />
      </button>
      <ul
        id={listId}
        inert={!open}
        className={cn(
          'absolute top-full left-0 mt-2 flex w-64 flex-col rounded-panel border border-line bg-surface-soft p-2 shadow-[0_12px_24px_-8px_rgb(0_0_0/0.6)] transition-[opacity,translate] duration-[220ms] ease-standard motion-reduce:transition-none',
          open ? 'opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'
        )}
      >
        {group.links.map(({ href, name }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className={cn(
                'flex min-h-11 items-center rounded-input px-3 text-small font-medium transition-colors duration-[120ms] hover:bg-fg/10',
                pathname === href ? 'text-brand-yellow' : 'text-fg'
              )}
              onClick={() => setOpen(false)}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

export function DesktopMenu() {
  const pathname = useCurrentPath();

  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {navigation.map(item =>
        isGroup(item) ? (
          <MenuGroup key={item.name} group={item} />
        ) : (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={cn(
                'relative inline-flex min-h-11 items-center gap-1.5 px-4 text-small font-medium transition-colors duration-[120ms] after:absolute after:inset-x-4 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-yellow after:transition-transform after:duration-[220ms] after:ease-standard hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none',
                pathname === item.href ? 'text-brand-yellow' : 'text-fg'
              )}
            >
              {item.name}
            </Link>
          </li>
        )
      )}
    </ul>
  );
}
