import '@/styles/globals.css';

import type { Metadata, Viewport } from 'next';
import { Inter, Poetsen_One, Roboto } from 'next/font/google';
import type { ReactNode } from 'react';

import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { PageTransition } from '@/components/layout/page-transition';
import { StructuredData } from '@/components/layout/structured-data';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import { baseOpenGraph } from '@/lib/metadata';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-inter-face'
});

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
  'Profesjonalna szkoła deskorolki dla dzieci we Wrocławiu. Zajęcia z deskorolki, nauka jazdy na deskorolce, aktywność na świeżym powietrzu. Zapisz dziecko na zajęcia!';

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
    description:
      'Profesjonalna szkoła deskorolki dla dzieci we Wrocławiu. Zapisz dziecko na zajęcia z deskorolki!',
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
        inter.variable,
        poetsenOne.variable,
        roboto.variable,
        'has-[dialog[open]]:overflow-hidden motion-safe:scroll-smooth'
      )}
    >
      <body className="bg-surface font-inter">
        <StructuredData />
        <a
          href="#tresc"
          className="sr-only z-50 rounded-full bg-brand-yellow px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Przejdź do treści
        </a>
        <Navbar />
        <main id="tresc">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
