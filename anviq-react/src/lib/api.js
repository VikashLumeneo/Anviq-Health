/**
 * Form backend.
 * Production and `npm start`: same server (/api/...).
 * `npm run dev` (Vite): the same /api routes run inside the dev server, see vite.config.mjs.
 */
export async function postForm(name, data) {
  let res;
  try {
    res = await fetch(`/api/${name}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, page: window.location.href }),
    });
  } catch {
    throw new Error('Cannot reach the server. Please check your connection and try again.');
  }
  const out = await res.json().catch(() => null);
  if (!out) throw new Error(`Server error (${res.status}). Please try again in a moment.`);
  if (!res.ok || !out.ok) throw new Error(out.error || 'Something went wrong. Please try again.');
  return out;
}
