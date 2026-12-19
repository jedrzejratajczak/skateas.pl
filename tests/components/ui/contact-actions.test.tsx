import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  MailLink,
  PhoneReveal,
  WhatsAppButton
} from '@/components/ui/contact-actions';
import { site } from '@/content/site';

import { attribute, render } from '../../support/render';

const digits = site.phone.href.replace(/\D/g, '');

describe('PhoneReveal', () => {
  const html = render(<PhoneReveal />);

  it('hides the number behind a button', () => {
    assert.equal(attribute(html, 'button', 'type'), 'button');
    assert.match(html, /Pokaż numer telefonu/);
  });

  it('keeps the number out of the markup', () => {
    assert.ok(!html.includes(site.phone.label));
    assert.ok(!html.includes(digits));
  });
});

describe('WhatsAppButton', () => {
  it('builds the chat link only when clicked', () => {
    const html = render(<WhatsAppButton />);
    assert.equal(attribute(html, 'button', 'type'), 'button');
    assert.ok(!html.includes('wa.me'));
    assert.ok(!html.includes(digits));
  });

  it('uses the given label', () => {
    assert.match(
      render(<WhatsAppButton label="Zapytaj na WhatsApp" />),
      /Zapytaj na WhatsApp/
    );
  });
});

describe('MailLink', () => {
  it('opens the mail client with the school address', () => {
    assert.equal(
      attribute(render(<MailLink />), 'a', 'href'),
      `mailto:${site.email}`
    );
  });
});
