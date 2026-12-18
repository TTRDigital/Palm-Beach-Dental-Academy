import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.palmbeachdentalacademy.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !/\/(register\/thank-you|thank-you|study-club|404)$/.test(page),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
