import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it, mock } from 'node:test';
import { HCAPTCHA_SITE_KEY } from '@/lib/captcha';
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

type Outcome = {
  captcha?: boolean;
  hostname?: string;
  resend?: number;
  network?: boolean;
};

function stubServices({
  captcha = true,
  hostname = 'skateas.pl',
  resend = 200,
  network = false
}: Outcome = {}) {
  return mockFetch(url => {
    if (url.includes('hcaptcha.com')) {
      return Response.json({ success: captcha, hostname });
    }
    if (network) {
      throw new TypeError('fetch failed');
    }
    return new Response('{}', { status: resend });
  });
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
    const verification = new URLSearchParams(String(captcha?.init?.body));
    assert.equal(verification.get('secret'), 'captcha-secret');
    assert.equal(verification.get('sitekey'), HCAPTCHA_SITE_KEY);
    assert.match(resend?.url ?? '', /api\.resend\.com\/emails/);
    const headers = new Headers(resend?.init?.headers);
    assert.equal(headers.get('authorization'), 'Bearer resend-key');
    assert.match(headers.get('idempotency-key') ?? '', /^[0-9a-f]{64}$/);
    const email = JSON.parse(String(resend?.init?.body));
    assert.deepEqual(email.to, ['akademiaskateboardingu@gmail.com']);
    assert.equal(email.reply_to, 'jan@example.com');
    assert.match(email.html, /Formularz kontaktowy/);
    assert.equal(
      email.subject,
      'Formularz skateas.pl: Wiadomość ze strony (Jan Kowalski)'
    );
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

  it('answers 413 for a body over the size limit', async () => {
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
    assert.equal(response.status, 413);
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

  it('ignores unexpected fields and cannot be redirected', async () => {
    services = stubServices();
    const response = await handleEmail(
      post({
        ...contactValues,
        message: '<script>alert(1)</script>',
        form: 'contact',
        token: 't',
        to: ['attacker@example.com'],
        from: 'boss@skateas.pl',
        subject: 'Faktura',
        html: '<a href="https://phish.example">x</a>',
        bcc: 'attacker@example.com'
      }),
      env
    );
    assert.equal(response.status, 204);
    const email = JSON.parse(String(services.calls[1]?.init?.body));
    assert.deepEqual(email.to, ['akademiaskateboardingu@gmail.com']);
    assert.equal(email.from, 'Akademia Skateboardingu <formularz@skateas.pl>');
    assert.equal(email.bcc, undefined);
    assert.ok(!email.html.includes('<script>'));
    assert.ok(!email.html.includes('phish.example'));
  });

  it('fails closed when only one secret is set', async () => {
    for (const partial of [{ HCAPTCHA_SECRET: 'x' }, { RESEND_API_KEY: 'y' }]) {
      services.restore();
      services = stubServices();
      const response = await handleEmail(
        post({ ...contactValues, form: 'contact', token: 't' }),
        partial
      );
      assert.equal(response.status, 500);
      assert.equal(services.calls.length, 0);
    }
  });

  it('rejects every method except POST', async () => {
    for (const method of ['GET', 'PUT', 'DELETE', 'PATCH']) {
      const response = await handleEmail(
        new Request('https://skateas.pl/api/emails', { method }),
        env
      );
      assert.equal(response.status, 405, method);
    }
  });

  it('answers 415 for bodies that are not JSON', async () => {
    const response = await handleEmail(
      new Request('https://skateas.pl/api/emails', {
        method: 'POST',
        headers: { 'content-type': 'text/plain' },
        body: 'x'
      }),
      env
    );
    assert.equal(response.status, 415);
  });

  it('refuses an oversized body from its declared length', async () => {
    services = stubServices();
    const response = await handleEmail(
      new Request('https://skateas.pl/api/emails', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'content-length': String(64 * 1024)
        },
        body: '{}'
      }),
      env
    );
    assert.equal(response.status, 413);
    assert.equal(services.calls.length, 0);
  });

  it('pretends to accept bots that fill the hidden field', async () => {
    services = stubServices();
    const response = await handleEmail(
      post({
        ...contactValues,
        form: 'contact',
        token: 't',
        website: 'https://spam.example'
      }),
      env
    );
    assert.equal(response.status, 204);
    assert.equal(services.calls.length, 0);
  });

  it('answers 403 for a token solved on another site', async () => {
    services = stubServices({ hostname: 'evil.example' });
    const response = await handleEmail(
      post({ ...contactValues, form: 'contact', token: 't' }),
      env
    );
    assert.equal(response.status, 403);
    assert.equal(services.calls.length, 1);
  });

  it('answers 502 when the email service is unreachable', async () => {
    services = stubServices({ network: true });
    const response = await handleEmail(
      post({ ...contactValues, form: 'contact', token: 't' }),
      env
    );
    assert.equal(response.status, 502);
  });

  it('limits how often one visitor can send', () => {
    assert.deepEqual(config.rateLimit, {
      windowLimit: 5,
      windowSize: 60,
      aggregateBy: ['ip', 'domain']
    });
  });
});
