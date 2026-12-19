import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { Navbar } from '@/components/layout/navbar';
import { offerLinks } from '@/content/navigation';

import { render } from '../../support/render';

describe('Navbar', () => {
  const html = render(<Navbar />);

  it('sits in a header landmark', () => {
    assert.ok(html.startsWith('<header>'));
  });

  it('labels the menu toggle and links it to the mobile menu', () => {
    const toggle =
      html.match(/<button type="button" class="md:hidden"[^>]*>/)?.[0] ?? '';
    assert.match(toggle, /aria-label="Otwórz menu"/);
    assert.match(toggle, /aria-expanded="false"/);
    const controls = toggle.match(/aria-controls="([^"]+)"/)?.[1];
    assert.ok(controls);
    assert.match(html, new RegExp(`<div id="${controls}" inert=""`));
  });

  it('keeps the closed offer dropdown out of the tab order', () => {
    const controls = html.match(
      /aria-expanded="false"[^>]*aria-controls="([^"]+)"[^>]*>Oferta/
    )?.[1];
    assert.ok(controls);
    assert.match(html, new RegExp(`<ul id="${controls}" inert=""`));
  });

  it('links every offer page in both menus', () => {
    for (const link of offerLinks) {
      assert.equal(
        [...html.matchAll(new RegExp(`href="${link.href}"`, 'g'))].length,
        2
      );
    }
  });
});
