import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { Footer } from '@/components/layout/footer';
import { documents } from '@/content/documents';
import { offerLinks } from '@/content/navigation';

import { render } from '../../support/render';

describe('Footer', () => {
  const html = render(<Footer />);

  it('opens every document in a new tab', () => {
    for (const document of documents) {
      assert.ok(
        html.includes(
          `href="${document.href}" target="_blank" rel="noreferrer noopener"`
        ),
        document.href
      );
    }
  });

  it('links every offer page and the documents page', () => {
    for (const href of [...offerLinks.map(link => link.href), '/dokumenty']) {
      assert.ok(html.includes(`href="${href}"`), href);
    }
  });

  it('names its icon-only social links', () => {
    assert.match(html, /aria-label="Facebook"/);
    assert.match(html, /aria-label="Instagram"/);
  });

  it('shows the current year', () => {
    assert.match(html, new RegExp(`${new Date().getFullYear()}`));
  });
});
