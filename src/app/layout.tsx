import '@/styles/globals.css';

import type { Metadata, Viewport } from 'next';
import { Poetsen_One, Roboto } from 'next/font/google';
import type { ReactNode } from 'react';

import { SignupProvider } from '@/components/forms/signup';
import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { PageTransition } from '@/components/layout/page-transition';
import { StickyCta } from '@/components/layout/sticky-cta';
import { StructuredData } from '@/components/layout/structured-data';
import { RevealObserver } from '@/components/ui/reveal-observer';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import { baseOpenGraph } from '@/lib/metadata';

const roboto = Roboto({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-roboto-face'
});

const poetsenOne = Poetsen_One({
  weight: '400',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-poetsen-one-face'
});

const description =
  'Zajęcia z deskorolki dla dzieci we Wrocławiu z licencjonowanym instruktorem PSF. Grupy 300 zł miesięcznie, lekcje indywidualne 120 zł. Sprzęt na zajęciach w cenie. Zapisz dziecko!';

export const viewport: Viewport = {
  themeColor: '#171717'
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Zajęcia z deskorolki dla dzieci Wrocław | Akademia Skateboardingu',
  description,
  keywords:
    'zajęcia z deskorolki dla dzieci Wrocław, szkoła deskorolki dla dzieci, nauka jazdy na deskorolce dla dzieci, aktywność na świeżym powietrzu, skateboard Wrocław',
  alternates: { canonical: '/' },
  openGraph: {
    ...baseOpenGraph,
    title: 'Zajęcia z deskorolki dla dzieci Wrocław | Akademia Skateboardingu',
    description,
    url: '/'
  },
  icons: {
    icon: [
      {
        rel: 'icon',
        type: 'image/x-icon',
        url: '/favicon_blue/favicon.ico',
        media: '(prefers-color-scheme: light)'
      },
      {
        rel: 'icon',
        type: 'image/x-icon',
        url: '/favicon/favicon.ico',
        media: '(prefers-color-scheme: dark)'
      },
      {
        rel: 'apple-touch-icon',
        type: 'image/png',
        url: '/favicon_blue/apple-touch-icon.png',
        media: '(prefers-color-scheme: light)'
      },
      {
        rel: 'apple-touch-icon',
        type: 'image/png',
        url: '/favicon/apple-touch-icon.png',
        media: '(prefers-color-scheme: dark)'
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '192x192',
        url: '/favicon_blue/android-chrome-192x192.png',
        media: '(prefers-color-scheme: light)'
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '192x192',
        url: '/favicon/android-chrome-192x192.png',
        media: '(prefers-color-scheme: dark)'
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '512x512',
        url: '/favicon_blue/android-chrome-512x512.png',
        media: '(prefers-color-scheme: light)'
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '512x512',
        url: '/favicon/android-chrome-512x512.png',
        media: '(prefers-color-scheme: dark)'
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        url: '/favicon_blue/favicon-32x32.png',
        media: '(prefers-color-scheme: light)'
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        url: '/favicon/favicon-32x32.png',
        media: '(prefers-color-scheme: dark)'
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        url: '/favicon_blue/favicon-16x16.png',
        media: '(prefers-color-scheme: light)'
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        url: '/favicon/favicon-16x16.png',
        media: '(prefers-color-scheme: dark)'
      }
    ]
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pl"
      data-scroll-behavior="smooth"
      className={cn(
        poetsenOne.variable,
        roboto.variable,
        'scroll-pt-20 has-[[data-menu-open]]:overflow-hidden has-[dialog[open]]:overflow-hidden motion-safe:scroll-smooth'
      )}
    >
      <body className="bg-surface font-sans text-fg antialiased">
        <StructuredData />
        <a
          href="#tresc"
          className="sr-only z-50 rounded-full bg-brand-yellow px-5 py-3 font-medium text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Przejdź do treści
        </a>
        <SignupProvider>
          <Navbar />
          <main id="tresc">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <StickyCta />
        </SignupProvider>
        <RevealObserver />
      </body>
    </html>
  );
}
