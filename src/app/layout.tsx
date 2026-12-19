import '@/styles/globals.css';

import type { Metadata, Viewport } from 'next';
import { Inter, Poetsen_One } from 'next/font/google';
import type { ReactNode } from 'react';

import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-inter-face'
});

const poetsenOne = Poetsen_One({
  weight: '400',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-poetsen-one-face'
});

const description =
  'Profesjonalna szkoła deskorolki dla dzieci we Wrocławiu. Zajęcia z deskorolki, nauka jazdy na deskorolce, aktywność na świeżym powietrzu. Zapisz dziecko na zajęcia!';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'SportsActivityLocation',
  name: site.name,
  description: 'Profesjonalna szkoła deskorolki dla dzieci we Wrocławiu',
  url: site.url,
  logo: `${site.url}/home/logo.webp`,
  image: `${site.url}/home/skate.webp`,
  telephone: site.phone.href.replace('tel:', ''),
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Wrocław',
    addressCountry: 'PL'
  },
  areaServed: 'Wrocław',
  sameAs: [site.socials.facebook, site.socials.instagram]
};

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
    title: 'Zajęcia z deskorolki dla dzieci Wrocław | Akademia Skateboardingu',
    description:
      'Profesjonalna szkoła deskorolki dla dzieci we Wrocławiu. Zapisz dziecko na zajęcia z deskorolki!',
    type: 'website',
    locale: 'pl_PL',
    siteName: site.name,
    images: [{ url: '/home/skate.webp', width: 1487, height: 1029 }]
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
      className={cn(
        inter.variable,
        poetsenOne.variable,
        'has-[dialog[open]]:overflow-hidden'
      )}
    >
      <body className="bg-surface font-inter">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c')
          }}
        />
        <a
          href="#tresc"
          className="sr-only z-50 rounded-full bg-brand-yellow px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Przejdź do treści
        </a>
        <Navbar />
        <main id="tresc">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
