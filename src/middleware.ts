import { defineMiddleware } from 'astro:middleware';
import { requestMode } from './lib/content';

// ?edit=1 renders a page for the CMS's click-to-edit view: always fresh, never cached.
// Everything else is cached at Vercel's edge for a minute, so published edits go live quickly.
export const onRequest = defineMiddleware(async (context, next) => {
  const edit = context.url.searchParams.has('edit');
  context.locals.edit = edit;
  const response = await requestMode.run({ edit }, next);
  if (response.headers.get('content-type')?.includes('text/html') && !response.headers.has('Cache-Control')) {
    response.headers.set('Cache-Control', edit ? 'no-store' : 'public, s-maxage=60, stale-while-revalidate=600');
    if (edit) response.headers.set('X-Robots-Tag', 'noindex');
  }
  return response;
});
