import '@/styles/globals.css';

import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Caveat, Roboto } from 'next/font/google';
import type { ReactNode } from 'react';

import { PdfViewerProvider } from '@/components/documents/pdf-viewer';
import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { PageTransition } from '@/components/layout/page-transition';
import { SmoothAnchors } from '@/components/layout/smooth-anchors';
import { SmoothWheel } from '@/components/layout/smooth-wheel';
import { StructuredData } from '@/components/layout/structured-data';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import { baseOpenGraph, ogImage, titleTemplate } from '@/lib/metadata';

const roboto = Roboto({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-roboto-face'
});

const barlowCondensed = Barlow_Condensed({
  weight: ['700', '800'],
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-barlow-condensed-face'
});

const caveat = Caveat({
  weight: '700',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-caveat-face'
});

const description =
  'Szkoła deskorolki we Wrocławiu i w Rawiczu z certyfikowanym instruktorem. Grupy dla dzieci 300 zł miesięcznie, lekcje indywidualne 120 zł. Sprzęt w cenie.';

export const viewport: Viewport = {
  themeColor: '#111214'
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      'Akademia Skateboardingu: nauka jazdy na deskorolce, Wrocław i Rawicz',
    template: titleTemplate
  },
  description,
  alternates: { canonical: '/' },
  twitter: { card: 'summary_large_image' },
  openGraph: {
    ...baseOpenGraph,
    title:
      'Akademia Skateboardingu: nauka jazdy na deskorolce, Wrocław i Rawicz',
    description,
    url: '/',
    images: [
      {
        ...ogImage('home'),
        alt: 'Akademia Skateboardingu: nauka jazdy na deskorolce, Wrocław i Rawicz'
      }
    ]
  },
  icons: {
    icon: [
      {
        rel: 'icon',
        type: 'image/x-icon',
        url: '/favicon_blue/favicon.ico'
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
        url: '/favicon_blue/apple-touch-icon.png'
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
        url: '/favicon_blue/android-chrome-192x192.png'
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
        url: '/favicon_blue/android-chrome-512x512.png'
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
        url: '/favicon_blue/favicon-32x32.png'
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
        url: '/favicon_blue/favicon-16x16.png'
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
      className={cn(
        barlowCondensed.variable,
        caveat.variable,
        roboto.variable,
        'scroll-pt-20 has-[[data-menu-open]]:overflow-hidden has-[dialog[open]]:overflow-hidden'
      )}
    >
      <body className="bg-surface font-sans text-fg antialiased">
        <StructuredData />
        <a
          href="#tresc"
          data-scroll="instant"
          className="sr-only z-50 rounded-full bg-brand-yellow px-5 py-3 font-medium text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Przejdź do treści
        </a>
        <PdfViewerProvider>
          <Navbar />
          <main id="tresc" className="overflow-x-clip">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <SmoothWheel />
          <SmoothAnchors />
        </PdfViewerProvider>
      </body>
    </html>
  );
}
