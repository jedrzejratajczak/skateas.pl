import type { FormValues } from '../forms/rules';
import type { FormName } from '../forms/schemas';

export const EMAIL_ENDPOINT = '/api/emails';

export async function submitForm(
  form: FormName,
  token: string,
  values: FormValues
) {
  const response = await fetch(EMAIL_ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ...values, form, token })
  });
  if (!response.ok) {
    throw new Error(`Form submission failed with status ${response.status}`);
  }
}
