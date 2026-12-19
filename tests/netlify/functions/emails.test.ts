import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it, mock } from 'node:test';

import { HCAPTCHA_SITE_KEY } from '@/lib/captcha';

import { config, handleEmail } from '../../../netlify/functions/emails.mts';
import { mockFetch } from '../../support/fetch';
import { contactValues, lessonValues } from '../../support/fixtures';

const env = { HCAPTCHA_SECRET: 'captcha-secret', RESEND_API_KEY: 'resend-key' };

const request = (body: unknown, contentType = 'application/json') =>
  new Request('https://skateas.pl/api/emails', {
    method: 'POST',
    headers: { 'content-type': contentType },
    body: typeof body === 'string' ? body : JSON.stringify(body)
  });

const contact = (extra: Record<string, unknown> = {}) =>
  request({ ...contactValues, form: 'contact', token: 't', ...extra });

type Outcome = {
  captcha: boolean;
  captchaStatus: number;
  hostname: string;
  resend: number;
  network: 'none' | 'captcha' | 'resend';
};

const defaults: Outcome = {
  captcha: true,
  captchaStatus: 200,
  hostname: 'skateas.pl',
  resend: 200,
  network: 'none'
};

describe('email function', () => {
  let outcome: Outcome;
  let services: ReturnType<typeof mockFetch>;

  const emailSent = () => {
    const call = services.calls.find(({ url }) => url.includes('resend.com'));
    return call && JSON.parse(String(call.init?.body));
  };

  beforeEach(() => {
    outcome = { ...defaults };
    services = mockFetch(url => {
      if (url.includes('hcaptcha.com')) {
        if (outcome.network === 'captcha') {
          throw new TypeError('fetch failed');
        }
        return Response.json(
          { success: outcome.captcha, hostname: outcome.hostname },
          { status: outcome.captchaStatus }
        );
      }
      if (outcome.network === 'resend') {
        throw new TypeError('fetch failed');
      }
      return new Response('{}', { status: outcome.resend });
    });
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

  it('limits how often one visitor can send', () => {
    assert.deepEqual(config.rateLimit, {
      windowLimit: 5,
      windowSize: 60,
      aggregateBy: ['ip', 'domain']
    });
  });

  it('sends a valid contact message and answers 204', async () => {
    const response = await handleEmail(contact({ token: 'solved' }), env);
    assert.equal(response.status, 204);
    assert.equal(response.headers.get('cache-control'), 'no-store');

    const [captcha, resend] = services.calls;
    assert.match(captcha?.url ?? '', /api\.hcaptcha\.com\/siteverify/);
    assert.ok(captcha?.init?.signal);
    const verification = new URLSearchParams(String(captcha?.init?.body));
    assert.equal(verification.get('secret'), 'captcha-secret');
    assert.equal(verification.get('response'), 'solved');
    assert.equal(verification.get('sitekey'), HCAPTCHA_SITE_KEY);

    assert.match(resend?.url ?? '', /api\.resend\.com\/emails/);
    assert.equal(resend?.init?.signal, captcha?.init?.signal);
    const headers = new Headers(resend?.init?.headers);
    assert.equal(headers.get('authorization'), 'Bearer resend-key');
    assert.match(headers.get('idempotency-key') ?? '', /^[0-9a-f]{64}$/);
    const email = emailSent();
    assert.deepEqual(email.to, ['akademiaskateboardingu@gmail.com']);
    assert.equal(email.reply_to, 'jan@example.com');
    assert.match(email.html, /Formularz kontaktowy/);
    assert.equal(
      email.subject,
      'Formularz skateas.pl: Wiadomość ze strony (Jan Kowalski)'
    );
  });

  it('sends a lesson signup', async () => {
    const response = await handleEmail(
      request({ ...lessonValues, form: 'lesson', token: 't' }),
      env
    );
    assert.equal(response.status, 204);
    const email = emailSent();
    assert.equal(
      email.subject,
      `Formularz skateas.pl: Zapis na zajęcia (${lessonValues.name})`
    );
    assert.ok(email.html.includes(lessonValues.childName));
  });

  it('refuses the removed camp signup', async () => {
    const response = await handleEmail(
      request({ ...lessonValues, form: 'camp', token: 't' }),
      env
    );
    assert.equal(response.status, 400);
    assert.equal(services.calls.length, 0);
  });

  it('trims values before sending them', async () => {
    const response = await handleEmail(
      contact({ email: '  jan@example.com ' }),
      env
    );
    assert.equal(response.status, 204);
    assert.equal(emailSent().reply_to, 'jan@example.com');
  });

  it('accepts JSON declared with any letter case and a charset', async () => {
    const response = await handleEmail(
      request(
        { ...contactValues, form: 'contact', token: 't' },
        'Application/JSON; charset=utf-8'
      ),
      env
    );
    assert.equal(response.status, 204);
  });

  for (const contentType of ['text/plain', 'application/json-patch']) {
    it(`answers 415 for ${contentType}`, async () => {
      const response = await handleEmail(request('{}', contentType), env);
      assert.equal(response.status, 415);
      assert.equal(services.calls.length, 0);
    });
  }

  it('rejects every method except POST', async () => {
    for (const method of ['GET', 'PUT', 'DELETE', 'PATCH']) {
      const response = await handleEmail(
        new Request('https://skateas.pl/api/emails', { method }),
        env
      );
      assert.equal(response.status, 405, method);
    }
    assert.equal(services.calls.length, 0);
  });

  for (const partial of [
    {},
    { HCAPTCHA_SECRET: 'x' },
    { RESEND_API_KEY: 'y' }
  ]) {
    it(`fails closed with secrets ${JSON.stringify(Object.keys(partial))}`, async () => {
      const response = await handleEmail(contact(), partial);
      assert.equal(response.status, 500);
      assert.equal(services.calls.length, 0);
    });
  }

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
      const response = await handleEmail(request(body), env);
      assert.equal(response.status, 400);
      assert.equal(services.calls.length, 0);
    });
  }

  it('answers 413 for a body over the size limit', async () => {
    const response = await handleEmail(
      contact({ message: 'x'.repeat(40_000) }),
      env
    );
    assert.equal(response.status, 413);
    assert.equal(services.calls.length, 0);
  });

  it('refuses an oversized body from its declared length', async () => {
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

  it('answers 422 for invalid fields before checking the captcha', async () => {
    const response = await handleEmail(contact({ email: 'not-an-email' }), env);
    assert.equal(response.status, 422);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.equal(services.calls.length, 0);
  });

  it('answers 403 when hCaptcha rejects the token', async () => {
    outcome.captcha = false;
    const response = await handleEmail(contact({ token: 'forged' }), env);
    assert.equal(response.status, 403);
    assert.equal(services.calls.length, 1);
  });

  it('answers 403 for a token solved on another site', async () => {
    outcome.hostname = 'evil.example';
    const response = await handleEmail(contact(), env);
    assert.equal(response.status, 403);
    assert.equal(services.calls.length, 1);
  });

  it('answers 502, not 403, when hCaptcha itself is failing', async () => {
    outcome.captchaStatus = 503;
    const response = await handleEmail(contact(), env);
    assert.equal(response.status, 502);
    assert.equal(services.calls.length, 1);
  });

  it('answers 502 when hCaptcha is unreachable', async () => {
    outcome.network = 'captcha';
    const response = await handleEmail(contact(), env);
    assert.equal(response.status, 502);
  });

  it('answers 502 when Resend refuses the email', async () => {
    outcome.resend = 500;
    const response = await handleEmail(contact(), env);
    assert.equal(response.status, 502);
  });

  it('answers 502 when the email service is unreachable', async () => {
    outcome.network = 'resend';
    const response = await handleEmail(contact(), env);
    assert.equal(response.status, 502);
  });

  it('ignores unexpected fields and cannot be redirected', async () => {
    const response = await handleEmail(
      contact({
        message: '<script>alert(1)</script>',
        to: ['attacker@example.com'],
        from: 'boss@skateas.pl',
        subject: 'Faktura',
        html: '<a href="https://phish.example">x</a>',
        bcc: 'attacker@example.com'
      }),
      env
    );
    assert.equal(response.status, 204);
    const email = emailSent();
    assert.deepEqual(email.to, ['akademiaskateboardingu@gmail.com']);
    assert.equal(email.from, 'Akademia Skateboardingu <formularz@skateas.pl>');
    assert.equal(email.bcc, undefined);
    assert.ok(!email.html.includes('<script>'));
    assert.ok(!email.html.includes('phish.example'));
  });
});
