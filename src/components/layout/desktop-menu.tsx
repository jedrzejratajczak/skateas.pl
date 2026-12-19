'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';

import { CaretDownIcon } from '@/components/ui/icons';
import {
  isGroup,
  type NavigationGroup,
  navigation
} from '@/content/navigation';
import { cn } from '@/lib/cn';

import { useCurrentPath } from './use-current-path';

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
    const desktop = window.matchMedia('(min-width: 48rem)');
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
      className={cn(
        'relative font-roboto text-xs leading-5 font-bold tracking-widest hover:text-purple-400 lg:text-sm',
        active ? 'text-purple-400' : 'text-white'
      )}
    >
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        className="flex w-full items-center gap-2 px-5 py-3 text-start uppercase"
        onClick={() => setOpen(current => !current)}
      >
        {group.name}
        <CaretDownIcon size={12} className="text-white" />
      </button>
      <ul
        id={listId}
        inert={!open}
        className={cn(
          'absolute top-[55px] left-0 flex w-max flex-col gap-3 overflow-hidden border-line bg-surface transition-all',
          open ? 'max-h-[500px] border p-2' : 'max-h-0 border-0 p-0'
        )}
      >
        {group.links.map(({ href, name }) => (
          <li
            key={href}
            className={cn(
              'font-roboto text-xs leading-5 font-bold tracking-widest uppercase hover:text-purple-400 lg:text-sm',
              pathname === href ? 'text-purple-400' : 'text-white'
            )}
          >
            <Link
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className="px-5 py-3"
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
    <ul className="hidden items-center justify-center md:flex">
      {navigation.map(item =>
        isGroup(item) ? (
          <MenuGroup key={item.name} group={item} />
        ) : (
          <li
            key={item.href}
            className={cn(
              'font-roboto text-xs leading-5 font-bold tracking-widest uppercase hover:text-purple-400 lg:text-sm',
              pathname === item.href ? 'text-purple-400' : 'text-white'
            )}
          >
            <Link
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className="px-5 py-3"
            >
              {item.name}
            </Link>
          </li>
        )
      )}
    </ul>
  );
}
