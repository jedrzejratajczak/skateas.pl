import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';

import { EMAIL_ENDPOINT, submitForm } from '@/lib/email/submit';

import { mockFetch } from '../../support/fetch';
import { contactValues } from '../../support/fixtures';

describe('submitForm', () => {
  let restore: () => void = () => undefined;
  afterEach(() => restore());

  it('posts the form name, captcha token and values as JSON', async () => {
    const mock = mockFetch(() => new Response(null, { status: 204 }));
    restore = mock.restore;

    await submitForm('contact', 'token-1', contactValues);

    assert.equal(mock.calls.length, 1);
    const [call] = mock.calls;
    assert.equal(call?.url, EMAIL_ENDPOINT);
    assert.equal(call?.init?.method, 'POST');
    assert.equal(
      new Headers(call?.init?.headers).get('content-type'),
      'application/json'
    );
    assert.ok(call?.init?.signal);
    assert.deepEqual(JSON.parse(String(call?.init?.body)), {
      ...contactValues,
      form: 'contact',
      token: 'token-1'
    });
  });

  it('rejects when the server refuses the submission', async () => {
    const mock = mockFetch(() => new Response(null, { status: 403 }));
    restore = mock.restore;

    await assert.rejects(submitForm('contact', 'bad', contactValues), /403/);
  });
});
