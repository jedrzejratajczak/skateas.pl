import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ContactForm } from '@/components/forms/contact-form';
import { forms } from '@/lib/forms/schemas';

import { attribute, render } from '../../support/render';

describe('ContactForm', () => {
  const html = render(<ContactForm />);

  it('renders a field for every field of the contact schema', () => {
    for (const field of Object.keys(forms.contact)) {
      assert.match(html, new RegExp(`name="${field}"`), field);
    }
  });

  it('validates in script instead of the browser bubbles', () => {
    assert.match(html, /<form[^>]*novalidate=""/i);
  });

  it('marks the submit button inactive, not disabled, until the captcha is solved', () => {
    const button = html.match(/<button type="submit"[^>]*>/)?.[0] ?? '';
    assert.ok(button.includes('aria-disabled="true"'));
    assert.ok(!button.includes(' disabled=""'));
  });

  it('hides a trap field from people but not from bots', () => {
    assert.ok(html.includes('name="website"'));
    assert.ok(html.includes('tabindex="-1"') || html.includes('tabIndex="-1"'));
  });

  it('helps browsers autofill contact details', () => {
    assert.match(html, /autocomplete="email"/i);
    assert.equal(attribute(html, 'form', 'aria-label'), 'Formularz kontaktowy');
  });
});
