import { renderEmail, SUBJECT } from '../../src/lib/email/template';
import { readValues, validate } from '../../src/lib/forms/rules';
import { forms, isFormName } from '../../src/lib/forms/schemas';

const RECIPIENT = 'akademiaskateboardingu@gmail.com';
const SENDER = 'Akademia Skateboardingu <formularz@skateas.pl>';
const MAX_BODY_BYTES = 32 * 1024;

type Environment = { HCAPTCHA_SECRET?: string; RESEND_API_KEY?: string };

const status = (code: number) => new Response(null, { status: code });

async function readJson(request: Request) {
  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) {
    return null;
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
}

async function verifyCaptcha(secret: string, token: string) {
  const response = await fetch('https://api.hcaptcha.com/siteverify', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ secret, response: token })
  });
  if (!response.ok) {
    return false;
  }
  const result = (await response.json()) as { success?: unknown };
  return result.success === true;
}

export async function handleEmail(request: Request, env: Environment) {
  if (request.method !== 'POST') {
    return status(405);
  }
  if (!(env.HCAPTCHA_SECRET && env.RESEND_API_KEY)) {
    console.error('Email function is missing its secrets');
    return status(500);
  }

  const body = await readJson(request);
  const { form, token } = (body ?? {}) as { form?: unknown; token?: unknown };
  if (!isFormName(form) || typeof token !== 'string' || token === '') {
    return status(400);
  }

  const schema = forms[form];
  const values = readValues(body, Object.keys(schema));
  if (Object.keys(validate(schema, values)).length > 0) {
    return status(422);
  }

  if (!(await verifyCaptcha(env.HCAPTCHA_SECRET, token))) {
    return status(403);
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      from: SENDER,
      to: [RECIPIENT],
      reply_to: values.email,
      subject: SUBJECT,
      html: renderEmail(form, values)
    })
  });

  if (!response.ok) {
    console.error('Resend rejected the email', response.status);
    return status(502);
  }
  return status(204);
}

export default (request: Request) =>
  handleEmail(request, {
    HCAPTCHA_SECRET: process.env.HCAPTCHA_SECRET,
    RESEND_API_KEY: process.env.RESEND_API_KEY
  });

export const config = { path: '/api/emails', method: 'POST' };
