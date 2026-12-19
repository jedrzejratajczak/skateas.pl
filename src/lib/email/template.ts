import { campYear } from '../../content/camp';
import type { FormValues } from '../forms/rules';
import type { FormName } from '../forms/schemas';

const SUBJECTS: Record<FormName, string> = {
  contact: 'Wiadomość ze strony',
  lesson: 'Zapis na zajęcia',
  camp: 'Zapis na Skate Trip Camp'
};

export function subjectFor(form: FormName, values: FormValues) {
  const name = (values.name ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, 80);
  return `Formularz skateas.pl: ${SUBJECTS[form]}${name ? ` (${name})` : ''}`;
}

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
    return `Skate Trip Camp ${campYear} (${values.month} - ${values.week})`;
  }
  return values.kind === 'individual'
    ? 'Zajęcia indywidualne'
    : 'Zajęcia grupowe';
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
    .map(
      ([label, value]) =>
        `<p>${label}: ${escapeHtml(value ?? '').replace(/\r?\n/g, '<br>')}</p>`
    )
    .join('');
  return `<html><head></head><body>${title}${body}</body></html>`;
}
