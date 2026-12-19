import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { CurrentYear } from '@/components/ui/current-year';
import { FacebookIcon, InstagramIcon } from '@/components/ui/icons';
import { offerLinks } from '@/content/navigation';
import { site } from '@/content/site';

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li className="max-w-fit font-roboto text-xs hover:text-purple-400 lg:text-base">
      {href.endsWith('.pdf') ? (
        <a href={href} target="_blank" rel="noreferrer noopener">
          {children}
        </a>
      ) : (
        <Link href={href}>{children}</Link>
      )}
    </li>
  );
}

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-2 max-w-fit border-b border-amber-300 pb-2 font-poetsen-one text-base lg:text-xl">
      {children}
    </h2>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-black text-white">
      <div className="m-auto flex max-w-[2000px] flex-col justify-between gap-5 px-5 py-6 sm:flex-row sm:flex-wrap sm:px-12 md:px-12 lg:px-16">
        <nav aria-label="Menu w stopce">
          <FooterHeading>Menu</FooterHeading>
          <ul className="flex flex-col gap-2">
            <FooterLink href="/">Strona główna</FooterLink>
            <li className="max-w-fit font-roboto text-xs lg:text-base">
              <p>Oferta</p>
              <ul className="mt-2 flex flex-col gap-2 pl-4">
                {offerLinks
                  .filter(link => link.href !== '/oferta/cennik')
                  .map(link => (
                    <FooterLink key={link.href} href={link.href}>
                      {link.name}
                    </FooterLink>
                  ))}
              </ul>
            </li>
            <FooterLink href="/#instruktor">Instruktor</FooterLink>
            <FooterLink href="/#opinie">Opinie</FooterLink>
            <FooterLink href="/galeria">Galeria</FooterLink>
            <FooterLink href="/kontakt">Kontakt</FooterLink>
          </ul>
        </nav>
        <div className="flex flex-col">
          <FooterHeading>Dokumenty</FooterHeading>
          <ul className="flex flex-col gap-2">
            <FooterLink href={site.documents.privacyPolicy}>
              Polityka prywatności
            </FooterLink>
            <FooterLink href={site.documents.rules}>Regulamin</FooterLink>
            <FooterLink href={site.documents.participationConsent}>
              Zgoda na udział w zajęciach
            </FooterLink>
            <FooterLink href="/oferta/cennik">Cennik</FooterLink>
            <FooterLink href={site.documents.tripConsent}>
              Zgoda na wycieczkę
            </FooterLink>
          </ul>
        </div>
        <div className="flex w-full flex-col items-end lg:w-fit">
          <div className="flex items-center gap-2 lg:gap-4">
            <Image
              src="/home/logo.webp"
              alt=""
              width={20}
              height={20}
              className="pointer-events-none lg:scale-150"
            />
            <p className="py-1 text-end font-poetsen-one text-sm text-white lg:text-xl">
              {site.name}
            </p>
          </div>
          <p className="font-roboto text-xs font-semibold text-amber-300 lg:text-sm">
            Jeździj z nami!
          </p>
          <ul className="flex gap-2 pt-2 lg:gap-4 lg:text-sm">
            <li className="hover:text-purple-400">
              <a
                href={site.socials.facebook}
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer noopener"
              >
                <FacebookIcon size={16} className="lg:scale-150" />
              </a>
            </li>
            <li className="hover:text-purple-400">
              <a
                href={site.socials.instagram}
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer noopener"
              >
                <InstagramIcon size={16} className="lg:scale-150" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-amber-300 px-5 py-2 text-center font-poetsen-one text-xs">
        <CurrentYear initial={new Date().getFullYear()} /> © Copyright{' '}
        {site.name}
      </div>
    </footer>
  );
}
