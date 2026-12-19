import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, it } from 'node:test';

import { documents } from '@/content/documents';
import { galleryPhotos, heroPhoto, instructorPhoto } from '@/content/images';
import { locations } from '@/content/locations';
import { isGroup, navigation } from '@/content/navigation';
import { offers } from '@/content/offers';
import { reviewSources, reviews } from '@/content/reviews';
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
    heroPhoto,
    instructorPhoto,
    ...galleryPhotos,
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

  it('describe every photo for screen readers', () => {
    for (const picture of [heroPhoto, instructorPhoto, ...galleryPhotos]) {
      assert.ok(picture.alt.length > 10, picture.src);
    }
  });

  it('never repeat in the gallery', () => {
    const sources = galleryPhotos.map(photo => photo.src);
    assert.equal(new Set(sources).size, sources.length);
  });
});

describe('offers', () => {
  it('point to existing pages and photos', () => {
    const pages = routes.map(route => route.path);
    for (const offer of offers) {
      assert.ok(pages.includes(offer.href), offer.href);
      assert.ok(existsSync(publicFile(offer.image)), offer.image);
    }
  });

  it('give every offer its own colour and photo', () => {
    assert.equal(new Set(offers.map(offer => offer.tone)).size, offers.length);
    assert.equal(new Set(offers.map(offer => offer.image)).size, offers.length);
  });
});

describe('reviews', () => {
  it('feature three reviews for the mobile layout', () => {
    assert.equal(reviews.filter(review => review.featured).length, 3);
  });

  it('credit every review to a public source', () => {
    for (const review of reviews) {
      const source = reviewSources[review.source];
      assert.match(source.href, /^https:\/\//, review.author);
    }
  });

  it('name every author once', () => {
    const authors = reviews.map(review => review.author);
    assert.equal(new Set(authors).size, authors.length);
  });
});

describe('copy', () => {
  const files = (dir: string): string[] =>
    readdirSync(dir).flatMap(entry => {
      const path = join(dir, entry);
      return statSync(path).isDirectory()
        ? files(path)
        : /\.(ts|tsx)$/.test(entry)
          ? [path]
          : [];
    });

  it('uses no long dashes anywhere in the site', () => {
    for (const file of files(join(ROOT, 'src'))) {
      const text = readFileSync(file, 'utf8');
      assert.ok(!/[\u2013\u2014]/.test(text), relative(ROOT, file));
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
