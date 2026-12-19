import assert from 'node:assert/strict';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, it } from 'node:test';

import { documents } from '@/content/documents';
import {
  camp,
  galleryPhotos,
  galleryPreview,
  reviewPairs
} from '@/content/images';
import { locations } from '@/content/locations';
import { isGroup, navigation } from '@/content/navigation';
import { routes } from '@/content/routes';
import { site } from '@/content/site';
import { baseOpenGraph } from '@/lib/metadata';

import { imageSize } from '../support/image-size';

const ROOT = join(import.meta.dirname, '../..');
const publicFile = (path: string) => join(ROOT, 'public', path);

const pageRoutes = (dir: string): string[] =>
  readdirSync(dir).flatMap(entry => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      return pageRoutes(path);
    }
    if (entry !== 'page.tsx') {
      return [];
    }
    const route = `/${relative(join(ROOT, 'src/app'), dir)}`;
    return [route === '/' ? '/' : route.replace(/\/$/, '')];
  });

describe('routes', () => {
  const pages = pageRoutes(join(ROOT, 'src/app')).sort();
  const listed = routes.map(route => route.path).sort();

  it('list every page in the sitemap and nothing more', () => {
    assert.deepEqual(listed, pages);
  });

  it('cover every internal navigation link', () => {
    const links = navigation.flatMap(item =>
      isGroup(item) ? item.links : [item]
    );
    for (const link of links) {
      assert.ok(listed.includes(link.href), `${link.href} is not a page`);
    }
  });
});

describe('downloadable documents', () => {
  it('exist in the public folder', () => {
    for (const path of Object.values(site.documents)) {
      assert.ok(existsSync(publicFile(path)), `${path} is missing`);
    }
  });

  it('link either to an existing file or to a page', () => {
    const pages = routes.map(route => route.path);
    for (const document of documents) {
      const target = document.href.endsWith('.pdf')
        ? existsSync(publicFile(document.href))
        : pages.includes(document.href);
      assert.ok(target, `${document.title} points to ${document.href}`);
    }
  });
});

describe('images', () => {
  const pictures = [
    ...reviewPairs.flat(),
    ...galleryPhotos,
    camp.poster,
    camp.schedule,
    ...baseOpenGraph.images.map(image => ({ ...image, src: image.url }))
  ];

  it('declare the real dimensions of every file', () => {
    for (const picture of pictures) {
      assert.deepEqual(
        imageSize(publicFile(picture.src)),
        { width: picture.width, height: picture.height },
        picture.src
      );
    }
  });

  it('exist for the gallery preview', () => {
    for (const src of galleryPreview) {
      assert.ok(existsSync(publicFile(src)), src);
    }
  });
});

describe('locations', () => {
  it('link to Google Maps over HTTPS', () => {
    for (const location of locations) {
      assert.match(location.mapUrl, /^https:\/\/maps\.app\.goo\.gl\//);
    }
  });
});
