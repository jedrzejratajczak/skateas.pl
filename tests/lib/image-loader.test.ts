import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';

import netlifyImageLoader from '@/lib/image-loader';

const env = process.env as Record<string, string | undefined>;
const originalEnv = env.NODE_ENV;

describe('netlifyImageLoader', () => {
  afterEach(() => {
    if (originalEnv === undefined) {
      delete env.NODE_ENV;
    } else {
      env.NODE_ENV = originalEnv;
    }
  });

  it('routes images through the Netlify Image CDN in production', () => {
    env.NODE_ENV = 'production';
    const url = new URL(
      netlifyImageLoader({ src: '/home/skate.webp', width: 640, quality: 60 }),
      'https://skateas.pl'
    );
    assert.equal(url.pathname, '/.netlify/images');
    assert.equal(url.searchParams.get('url'), '/home/skate.webp');
    assert.equal(url.searchParams.get('w'), '640');
    assert.equal(url.searchParams.get('q'), '60');
  });

  it('uses the default quality when none is given', () => {
    env.NODE_ENV = 'production';
    const url = new URL(
      netlifyImageLoader({ src: '/a.webp', width: 100 }),
      'https://skateas.pl'
    );
    assert.equal(url.searchParams.get('q'), '75');
  });

  it('serves vector images as they are', () => {
    env.NODE_ENV = 'production';
    assert.equal(
      netlifyImageLoader({ src: '/icons/logo.svg', width: 100 }),
      '/icons/logo.svg'
    );
  });

  it('serves the original file during development', () => {
    env.NODE_ENV = 'development';
    assert.equal(netlifyImageLoader({ src: '/a.webp', width: 100 }), '/a.webp');
  });
});
