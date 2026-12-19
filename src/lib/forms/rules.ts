export type FormValues = Record<string, string>;
export type Rule = (value: string) => string | undefined;
export type Schema = Record<string, Rule[]>;
export type FormErrors = Record<string, string>;

const EMAIL_PART = String.raw`[^\s\p{Cc}@<>()[\]\\,;:"]+`;
const EMAIL = new RegExp(`^${EMAIL_PART}@${EMAIL_PART}\\.${EMAIL_PART}$`, 'u');
const MAX_EMAIL_LENGTH = 254;
const PHONE = /^[0-9]{9}$/;
const AGE = /^\d{1,2}(\s*(lat|lata|rok))?$/i;
export const MAX_LENGTH = 5000;

export const required =
  (message: string): Rule =>
  value =>
    value.trim() ? undefined : message;

export const matches =
  (pattern: RegExp, message: string): Rule =>
  value =>
    value === '' || pattern.test(value) ? undefined : message;

export const oneOf =
  (options: readonly string[], message: string): Rule =>
  value =>
    value === '' || options.includes(value) ? undefined : message;

export const accepted =
  (message: string): Rule =>
  value =>
    value === 'on' ? undefined : message;

export const maxLength =
  (limit: number, message: string): Rule =>
  value =>
    value.length <= limit ? undefined : message;

export const email =
  (message: string): Rule =>
  value =>
    value === '' || (value.length <= MAX_EMAIL_LENGTH && EMAIL.test(value))
      ? undefined
      : message;
export const normalizePhone = (value: string) =>
  value.replace(/[\s-]/g, '').replace(/^(\+48|0048)/, '');

export const phone =
  (message: string): Rule =>
  value =>
    value === '' || PHONE.test(normalizePhone(value)) ? undefined : message;

export const age = (message: string) => matches(AGE, message);

export function validate(schema: Schema, values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const [field, rules] of Object.entries(schema)) {
    const value = values[field] ?? '';
    const message = [
      maxLength(MAX_LENGTH, 'Wpisany tekst jest za długi'),
      ...rules
    ]
      .map(rule => rule(value))
      .find(Boolean);
    if (message) {
      errors[field] = message;
    }
  }
  return errors;
}

export function readValues(data: unknown, fields: string[]): FormValues {
  const source = typeof data === 'object' && data !== null ? data : {};
  const values: FormValues = {};
  for (const field of fields) {
    const value = (source as Record<string, unknown>)[field];
    values[field] = typeof value === 'string' ? value.trim() : '';
  }
  return values;
}
