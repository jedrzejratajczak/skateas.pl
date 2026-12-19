'use client';

import Link from 'next/link';

import {
  CaretDownIcon,
  FacebookIcon,
  InstagramIcon
} from '@/components/ui/icons';
import { isGroup, navigation } from '@/content/navigation';
import { socialLinks } from '@/content/site';
import { cn } from '@/lib/cn';

import { useCurrentPath } from './use-current-path';

type MobileMenuProps = { id: string; open: boolean; close: () => void };

function MenuLink({
  href,
  name,
  close,
  nested = false
}: {
  href: string;
  name: string;
  close: () => void;
  nested?: boolean;
}) {
  const pathname = useCurrentPath();
  const current = pathname === href;
  return (
    <li
      className={cn(
        'font-roboto text-xs leading-5 font-bold tracking-widest uppercase hover:bg-purple-400 hover:text-neutral-700',
        current ? 'bg-purple-600 text-white' : 'bg-inherit text-white'
      )}
    >
      <Link
        href={href}
        aria-current={current ? 'page' : undefined}
        className={cn('block py-3', nested ? 'pr-5 pl-12' : 'px-5')}
        onClick={close}
      >
        {name}
      </Link>
    </li>
  );
}

export function MobileMenu({ id, open, close }: MobileMenuProps) {
  return (
    <div
      id={id}
      inert={!open}
      className={cn(
        'absolute top-14 z-40 flex h-[calc(100dvh-56px)] w-full flex-col justify-between overflow-y-auto bg-neutral-700 transition-transform duration-500',
        open ? 'translate-x-0' : 'translate-x-full'
      )}
    >
      <ul>
        {navigation.map(item =>
          isGroup(item) ? (
            <li
              key={item.name}
              className="font-roboto text-xs leading-5 font-bold tracking-widest text-white uppercase"
            >
              <p className="flex w-full items-center gap-2 px-5 py-3 text-start uppercase">
                {item.name}
                <CaretDownIcon size={12} className="text-white" />
              </p>
              <ul>
                {item.links.map(link => (
                  <MenuLink key={link.href} {...link} close={close} nested />
                ))}
              </ul>
            </li>
          ) : (
            <MenuLink key={item.href} {...item} close={close} />
          )
        )}
      </ul>
      <ul className="mt-3 flex flex-row gap-5 border-t border-white bg-neutral-900 p-3">
        {socialLinks.map(({ network, label, href }) => {
          const Icon = network === 'facebook' ? FacebookIcon : InstagramIcon;
          return (
            <li key={href} className="text-white hover:text-purple-400">
              <a
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer noopener"
              >
                <Icon size={24} />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
