export async function postJson(path: string, body: unknown): Promise<{ ok: true }> {
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });

  let data: { ok?: boolean; error?: string } = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong. Please try again.');
  }

  return { ok: true };
}
