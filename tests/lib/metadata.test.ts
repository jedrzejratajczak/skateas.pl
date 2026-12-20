import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { site } from '@/content/site';
import { baseOpenGraph, ogImage, pageMetadata } from '@/lib/metadata';

describe('pageMetadata', () => {
  const metadata = pageMetadata({
    path: '/galeria',
    title: 'Galeria zdjęć z zajęć',
    description: 'Zdjęcia z zajęć',
    image: 'galeria'
  });

  it('leaves the brand suffix to the root title template', () => {
    assert.equal(metadata.title, 'Galeria zdjęć z zajęć');
  });

  it('points the canonical address and the social preview at the page', () => {
    assert.equal(metadata.alternates?.canonical, '/galeria');
    assert.deepEqual(metadata.openGraph, {
      ...baseOpenGraph,
      title: 'Galeria zdjęć z zajęć | Akademia Skateboardingu',
      description: 'Zdjęcia z zajęć',
      url: '/galeria',
      images: [
        {
          ...ogImage('galeria'),
          alt: 'Galeria zdjęć z zajęć | Akademia Skateboardingu'
        }
      ]
    });
  });

  it('shows a large card when shared on X', () => {
    assert.equal(
      (metadata.twitter as { card?: string } | undefined)?.card,
      'summary_large_image'
    );
  });

  it('falls back to the home preview image', () => {
    const fallback = pageMetadata({ path: '/x', title: 'X', description: 'Y' });
    const images = fallback.openGraph?.images as { url: string }[] | undefined;
    assert.equal(images?.[0]?.url, '/og/home.jpg');
  });

  it('keeps the shared site name and locale', () => {
    assert.equal(baseOpenGraph.siteName, site.name);
    assert.equal(baseOpenGraph.locale, 'pl_PL');
  });
});
