export async function sendEmail(payload: Record<string, string | undefined>) {
  const response = await fetch('/api/emails', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    throw new Error(`Email request failed with ${response.status}`);
  }
}
