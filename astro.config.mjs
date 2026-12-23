import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Set your real domain here (or with the SITE_URL environment variable) before deploying.
export default defineConfig({
site: 'https://trishulyadefencedynamics.com',
  integrations: [sitemap()],
  // Load a page in the background as soon as the visitor points at its link
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});