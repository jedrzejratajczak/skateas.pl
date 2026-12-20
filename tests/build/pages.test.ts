import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

import { routes } from '@/content/routes';
import { site } from '@/content/site';
import { inlineScriptHashes, pathsForPage } from '@/lib/security-headers';

const OUT = join(import.meta.dirname, '../../out');
const skip = existsSync(OUT) ? false : 'run pnpm build first';

const htmlFor = (path: string) =>
  readFileSync(join(OUT, path === '/' ? 'index.html' : `${path}.html`), 'utf8');

const canonicalFor = (path: string) =>
  new URL(path, site.url).href.replace(/\/$/, '');

const phoneDigits = site.phone.href.replace(/\D/g, '').slice(-9);
const phonePattern = new RegExp(phoneDigits.split('').join('[\\s.-]?'));

const meta = (html: string, property: string) =>
  html.match(new RegExp(`<meta property="${property}" content="([^"]*)"`))?.[1];

describe('built pages', { skip }, () => {
  for (const route of routes) {
    describe(route.path, () => {
      const html = skip ? '' : htmlFor(route.path);

      it('is in Polish', () => {
        assert.ok(html.includes('<html lang="pl"'));
      });

      it('has exactly one top-level heading', () => {
        assert.equal(html.split('<h1').length - 1, 1);
      });

      it('declares its own canonical address', () => {
        assert.ok(
          html.includes(
            `<link rel="canonical" href="${canonicalFor(route.path)}"/>`
          )
        );
      });

      it('keeps the full social preview', () => {
        assert.ok(meta(html, 'og:image')?.startsWith(site.url));
        assert.equal(meta(html, 'og:site_name'), site.name);
        assert.equal(meta(html, 'og:locale'), 'pl_PL');
        assert.equal(meta(html, 'og:type'), 'website');
        assert.equal(meta(html, 'og:url'), canonicalFor(route.path));
        assert.ok(meta(html, 'og:title'));
        assert.ok(meta(html, 'og:description'));
      });

      it('does not expose the phone number before it is revealed', () => {
        assert.ok(!html.includes(site.phone.href));
        assert.ok(!html.includes(site.phone.label));
        assert.doesNotMatch(html, phonePattern);
      });

      it('has a search-friendly title and description', () => {
        const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
        const description =
          html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
        assert.ok(title.length >= 20 && title.length <= 75, title);
        assert.ok(
          route.path === '/'
            ? title.startsWith('Akademia Skateboardingu')
            : title.endsWith(' | Akademia Skateboardingu'),
          title
        );
        assert.ok(
          description.length >= 70 && description.length <= 165,
          `${description.length}: ${description}`
        );
      });

      it('shares with a large preview image', () => {
        assert.match(meta(html, 'og:image') ?? '', /\/og\/[a-z]+\.jpg$/);
        assert.match(
          html,
          /<meta name="twitter:card" content="summary_large_image"/
        );
      });

      it('ships valid structured data', () => {
        const blocks = [
          ...html.matchAll(
            /<script type="application\/ld\+json">(.*?)<\/script>/g
          )
        ].map(match => JSON.parse(match[1] ?? ''));
        assert.ok(blocks.length >= 1);
        if (route.path !== '/') {
          assert.ok(blocks.some(block => block['@type'] === 'BreadcrumbList'));
        }
      });

      it('loads no third-party script up front', () => {
        assert.ok(!html.includes('hcaptcha.com/1/api.js'));
        assert.ok(!html.includes('fonts.googleapis.com'));
      });
    });
  }

  it('gives every page a different title', () => {
    const titles = routes.map(
      route => htmlFor(route.path).match(/<title>([^<]*)<\/title>/)?.[1]
    );
    assert.ok(titles.every(Boolean));
    assert.equal(new Set(titles).size, routes.length);
  });

  it('keeps the error page out of search results', () => {
    const html = readFileSync(join(OUT, '404.html'), 'utf8');
    assert.ok(html.includes('<meta name="robots" content="noindex"/>'));
    assert.ok(!html.includes('rel="canonical"'));
  });

  it('lists every page in the sitemap', () => {
    const sitemap = readFileSync(join(OUT, 'sitemap.xml'), 'utf8');
    for (const route of routes) {
      assert.ok(
        sitemap.includes(`<loc>${new URL(route.path, site.url).href}</loc>`),
        route.path
      );
    }
  });

  it('gives every exported page a hashed policy without inline script allowance', () => {
    const headers = readFileSync(join(OUT, '_headers'), 'utf8');
    const policies = new Map(
      headers
        .trim()
        .split('\n\n')
        .map(rule => {
          const [path = '', line = ''] = rule.split('\n');
          return [path, line.replace('  Content-Security-Policy: ', '')];
        })
    );
    for (const route of routes) {
      const file =
        route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`;
      const html = htmlFor(route.path);
      for (const path of pathsForPage(file)) {
        const scripts =
          policies
            .get(path)
            ?.split('; ')
            .find(part => part.startsWith('script-src ')) ?? '';
        assert.ok(!scripts.includes('unsafe-inline'), path);
        for (const hash of inlineScriptHashes(html)) {
          assert.ok(scripts.includes(hash), `${path} ${hash}`);
        }
      }
    }
  });
});
