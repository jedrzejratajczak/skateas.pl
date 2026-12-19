import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { Footer } from '@/components/layout/footer';
import { site } from '@/content/site';

import { render } from '../../support/render';

describe('Footer', () => {
  const html = render(<Footer />);

  it('opens every document in a new tab', () => {
    for (const path of [
      site.documents.privacyPolicy,
      site.documents.rules,
      site.documents.participationConsent,
      site.documents.tripConsent
    ]) {
      assert.ok(
        html.includes(
          `href="${path}" target="_blank" rel="noreferrer noopener"`
        ),
        path
      );
    }
  });

  it('names its icon-only social links', () => {
    assert.match(html, /aria-label="Facebook"/);
    assert.match(html, /aria-label="Instagram"/);
  });

  it('shows the current year', () => {
    assert.match(html, new RegExp(`>${new Date().getFullYear()} © Copyright `));
  });
});
