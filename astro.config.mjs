import { defineConfig } from 'astro/config';

// Static output: Vercel detects Astro and needs no adapter or extra settings.
export default defineConfig({
  site: 'https://www.mahdifazel.design',
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
