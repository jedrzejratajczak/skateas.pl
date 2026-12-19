import type { FormValues } from '../forms/rules';
import type { FormName } from '../forms/schemas';

export const SUBJECT = 'Formularz skateas.pl';

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function describeLessons(form: FormName, values: FormValues) {
  if (form === 'camp') {
    return `Skate Trip Camp 2026 (${values.month} - ${values.week})`;
  }
  if (values.kind === 'individual') {
    return 'Zajęcia indywidualne';
  }
  return values.group ? `Zajęcia grupowe ${values.group}` : 'Zajęcia grupowe';
}

const rows = (
  form: FormName,
  values: FormValues
): [string, string | undefined][] => {
  if (form === 'contact') {
    return [
      ['Email', values.email],
      ['Imię i nazwisko', values.name],
      ['Wiadomość', values.message]
    ];
  }
  return [
    ['Opiekun', values.name],
    ['Email', values.email],
    ['Telefon', values.phone],
    ['Dziecko', values.childName],
    ['Wiek dziecka', values.age],
    ['Umiejętności dziecka', values.skills],
    ['Wybrane zajęcia', describeLessons(form, values)],
    ['Wiadomość dodatkowa', values.message]
  ];
};

export function renderEmail(form: FormName, values: FormValues) {
  const title = form === 'contact' ? '<p>Formularz kontaktowy</p>' : '';
  const body = rows(form, values)
    .map(([label, value]) => `<p>${label}: ${escapeHtml(value ?? '')}</p>`)
    .join('');
  return `<html><head></head><body>${title}${body}</body></html>`;
}
