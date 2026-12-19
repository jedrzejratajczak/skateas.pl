import type { Metadata } from 'next';

import { site } from '../content/site';

export const baseOpenGraph = {
  type: 'website',
  locale: 'pl_PL',
  siteName: site.name,
  images: [{ url: '/home/skate.webp', width: 1487, height: 1029 }]
} satisfies Metadata['openGraph'];

type PageMetadata = {
  path: string;
  title: string;
  description: string;
  keywords?: string;
};

export function pageMetadata({
  path,
  title,
  description,
  keywords
}: PageMetadata): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, title, description, url: path }
  };
}
