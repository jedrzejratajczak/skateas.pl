'use client';

import { useEffect, useId, useState } from 'react';

import { CloseIcon, MenuIcon } from '@/components/ui/icons';

import { Brand } from './brand';
import { DesktopMenu } from './desktop-menu';
import { MobileMenu } from './mobile-menu';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const Icon = open ? CloseIcon : MenuIcon;

  useEffect(() => {
    const close = () => setOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      }
    };
    window.addEventListener('resize', close);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', close);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <>
      <nav
        aria-label="Menu główne"
        className="fixed z-40 flex w-full flex-col items-center justify-between border-b border-line bg-surface"
      >
        <div className="m-auto flex w-full max-w-[2000px] justify-between px-5 py-2">
          <Brand />
          <button
            type="button"
            className="md:hidden"
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(current => !current)}
          >
            <Icon
              size={32}
              color="#FFFFFF"
              className="transition duration-1000 ease-in"
            />
          </button>
          <DesktopMenu />
        </div>
        <MobileMenu id={menuId} open={open} close={() => setOpen(false)} />
      </nav>
      <div className="h-[56px]" />
    </>
  );
}
