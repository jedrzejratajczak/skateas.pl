import { site } from '../../src/content/site';
import { HCAPTCHA_SITE_KEY, isAllowedCaptchaHost } from '../../src/lib/captcha';
import { renderEmail, subjectFor } from '../../src/lib/email/template';
import { readValues, validate } from '../../src/lib/forms/rules';
import { forms, isFormName } from '../../src/lib/forms/schemas';

const SENDER = 'Akademia Skateboardingu <formularz@skateas.pl>';
const MAX_BODY_BYTES = 32 * 1024;
const UPSTREAM_TIMEOUT_MS = 8000;

type Environment = { HCAPTCHA_SECRET?: string; RESEND_API_KEY?: string };

const status = (code: number) =>
  new Response(null, {
    status: code,
    headers: { 'cache-control': 'no-store' }
  });

async function readJson(request: Request) {
  const declared = Number(request.headers.get('content-length') ?? 0);
  if (declared > MAX_BODY_BYTES) {
    return { error: 413 };
  }
  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) {
    return { error: 413 };
  }
  try {
    return { body: JSON.parse(text) as unknown };
  } catch {
    return { error: 400 };
  }
}

const isJson = (request: Request) =>
  request.headers
    .get('content-type')
    ?.split(';', 1)[0]
    ?.trim()
    .toLowerCase() === 'application/json';

async function verifyCaptcha(
  secret: string,
  token: string,
  signal: AbortSignal
) {
  const response = await fetch('https://api.hcaptcha.com/siteverify', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      secret,
      response: token,
      sitekey: HCAPTCHA_SITE_KEY
    }),
    signal
  });
  if (!response.ok) {
    throw new Error(`hCaptcha answered ${response.status}`);
  }
  const result = (await response.json()) as {
    success?: unknown;
    hostname?: unknown;
  };
  return result.success === true && isAllowedCaptchaHost(result.hostname);
}

async function idempotencyKey(token: string) {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(token)
  );
  return Buffer.from(digest).toString('hex');
}

export async function handleEmail(request: Request, env: Environment) {
  if (request.method !== 'POST') {
    return status(405);
  }
  if (!isJson(request)) {
    return status(415);
  }
  if (!(env.HCAPTCHA_SECRET && env.RESEND_API_KEY)) {
    console.error('Email function is missing its secrets');
    return status(500);
  }

  const { body, error } = await readJson(request);
  if (error) {
    return status(error);
  }
  const { form, token } = (body ?? {}) as { form?: unknown; token?: unknown };
  if (!isFormName(form) || typeof token !== 'string' || token === '') {
    return status(400);
  }

  const schema = forms[form];
  const values = readValues(body, Object.keys(schema));
  if (Object.keys(validate(schema, values)).length > 0) {
    return status(422);
  }

  const signal = AbortSignal.timeout(UPSTREAM_TIMEOUT_MS);
  try {
    if (!(await verifyCaptcha(env.HCAPTCHA_SECRET, token, signal))) {
      return status(403);
    }
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.RESEND_API_KEY}`,
        'content-type': 'application/json',
        'idempotency-key': await idempotencyKey(token)
      },
      body: JSON.stringify({
        from: SENDER,
        to: [site.email],
        reply_to: values.email,
        subject: subjectFor(form, values),
        html: renderEmail(form, values)
      }),
      signal
    });
    if (!response.ok) {
      console.error('Resend rejected the email', response.status);
      return status(502);
    }
  } catch (failure) {
    console.error('Email delivery failed', (failure as Error).message);
    return status(502);
  }
  return status(204);
}

export default (request: Request) =>
  handleEmail(request, {
    HCAPTCHA_SECRET: process.env.HCAPTCHA_SECRET,
    RESEND_API_KEY: process.env.RESEND_API_KEY
  });

export const config = {
  path: '/api/emails',
  method: 'POST',
  rateLimit: {
    windowLimit: 5,
    windowSize: 60,
    aggregateBy: ['ip', 'domain']
  }
};
