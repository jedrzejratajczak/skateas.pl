import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { isAllowedCaptchaHost } from '@/lib/captcha';

describe('isAllowedCaptchaHost', () => {
  it('accepts the production domains and Netlify previews', () => {
    for (const host of [
      'skateas.pl',
      'www.skateas.pl',
      'deploy-preview-1--skateas.netlify.app'
    ]) {
      assert.equal(isAllowedCaptchaHost(host), true, host);
    }
  });

  it('rejects other hosts and look-alikes', () => {
    for (const host of [
      'evil.example',
      'skateas.pl.evil.example',
      'skateas.netlify.app.evil.example',
      'x--skateas.netlify.app.evil',
      'localhost',
      undefined
    ]) {
      assert.equal(isAllowedCaptchaHost(host), false, String(host));
    }
  });
});
