import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { CurrentYear } from '@/components/ui/current-year';
import { FacebookIcon, InstagramIcon } from '@/components/ui/icons';
import { documents } from '@/content/documents';
import { offerLinks } from '@/content/navigation';
import { site, socialLinks } from '@/content/site';
import { cn } from '@/lib/cn';

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      {href.endsWith('.pdf') ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-11 items-center text-small text-fg-muted transition-colors duration-[120ms] hover:text-brand-yellow lg:min-h-9"
        >
          {children}
        </a>
      ) : (
        <Link
          href={href}
          className="inline-flex min-h-11 items-center text-small text-fg-muted transition-colors duration-[120ms] hover:text-brand-yellow lg:min-h-9"
        >
          {children}
        </Link>
      )}
    </li>
  );
}

function FooterColumn({
  title,
  wide = false,
  children
}: {
  title: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cn(wide && 'col-span-2 lg:col-span-1')}>
      <h2 className="mb-3 font-display text-body-lg text-fg">{title}</h2>
      <ul className="flex flex-col">{children}</ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-footer">
      <div className="mx-auto grid w-full max-w-page grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-12">
        <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
          <Link
            href="/"
            className="group/brand flex items-center gap-3 self-start"
          >
            <Image
              src="/favicon/android-chrome-192x192.png"
              alt=""
              width={36}
              height={36}
              className="transition-transform duration-[300ms] ease-standard motion-reduce:transition-none pointer-fine:group-hover/brand:-rotate-12"
            />
            <span className="font-display text-card text-fg transition-colors duration-[120ms] group-hover/brand:text-brand-yellow">
              {site.name}
            </span>
          </Link>
          <p className="max-w-xs text-small text-fg-subtle">
            Szkoła deskorolki dla dzieci we Wrocławiu i w Rawiczu. Jeździj z
            nami!
          </p>
          <ul className="-ms-2.5 flex gap-1">
            {socialLinks.map(link => {
              const Icon =
                link.network === 'facebook' ? FacebookIcon : InstagramIcon;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-label={link.label}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="grid size-11 place-items-center rounded-full text-fg transition-colors duration-[120ms] hover:bg-fg/10 hover:text-brand-yellow"
                  >
                    <Icon className="size-6" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <FooterColumn title="Oferta">
          {offerLinks.map(link => (
            <FooterLink key={link.href} href={link.href}>
              {link.name}
            </FooterLink>
          ))}
        </FooterColumn>
        <FooterColumn title="Informacje">
          <FooterLink href="/oferta/cennik">Cennik</FooterLink>
          <FooterLink href="/galeria">Galeria</FooterLink>
          <FooterLink href="/kontakt">Kontakt</FooterLink>
          <FooterLink href="/dokumenty">Dokumenty</FooterLink>
          <FooterLink href={site.privacyPolicy}>
            Polityka prywatności
          </FooterLink>
        </FooterColumn>
        <FooterColumn title="Do pobrania" wide>
          {documents.map(document => (
            <FooterLink key={document.href} href={document.href}>
              {document.title}
            </FooterLink>
          ))}
        </FooterColumn>
      </div>
      <p className="border-t border-line px-5 py-5 text-center text-small text-fg-subtle">
        © <CurrentYear initial={new Date().getFullYear()} /> {site.name}
      </p>
    </footer>
  );
}
