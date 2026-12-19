import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it, mock } from 'node:test';

import { config, handleEmail } from '../../../netlify/functions/emails.mts';
import { mockFetch } from '../../support/fetch';
import {
  campValues,
  contactValues,
  lessonValues
} from '../../support/fixtures';

const env = { HCAPTCHA_SECRET: 'captcha-secret', RESEND_API_KEY: 'resend-key' };

const post = (body: unknown) =>
  new Request('https://skateas.pl/api/emails', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body)
  });

type Outcome = { captcha?: boolean; resend?: number };

function stubServices({ captcha = true, resend = 200 }: Outcome = {}) {
  return mockFetch(url =>
    url.includes('hcaptcha.com')
      ? Response.json({ success: captcha })
      : new Response('{}', { status: resend })
  );
}

describe('email function', () => {
  let services = stubServices();

  beforeEach(() => {
    mock.method(console, 'error', () => undefined);
  });

  afterEach(() => {
    services.restore();
    mock.restoreAll();
  });

  it('is mounted at /api/emails for POST requests', () => {
    assert.equal(config.path, '/api/emails');
    assert.equal(config.method, 'POST');
  });

  it('sends a valid contact message and answers 204', async () => {
    services = stubServices();
    const response = await handleEmail(
      post({ ...contactValues, form: 'contact', token: 't' }),
      env
    );
    assert.equal(response.status, 204);

    const [captcha, resend] = services.calls;
    assert.match(captcha?.url ?? '', /api\.hcaptcha\.com\/siteverify/);
    assert.equal(
      new URLSearchParams(String(captcha?.init?.body)).get('secret'),
      'captcha-secret'
    );
    assert.match(resend?.url ?? '', /api\.resend\.com\/emails/);
    const headers = new Headers(resend?.init?.headers);
    assert.equal(headers.get('authorization'), 'Bearer resend-key');
    const email = JSON.parse(String(resend?.init?.body));
    assert.deepEqual(email.to, ['akademiaskateboardingu@gmail.com']);
    assert.equal(email.reply_to, 'jan@example.com');
    assert.match(email.html, /Formularz kontaktowy/);
  });

  it('sends lesson and camp signups', async () => {
    for (const body of [
      { ...lessonValues, form: 'lesson', token: 't' },
      { ...campValues, form: 'camp', token: 't' }
    ]) {
      services.restore();
      services = stubServices();
      const response = await handleEmail(post(body), env);
      assert.equal(response.status, 204);
    }
  });

  it('rejects methods other than POST', async () => {
    const response = await handleEmail(
      new Request('https://skateas.pl/api/emails'),
      env
    );
    assert.equal(response.status, 405);
  });

  it('fails closed when secrets are missing', async () => {
    services = stubServices();
    const response = await handleEmail(
      post({ ...contactValues, form: 'contact', token: 't' }),
      {}
    );
    assert.equal(response.status, 500);
    assert.equal(services.calls.length, 0);
  });

  for (const [name, body] of [
    ['malformed JSON', '{not json'],
    ['an unknown form', { ...contactValues, form: 'admin', token: 't' }],
    [
      'an inherited property as form name',
      { ...contactValues, form: 'toString', token: 't' }
    ],
    ['a missing captcha token', { ...contactValues, form: 'contact' }],
    ['an empty captcha token', { ...contactValues, form: 'contact', token: '' }]
  ] as const) {
    it(`answers 400 for ${name} without calling any service`, async () => {
      services = stubServices();
      const response = await handleEmail(post(body), env);
      assert.equal(response.status, 400);
      assert.equal(services.calls.length, 0);
    });
  }

  it('answers 400 for a body over the size limit', async () => {
    services = stubServices();
    const response = await handleEmail(
      post({
        ...contactValues,
        form: 'contact',
        token: 't',
        message: 'x'.repeat(40_000)
      }),
      env
    );
    assert.equal(response.status, 400);
    assert.equal(services.calls.length, 0);
  });

  it('answers 422 for invalid fields before checking the captcha', async () => {
    services = stubServices();
    const response = await handleEmail(
      post({
        ...contactValues,
        email: 'not-an-email',
        form: 'contact',
        token: 't'
      }),
      env
    );
    assert.equal(response.status, 422);
    assert.equal(services.calls.length, 0);
  });

  it('answers 403 when hCaptcha rejects the token', async () => {
    services = stubServices({ captcha: false });
    const response = await handleEmail(
      post({ ...contactValues, form: 'contact', token: 'forged' }),
      env
    );
    assert.equal(response.status, 403);
    assert.equal(services.calls.length, 1);
  });

  it('answers 502 when Resend refuses the email', async () => {
    services = stubServices({ resend: 500 });
    const response = await handleEmail(
      post({ ...contactValues, form: 'contact', token: 't' }),
      env
    );
    assert.equal(response.status, 502);
  });

  it('ignores unexpected fields and escapes injected HTML', async () => {
    services = stubServices();
    await handleEmail(
      post({
        ...contactValues,
        message: '<script>alert(1)</script>',
        form: 'contact',
        token: 't',
        bcc: 'attacker@example.com'
      }),
      env
    );
    const email = JSON.parse(String(services.calls[1]?.init?.body));
    assert.equal(email.bcc, undefined);
    assert.doesNotMatch(email.html, /<script>/);
  });
});
