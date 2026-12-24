import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.palmbeachdentalacademy.com',
  trailingSlash: 'never',
  // Pages are rendered on Vercel from Sanity content; src/middleware.ts caches them
  // for a minute, so an edit published in the CMS is live shortly after.
  output: 'server',
  adapter: vercel(),
  redirects: {
    // Addresses of the previous site.
    '/study-club': { status: 301, destination: '/' },
    '/about-us': { status: 301, destination: '/about' },
    '/mentorship': { status: 301, destination: '/' },
    '/photography': { status: 301, destination: '/live-patient-intensive' },
    '/terms-and-conditions': { status: 301, destination: '/terms' },
    // Shortcuts to the editor.
    '/cms': { status: 302, destination: '/studio' },
    '/admin': { status: 302, destination: '/studio' },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(register\/thank-you|thank-you|study-club|404)$/.test(page),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
