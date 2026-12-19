import type { Metadata } from 'next';

import { site } from '../content/site';

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

export const ogImage = (name: string) => ({
  url: `/og/${name}.jpg`,
  width: OG_WIDTH,
  height: OG_HEIGHT
});

export const baseOpenGraph = {
  type: 'website',
  locale: 'pl_PL',
  siteName: site.name,
  images: [ogImage('home')]
} satisfies Metadata['openGraph'];

type PageMetadata = {
  path: string;
  title: string;
  description: string;
  image?: string;
};

export function pageMetadata({
  path,
  title,
  description,
  image = 'home'
}: PageMetadata): Metadata {
  const images = [{ ...ogImage(image), alt: title }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, title, description, url: path, images },
    twitter: { card: 'summary_large_image', title, description, images }
  };
}
