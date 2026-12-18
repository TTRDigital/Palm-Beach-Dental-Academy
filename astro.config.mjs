import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.palmbeachdentalacademy.com',
  trailingSlash: 'never',
  // Pages are rendered on Vercel from Sanity content and cached for a minute,
  // so an edit published in the CMS is live shortly after, without a redeploy.
  output: 'server',
  adapter: vercel({ isr: { expiration: 60 } }),
  redirects: {
    '/study-club': { status: 301, destination: '/' },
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
