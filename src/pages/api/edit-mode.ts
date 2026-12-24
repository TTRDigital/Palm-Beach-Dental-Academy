import type { APIRoute } from 'astro';
import { createClient } from '@sanity/client';
import { validatePreviewUrl } from '@sanity/preview-url-secret';
import { sanity } from '../../lib/content';
import { signIn } from '../../lib/edit-mode';

// Turns on edit mode for the browser that asks. The Studio's Presentation view calls this
// (previewMode in studio/sanity.config.js) with a one-hour secret it has just saved in
// Sanity, which only someone signed in there as an editor can do.
export const GET: APIRoute = async ({ request, cookies }) => {
  const token = process.env.SANITY_READ_TOKEN;
  const { isValid, redirectTo = '/' } = token
    ? await validatePreviewUrl(createClient({ ...sanity, token, useCdn: false }), request.url)
    : { isValid: false };
  if (!token || !isValid) {
    return new Response('Please open the page from the editor at /studio.', { status: 401, headers: { 'Cache-Control': 'no-store' } });
  }
  signIn(cookies, token);
  const page = new URL(`http://localhost${redirectTo}`);
  page.searchParams.set('edit', '1');
  return new Response(null, {
    status: 307,
    headers: { Location: page.pathname.replace(/^\/+/, '/') + page.search + page.hash, 'Cache-Control': 'no-store' },
  });
};
