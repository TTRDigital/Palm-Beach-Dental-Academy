// Edit mode's sign-in. The Studio's Presentation view opens /api/edit-mode, which
// leaves a signed cookie in the editor's browser; src/middleware.ts reads it.
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { AstroCookies } from 'astro';

const name = 'pbda_edit';
const hours = 12;

// Signed with the site's own read token, so there is no extra setting to keep.
const sign = (expires: string, key: string) => createHmac('sha256', key).update(`edit-mode:${expires}`).digest('hex');

export function signIn(cookies: AstroCookies, key: string) {
  const expires = String(Date.now() + hours * 3_600_000);
  cookies.set(name, `${expires}.${sign(expires, key)}`, { path: '/', httpOnly: true, sameSite: 'lax', secure: import.meta.env.PROD, maxAge: hours * 3600 });
}

export function isSignedIn(cookies: AstroCookies): boolean {
  const key = process.env.SANITY_READ_TOKEN;
  const [expires, signature = ''] = (cookies.get(name)?.value ?? '').split('.');
  if (!key || !(Number(expires) > Date.now())) return false;
  const given = Buffer.from(signature);
  const expected = Buffer.from(sign(expires, key));
  return given.length === expected.length && timingSafeEqual(given, expected);
}
