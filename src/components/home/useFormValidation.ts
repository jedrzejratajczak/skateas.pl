import { type FormEvent, useState } from 'react';

export type FormValues = Record<string, string>;

export type Rule = (value: string, values: FormValues) => string | undefined;

export const required =
  (message: string): Rule =>
  value =>
    value.trim() ? undefined : message;

export const pattern =
  (regex: RegExp, message: string): Rule =>
  value =>
    !value || regex.test(value) ? undefined : message;

export const email = (message: string) =>
  pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, message);

export const checked =
  (message: string): Rule =>
  value =>
    value === 'on' ? undefined : message;

const readValues = (form: HTMLFormElement) => {
  const values: FormValues = {};
  for (const [key, value] of new FormData(form)) {
    values[key] = typeof value === 'string' ? value : '';
  }
  return values;
};

const validate = (rules: Record<string, Rule[]>, values: FormValues) => {
  const errors: Record<string, string> = {};
  for (const [name, fieldRules] of Object.entries(rules)) {
    const value = values[name] ?? '';
    for (const rule of fieldRules) {
      const message = rule(value, values);
      if (message) {
        errors[name] = message;
        break;
      }
    }
  }
  return errors;
};

export function useFormValidation(
  rules: Record<string, Rule[]>,
  onValid: (values: FormValues, form: HTMLFormElement) => Promise<void>
) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = readValues(form);
    const found = validate(rules, values);
    setErrors(found);
    setSubmitted(true);
    if (Object.keys(found).length === 0) {
      await onValid(values, form);
    }
  };

  const onChange = (event: FormEvent<HTMLFormElement>) => {
    if (submitted) {
      setErrors(validate(rules, readValues(event.currentTarget)));
    }
  };

  const reset = (form: HTMLFormElement) => {
    form.reset();
    setErrors({});
    setSubmitted(false);
  };

  return { errors, onSubmit, onChange, reset };
}
