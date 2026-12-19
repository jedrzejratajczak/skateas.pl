import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { WHATSAPP_GREETING, whatsappUrl } from '@/lib/whatsapp';

describe('whatsappUrl', () => {
  it('opens a chat with the number in international format', () => {
    const url = new URL(whatsappUrl('tel:+48 600-700-800'));
    assert.equal(url.origin, 'https://wa.me');
    assert.equal(url.pathname, '/48600700800');
  });

  it('prefills the Polish greeting', () => {
    const url = new URL(whatsappUrl('tel:+48600700800'));
    assert.equal(url.searchParams.get('text'), WHATSAPP_GREETING);
  });

  it('accepts a custom message', () => {
    const url = new URL(whatsappUrl('tel:+48600700800', 'Pytanie o wyjazd'));
    assert.equal(url.searchParams.get('text'), 'Pytanie o wyjazd');
  });
});
