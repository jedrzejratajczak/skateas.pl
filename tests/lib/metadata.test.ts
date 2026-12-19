import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { site } from '@/content/site';
import { baseOpenGraph, pageMetadata } from '@/lib/metadata';

describe('pageMetadata', () => {
  const metadata = pageMetadata({
    path: '/galeria',
    title: 'Galeria | Akademia Skateboardingu',
    description: 'Zdjęcia z zajęć',
    keywords: 'deskorolka'
  });

  it('uses the title as given, without a template', () => {
    assert.deepEqual(metadata.title, {
      absolute: 'Galeria | Akademia Skateboardingu'
    });
  });

  it('points the canonical address and the social preview at the page', () => {
    assert.equal(metadata.alternates?.canonical, '/galeria');
    assert.deepEqual(metadata.openGraph, {
      ...baseOpenGraph,
      title: 'Galeria | Akademia Skateboardingu',
      description: 'Zdjęcia z zajęć',
      url: '/galeria'
    });
  });

  it('keeps the shared preview image and site name', () => {
    assert.equal(baseOpenGraph.siteName, site.name);
    assert.equal(baseOpenGraph.locale, 'pl_PL');
    assert.ok(baseOpenGraph.images.length > 0);
  });
});
