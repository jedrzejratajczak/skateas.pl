const DESTINATION = 'akademiaskateboardingu@gmail.com';
const SENDER = 'Akademia Skateboardingu <formularz@skateas.pl>';

const FIELDS = {
  contact: [
    ['Email', 'email'],
    ['Imię i nazwisko', 'name'],
    ['Wiadomość', 'message']
  ],
  group: [
    ['Opiekun', 'name'],
    ['Email', 'email'],
    ['Telefon', 'phone'],
    ['Dziecko', 'childName'],
    ['Wiek dziecka', 'age'],
    ['Umiejętności dziecka', 'skills'],
    ['Wybrane zajęcia', 'lessons'],
    ['Wiadomość dodatkowa', 'message']
  ]
};
FIELDS.solo = FIELDS.group;

const TITLES = { contact: 'Formularz kontaktowy' };

const escape = value =>
  String(value ?? '')
    .slice(0, 5000)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const render = (template, data) => {
  const title = TITLES[template] ? `<p>${TITLES[template]}</p>` : '';
  const rows = FIELDS[template]
    .map(([label, key]) => `<p>${label}: ${escape(data[key])}</p>`)
    .join('');
  return `<html><head></head><body>${title}${rows}</body></html>`;
};

const verifyCaptcha = async token => {
  const response = await fetch('https://api.hcaptcha.com/siteverify', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      secret: process.env.HCAPTCHA_SECRET,
      response: token
    })
  });
  const result = await response.json();
  return result.success === true;
};

const fail = status => Response.json(null, { status });

export default async request => {
  if (request.method !== 'POST') {
    return fail(405);
  }

  const data = await request.json().catch(() => null);
  if (!data || typeof data.token !== 'string' || !FIELDS[data.template]) {
    return fail(400);
  }

  if (!(await verifyCaptcha(data.token))) {
    return fail(403);
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      from: SENDER,
      to: [DESTINATION],
      reply_to: typeof data.email === 'string' ? data.email : undefined,
      subject: 'Formularz skateas.pl',
      html: render(data.template, data)
    })
  });

  if (!response.ok) {
    console.error('Resend API error', response.status, await response.text());
    return fail(502);
  }

  return Response.json(null, { status: 200 });
};

export const config = { path: '/api/emails' };
