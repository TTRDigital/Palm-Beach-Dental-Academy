import { defineMiddleware } from 'astro:middleware';
import { requestMode } from './lib/content';
import { isSignedIn } from './lib/edit-mode';

// ?edit=1 renders a page for the CMS's click-to-edit view, for a browser the Studio has
// signed in. These addresses are always fresh, never cached. Everything else is cached at
// Vercel's edge for a minute, so published edits go live quickly.
export const onRequest = defineMiddleware(async (context, next) => {
  const editAddress = context.url.searchParams.has('edit');
  const edit = editAddress && isSignedIn(context.cookies);
  context.locals.edit = edit;
  const response = await requestMode.run({ edit }, next);
  if (response.headers.get('content-type')?.includes('text/html') && !response.headers.has('Cache-Control')) {
    response.headers.set('Cache-Control', editAddress ? 'no-store' : 'public, s-maxage=60, stale-while-revalidate=600');
    if (editAddress) response.headers.set('X-Robots-Tag', 'noindex');
  }
  return response;
});
