import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { PhoneReveal } from '@/components/ui/phone-reveal';
import { site } from '@/content/site';

import { render } from '../../support/render';

describe('PhoneReveal', () => {
  it('hides the number from scrapers until clicked', () => {
    const html = render(<PhoneReveal />);
    assert.doesNotMatch(html, new RegExp(site.phone.href));
    assert.match(html, /Kliknij, aby zobaczyć numer telefonu/);
  });
});
