import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { PhoneReveal } from '@/components/ui/phone-reveal';
import { site } from '@/content/site';

import { render } from '../../support/render';

describe('PhoneReveal', () => {
  it('keeps the number out of the markup until clicked', () => {
    const html = render(<PhoneReveal />);
    assert.ok(!html.includes(site.phone.href));
    assert.ok(!html.includes(site.phone.label));
    assert.ok(html.includes('Kliknij, aby zobaczyć numer telefonu'));
  });
});
