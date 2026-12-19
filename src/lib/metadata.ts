import type { Metadata } from 'next';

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
    openGraph: { title, description, url: path }
  };
}
