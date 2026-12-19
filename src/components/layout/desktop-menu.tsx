'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';

import { CaretDownIcon } from '@/components/ui/icons';
import {
  isGroup,
  type NavigationGroup,
  navigation
} from '@/content/navigation';
import { cn } from '@/lib/cn';

function MenuGroup({ group }: { group: NavigationGroup }) {
  const ref = useRef<HTMLLIElement>(null);
  const [open, setOpen] = useState(false);
  const listId = useId();
  const pathname = usePathname();
  const active = group.links.some(link => link.href === pathname);

  useEffect(() => {
    if (!open) {
      return;
    }
    const close = () => setOpen(false);
    const onPointerDown = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) {
        close();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      }
    };
    window.addEventListener('resize', close);
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', close);
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className={cn(
        'relative font-roboto text-xs leading-5 font-bold tracking-widest hover:text-purple-400 lg:text-sm',
        active ? 'text-purple-400' : 'text-white'
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        className="flex w-full items-center gap-2 px-5 py-3 text-start uppercase"
        onClick={() => setOpen(current => !current)}
      >
        {group.name}
        <CaretDownIcon size={12} color="#FFFFFF" />
      </button>
      <ul
        id={listId}
        inert={!open}
        className={cn(
          'absolute top-[55px] left-0 flex w-max flex-col gap-3 overflow-hidden border-line bg-surface transition-all',
          open ? 'max-h-[220px] border p-2' : 'max-h-0 border-0 p-0'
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
  const pathname = usePathname();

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
