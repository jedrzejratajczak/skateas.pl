import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { SignupProvider } from '@/components/forms/signup';
import { Navbar } from '@/components/layout/navbar';
import { offerLinks } from '@/content/navigation';

import { render, tagWith } from '../../support/render';

describe('Navbar', () => {
  const html = render(
    <SignupProvider>
      <Navbar />
    </SignupProvider>
  );
  const navbar = html.slice(
    html.indexOf('<header>'),
    html.indexOf('</header>')
  );

  it('sits in a header landmark with a labelled navigation', () => {
    assert.ok(navbar.startsWith('<header>'));
    assert.match(navbar, /<nav aria-label="Menu główne"/);
  });

  it('labels the menu toggle and links it to the closed mobile menu', () => {
    const toggle = tagWith(navbar, 'button', 'aria-label="Otwórz menu"') ?? '';
    assert.match(toggle, /aria-expanded="false"/);
    const controls = toggle.match(/aria-controls="([^"]+)"/)?.[1];
    assert.ok(controls);
    assert.match(navbar, new RegExp(`<div id="${controls}" inert=""`));
  });

  it('keeps the closed offer dropdown out of the tab order', () => {
    const controls = navbar.match(
      /aria-expanded="false"[^>]*aria-controls="([^"]+)"[^>]*>Oferta/
    )?.[1];
    assert.ok(controls);
    assert.match(navbar, new RegExp(`<ul id="${controls}" inert=""`));
  });

  it('links every offer page and the price list in both menus', () => {
    for (const href of [
      ...offerLinks.map(link => link.href),
      '/oferta/cennik'
    ]) {
      assert.equal(
        [...navbar.matchAll(new RegExp(`href="${href}"`, 'g'))].length,
        2,
        href
      );
    }
  });

  it('offers the signup action in the header', () => {
    assert.match(navbar, /Zapisz dziecko/);
  });
});
