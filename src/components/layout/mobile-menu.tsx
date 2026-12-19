'use client';

import Link from 'next/link';

import { SignupButton } from '@/components/forms/signup';
import { WhatsAppButton } from '@/components/ui/contact-actions';
import { FacebookIcon, InstagramIcon } from '@/components/ui/icons';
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
    <li>
      <Link
        href={href}
        aria-current={current ? 'page' : undefined}
        onClick={close}
        className={cn(
          'flex min-h-12 items-center rounded-input px-3 transition-colors duration-[120ms] hover:bg-fg/10',
          nested
            ? 'text-body-lg font-medium'
            : 'font-display text-card tracking-[0.02em]',
          current ? 'text-brand-yellow' : 'text-fg'
        )}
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
        'fixed inset-x-0 top-16 z-40 flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto overscroll-contain bg-surface transition-[opacity,translate] duration-[300ms] ease-enter motion-reduce:transition-none lg:hidden',
        open ? 'opacity-100' : 'pointer-events-none translate-x-4 opacity-0'
      )}
    >
      <ul className="flex flex-col gap-1 px-3 py-4">
        {navigation.map(item =>
          isGroup(item) ? (
            <li key={item.name}>
              <p className="px-3 pt-2 pb-1 font-condensed text-label font-bold tracking-[0.08em] text-fg-subtle uppercase">
                {item.name}
              </p>
              <ul className="ms-3 flex flex-col border-l-2 border-line ps-2">
                {item.links.map(link => (
                  <MenuLink key={link.href} {...link} close={close} nested />
                ))}
              </ul>
            </li>
          ) : (
            <MenuLink key={item.href} {...item} close={close} />
          )
        )}
        <MenuLink href="/dokumenty" name="Dokumenty" close={close} />
      </ul>
      <div className="mt-auto flex flex-col gap-3 border-t border-line px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="grid gap-3" onClickCapture={close}>
          <SignupButton>Zapisz dziecko</SignupButton>
          <WhatsAppButton />
        </div>
        <ul className="flex justify-center gap-2">
          {socialLinks.map(({ network, label, href }) => {
            const Icon = network === 'facebook' ? FacebookIcon : InstagramIcon;
            return (
              <li key={href}>
                <a
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="grid size-11 place-items-center rounded-full text-fg transition-colors duration-[120ms] hover:bg-fg/10"
                >
                  <Icon className="size-6" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
